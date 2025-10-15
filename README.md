# AI Agents Workflows Course

This repository contains a comprehensive collection of AI agent implementations in TypeScript/Node.js, progressing from basic tool use to advanced multi-agent systems. Each project demonstrates different concepts and patterns for building intelligent AI agents using OpenAI's GPT models.

## Course Structure

The projects are organized in a progressive learning path, from basic concepts to advanced multi-agent architectures:

### 01-tool-use-from-scratch

#### Basic AI Agent with Tool Use

A foundational implementation that demonstrates the core concepts of AI agents with tool calling capabilities.

#### Key Features

- Basic OpenAI integration
- Simple tool definition and execution
- Interactive command-line interface
- Error handling for tool execution

#### Learning Objectives

- Understand the fundamentals of AI agent architecture
- Learn how to implement tool calling from scratch
- Explore OpenAI's function calling API

### 02-openai-functions

#### OpenAI Functions Integration

An enhanced agent that leverages OpenAI's built-in function calling capabilities for more sophisticated tool integration.

#### Key Features

- Native OpenAI function calling
- Temperature checking tool example
- Interactive chat interface
- Robust error handling
- Extensible design for adding new tools

#### Learning Objectives

- Master OpenAI's function calling API
- Understand the difference between custom and native function calling
- Learn best practices for tool integration

### 03-multi-tool-versatile

#### Multi-Tool Customer Service Agent

A comprehensive customer service chatbot that demonstrates handling multiple tools and complex conversation flows.

#### Key Features

- Customer identity verification
- Order management system
- Refund processing capabilities
- Feedback collection
- SQLite database integration
- Multiple function calls in conversation

#### Learning Objectives

- Build complex multi-tool agents
- Implement database-backed tools
- Handle stateful conversations
- Manage customer service workflows

### 04-using-classes

#### Object-Oriented Agent Architecture

A refactored version of the customer service agent using class-based architecture for better code organization and extensibility.

#### Key Features

- Class-based agent design
- Modular tool architecture
- Customer verification system
- Order and refund management
- Clean separation of concerns

#### Learning Objectives

- Apply object-oriented principles to AI agents
- Create reusable and maintainable agent architectures
- Understand code organization patterns for complex agents

### 05-multi-agent

#### Multi-Agent Research System

An advanced multi-agent system where specialized agents collaborate to perform comprehensive research tasks automatically.

#### Key Features

- Three specialized agents working in coordination
- Research Planner Agent for structured planning
- Web Search Agent with Brave Search API integration
- Summary Report Agent for markdown report generation
- Complex multi-agent workflow orchestration

#### Learning Objectives

- Design and implement multi-agent systems
- Coordinate multiple AI agents for complex tasks
- Build specialized agents with distinct responsibilities
- Create automated research workflows

### 06-research-crew

#### Research Crew - Advanced Multi-Agent Framework

A TypeScript conversion of Python CrewAI that demonstrates building a comprehensive research crew system with specialized agents, YAML-based configuration, and advanced orchestration capabilities.

#### Key Features

- **Multi-agent research system** with specialized roles (Researcher & Reporting Analyst)
- **Web search integration** using Brave Search API with mock fallback
- **YAML configuration management** for agents and tasks
- **Sequential task execution** with context passing between agents
- **Training, testing, and replay capabilities** for iterative improvement
- **Type-safe architecture** with comprehensive TypeScript interfaces
- **OpenAI integration** with graceful error handling
- **Mock functionality** for demonstration without API keys

#### Learning Objectives

- Convert Python AI frameworks to TypeScript/Node.js
- Implement custom multi-agent orchestration systems
- Build YAML-based configuration management
- Create extensible tool architectures
- Design type-safe AI agent frameworks
- Implement advanced agent coordination patterns

## Prerequisites

All projects require:

- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager
- **OpenAI API key**
- **TypeScript** knowledge (intermediate level)

Additional requirements for specific projects:

- **Brave Search API key** (for project 05-multi-agent)

## Getting Started

1. **Clone the repository** or navigate to the desired project directory

2. **Install dependencies** in each project:

   ```bash
   npm install
   ```

3. **Set up environment variables**:
   - Copy `.env.example` to `.env` (where available)
   - Add your OpenAI API key and other required credentials

4. **Run the project**:

   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm run build && npm start
   ```

## Project Architecture

All projects follow similar patterns but with increasing complexity:

- **TypeScript/Node.js** implementation
- **OpenAI GPT-4** integration
- **Modular design** with clean separation of concerns
- **Error handling** and validation
- **Environment-based configuration**

## Learning Path

**Recommended progression:**

1. Start with `01-tool-use-from-scratch` to understand the basics
2. Progress to `02-openai-functions` for native OpenAI integration
3. Build complexity with `03-multi-tool-versatile` for multi-tool scenarios
4. Learn architecture patterns with `04-using-classes`
5. Master advanced concepts with `05-multi-agent` systems
6. Build comprehensive frameworks with `06-research-crew` for production-ready solutions

## Key Concepts Covered

- **Tool Calling**: How AI agents interact with external functions
- **Function Definitions**: Properly defining tools for AI consumption
- **State Management**: Maintaining context across conversations
- **Error Handling**: Robust error management in AI workflows
- **Database Integration**: Connecting agents to persistent storage
- **Multi-Agent Coordination**: Orchestrating multiple specialized agents
- **API Integration**: Working with external services and APIs
- **Code Architecture**: Building maintainable and scalable agent systems
- **YAML Configuration**: External configuration management for agents and tasks
- **Framework Migration**: Converting Python AI frameworks to TypeScript
- **Type Safety**: Implementing comprehensive TypeScript interfaces for AI systems
- **Agent Orchestration**: Advanced patterns for coordinating multiple AI agents

## Technologies Used

- **TypeScript** - Type-safe JavaScript development
- **Node.js** - Runtime environment
- **OpenAI API** - GPT models and function calling
- **SQLite** - Lightweight database for data persistence
- **Brave Search API** - Web search capabilities
- **js-yaml** - YAML parsing and configuration management
- **axios** - HTTP client for API requests
- **dotenv** - Environment variable management

## Contributing

Each project is self-contained and can be extended independently. When contributing:

1. Maintain the existing code style and patterns
2. Add comprehensive documentation for new features
3. Include error handling and validation
4. Update relevant README files
5. Test thoroughly before submitting

## License

This course material is provided for educational purposes. Please ensure you comply with OpenAI's usage policies and any other third-party service terms when using these examples.

## Support

For questions or issues with any of the projects, please refer to the individual project README files for specific setup instructions and troubleshooting information.