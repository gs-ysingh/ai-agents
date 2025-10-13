# Multi-Agent Research System

This project demonstrates a sophisticated multi-agent system that automates the research process using multiple specialized AI agents working together in a coordinated workflow. This is a TypeScript/Node.js version converted from the original Python implementation.

## Overview

The system consists of three specialized agents that collaborate to perform comprehensive research tasks:

1. **Research Planner Agent** - Creates structured research plans
2. **Web Search Agent** - Performs targeted web searches using the Brave Search API
3. **Summary Report Agent** - Generates comprehensive markdown reports

## Architecture

### Base Agent Class

```typescript
abstract class Agent {
```

A simple base class that all specialized agents inherit from. It provides:

- OpenAI client initialization
- Model configuration (defaults to GPT-4o)
- Abstract `run()` method that subclasses must implement

### ResearchPlannerAgent

**Purpose**: Creates structured research plans based on user input.

**Features**:

- Interactive user input for research tasks
- Generates comprehensive research plans including:
  - Core topics to research
  - Related relevant topics
  - Time frame preferences
  - Specific focus areas or angles

**Usage**: Takes a research task description and outputs a detailed research plan.

### WebSearchAgent

**Purpose**: Performs targeted web searches based on the research plan.

**Features**:

- Generates 3-5 specific search terms from the research plan using GPT-4o
- Uses Brave Search API for web searches
- Searches for recent information (past week by default)
- Returns structured search results with URLs, titles, and descriptions

### SummaryReportAgent

**Purpose**: Creates comprehensive markdown reports from search results.

**Features**:

- Analyzes all search results using GPT-4o
- Generates well-structured markdown reports
- Includes proper source attribution with clickable links
- Organizes findings by topic and relevance

## Installation

1. Clone the repository and navigate to the project directory:
```bash
cd 05-multi-agent-ts
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Copy `.env` file and add your API keys:
   ```
   OPENAI_API_KEY=your_openai_api_key_here
   BRAVE_API_KEY=your_brave_search_api_key_here
   ```

## API Keys Required

- **OpenAI API Key**: Get from https://platform.openai.com/api-keys
- **Brave Search API Key**: Get from https://api.search.brave.com/

## Usage

### Build the project:
```bash
npm run build
```

### Run the system:
```bash
npm start
```

### Development mode:
```bash
npm run dev
```

The system will:
1. Prompt you to describe your research task
2. Generate a structured research plan
3. Perform web searches based on the plan
4. Create a comprehensive markdown report
5. Save the report as `research_report.md`

## Example Workflow

1. **Input**: "Research the latest developments in AI agents and their applications in business automation"

2. **Research Plan Generated**: The planner creates a structured plan covering:
   - Core AI agent technologies
   - Business automation use cases
   - Recent developments and trends
   - Implementation considerations

3. **Web Search**: The search agent generates targeted queries like:
   - "AI agents business automation 2024"
   - "intelligent automation enterprise solutions"
   - "autonomous AI systems commercial applications"

4. **Report Generation**: Creates a comprehensive markdown report with:
   - Executive summary
   - Key findings organized by topic
   - Source links and references
   - Current trends and future outlook

## File Structure

```
src/
├── agents.ts         # Core agent classes
├── database.ts       # SQLite database operations
└── main.ts          # Main orchestration logic
```

## Dependencies

- **OpenAI**: GPT-4o API for intelligent content generation
- **Axios**: HTTP client for web API requests
- **SQLite3**: Local database for storing research plans (optional feature)
- **dotenv**: Environment variable management
- **TypeScript**: Type-safe JavaScript development

## Error Handling

The system includes comprehensive error handling for:
- API rate limits and failures
- Network connectivity issues
- Invalid search results
- File system operations

## Customization

You can customize the system by:

1. **Modifying search parameters** in `WebSearchAgent`:
   - Change result count
   - Adjust freshness settings
   - Add filtering criteria

2. **Enhancing report format** in `SummaryReportAgent`:
   - Modify report structure
   - Add additional analysis sections
   - Change markdown formatting

3. **Adding new agents** by extending the `Agent` base class

## Future Enhancements

- Integration with additional search engines
- Support for PDF and document analysis
- Real-time collaboration features
- Advanced filtering and categorization
- Integration with knowledge management systems

## License

ISC