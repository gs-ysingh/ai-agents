import { BaseTool } from '../types';

export interface CustomToolInput {
  argument: string;
}

export class CustomTool implements BaseTool {
  name = 'Custom Tool';
  description = 'A custom tool for demonstration purposes';

  async execute(input: CustomToolInput): Promise<string> {
    if (!input || !input.argument) {
      throw new Error('Argument is required for CustomTool');
    }

    // Implementation goes here
    return `Custom tool executed with argument: ${input.argument}. This is an example of a tool output.`;
  }
}