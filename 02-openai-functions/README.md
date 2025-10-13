# OpenAI Functions Agent - Node.js/TypeScript

An AI agent that demonstrates how to use OpenAI's function calling capabilities to create an interactive chatbot with external tool integration, built with Node.js and TypeScript.

## Overview

This is a Node.js/TypeScript version of the OpenAI Functions Agent that showcases a simple AI agent built with OpenAI's GPT-4 model that can call external functions during conversation. The agent includes a temperature checking tool as an example of function calling, demonstrating how AI models can interact with external APIs and services.

## Features

- **Interactive Chat Interface**: Command-line based conversation with the AI agent
- **Function Calling**: Integration with OpenAI's function calling API
- **Tool Integration**: Example temperature checking function
- **Error Handling**: Robust error handling for tool execution
- **Extensible Design**: Easy to add new tools and functions
- **TypeScript**: Full type safety and modern JavaScript features

## Requirements

- Node.js 18+ 
- npm or yarn
- OpenAI API key

## Setup

1. **Navigate to the project directory**:

   ```bash
   cd 02-openai-functions-nodejs
   ```

2. **Install dependencies**:

   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Update the `.env` file and add your OpenAI API key:

   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   ```

## Usage

### Development mode (with TypeScript)

```bash
npm run dev
```

### Build and run production

```bash
npm run build
npm start
```

## Project Structure

```
├── src/
│   └── main.ts          # Main application file
├── dist/                # Compiled JavaScript output
├── package.json         # Node.js dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── .env                 # Environment variables
├── .gitignore          # Git ignore rules
└── README.md           # This file
```

## Available Scripts

- `npm run dev` - Run in development mode with ts-node
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Run the compiled JavaScript
- `npm run clean` - Remove the dist directory

## Adding New Tools

To add new tools/functions:

1. Define your function in the `availableFunctions` object
2. Add the corresponding tool definition to the `tools` array
3. The `executeToolCall` function will automatically handle the new tool

Example:

```typescript
// Add your function
function getCurrentTime(): string {
  return new Date().toISOString();
}

// Register it
const availableFunctions: Record<string, Function> = {
  get_temperature: getTemperature,
  get_current_time: getCurrentTime, // Add here
};

// Define the tool
const tools: OpenAI.Chat.Completions.ChatCompletionTool[] = [
  // ... existing tools
  {
    type: 'function',
    function: {
      name: 'get_current_time',
      description: 'Get the current date and time.',
      parameters: {
        type: 'object',
        properties: {},
        additionalProperties: false,
        required: [],
      },
    },
  },
];
```

## Converting from Python

This is a direct port of the Python version with the following key differences:

- Uses Node.js built-in `readline` for user input instead of Python's `input()`
- Uses the `openai` npm package instead of the Python `openai` package
- Uses TypeScript for type safety
- Uses `dotenv` for environment variable loading
- Async/await pattern for handling OpenAI API calls
- Uses npm for dependency management instead of uv

## License

ISC