export interface AgentConfig {
  role: string;
  goal: string;
  backstory: string;
}

export interface TaskConfig {
  description: string;
  expected_output: string;
  agent: string;
}

export interface AgentsConfig {
  researcher: AgentConfig;
  reporting_analyst: AgentConfig;
}

export interface TasksConfig {
  research_task: TaskConfig;
  reporting_task: TaskConfig;
}

export interface Agent {
  id: string;
  role: string;
  goal: string;
  backstory: string;
  verbose: boolean;
  tools: BaseTool[];
}

export interface Task {
  id: string;
  description: string;
  expected_output: string;
  agent: Agent;
  output_file?: string;
}

export interface CrewInputs extends Record<string, string> {
  topic: string;
  current_year: string;
}

export enum ProcessType {
  Sequential = 'sequential',
  Hierarchical = 'hierarchical'
}

export interface CrewResult {
  success: boolean;
  output: string;
  error?: string;
}

export interface BaseTool {
  name: string;
  description: string;
  execute(input: any): Promise<string>;
}

export interface SearchTool extends BaseTool {
  search(query: string): Promise<string>;
}