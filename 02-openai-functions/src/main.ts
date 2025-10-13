import * as readline from 'readline';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

// Initialize OpenAI client
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Temperature function (mock implementation)
function getTemperature(city: string): number {
  console.log(`Fetching temperature for: ${city}`);
  return 20.0;
}

// Available functions registry
const availableFunctions: Record<string, Function> = {
  get_temperature: getTemperature,
};

// Tool definitions for OpenAI
const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  {
    type: 'function',
    function: {
      name: 'get_temperature',
      description: 'Get current temperature for a given location.',
      parameters: {
        type: 'object',
        properties: {
          city: {
            type: 'string',
            description: 'City for which to get the temperature.',
          },
        },
        additionalProperties: false,
        required: ['city'],
      },
    },
  },
];

// Execute tool call function
function executeToolCall(toolCall: OpenAI.Chat.Completions.ChatCompletionMessageToolCall): string | number {
  try {
    const fnName = toolCall.function.name;
    const fnArgs = JSON.parse(toolCall.function.arguments);
    
    if (!(fnName in availableFunctions)) {
      return `Unknown tool: ${fnName}`;
    }
    
    return availableFunctions[fnName](...Object.values(fnArgs));
  } catch (error) {
    return `Error executing ${toolCall.function.name}: ${error}`;
  }
}

// Create readline interface for user input
function createReadlineInterface(): readline.Interface {
  return readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
}

// Main function
async function main(): Promise<void> {
  const rl = createReadlineInterface();
  
  const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
    {
      role: 'system',
      content: 'You are a helpful assistant. Answer the user\'s question in a friendly way.',
    },
  ];

  console.log('OpenAI Functions Agent (Node.js/TypeScript)');
  console.log('Type "exit" to end the conversation.\n');

  const askQuestion = (): Promise<string> => {
    return new Promise((resolve) => {
      rl.question('Your question (type "exit" to end): ', (answer: string) => {
        resolve(answer);
      });
    });
  };

  while (true) {
    try {
      const userInput = await askQuestion();
      
      if (userInput.toLowerCase() === 'exit') {
        console.log('Goodbye!');
        break;
      }

      messages.push({ role: 'user', content: userInput });

      // Get initial response
      const response = await client.chat.completions.create({
        model: 'gpt-4',
        messages: messages,
        tools: tools,
        tool_choice: 'auto',
      });

      const responseMessage = response.choices[0].message;
      messages.push(responseMessage);

      // Handle function calls if needed
      if (responseMessage.tool_calls && responseMessage.tool_calls.length > 0) {
        // Execute all tool calls
        for (const toolCall of responseMessage.tool_calls) {
          const toolOutput = executeToolCall(toolCall);
          
          messages.push({
            role: 'tool',
            tool_call_id: toolCall.id,
            content: String(toolOutput),
          });
        }

        // Get final response after tool execution
        const finalResponse = await client.chat.completions.create({
          model: 'gpt-4',
          messages: messages,
        });

        const finalMessage = finalResponse.choices[0].message;
        messages.push(finalMessage);
        console.log(`\nAssistant: ${finalMessage.content}\n`);
      } else {
        console.log(`\nAssistant: ${responseMessage.content}\n`);
      }
    } catch (error) {
      console.error('Error:', error);
    }
  }

  rl.close();
}

// Run the main function
if (require.main === module) {
  main().catch(console.error);
}