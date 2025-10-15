# Research Crew - TypeScript Edition

This is a TypeScript/Node.js conversion of the Python CrewAI research crew project. It maintains the same functionality while leveraging TypeScript's type safety and Node.js ecosystem.

## 🚀 Features

- **Multi-agent research system** with specialized roles
- **Web search integration** using Brave Search API (with mock fallback)
- **OpenAI integration** for LLM-powered agents
- **YAML configuration** for agents and tasks
- **Sequential task execution** with context passing
- **Training, testing, and replay capabilities**
- **TypeScript type safety** throughout the codebase

## 📁 Project Structure

```
src/
├── config/
│   ├── agents.yaml          # Agent configurations
│   └── tasks.yaml           # Task definitions
├── tools/
│   ├── brave-search-tool.ts # Web search functionality
│   └── custom-tool.ts       # Custom tool example
├── config-loader.ts         # YAML configuration loader
├── crew.ts                  # Main crew implementation
├── llm-client.ts           # OpenAI client wrapper
├── main.ts                 # Entry point and CLI
└── types.ts                # TypeScript interfaces
```

## 🛠 Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up environment variables:**
   Create a `.env` file with:
   ```bash
   OPENAI_API_KEY=your_openai_api_key_here
   BRAVE_API_KEY=your_brave_api_key_here  # Optional
   ```

3. **Build the project:**
   ```bash
   npm run build
   ```

## 📊 Usage

### Interactive Mode
```bash
npm run dev
# or
npm start
```

### Predefined Scripts
```bash
# Run research crew
npm run research

# Train the crew (3 iterations by default)
npm run train

# Test the crew
npm run test-crew

# Replay from a specific task
npm run replay
```

### Command Line Options
```bash
# Custom training
npm run dev train <iterations> <output_file>

# Custom testing  
npm run dev test <iterations> <eval_llm_model>

# Replay specific task
npm run dev replay <task_id>
```

## 🤖 Agents

### 1. Researcher
- **Role:** Senior Data Researcher
- **Goal:** Uncover cutting-edge developments in the research topic
- **Tools:** Brave Search (web search functionality)

### 2. Reporting Analyst  
- **Role:** Reporting Analyst
- **Goal:** Create detailed reports based on research findings
- **Output:** Markdown report saved to `report.md`

## 🔧 Key Conversions from Python

| Python Feature | TypeScript Equivalent | Notes |
|---------------|----------------------|-------|
| `crewai` library | Custom implementation | Built from scratch with similar patterns |
| `@CrewBase` decorator | Class-based approach | Standard TypeScript classes |
| `@agent` decorator | Instance methods | Direct method calls |
| `@task` decorator | Instance methods | Direct method calls |
| YAML loading | `js-yaml` | Same YAML format maintained |
| `crewai_tools.BraveSearchTool` | Custom `BraveSearchTool` | API-compatible implementation |
| Python typing | TypeScript interfaces | Strong typing throughout |
| `sys.argv` | `process.argv` | Node.js equivalent |

## 🔍 Architecture Highlights

### Type Safety
- Comprehensive TypeScript interfaces for all data structures
- Compile-time error checking
- IntelliSense support in editors

### Configuration Management
- YAML-based configuration (same format as Python version)
- Dynamic string interpolation with inputs
- Centralized configuration loading

### Tool System
- Extensible tool interface
- Mock search results when API keys unavailable
- Easy to add new tools

### Error Handling
- Comprehensive error catching and reporting
- Graceful fallbacks for missing API keys
- Detailed logging throughout execution

## 🚦 Dependencies

### Runtime
- **openai**: OpenAI API client
- **axios**: HTTP requests for search API
- **js-yaml**: YAML parsing
- **readline**: Interactive CLI input

### Development
- **typescript**: TypeScript compiler
- **ts-node**: Direct TypeScript execution
- **@types/node**: Node.js type definitions
- **@types/js-yaml**: YAML type definitions

## 🔄 Migration Notes

The TypeScript version maintains API compatibility with the Python version:

1. **Same YAML configuration files** can be used directly
2. **Same command-line interface** and usage patterns
3. **Same output formats** and file structures
4. **Equivalent functionality** for all features

Key differences:
- Uses OpenAI API directly instead of CrewAI's abstraction
- Implements custom agent execution logic
- Mock search results available when API keys not provided
- Enhanced error handling and logging

## 🤝 Contributing

1. Follow TypeScript best practices
2. Maintain type safety throughout
3. Add tests for new features
4. Update documentation for changes

## 📄 License

MIT License - same as original Python version