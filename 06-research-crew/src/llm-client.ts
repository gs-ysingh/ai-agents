import OpenAI from 'openai';

export class LLMClient {
  private client: OpenAI | null;
  private hasApiKey: boolean;

  constructor(apiKey?: string) {
    const key = apiKey || process.env.OPENAI_API_KEY;
    this.hasApiKey = !!key;
    
    if (this.hasApiKey) {
      this.client = new OpenAI({
        apiKey: key,
      });
    } else {
      this.client = null;
    }
  }

  async generateResponse(
    prompt: string, 
    systemPrompt?: string, 
    model: string = 'gpt-4'
  ): Promise<string> {
    try {
      if (!this.hasApiKey || !this.client) {
        return this.mockResponse(prompt, systemPrompt);
      }

      const messages: any[] = [];
      
      if (systemPrompt) {
        messages.push({
          role: 'system',
          content: systemPrompt
        });
      }
      
      messages.push({
        role: 'user',
        content: prompt
      });

      const response = await this.client.chat.completions.create({
        model,
        messages,
        temperature: 0.7,
      });

      return response.choices[0]?.message?.content || 'No response generated';
    } catch (error) {
      console.error('LLM Error:', error);
      return this.mockResponse(prompt, systemPrompt);
    }
  }

  private mockResponse(prompt: string, systemPrompt?: string): string {
    const isResearcher = systemPrompt?.includes('Researcher');
    const isAnalyst = systemPrompt?.includes('Analyst');

    if (isResearcher) {
      return `Mock Research Results for AI Research:
      
• Artificial Intelligence continues to advance rapidly in 2025 with breakthroughs in large language models
• New architectures are improving efficiency and reducing computational requirements
• Multi-modal AI systems are becoming more sophisticated, combining text, image, and audio processing
• AI safety research is gaining prominence with new alignment techniques being developed  
• Open-source AI models are democratizing access to advanced AI capabilities
• Edge AI deployment is expanding with optimized models for mobile and IoT devices
• Reinforcement learning from human feedback (RLHF) is becoming standard practice
• AI regulation frameworks are being established globally to ensure responsible development
• Industry adoption is accelerating across healthcare, finance, and manufacturing sectors
• Research collaboration between academia and industry is producing significant innovations

(Note: This is a mock response. Set OPENAI_API_KEY for real AI-generated content)`;
    }

    if (isAnalyst) {
      return `# Artificial Intelligence Research Report 2025

## Executive Summary

Artificial Intelligence has reached a pivotal moment in 2025, with significant advancements reshaping how we interact with technology and conduct research. This comprehensive report analyzes the current state and future trajectory of AI development.

## Key Developments

### Large Language Models Evolution
The landscape of large language models continues to evolve at an unprecedented pace. Recent breakthroughs have focused on improving efficiency while maintaining or enhancing performance capabilities. These models are becoming more accessible to researchers and developers worldwide.

### Multi-Modal Integration
AI systems are increasingly incorporating multiple input types, creating more sophisticated and versatile applications. This integration represents a significant step toward more human-like AI interaction capabilities.

### Safety and Alignment Research
The AI research community has prioritized safety considerations, developing new methodologies to ensure AI systems behave in alignment with human values and intentions.

### Industry Applications
Practical applications of AI technology are expanding across various sectors, demonstrating real-world value and driving continued investment in AI research and development.

## Future Outlook

The trajectory of AI development suggests continued rapid advancement with increasing focus on practical applications, safety considerations, and democratized access to AI capabilities.

---
*Note: This is a mock report generated without API access. Set OPENAI_API_KEY for AI-generated content.*`;
    }

    return `Mock response for: ${prompt}\n\n(Note: This is a mock response. Set OPENAI_API_KEY for real AI-generated content)`;
  }

  async generateWithContext(
    prompt: string,
    context: string,
    systemPrompt?: string,
    model: string = 'gpt-4'
  ): Promise<string> {
    const fullPrompt = `Context:\n${context}\n\nRequest:\n${prompt}`;
    return this.generateResponse(fullPrompt, systemPrompt, model);
  }
}