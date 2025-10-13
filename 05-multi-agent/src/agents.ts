import OpenAI from 'openai';
import axios from 'axios';
import * as fs from 'fs/promises';
import * as readline from 'readline';

// Load environment variables
import * as dotenv from 'dotenv';
dotenv.config();

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

interface SearchResult {
  search_term: string;
  url: string;
  title: string;
  description: string;
}

interface BraveSearchResponse {
  web?: {
    results: Array<{
      url: string;
      title?: string;
      description: string;
    }>;
  };
}

/**
 * Simple base class for agents that interact with OpenAI API.
 */
export abstract class Agent {
  protected client: OpenAI;
  protected model: string;

  constructor(model: string = "gpt-4o") {
    this.client = client;
    this.model = model;
  }

  /**
   * Runs the agent. This method should be implemented by subclasses.
   */
  abstract run(...args: any[]): Promise<any>;
}

/**
 * A research planner agent that helps plan research projects.
 */
export class ResearchPlannerAgent extends Agent {
  /**
   * Creates a research plan based on the given task.
   */
  async run(researchTask?: string): Promise<string> {
    if (!researchTask) {
      researchTask = await this.getUserInput("Please describe your research task: ");
    }

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "user",
        content: `
          Create a research plan for the following task: ${researchTask}
          
          The plan should include:
          - Core topics to be researched
          - Related topics that might be relevant
          - Time frame preferences (recent vs historical data)
          - Specific focus areas or angles to explore
          
          Provide a clear, structured research plan.
        `
      }
    ];

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: messages,
    });

    const researchPlan = response.choices[0].message.content || "";
    console.log("Research Plan Created:");
    console.log(researchPlan);
    return researchPlan;
  }

  private async getUserInput(prompt: string): Promise<string> {
    const rl = readline.createInterface({
      input: process.stdin,
      output: process.stdout
    });

    return new Promise((resolve) => {
      rl.question(prompt, (answer: string) => {
        rl.close();
        resolve(answer);
      });
    });
  }
}

/**
 * A web search agent that performs searches based on research plans.
 */
export class WebSearchAgent extends Agent {
  /**
   * Searches the web based on the research plan.
   */
  async run(researchPlan: string): Promise<SearchResult[]> {
    console.log("Deriving search terms from research plan...");

    // Generate search terms from research plan
    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "user",
        content: `
          Based on this research plan, generate 3-5 specific search terms that would help find relevant information:
          
          ${researchPlan}
          
          Return only the search terms, one per line.
        `
      }
    ];

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: messages,
    });

    const searchTermsText = response.choices[0].message.content || "";
    const searchTerms = searchTermsText
      .split('\n')
      .map((term: string) => term.trim())
      .filter((term: string) => term.length > 0);

    console.log(`Generated search terms: ${JSON.stringify(searchTerms)}`);

    // Perform searches
    const results: SearchResult[] = [];
    for (const searchTerm of searchTerms) {
      console.log(`Searching for: ${searchTerm}`);
      
      const url = "https://api.search.brave.com/res/v1/web/search";
      const headers = {
        "Accept": "application/json",
        "X-Subscription-Token": process.env.BRAVE_API_KEY || "",
      };
      const params = {
        q: searchTerm,
        count: 5,
        freshness: "pw", // Past week
      };

      try {
        const response = await axios.get<BraveSearchResponse>(url, { headers, params });
        const result = response.data;

        if (result.web && result.web.results) {
          for (const webResult of result.web.results) {
            results.push({
              search_term: searchTerm,
              url: webResult.url,
              title: webResult.title || "",
              description: webResult.description,
            });
          }
        }
      } catch (error) {
        console.log(`Error searching for '${searchTerm}': ${error}`);
      }
    }

    return results;
  }
}

/**
 * A summary report agent that creates reports from search results.
 */
export class SummaryReportAgent extends Agent {
  /**
   * Creates a summary report from search results.
   */
  async run(searchResults: SearchResult[]): Promise<string> {
    console.log("Creating summary report...");

    const messages: OpenAI.Chat.Completions.ChatCompletionMessageParam[] = [
      {
        role: "user",
        content: `
          Create a comprehensive research report based on these search results. 
          Format it as markdown and include the URLs as links for each piece of information.
          
          Search Results:
          ${JSON.stringify(searchResults, null, 2)}
          
          Structure the report with:
          - Executive Summary
          - Key Findings (organized by topic)
          - Sources and References
          
          Make sure to include relevant URLs as markdown links.
        `
      }
    ];

    const response = await this.client.chat.completions.create({
      model: this.model,
      messages: messages,
    });

    let report = response.choices[0].message.content || "";

    // Clean up markdown formatting if needed
    if (report.startsWith("```markdown")) {
      report = report.substring(11);
    }
    if (report.endsWith("```")) {
      report = report.substring(0, report.length - 3);
    }

    return report.trim();
  }
}