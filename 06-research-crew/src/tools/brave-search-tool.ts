import axios from 'axios';
import { SearchTool } from '../types';

export class BraveSearchTool implements SearchTool {
  name = 'Brave Search Tool';
  description = 'A tool for searching the web using Brave Search API';
  
  private apiKey: string;
  private baseUrl = 'https://api.search.brave.com/res/v1/web/search';

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.BRAVE_API_KEY || '';
  }

  async execute(input: any): Promise<string> {
    if (typeof input === 'string') {
      return this.search(input);
    }
    if (input && input.query) {
      return this.search(input.query);
    }
    throw new Error('Invalid input for search tool');
  }

  async search(query: string): Promise<string> {
    try {
      // If no API key available, return mock search results
      if (!this.apiKey) {
        return this.mockSearch(query);
      }

      const response = await axios.get(this.baseUrl, {
        headers: {
          'X-Subscription-Token': this.apiKey,
          'Accept': 'application/json'
        },
        params: {
          q: query,
          count: 10,
          search_lang: 'en',
          country: 'US',
          safesearch: 'moderate'
        }
      });

      const results = response.data.web?.results || [];
      return this.formatResults(results);
    } catch (error) {
      console.error('Search error:', error);
      return this.mockSearch(query);
    }
  }

  private mockSearch(query: string): string {
    return `Mock search results for "${query}":
    
    • Recent developments in ${query} show significant progress in multiple areas
    • Industry leaders are focusing on innovation and practical applications
    • New research papers and studies provide valuable insights
    • Market trends indicate growing interest and investment
    • Technology improvements are making ${query} more accessible
    • Expert opinions suggest continued growth in this field
    • Latest benchmarks show improved performance metrics
    • Community discussions highlight important considerations
    • Recent conferences and events showcase new developments
    • Future outlook appears promising with continued advancement`;
  }

  private formatResults(results: any[]): string {
    if (!results.length) {
      return 'No search results found.';
    }

    return results
      .map((result, index) => {
        return `${index + 1}. ${result.title}
           ${result.description}
           Source: ${result.url}`;
      })
      .join('\n\n');
  }
}