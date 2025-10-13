import * as sqlite3 from 'sqlite3';
import { getDatabase, DB_FILE } from './database';

export interface ToolParameter {
  type: string;
  description: string;
}

export interface ToolParameters {
  [key: string]: ToolParameter;
}

export interface ToolSchema {
  type: string;
  name: string;
  description: string;
  parameters: {
    type: string;
    properties: ToolParameters;
    additionalProperties: boolean;
    required: string[];
  };
}

/**
 * The base class for a tool that can be used by an agent.
 */
export abstract class Tool {
  public name: string;
  public description: string;
  public parameters: ToolParameters;

  constructor(name: string, description: string, parameters: ToolParameters) {
    this.name = name;
    this.description = description;
    this.parameters = parameters;
  }

  /**
   * Returns the schema for the tool.
   */
  getSchema(): ToolSchema {
    return {
      type: 'function',
      name: this.name,
      description: this.description,
      parameters: {
        type: 'object',
        properties: this.parameters,
        additionalProperties: false,
        required: Object.keys(this.parameters),
      },
    };
  }

  /**
   * Executes the tool's logic. This method must be implemented by subclasses.
   */
  abstract execute(args: string): Promise<string>;
}

export class VerifyCustomerTool extends Tool {
  constructor() {
    super(
      'verify_customer',
      "Verifies a customer's identity using their full name and PIN.",
      {
        name: {
          type: 'string',
          description: "The customer's full name, e.g., 'John Doe'.",
        },
        pin: {
          type: 'string',
          description: "The customer's PIN.",
        },
      }
    );
  }

  async execute(argumentsStr: string): Promise<string> {
    try {
      const args = JSON.parse(argumentsStr);
      
      return new Promise((resolve) => {
        const db = getDatabase();
        const [firstName, lastName] = args.name.toLowerCase().split(' ');
        
        db.get(
          'SELECT id FROM customers WHERE LOWER(first_name) = ? AND LOWER(last_name) = ? AND pin = ?',
          [firstName, lastName, args.pin],
          (err: any, row: any) => {
            if (err) {
              resolve(`Error in ${this.name}: ${err}`);
              return;
            }
            
            db.close();
            if (row) {
              resolve(String(row.id));
            } else {
              resolve('-1');
            }
          }
        );
      });
    } catch (error) {
      return `Error in ${this.name}: ${error}`;
    }
  }
}

export class GetOrdersTool extends Tool {
  constructor() {
    super(
      'get_orders',
      'Retrieves the order history for a verified customer.',
      {
        customer_id: {
          type: 'integer',
          description: "The customer's unique ID.",
        },
      }
    );
  }

  async execute(argumentsStr: string): Promise<string> {
    try {
      const args = JSON.parse(argumentsStr);
      
      return new Promise((resolve) => {
        const db = getDatabase();
        
        db.all(
          'SELECT * FROM orders WHERE customer_id = ?',
          [args.customer_id],
          (err: any, rows: any[]) => {
            if (err) {
              resolve(`Error in ${this.name}: ${err}`);
              return;
            }
            
            db.close();
            resolve(JSON.stringify(rows));
          }
        );
      });
    } catch (error) {
      return `Error in ${this.name}: ${error}`;
    }
  }
}

export class CheckRefundEligibilityTool extends Tool {
  constructor() {
    super(
      'check_refund_eligibility',
      'Checks if an order is eligible for a refund based on the order date.',
      {
        customer_id: {
          type: 'integer',
          description: "The customer's unique ID.",
        },
        order_id: {
          type: 'integer',
          description: 'The unique ID of the order.',
        },
      }
    );
  }

  async execute(argumentsStr: string): Promise<string> {
    try {
      const args = JSON.parse(argumentsStr);
      
      return new Promise((resolve) => {
        const db = getDatabase();
        
        db.get(
          'SELECT date FROM orders WHERE id = ? AND customer_id = ?',
          [args.order_id, args.customer_id],
          (err: any, row: any) => {
            if (err) {
              resolve(`Error in ${this.name}: ${err}`);
              return;
            }
            
            db.close();
            if (!row) {
              resolve('false');
              return;
            }
            
            const orderDate = new Date(row.date);
            const daysSinceOrder = Math.floor((Date.now() - orderDate.getTime()) / (1000 * 60 * 60 * 24));
            resolve(String(daysSinceOrder <= 30));
          }
        );
      });
    } catch (error) {
      return `Error in ${this.name}: ${error}`;
    }
  }
}

export class IssueRefundTool extends Tool {
  constructor() {
    super(
      'issue_refund',
      'Issues a refund for an order.',
      {
        customer_id: {
          type: 'integer',
          description: "The customer's unique ID.",
        },
        order_id: {
          type: 'integer',
          description: 'The unique ID of the order.',
        },
      }
    );
  }

  async execute(argumentsStr: string): Promise<string> {
    try {
      const args = JSON.parse(argumentsStr);
      // In reality, this would be stored in some database
      console.log(`Refund issued for order ${args.order_id} for customer ${args.customer_id}`);
      return 'true';
    } catch (error) {
      return `Error in ${this.name}: ${error}`;
    }
  }
}

export class ShareFeedbackTool extends Tool {
  constructor() {
    super(
      'share_feedback',
      'Allows a customer to provide feedback about their experience.',
      {
        customer_id: {
          type: 'integer',
          description: "The customer's unique ID.",
        },
        feedback: {
          type: 'string',
          description: 'The feedback text from the customer.',
        },
      }
    );
  }

  async execute(argumentsStr: string): Promise<string> {
    try {
      const args = JSON.parse(argumentsStr);
      // In reality, this would be stored in some database
      console.log(`Feedback received from customer ${args.customer_id}: ${args.feedback}`);
      return 'Thank you for your feedback!';
    } catch (error) {
      return `Error in ${this.name}: ${error}`;
    }
  }
}