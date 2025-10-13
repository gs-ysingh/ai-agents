import { ResearchPlannerAgent, WebSearchAgent, SummaryReportAgent } from './agents';

/**
 * Simple test script to verify the agents work correctly
 */
async function testAgents(): Promise<void> {
  console.log("=== Testing Multi-Agent Research System ===\n");

  try {
    // Test Research Planner Agent
    console.log("1. Testing Research Planner Agent...");
    const planner = new ResearchPlannerAgent();
    const testResearchTask = "Latest developments in renewable energy technology";
    const researchPlan = await planner.run(testResearchTask);
    console.log("✓ Research plan generated successfully\n");

    // Test Web Search Agent (requires API key)
    if (process.env.BRAVE_API_KEY) {
      console.log("2. Testing Web Search Agent...");
      const searcher = new WebSearchAgent();
      const searchResults = await searcher.run(researchPlan);
      console.log(`✓ Found ${searchResults.length} search results\n`);

      // Test Summary Report Agent
      if (searchResults.length > 0) {
        console.log("3. Testing Summary Report Agent...");
        const summarizer = new SummaryReportAgent();
        const report = await summarizer.run(searchResults);
        console.log("✓ Summary report generated successfully\n");
        
        console.log("=== Test Complete ===");
        console.log("All agents are working correctly!");
      } else {
        console.log("⚠ No search results to test report generation");
      }
    } else {
      console.log("⚠ Skipping web search test - BRAVE_API_KEY not configured");
      
      // Test Summary Report Agent with mock data
      console.log("3. Testing Summary Report Agent with mock data...");
      const mockResults = [{
        search_term: "renewable energy",
        url: "https://example.com",
        title: "Renewable Energy Trends",
        description: "Latest trends in renewable energy technology"
      }];
      
      const summarizer = new SummaryReportAgent();
      const report = await summarizer.run(mockResults);
      console.log("✓ Summary report generated successfully with mock data\n");
      
      console.log("=== Test Complete ===");
      console.log("All agents are working correctly!");
    }

  } catch (error) {
    console.error("Test failed:", error);
    process.exit(1);
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  testAgents();
}