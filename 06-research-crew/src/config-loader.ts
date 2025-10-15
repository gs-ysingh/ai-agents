import fs from 'fs';
import path from 'path';
import yaml from 'js-yaml';
import { AgentsConfig, TasksConfig } from './types';

export class ConfigLoader {
  private configDir: string;

  constructor(configDir: string = path.join(process.cwd(), 'src', 'config')) {
    this.configDir = configDir;
  }

  loadAgentsConfig(): AgentsConfig {
    const agentsPath = path.join(this.configDir, 'agents.yaml');
    const fileContent = fs.readFileSync(agentsPath, 'utf8');
    return yaml.load(fileContent) as AgentsConfig;
  }

  loadTasksConfig(): TasksConfig {
    const tasksPath = path.join(this.configDir, 'tasks.yaml');
    const fileContent = fs.readFileSync(tasksPath, 'utf8');
    return yaml.load(fileContent) as TasksConfig;
  }

  interpolateConfig(config: any, inputs: Record<string, string>): any {
    const configStr = JSON.stringify(config);
    let interpolated = configStr;
    
    for (const [key, value] of Object.entries(inputs)) {
      const regex = new RegExp(`\\{${key}\\}`, 'g');
      interpolated = interpolated.replace(regex, value);
    }
    
    return JSON.parse(interpolated);
  }
}