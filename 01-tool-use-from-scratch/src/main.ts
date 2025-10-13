// Run "npm install" to install the required packages
import { config } from 'dotenv';
import OpenAI from 'openai';
import * as readline from 'readline';

// Load environment variables
config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Helper function to get completion from OpenAI.
 */
async function getCompletion(prompt: string): Promise<string> {
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [{ role: 'user', content: prompt }],
    });

    return response.choices[0]?.message?.content || 'No response received';
  } catch (error) {
    return `Sorry, I encountered an error: ${error}`;
  }
}

/**
 * Get the current temperature for a given city.
 */
export function getTemperature(city: string): number {
  console.log('Fetching temperature for:', city);
  return 20.0;
}

/**
 * Create the initial prompt with tool instructions.
 */
export function createInitialPrompt(userInput: string): string {
  return `You are a helpful assistant. Answer the user's question in a friendly way.

You can use this tool if needed:
- get_temperature(city: str) -> float: Get the current temperature for a given city.

If you want to use the tool, output: get_temperature: [city name]
Otherwise, answer the question directly.

User question: ${userInput}`;
}

/**
 * Create prompt with tool results.
 */
export function createToolResponsePrompt(userInput: string, city: string, temperature: number): string {
  return `You are a helpful assistant. Answer the user's question using the provided information.

User question: ${userInput}

You used get_temperature for "${city}" and got: ${temperature}°C

Provide a helpful response using this temperature data.`;
}

/**
 * Get user input from command line
 */
function getUserInput(question: string): Promise<string> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
}

/**
 * Main function
 */
async function main(): Promise<void> {
  console.log('Welcome! Ask me about the weather or anything else. Press Ctrl+C to exit.\n');
  
  while (true) {
    try {
      const userInput = await getUserInput('Your question: ');
      
      // Check for exit commands
      if (userInput.toLowerCase().trim() === 'exit' || userInput.toLowerCase().trim() === 'quit') {
        console.log('Goodbye!');
        break;
      }

      // Get initial response
      const initialPrompt = createInitialPrompt(userInput);
      let reply = await getCompletion(initialPrompt);

      // Check if tool use is requested
      if (reply.startsWith('get_temperature:')) {
        const city = reply.split(':', 2)[1]?.trim();
        if (city) {
          const temperature = getTemperature(city);

          // Get final response with tool results
          const toolPrompt = createToolResponsePrompt(userInput, city, temperature);
          reply = await getCompletion(toolPrompt);
        }
      }

      console.log('\n' + reply + '\n');
    } catch (error) {
      if (error instanceof Error && error.name === 'SIGINT') {
        console.log('\nGoodbye!');
        break;
      } else {
        console.log(`An error occurred: ${error}\n`);
      }
    }
  }
}

// Handle Ctrl+C gracefully
process.on('SIGINT', () => {
  console.log('\nGoodbye!');
  process.exit(0);
});

// Run the main function only if this file is executed directly
if (require.main === module) {
  main().catch(console.error);
}