import * as readline from 'readline';
import { Agent, Message } from './agent';
import {
  VerifyCustomerTool,
  GetOrdersTool,
  CheckRefundEligibilityTool,
  IssueRefundTool,
  ShareFeedbackTool,
} from './tools';

/**
 * A customer service agent that extends the base Agent class.
 */
export class CustomerServiceAgent extends Agent {
  private rl: readline.Interface;

  constructor(model: string = 'gpt-4o') {
    super(model);
    this.setInitialPrompt();
    this.registerAllTools();
    this.rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout,
    });
  }

  private setInitialPrompt(): void {
    this.messages = [
      {
        role: 'system',
        content: `
          You are a friendly and helpful customer service agent. 
          You must ALWAYS verify the customer's identity before providing any sensitive information. 
          You MUST NOT expose any information to unverified customers.
          You MUST NOT provide any information that is not related to the customer's question.
          DON'T guess any information - neither customer nor order related (or anything else).
          If you can't perform a certain customer or order-related task, you must direct the user to a human agent.
          Ask for confirmation before performing any key actions.
          If you can't help a customer or if a customer is asking for something that is not related to the customer service, you MUST say "I'm sorry, I can't help with that."
        `,
      },
    ];
  }

  private registerAllTools(): void {
    const toolsToRegister = [
      new VerifyCustomerTool(),
      new GetOrdersTool(),
      new CheckRefundEligibilityTool(),
      new IssueRefundTool(),
      new ShareFeedbackTool(),
    ];

    toolsToRegister.forEach(tool => this.registerTool(tool));
  }

  private async getUserInput(prompt: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(prompt, (answer: string) => {
        resolve(answer);
      });
    });
  }

  /**
   * Runs the agent's main interaction loop.
   */
  async run(): Promise<void> {
    console.log(
      "Welcome to the customer service chatbot! How can we help you today? Please type 'exit' to end the conversation."
    );

    while (true) {
      const userInput = await this.getUserInput('Your input: ');
      
      if (userInput.toLowerCase() === 'exit') {
        break;
      }

      this.messages.push({ role: 'user', content: userInput });

      // Limit tool call / assistant cycles to prevent infinite loops
      for (let i = 0; i < 5; i++) {
        try {
          // Prepare messages for OpenAI API 
          const cleanedMessages = this.messages.map(msg => {
            const cleanMsg: any = { role: msg.role };
            
            // Add content if it exists and is not null
            if (msg.content !== null && msg.content !== undefined && msg.content !== '') {
              cleanMsg.content = msg.content;
            }
            
            // Add tool_calls if they exist
            if (msg.tool_calls) {
              cleanMsg.tool_calls = msg.tool_calls;
            }
            
            // Add tool_call_id if it exists  
            if (msg.tool_call_id) {
              cleanMsg.tool_call_id = msg.tool_call_id;
            }
            
            return cleanMsg;
          });

          const response = await this.client.chat.completions.create({
            model: this.model,
            messages: cleanedMessages as any,
            tools: this.getToolSchemas().map(schema => ({
              type: 'function' as const,
              function: {
                name: schema.name,
                description: schema.description,
                parameters: schema.parameters,
              },
            })),
            tool_choice: 'auto',
          });

          const message = response.choices[0].message;
          
          if (message.tool_calls && message.tool_calls.length > 0) {
            // Add the assistant's message with tool calls
            this.messages.push({
              role: 'assistant',
              content: message.content || undefined,
              tool_calls: message.tool_calls,
            } as Message);

            // Process each tool call
            for (const toolCall of message.tool_calls) {
              const toolOutput = await this.executeToolCall(toolCall);
              
              this.messages.push({
                role: 'tool',
                content: toolOutput,
                tool_call_id: toolCall.id,
              });
            }
          } else {
            // No tool calls, display response and continue
            if (message.content) {
              console.log(message.content);
              this.messages.push({
                role: 'assistant',
                content: message.content,
              });
            }
            break;
          }
        } catch (error) {
          console.error('Error:', error);
          break;
        }
      }
    }

    this.rl.close();
  }
}