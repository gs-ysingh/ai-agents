import OpenAI from 'openai';
import { Tool, ToolSchema } from './tools';

export interface Message {
  role: string;
  content?: string;
  type?: string;
  name?: string;
  arguments?: string;
  call_id?: string;
  output?: string;
  tool_calls?: any[];
  tool_call_id?: string;
}

/**
 * The base class for an agent that can interact with the OpenAI API.
 */
export abstract class Agent {
  protected client: OpenAI;
  protected model: string;
  protected messages: Message[];
  protected tools: Map<string, Tool>;

  constructor(model: string = 'gpt-4o') {
    this.client = new OpenAI();
    this.model = model;
    this.messages = [];
    this.tools = new Map<string, Tool>();
  }

  /**
   * Registers a tool with the agent.
   */
  registerTool(tool: Tool): void {
    this.tools.set(tool.name, tool);
  }

  /**
   * Returns the list of tool schemas.
   */
  protected getToolSchemas(): ToolSchema[] {
    return Array.from(this.tools.values()).map(tool => tool.getSchema());
  }

  /**
   * Executes a tool call and returns the output.
   */
  async executeToolCall(toolCall: any): Promise<string> {
    const fnName = toolCall.function.name;
    const fnArgs = toolCall.function.arguments;

    if (this.tools.has(fnName)) {
      const tool = this.tools.get(fnName)!;
      try {
        console.log(`Calling ${fnName} with arguments: ${fnArgs}`);
        // The return value of the function is converted to a string to be compatible with the API.
        return await tool.execute(fnArgs);
      } catch (error) {
        return `Error calling ${fnName}: ${error}`;
      }
    }

    return `Unknown tool: ${fnName}`;
  }

  /**
   * Runs the agent. This method should be implemented by subclasses.
   */
  abstract run(): Promise<void>;
}