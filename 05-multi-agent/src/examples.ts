import { ResearchPlannerAgent, WebSearchAgent, SummaryReportAgent } from './agents';

/**
 * Example demonstrating how to use individual agents
 */
async function exampleUsage(): Promise<void> {
  console.log("=== Agent Usage Examples ===\n");

  // Example 1: Using Research Planner Agent with predefined task
  console.log("Example 1: Research Planner Agent");
  console.log("--------------------------------");
  
  const planner = new ResearchPlannerAgent();
  const researchTask = "Analyze the impact of artificial intelligence on healthcare diagnostics";
  
  console.log(`Research Task: ${researchTask}`);
  const plan = await planner.run(researchTask);
  console.log("\nGenerated Plan:");
  console.log(plan);
  
  console.log("\n" + "=".repeat(50) + "\n");

  // Example 2: Using Web Search Agent (if API key is available)
  if (process.env.BRAVE_API_KEY) {
    console.log("Example 2: Web Search Agent");
    console.log("---------------------------");
    
    const searcher = new WebSearchAgent();
    const searchResults = await searcher.run(plan);
    
    console.log(`Found ${searchResults.length} search results:`);
    searchResults.slice(0, 3).forEach((result, index) => {
      console.log(`\n${index + 1}. ${result.title}`);
      console.log(`   URL: ${result.url}`);
      console.log(`   Description: ${result.description.substring(0, 100)}...`);
    });
    
    console.log("\n" + "=".repeat(50) + "\n");
    
    // Example 3: Using Summary Report Agent
    console.log("Example 3: Summary Report Agent");
    console.log("-------------------------------");
    
    const summarizer = new SummaryReportAgent();
    const report = await summarizer.run(searchResults);
    
    console.log("Generated Report Preview:");
    console.log(report.substring(0, 500) + "...");
    
  } else {
    console.log("Example 2 & 3: Skipped (BRAVE_API_KEY not configured)");
    console.log("To see web search and report generation examples,");
    console.log("please set your BRAVE_API_KEY in the .env file.");
  }
  
  console.log("\n=== Examples Complete ===");
}

/**
 * Example showing how to create a custom agent
 */
class CustomAnalysisAgent {
  constructor(private model: string = "gpt-4o") {}
  
  async analyzeText(text: string): Promise<string> {
    // This would use OpenAI API to analyze text
    console.log("Analyzing text with custom agent...");
    return `Analysis of text (${text.length} characters): This appears to be research-related content with technical details.`;
  }
}

async function customAgentExample(): Promise<void> {
  console.log("\n=== Custom Agent Example ===");
  
  const customAgent = new CustomAnalysisAgent();
  const sampleText = "Artificial intelligence is revolutionizing healthcare by enabling more accurate diagnostics and personalized treatment plans.";
  
  const analysis = await customAgent.analyzeText(sampleText);
  console.log(analysis);
}

// Run examples
async function runExamples(): Promise<void> {
  try {
    await exampleUsage();
    await customAgentExample();
  } catch (error) {
    console.error("Example failed:", error);
  }
}

if (require.main === module) {
  runExamples();
}