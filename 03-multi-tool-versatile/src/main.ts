import * as dotenv from 'dotenv';
import * as readline from 'readline';
import OpenAI from 'openai';
import { createDbConnection, closeDb, createDbAndTables } from './database';
import { Database } from 'sqlite3';

dotenv.config();

const client = new OpenAI();

// Initialize database
createDbAndTables().catch(console.error);

interface Order {
  id: number;
  customer_id: number;
  date: string;
  product_name: string;
  amount: number;
}

interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  pin: string;
}

async function withDb<T>(operation: (db: Database) => Promise<T>): Promise<T> {
  const db = await createDbConnection();
  try {
    return await operation(db);
  } finally {
    await closeDb(db);
  }
}

function dbGet<T = any>(db: Database, sql: string, params: any[] = []): Promise<T | undefined> {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err: Error | null, row: T) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
}

function dbAll<T = any>(db: Database, sql: string, params: any[] = []): Promise<T[]> {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err: Error | null, rows: T[]) => {
      if (err) reject(err);
      else resolve(rows);
    });
  });
}

export async function verifyCustomer(name: string, pin: string): Promise<number> {
  /**Verifies a customer's identity using their name and PIN.*/
  try {
    const parts = name.toLowerCase().split(' ');
    if (parts.length < 2) {
      return -1; // Invalid name format
    }
    
    const firstName = parts[0];
    const lastName = parts[1];

    return await withDb(async (db) => {
      const result = await dbGet<{ id: number }>(
        db,
        "SELECT id FROM customers WHERE LOWER(first_name) = ? AND LOWER(last_name) = ? AND pin = ?",
        [firstName, lastName, pin]
      );
      return result ? result.id : -1;
    });
  } catch (error) {
    return -1; // Invalid name format or database error
  }
}

export async function getOrders(customerId: number): Promise<Order[]> {
  /**Retrieves the order history for a given customer.*/
  return await withDb(async (db) => {
    return await dbAll<Order>(db, "SELECT * FROM orders WHERE customer_id = ?", [customerId]);
  });
}

async function checkRefundEligibility(customerId: number, orderId: number): Promise<boolean> {
  /**Checks if an order is eligible for a refund (within 30 days).*/
  return await withDb(async (db) => {
    const result = await dbGet<{ date: string }>(
      db,
      "SELECT date FROM orders WHERE id = ? AND customer_id = ?",
      [orderId, customerId]
    );
    
    if (!result) {
      return false;
    }
    
    const orderDate = new Date(result.date);
    const now = new Date();
    const daysDiff = Math.floor((now.getTime() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
    return daysDiff <= 30;
  });
}

async function issueRefund(customerId: number, orderId: number): Promise<boolean> {
  /**Issues a refund for an order.*/
  console.log(`Refund issued for order ${orderId} for customer ${customerId}`);
  return true;
}

async function shareFeedback(customerId: number, feedback: string): Promise<string> {
  /**Allows a customer to share feedback.*/
  console.log(`Feedback received from customer ${customerId}: ${feedback}`);
  return "Thank you for your feedback!";
}

interface ToolConfig {
  function: (...args: any[]) => Promise<any>;
  description: string;
  parameters: Record<string, { type: string; description: string }>;
}

// Tool registry: maps function names to their implementations and definitions
const TOOLS_CONFIG: Record<string, ToolConfig> = {
  verify_customer: {
    function: verifyCustomer,
    description: "Verifies a customer's identity using their full name and PIN.",
    parameters: {
      name: { type: "string", description: "The customer's full name, e.g., 'John Doe'." },
      pin: { type: "string", description: "The customer's PIN." },
    },
  },
  get_orders: {
    function: getOrders,
    description: "Retrieves the order history for a verified customer.",
    parameters: {
      customer_id: { type: "integer", description: "The customer's unique ID." },
    },
  },
  check_refund_eligibility: {
    function: checkRefundEligibility,
    description: "Checks if an order is eligible for a refund based on the order date.",
    parameters: {
      customer_id: { type: "integer", description: "The customer's unique ID." },
      order_id: { type: "integer", description: "The unique ID of the order." },
    },
  },
  issue_refund: {
    function: issueRefund,
    description: "Issues a refund for an order.",
    parameters: {
      customer_id: { type: "integer", description: "The customer's unique ID." },
      order_id: { type: "integer", description: "The unique ID of the order." },
    },
  },
  share_feedback: {
    function: shareFeedback,
    description: "Allows a customer to provide feedback about their experience.",
    parameters: {
      customer_id: { type: "integer", description: "The customer's unique ID." },
      feedback: { type: "string", description: "The feedback text from the customer." },
    },
  },
};

function createOpenAITools(): OpenAI.Chat.Completions.ChatCompletionTool[] {
  /**Generate OpenAI tools format from TOOLS_CONFIG*/
  return Object.entries(TOOLS_CONFIG).map(([name, config]) => ({
    type: "function" as const,
    function: {
      name: name,
      description: config.description,
      parameters: {
        type: "object",
        properties: config.parameters,
        additionalProperties: false,
        required: Object.keys(config.parameters),
      },
    }
  }));
}

// Generate tools for OpenAI API
const availableFunctions: Record<string, (...args: any[]) => Promise<any>> = Object.fromEntries(
  Object.entries(TOOLS_CONFIG).map(([name, config]) => [name, config.function])
);
const tools = createOpenAITools();

async function executeToolCall(functionCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall.Function): Promise<string> {
  /**Executes a tool call and returns the output.*/
  const fnName = functionCall.name;
  
  if (!(fnName in availableFunctions)) {
    return `Unknown tool: ${fnName}`;
  }
  
  try {
    const fnArgs = JSON.parse(functionCall.arguments);
    const functionToCall = availableFunctions[fnName];
    console.log(`Calling ${fnName} with arguments:`, fnArgs);
    const result = await functionToCall(...Object.values(fnArgs));
    return String(result);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return `Invalid arguments for ${fnName}: ${error.message}`;
    }
    return `Error calling ${fnName}: ${error}`;
  }
}

async function processAssistantResponse(messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[]): Promise<boolean> {
  /**Process assistant response and handle tool calls. Returns True if conversation should continue.*/
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: messages,
      tools: tools,
    });
    
    const assistantMessage = response.choices[0].message;
    
    // Add assistant message to conversation
    messages.push({
      role: "assistant",
      content: assistantMessage.content,
      tool_calls: assistantMessage.tool_calls || undefined
    });
    
    // Handle tool calls if any
    if (assistantMessage.tool_calls && assistantMessage.tool_calls.length > 0) {
      for (const toolCall of assistantMessage.tool_calls) {
        const toolOutput = await executeToolCall(toolCall.function);
        messages.push({
          role: "tool",
          tool_call_id: toolCall.id,
          content: toolOutput
        });
      }
      return true; // Continue processing after tool calls
    } else {
      // Print the assistant's response if no tool calls
      if (assistantMessage.content) {
        console.log(assistantMessage.content);
      }
      return false; // No more processing needed
    }
  } catch (error) {
    console.error(`Error processing response: ${error}`);
    return false;
  }
}

function createReadlineInterface(): readline.Interface {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });
}

function question(rl: readline.Interface, prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, (answer: string) => {
      resolve(answer.trim());
    });
  });
}

async function main(): Promise<void> {
  const systemPrompt = `You are a friendly and helpful customer service agent. 
You must ALWAYS verify the customer's identity before providing any sensitive information. 
You MUST NOT expose any information to unverified customers.
DON'T guess any information - neither customer nor order related.
If you can't perform a certain task, direct the user to a human agent.
Ask for confirmation before performing any key actions.
If you can't help with something unrelated to customer service, say "I'm sorry, I can't help with that."`;
  
  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    { role: "system", content: systemPrompt }
  ];
  
  console.log("Welcome to the customer service chatbot! How can we help you today? Type 'exit' to end.");
  
  const rl = createReadlineInterface();
  
  try {
    while (true) {
      const userInput = await question(rl, "Your input: ");
      
      if (userInput.toLowerCase() === "exit") {
        break;
      }
      
      if (!userInput) { // Skip empty inputs
        continue;
      }
      
      messages.push({ role: "user", content: userInput });
      
      // Process assistant response with tool calls (max 5 cycles to prevent infinite loops)
      for (let i = 0; i < 5; i++) {
        const shouldContinue = await processAssistantResponse(messages);
        if (!shouldContinue) {
          break;
        }
      }
    }
  } catch (error) {
    if ((error as any).code === 'SIGINT') {
      console.log("\nGoodbye!");
    } else {
      console.error(`An error occurred: ${error}`);
    }
  } finally {
    rl.close();
  }
}

if (require.main === module) {
  main().catch((error) => {
    console.error('Fatal error:', error);
    process.exit(1);
  });
}