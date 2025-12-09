import { Injectable, signal } from '@angular/core';
import { environment } from '../../environments/environment';

export interface Model {

  id: string;
  name: string;
  provider: string;
  icon: string;
  description: string;
  systemPrompt: string;
}

export interface ChatResponse {
  modelId: string;
  content: string;
  isError: boolean;
}

export interface PeerRanking {
  judgeModelId: string;
  rankings: {
    modelId: string;
    rank: number;
    reasoning: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class LlmService {
  apiKey = signal<string>(environment.openRouterApiKey || localStorage.getItem('openrouter_key') || '');
  models = signal<Model[]>(environment.models as Model[]);

  constructor() { }

  setApiKey(key: string) {
    this.apiKey.set(key);
    localStorage.setItem('openrouter_key', key);
  }

  async generateResponse(model: Model, prompt: string): Promise<ChatResponse> {
    const key = this.apiKey();

    // DEMO MODE
    if (!key) {
      await new Promise(resolve => setTimeout(resolve, 1500 + Math.random() * 2000));
      return {
        modelId: model.id,
        content: `[DEMO MODE] As ${model.name}, I believe the answer lies in understanding the core principles. ${model.systemPrompt} Based on your query "${prompt}", I would suggest looking at it from multiple angles.`,
        isError: false
      };
    }

    // REAL MODE (OpenRouter)
    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://llm-council.app',
          'X-Title': 'LLM Council'
        },
        body: JSON.stringify({
          model: model.id,
          messages: [
            { role: 'system', content: model.systemPrompt },
            { role: 'user', content: prompt }
          ]
        })
      });

      if (!response.ok) {
        throw new Error(`API Error: ${response.statusText}`);
      }

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content || 'No response generated.';

      return {
        modelId: model.id,
        content: content,
        isError: false
      };
    } catch (error) {
      console.error(`Error querying ${model.name}:`, error);
      return {
        modelId: model.id,
        content: `Failed to get response: ${(error as Error).message}`,
        isError: true
      };
    }
  }

  async rankResponses(responses: ChatResponse[], judgeModel: Model, originalQuery: string): Promise<PeerRanking> {
    const key = this.apiKey();
    // Filter out the judge's own response to avoid bias, or keep it depending on desired behavior.
    // For this implementation, we allow self-ranking but usually models are biased. 
    // Let's filter out self-ranking to simulate "Peer Review" of OTHERS.
    const othersResponses = responses.filter(r => r.modelId !== judgeModel.id && !r.isError);

    if (othersResponses.length === 0) {
      return { judgeModelId: judgeModel.id, rankings: [] };
    }

    // Anonymize inputs
    const anonymousInputs = othersResponses.map((r, index) => {
      return `Option ${String.fromCharCode(65 + index)}: ${r.content}`;
    }).join('\n\n');

    const prompt = `
    You are a judge in a council of AI models. 
    Original Question: "${originalQuery}"
    
    Here are the answers provided by other council members (anonymized):
    
    ${anonymousInputs}
    
    Task: Rank these options from Best to Worst based on accuracy, depth, and helpfulness.
    Return your answer strictly as a JSON object with this format (no markdown, just JSON):
    {
        "rankings": [
            { "option": "Option A", "rank": 1, "reasoning": "..." },
            { "option": "Option B", "rank": 2, "reasoning": "..." }
        ]
    }
    `;

    // DEMO MODE
    if (!key) {
      await new Promise(resolve => setTimeout(resolve, 1500));
      return {
        judgeModelId: judgeModel.id,
        rankings: othersResponses.map((r, i) => ({
          modelId: r.modelId,
          rank: i + 1,
          reasoning: `[DEMO] Option ${String.fromCharCode(65 + i)} was compelling because...`
        }))
      };
    }

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://llm-council.app',
          'X-Title': 'LLM Council'
        },
        body: JSON.stringify({
          model: judgeModel.id,
          response_format: { type: 'json_object' }, // Use JSON mode if supported, otherwise prompt relies on strictness
          messages: [{ role: 'user', content: prompt }]
        })
      });

      const data = await response.json();
      const content = data.choices?.[0]?.message?.content;

      let parsed: any;
      try {
        parsed = JSON.parse(content);
      } catch (e) {
        // Fallback if model didn't output strict JSON (common with smaller models)
        // For now return empty or mock
        console.warn('Failed to parse ranking JSON', content);
        throw new Error('Invalid JSON format');
      }

      // Map back options to model IDs
      const rankings = parsed.rankings.map((item: any) => {
        const letter = item.option.replace('Option ', '').trim();
        const index = letter.charCodeAt(0) - 65;
        const originalModel = othersResponses[index];
        return {
          modelId: originalModel ? originalModel.modelId : 'unknown',
          rank: item.rank,
          reasoning: item.reasoning
        };
      });

      return {
        judgeModelId: judgeModel.id,
        rankings
      };

    } catch (error) {
      console.error(`Ranking failed for ${judgeModel.name}`, error);
      return { judgeModelId: judgeModel.id, rankings: [] };
    }
  }

  async synthesize(responses: ChatResponse[], rankings: PeerRanking[], originalPrompt: string): Promise<string> {
    const key = this.apiKey();

    // DEMO MODE
    if (!key) {
      await new Promise(resolve => setTimeout(resolve, 2000));
      return `[DEMO SYNTHESIS] The council has spoken. A consensus has been reached that highlights the importance of... (This is a demo synthesis based on ${responses.length} responses and ${rankings.length} peer reviews).`;
    }

    // REAL MODE uses a "Chairman" model (e.g. GPT-4o or similar high capability)
    const chairmanModel = 'openai/gpt-4o';

    let context = `Original Question: "${originalPrompt}"\n\n`;

    context += `--- INDIVIDUAL ANSWERS ---\n`;
    responses.forEach(r => {
      context += `Model ${r.modelId}: ${r.content}\n\n`;
    });

    context += `--- PEER RANKINGS ---\n`;
    rankings.forEach(pr => {
      const judge = this.models().find(m => m.id === pr.judgeModelId)?.name || pr.judgeModelId;
      context += `Judge ${judge} rankings:\n`;
      pr.rankings.forEach(rank => {
        context += `  Rank ${rank.rank}: ${rank.modelId} - ${rank.reasoning}\n`;
      });
      context += '\n';
    });

    const prompt = `You are the Chairman of the LLM Council.
    Review the individual answers and the peer rankings provided above.
    Synthesize these views into a single, cohesive, high-quality answer.
    
    1. Identify the most highly ranked insights.
    2. Address any major disagreements.
    3. Formulate a final consensus answer.
    `;

    try {
      const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${key}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'https://llm-council.app',
          'X-Title': 'LLM Council'
        },
        body: JSON.stringify({
          model: chairmanModel,
          messages: [{ role: 'user', content: context + '\n' + prompt }]
        })
      });

      const data = await response.json();
      return data.choices?.[0]?.message?.content || 'Synthesis failed.';
    } catch (error) {
      return `Synthesis failed: ${(error as Error).message}`;
    }
  }
}
