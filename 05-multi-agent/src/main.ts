import { ResearchPlannerAgent, WebSearchAgent, SummaryReportAgent } from './agents';
import { DatabaseManager } from './database';
import { promises as fs } from 'fs';

/**
 * Main function that orchestrates the multi-agent research workflow.
 */
async function main(): Promise<void> {
  console.log("=== Multi-Agent Research System ===\n");
  
  // Initialize database (optional feature)
  const db = new DatabaseManager();
  
  try {
    // Initialize database
    await db.initDb();
    console.log("Database initialized successfully.");
    
    // Check for required environment variables
    if (!process.env.OPENAI_API_KEY) {
      console.error("Error: OPENAI_API_KEY is required. Please set it in your .env file.");
      process.exit(1);
    }
    
    if (!process.env.BRAVE_API_KEY) {
      console.warn("Warning: BRAVE_API_KEY is not set. Web search functionality will be limited.");
    }
    
    console.log("Starting research workflow...\n");
    
    // Step 1: Plan research
    console.log("Step 1: Creating research plan...");
    const planner = new ResearchPlannerAgent();
    const researchPlan = await planner.run();
    
    // Save research plan to database
    try {
      const summary = researchPlan.split('\n')[0] || "Research Plan";
      await db.addResearchPlan(summary, researchPlan);
      console.log("Research plan saved to database.");
    } catch (dbError) {
      console.warn("Failed to save research plan to database:", dbError);
    }
    
    // Step 2: Search the web
    console.log("\nStep 2: Searching the web...");
    const searcher = new WebSearchAgent();
    const searchResults = await searcher.run(researchPlan);
    
    if (searchResults.length === 0) {
      console.warn("No search results found. The report will be based on the research plan only.");
    }
    
    // Step 3: Create summary report
    console.log("\nStep 3: Creating summary report...");
    const summarizer = new SummaryReportAgent();
    const report = await summarizer.run(searchResults);
    
    // Step 4: Save and display results
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `research_report_${timestamp}.md`;
    
    await fs.writeFile(filename, report);
    
    console.log(`\n=== Research Complete ===`);
    console.log(`Report saved to: ${filename}`);
    console.log(`Found ${searchResults.length} search results`);
    console.log(`Report length: ${report.length} characters`);
    
    // Display report preview
    console.log("\n--- Report Preview (First 300 characters) ---");
    console.log(report.substring(0, 300) + "...");
    
  } catch (error) {
    console.error("An error occurred during the research process:", error);
    if (error instanceof Error) {
      console.error("Error details:", error.message);
      if (error.stack) {
        console.error("Stack trace:", error.stack);
      }
    }
    process.exit(1);
  } finally {
    // Clean up database connection
    db.close();
  }
}

/**
 * Display usage information
 */
function displayUsage(): void {
  console.log("Multi-Agent Research System");
  console.log("Usage: npm run dev");
  console.log("\nEnvironment variables required:");
  console.log("  OPENAI_API_KEY - Your OpenAI API key (required)");
  console.log("  BRAVE_API_KEY - Your Brave Search API key (optional but recommended)");
  console.log("\nFor more information, see the README.md file.");
}

// Handle command line arguments
const args = process.argv.slice(2);
if (args.includes('--help') || args.includes('-h')) {
  displayUsage();
  process.exit(0);
}

// Run the main function if this file is executed directly
if (require.main === module) {
  main();
}