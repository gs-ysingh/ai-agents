# Key Differences: Python vs Node.js/TypeScript

## Original Python Code Structure

```python
# Python imports
import json
from dotenv import load_dotenv
from openai import OpenAI

# Simple function definition
def get_temperature(city: str) -> float:
    return 20.0

# Dictionary-based function registry
available_functions = {"get_temperature": get_temperature}

# Synchronous main loop with input()
def main():
    while True:
        user_input = input("Your question: ")
        # ... rest of the logic
```

## Converted Node.js/TypeScript Code Structure

```typescript
// TypeScript imports
import * as readline from 'readline';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Typed function definition
function getTemperature(city: string): number {
  return 20.0;
}

// Typed function registry
const availableFunctions: Record<string, Function> = {
  get_temperature: getTemperature,
};

// Async main function with readline interface
async function main(): Promise<void> {
  const rl = createReadlineInterface();
  
  const askQuestion = (): Promise<string> => {
    return new Promise((resolve) => {
      rl.question('Your question: ', (answer: string) => {
        resolve(answer);
      });
    });
  };
  
  while (true) {
    const userInput = await askQuestion();
    // ... rest of the logic
  }
}
```

## Key Conversion Changes

### 1. **Import System**
- **Python**: `from openai import OpenAI`
- **TypeScript**: `import OpenAI from 'openai';`

### 2. **User Input Handling**
- **Python**: `input()` - synchronous, blocks execution
- **TypeScript**: `readline.question()` - asynchronous, promise-based

### 3. **Type Safety**
- **Python**: Optional type hints (`city: str -> float`)
- **TypeScript**: Strong typing (`city: string): number`)

### 4. **Async Handling**
- **Python**: Synchronous API calls
- **TypeScript**: Promise-based with async/await

### 5. **Function Registry**
- **Python**: `available_functions = {"get_temperature": get_temperature}`
- **TypeScript**: `const availableFunctions: Record<string, Function> = {}`

### 6. **Error Handling**
- **Python**: Try/except blocks
- **TypeScript**: Try/catch with typed errors

### 7. **Tool Definition Structure**
- Both use similar OpenAI tool definition format
- TypeScript has stronger typing for the tool structure

### 8. **Environment Variables**
- **Python**: `load_dotenv()` 
- **TypeScript**: `dotenv.config()`

### 9. **Package Management**
- **Python**: `uv` with `pyproject.toml`
- **Node.js**: `npm` with `package.json`

### 10. **Build Process**
- **Python**: Direct execution
- **TypeScript**: Compilation step (`tsc`) then execution