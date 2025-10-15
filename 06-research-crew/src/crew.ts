import fs from 'fs';
import path from 'path';
import { ConfigLoader } from './config-loader';
import { LLMClient } from './llm-client';
import { BraveSearchTool } from './tools/brave-search-tool';
import { 
  Agent, 
  Task, 
  CrewInputs, 
  CrewResult, 
  ProcessType, 
  AgentConfig,
  TaskConfig 
} from './types';

export class ResearchCrew {
  private configLoader: ConfigLoader;
  private llmClient: LLMClient;
  private agents: Agent[] = [];
  private tasks: Task[] = [];

  constructor() {
    this.configLoader = new ConfigLoader();
    this.llmClient = new LLMClient();
  }

  private createAgent(id: string, config: AgentConfig, tools: any[] = []): Agent {
    return {
      id,
      role: config.role,
      goal: config.goal,
      backstory: config.backstory,
      verbose: true,
      tools
    };
  }

  private createTask(id: string, config: TaskConfig, agent: Agent, outputFile?: string): Task {
    return {
      id,
      description: config.description,
      expected_output: config.expected_output,
      agent,
      output_file: outputFile
    };
  }

  private async executeAgent(agent: Agent, taskDescription: string, context: string = ''): Promise<string> {
    const systemPrompt = `You are a ${agent.role}.
    
Goal: ${agent.goal}

Backstory: ${agent.backstory}

You should act according to your role and use the available information to complete the task.
Be thorough, professional, and follow the expected output format specified in the task.`;

    let prompt = taskDescription;
    if (context) {
      prompt = `${taskDescription}\n\nContext from previous tasks:\n${context}`;
    }

    // If the agent has search tools, simulate using them
    if (agent.tools.length > 0) {
      const searchTool = agent.tools.find(tool => tool.name.includes('Search'));
      if (searchTool) {
        // Extract topic from task description for search
        const topicMatch = taskDescription.match(/about\s+([^\n.]+)/);
        const searchQuery = topicMatch ? topicMatch[1].trim() : 'research topic';
        
        console.log(`🔍 ${agent.role} is searching for: ${searchQuery}`);
        const searchResults = await searchTool.execute(searchQuery);
        prompt += `\n\nSearch Results:\n${searchResults}`;
      }
    }

    console.log(`🤖 ${agent.role} is working on the task...`);
    return await this.llmClient.generateResponse(prompt, systemPrompt);
  }

  async kickoff(inputs: CrewInputs): Promise<CrewResult> {
    try {
      console.log('🚀 Starting Research Crew...');
      console.log(`📋 Topic: ${inputs.topic}`);
      console.log(`📅 Year: ${inputs.current_year}`);
      
      // Load and interpolate configurations
      const agentsConfig = this.configLoader.interpolateConfig(
        this.configLoader.loadAgentsConfig(), 
        inputs as Record<string, string>
      );
      const tasksConfig = this.configLoader.interpolateConfig(
        this.configLoader.loadTasksConfig(), 
        inputs as Record<string, string>
      );

      // Create agents
      const researcher = this.createAgent(
        'researcher',
        agentsConfig.researcher,
        [new BraveSearchTool()]
      );

      const reportingAnalyst = this.createAgent(
        'reporting_analyst',
        agentsConfig.reporting_analyst
      );

      // Create tasks
      const researchTask = this.createTask(
        'research_task',
        tasksConfig.research_task,
        researcher
      );

      const reportingTask = this.createTask(
        'reporting_task',
        tasksConfig.reporting_task,
        reportingAnalyst,
        'report.md'
      );

      // Execute tasks sequentially
      console.log('\n📊 Executing Research Task...');
      const researchResults = await this.executeAgent(
        researchTask.agent,
        researchTask.description
      );

      console.log('\n📝 Executing Reporting Task...');
      const reportResults = await this.executeAgent(
        reportingTask.agent,
        reportingTask.description,
        researchResults
      );

      // Save report if output file is specified
      if (reportingTask.output_file) {
        const outputPath = path.join(process.cwd(), reportingTask.output_file);
        fs.writeFileSync(outputPath, reportResults, 'utf8');
        console.log(`\n💾 Report saved to: ${outputPath}`);
      }

      console.log('\n✅ Crew execution completed successfully!');
      
      return {
        success: true,
        output: reportResults
      };

    } catch (error) {
      console.error('❌ Error during crew execution:', error);
      return {
        success: false,
        output: '',
        error: error instanceof Error ? error.message : 'Unknown error'
      };
    }
  }

  async train(nIterations: number, filename: string, inputs: CrewInputs): Promise<void> {
    console.log(`🎓 Training crew for ${nIterations} iterations...`);
    console.log(`📄 Results will be saved to: ${filename}`);
    
    const results = [];
    
    for (let i = 1; i <= nIterations; i++) {
      console.log(`\n--- Training Iteration ${i}/${nIterations} ---`);
      const result = await this.kickoff(inputs);
      results.push({
        iteration: i,
        success: result.success,
        output: result.output,
        error: result.error
      });
    }

    // Save training results
    const trainingData = {
      iterations: nIterations,
      results,
      timestamp: new Date().toISOString()
    };

    fs.writeFileSync(filename, JSON.stringify(trainingData, null, 2), 'utf8');
    console.log(`\n✅ Training completed. Results saved to: ${filename}`);
  }

  async replay(taskId: string): Promise<void> {
    console.log(`🔄 Replaying task: ${taskId}`);
    // In a real implementation, you would load previous execution data
    // and replay from the specified task
    console.log('⚠️  Replay functionality would load previous execution data');
    console.log('   and continue from the specified task ID.');
  }

  async test(nIterations: number, evalLlm: string, inputs: CrewInputs): Promise<void> {
    console.log(`🧪 Testing crew for ${nIterations} iterations...`);
    console.log(`🤖 Using evaluation LLM: ${evalLlm}`);
    
    for (let i = 1; i <= nIterations; i++) {
      console.log(`\n--- Test Iteration ${i}/${nIterations} ---`);
      const result = await this.kickoff(inputs);
      
      // In a real implementation, you would use the evalLlm to evaluate the results
      console.log(`Test ${i} ${result.success ? '✅ PASSED' : '❌ FAILED'}`);
    }
  }
}