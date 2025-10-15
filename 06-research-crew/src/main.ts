#!/usr/bin/env node

import * as readline from 'readline';
import { ResearchCrew } from './crew';
import { CrewInputs } from './types';

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

function question(prompt: string): Promise<string> {
  return new Promise((resolve) => {
    rl.question(prompt, resolve);
  });
}

async function run(): Promise<void> {
  console.log('🔬 Research Crew - TypeScript Edition');
  console.log('=====================================\n');
  
  try {
    const researchTopic = await question('Enter the research topic: ');
    
    const inputs: CrewInputs = {
      topic: researchTopic,
      current_year: new Date().getFullYear().toString()
    };

    const crew = new ResearchCrew();
    const result = await crew.kickoff(inputs);

    if (result.success) {
      console.log('\n📊 Final Report:');
      console.log('================');
      console.log(result.output);
    } else {
      console.error('❌ Crew execution failed:', result.error);
    }
  } catch (error) {
    console.error('❌ An error occurred:', error);
  } finally {
    rl.close();
  }
}

async function train(): Promise<void> {
  const nIterations = parseInt(process.argv[3]) || 3;
  const filename = process.argv[4] || 'training_results.json';
  
  const inputs: CrewInputs = {
    topic: 'AI LLMs',
    current_year: new Date().getFullYear().toString()
  };

  const crew = new ResearchCrew();
  await crew.train(nIterations, filename, inputs);
  process.exit(0);
}

async function replay(): Promise<void> {
  const taskId = process.argv[3];
  if (!taskId) {
    console.error('❌ Please provide a task ID to replay');
    process.exit(1);
  }

  const crew = new ResearchCrew();
  await crew.replay(taskId);
  process.exit(0);
}

async function test(): Promise<void> {
  const nIterations = parseInt(process.argv[3]) || 3;
  const evalLlm = process.argv[4] || 'gpt-4';
  
  const inputs: CrewInputs = {
    topic: 'AI LLMs',
    current_year: new Date().getFullYear().toString()
  };

  const crew = new ResearchCrew();
  await crew.test(nIterations, evalLlm, inputs);
  process.exit(0);
}

async function main(): Promise<void> {
  const command = process.argv[2];

  switch (command) {
    case 'train':
      await train();
      break;
    case 'replay':
      await replay();
      break;
    case 'test':
      await test();
      break;
    default:
      await run();
      break;
  }
}

if (require.main === module) {
  main().catch(console.error);
}

export { main, run, train, replay, test };