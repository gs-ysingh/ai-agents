# AI Agents - TypeScript Version

A TypeScript/Node.js implementation of a customer service agent with tool support, converted from the Python version.

## Features

- **Customer Identity Verification**: Verify customers using name and PIN
- **Order Management**: Retrieve customer order history  
- **Refund Processing**: Check eligibility and issue refunds
- **Feedback Collection**: Allow customers to share feedback
- **OpenAI Integration**: Uses OpenAI's GPT models for conversational AI

## Prerequisites

- Node.js 16 or higher
- npm or yarn package manager
- OpenAI API key

## Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your environment variables:
```bash
cp .env.example .env
# Edit .env and add your OPENAI_API_KEY
```

## Usage

### Development Mode

Run with TypeScript directly:
```bash
npm run dev
```

### Production Mode

Build and run:
```bash
npm run build
npm start
```

## Project Structure

```
src/
├── main.ts                    # Main entry point
├── agent.ts                   # Base Agent class
├── customer-service-agent.ts  # CustomerServiceAgent implementation
├── tools.ts                   # All tool implementations
└── database.ts               # Database setup and utilities
```

## Tools Available

- `verify_customer`: Verify customer identity with name and PIN
- `get_orders`: Retrieve order history for verified customers
- `check_refund_eligibility`: Check if an order qualifies for refund
- `issue_refund`: Process refund for eligible orders
- `share_feedback`: Allow customers to provide feedback

## Database

The application uses SQLite with sample data:
- **Customers**: John Doe (PIN: 1234), Jane Smith (PIN: 5678)  
- **Orders**: Sample orders with different dates for refund eligibility testing

## Environment Variables

- `OPENAI_API_KEY`: Your OpenAI API key (required)

## Differences from Python Version

- Uses async/await for database operations
- Proper TypeScript typing throughout
- Modern ES6+ syntax and imports
- Updated OpenAI client usage for newer API versions

## Scripts

- `npm run build`: Compile TypeScript to JavaScript
- `npm run dev`: Run development server with hot reload
- `npm start`: Run compiled production version
- `npm run clean`: Remove compiled output