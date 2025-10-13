import * as dotenv from 'dotenv';
import { CustomerServiceAgent } from './customer-service-agent';
import { createDbAndTables } from './database';

// Load environment variables
dotenv.config();

async function main(): Promise<void> {
  try {
    // Initialize database
    await createDbAndTables();
    console.log('Database initialized successfully.');

    // Create and run the customer service agent
    const agent = new CustomerServiceAgent();
    await agent.run();
  } catch (error) {
    console.error('Error running the application:', error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}