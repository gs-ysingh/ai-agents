# AI Agents Tool Use - Node.js TypeScript Version

This is the Node.js/TypeScript version of the AI agents tool use example.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set up your environment:
   - Copy `.env` and add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_openai_api_key_here
     ```

## Running the Application

### Development (with TypeScript directly):
```bash
npm run dev
```

### Production (compile and run):
```bash
npm run build
npm start
```

## Project Structure

- `src/main.ts` - Main application file
- `package.json` - Node.js dependencies and scripts
- `tsconfig.json` - TypeScript configuration
- `.env` - Environment variables (add your OpenAI API key here)

## How main.ts Works

The `src/main.ts` file implements a basic AI agent with tool use capabilities. Here's a detailed breakdown:

### Core Components

#### 1. **Environment Setup & OpenAI Client**
```typescript
import { config } from 'dotenv';
import OpenAI from 'openai';

config(); // Load environment variables from .env

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
```
- Loads environment variables using `dotenv`
- Initializes OpenAI client with API key from environment

#### 2. **OpenAI Communication Function**
```typescript
async function getCompletion(prompt: string): Promise<string>
```
- **Purpose**: Sends prompts to OpenAI's GPT-4o model and returns responses
- **Features**: 
  - Async/await pattern for handling API calls
  - Error handling with try/catch
  - Returns fallback message if no response received

#### 3. **Tool Function**
```typescript
export function getTemperature(city: string): number
```
- **Purpose**: Simulates a weather API call (returns mock temperature of 20.0°C)
- **Real-world usage**: This would connect to actual weather APIs
- **Exported**: Available for testing and external use

#### 4. **Prompt Engineering Functions**

**Initial Prompt Creator:**
```typescript
export function createInitialPrompt(userInput: string): string
```
- Creates a system prompt that instructs the AI about available tools
- Tells the AI to output `get_temperature: [city name]` if it wants to use the tool
- Provides clear instructions for tool usage patterns

**Tool Response Prompt Creator:**
```typescript
export function createToolResponsePrompt(userInput, city, temperature): string
```
- Creates a follow-up prompt that includes tool results
- Provides context about what tool was used and what data was retrieved
- Instructs the AI to provide a final response using the tool data

#### 5. **User Input Handler**
```typescript
function getUserInput(question: string): Promise<string>
```
- **Purpose**: Handles command-line input using Node.js `readline` module
- **Features**:
  - Promise-based for async/await compatibility
  - Properly closes readline interface after input
  - Cross-platform terminal input handling

#### 6. **Main Application Flow**
```typescript
async function main(): Promise<void>
```

**Step-by-step execution:**

1. **Get User Input**: Prompts user for a question
2. **Initial AI Call**: Sends user question with tool instructions to AI
3. **Tool Detection**: Checks if AI response starts with `get_temperature:`
4. **Tool Execution**: If tool requested:
   - Parses city name from AI response
   - Calls `getTemperature()` function
   - Creates new prompt with tool results
   - Sends follow-up request to AI
5. **Final Response**: Displays AI's final answer to user

### Error Handling & Process Management

#### Graceful Shutdown
```typescript
process.on('SIGINT', () => {
  console.log('\nGoodbye!');
  process.exit(0);
});
```
- Handles Ctrl+C interruption gracefully
- Displays goodbye message before exiting

#### Error Boundaries
- Try/catch blocks around main execution
- OpenAI API error handling
- Fallback messages for failed operations

### Key Design Patterns

1. **Separation of Concerns**: Each function has a single responsibility
2. **Async/Await**: Modern JavaScript patterns for handling asynchronous operations
3. **Type Safety**: TypeScript provides compile-time type checking
4. **Modularity**: Functions are exported for testing and reuse
5. **Environment-based Configuration**: API keys stored securely in environment variables

### Tool Use Pattern

The application implements a simple but effective tool use pattern:
- **Tool Declaration**: AI is told about available tools in system prompt
- **Tool Invocation**: AI outputs specific format when it wants to use a tool
- **Tool Execution**: Application parses AI output and executes the requested tool
- **Result Integration**: Tool results are fed back to AI for final response generation

This pattern can be extended to support multiple tools, more complex parsing, and sophisticated tool chaining.

## Example Usage

```
Your question: What's the weather like in Paris?
Fetching temperature for: Paris
The current temperature in Paris is 20°C. It's a pleasant day with moderate temperatures!
```

## Key Differences from Python Version

- Uses `readline` module for command-line input instead of Python's `input()`
- Async/await pattern for OpenAI API calls
- TypeScript type annotations for better type safety
- npm/Node.js package management instead of Python's uv/pip
- Graceful SIGINT handling for Ctrl+C interruption