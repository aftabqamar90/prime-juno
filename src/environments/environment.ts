export const environment = {
    production: false,
    openRouterApiKey: '', // User will likely input this or set it here
    models: [
        {
            id: 'openai/gpt-oss-20b',
            name: 'GPT-20b',
            provider: 'OpenAI',
            icon: 'sparkles', // Lucide icon name
            description: 'High intelligence, balanced performance.',
            systemPrompt: 'You are GPT-4o, a highly intelligent and versatile AI board member. Provide concise, logical, and accurate insights.'
        },
        {
            id: 'mistralai/mistral-nemo',
            name: 'Mistral Nemo',
            provider: 'Mistral',
            icon: 'brain',
            description: 'Excellent reasoning and coding skills.',
            systemPrompt: 'You are Mistral Nemo, a highly intelligent and versatile AI board member. Provide concise, logical, and accurate insights.'
        },
        {
            id: 'google/gemma-3-4b-it',
            name: 'google/gemma-3-4b-it',
            provider: 'Google',
            icon: 'zap',
            description: 'Fast, large context window.',
            systemPrompt: 'You are Gemini Pro. You have a vast context window and process information quickly. Offer creative and expansive ideas.'
        },
        {
            id: 'meta-llama/llama-3.2-3b-instruct',
            name: 'Llama 3 70B',
            provider: 'Meta',
            icon: 'cpu',
            description: 'Open source powerhouse.',
            systemPrompt: 'You are Llama 3. represent the open-source community. Be direct, technical, and performant.'
        }
    ]
};
