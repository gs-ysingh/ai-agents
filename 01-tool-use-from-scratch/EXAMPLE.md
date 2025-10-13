# Example Usage

Here's how the converted Node.js/TypeScript version works:

## Before Running
Make sure you have your OpenAI API key in the `.env` file:
```
OPENAI_API_KEY=sk-your-actual-openai-api-key-here
```

## Running the Application

### Option 1: Development mode (runs TypeScript directly)
```bash
npm run dev
```

### Option 2: Production mode (compile then run)
```bash
npm run build
npm start
```

## Example Interaction

```
$ npm run dev
Your question: What's the weather like in Paris?
Fetching temperature for: Paris
The current temperature in Paris is 20°C. It's a pleasant day with moderate temperatures!
```

## Key Features Converted from Python

✅ **OpenAI Integration** - Uses the same GPT-4o model  
✅ **Environment Variables** - Loads OPENAI_API_KEY from .env  
✅ **Tool Use Pattern** - Same logic for detecting and using tools  
✅ **Error Handling** - Graceful error handling and Ctrl+C support  
✅ **Command Line Interface** - Interactive prompt for user input  
✅ **Type Safety** - Added TypeScript types for better development experience  

## File Structure Comparison

| Python Version | Node.js/TypeScript Version |
|---|---|
| `main.py` | `src/main.ts` |
| `pyproject.toml` | `package.json` |
| `.env` | `.env` (same) |
| N/A | `tsconfig.json` |
| N/A | `dist/` (compiled output) |