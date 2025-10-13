# Multi-Tool Versatile AI Agent - TypeScript Version

This is a Node.js TypeScript conversion of the Python multi-tool versatile AI agent. This customer service chatbot can handle multiple tasks including customer verification, order management, refund processing, and feedback collection.

## Features

- **Customer Identity Verification**: Verify customers using name and PIN
- **Order Management**: Retrieve customer order history
- **Refund Processing**: Check eligibility and issue refunds
- **Feedback Collection**: Allow customers to provide feedback
- **Multi-tool Support**: Handle multiple function calls in conversation flow

## Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- OpenAI API key

## Installation

1. Clone or navigate to this directory
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your OpenAI API key in the `.env` file:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   ```

## Usage

### Development Mode
```bash
npm run dev
```

### Production Mode
```bash
npm run build
npm start
```

### Setup Database
```bash
npm run setup-db
```

## Project Structure

```
src/
├── main.ts          # Main application with AI agent logic
├── database.ts      # SQLite database setup and utilities
├── types.ts         # TypeScript type definitions (if needed)
package.json         # Node.js dependencies and scripts
tsconfig.json        # TypeScript configuration
.env                 # Environment variables (not committed)
```

## Key Differences from Python Version

1. **Async/Await**: All database operations use promises instead of synchronous calls
2. **Type Safety**: Full TypeScript typing for better development experience
3. **Modern ES6+**: Uses modern JavaScript/TypeScript features
4. **Promise-based**: All operations are promise-based for better error handling
5. **Structured Error Handling**: Improved error handling with proper typing

## Sample Interaction

```
Welcome to the customer service chatbot! How can we help you today? Type 'exit' to end.
Your input: Hi, I'm John Doe and my PIN is 1234. I want to check my orders.
[Agent verifies identity and retrieves orders]
Your input: I want to return my laptop order
[Agent checks refund eligibility and processes if eligible]
Your input: exit
```

## Database Schema

The application uses SQLite with the following tables:

### customers
- id (INTEGER PRIMARY KEY)
- first_name (TEXT)
- last_name (TEXT)  
- pin (TEXT)

### orders
- id (INTEGER PRIMARY KEY)
- customer_id (INTEGER, FOREIGN KEY)
- date (TEXT, ISO format)
- product_name (TEXT)
- amount (REAL)

## Available Tools/Functions

1. **verify_customer**: Verify customer identity with name and PIN
2. **get_orders**: Retrieve order history for verified customers
3. **check_refund_eligibility**: Check if order is eligible for refund (30-day policy)
4. **issue_refund**: Process refund for eligible orders
5. **share_feedback**: Collect customer feedback

## Security Features

- Customer identity verification required before accessing sensitive data
- No information exposure to unverified customers
- Confirmation required for key actions
- Bounded conversation loops to prevent infinite processing