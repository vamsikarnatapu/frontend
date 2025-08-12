// AI Service for OpenAI Integration
const OPENAI_API_KEY = process.env.REACT_APP_OPENAI_API_KEY || 'demo-key';

class AIService {
  constructor() {
    this.baseURL = 'https://api.openai.com/v1';
  }

  async makeRequest(endpoint, data) {
    try {
      const response = await fetch(`${this.baseURL}${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${OPENAI_API_KEY}`
        },
        body: JSON.stringify(data)
      });

      if (!response.ok) {
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      return await response.json();
    } catch (error) {
      console.error('AI Service Error:', error);
      throw error;
    }
  }

  // Paraphrase text using AI
  async paraphraseText(text) {
    const prompt = `Please paraphrase the following text in a more engaging and professional way while maintaining the same meaning and tone. Make it more readable and compelling:

"${text}"

Paraphrased version:`;

    const data = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional content writer and editor. Your task is to paraphrase text to make it more engaging, clear, and professional while preserving the original meaning.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1000,
      temperature: 0.7
    };

    const response = await this.makeRequest('/chat/completions', data);
    return response.choices[0].message.content.trim();
  }

  // Generate title using AI
  async generateTitle(content) {
    const prompt = `Based on the following article content, generate a compelling, SEO-friendly title that captures the main idea and attracts readers. The title should be engaging and professional:

"${content.substring(0, 500)}..."

Title:`;

    const data = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional content strategist and SEO expert. Your task is to create compelling, click-worthy titles that accurately represent the content and attract readers.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 100,
      temperature: 0.8
    };

    const response = await this.makeRequest('/chat/completions', data);
    return response.choices[0].message.content.trim();
  }

  // Generate image using DALL-E
  async generateImage(prompt) {
    const enhancedPrompt = `Create a professional, high-quality image that represents: ${prompt}. The image should be suitable for a blog article, with good composition, lighting, and visual appeal. Style: modern, clean, professional.`;

    const data = {
      model: 'dall-e-3',
      prompt: enhancedPrompt,
      n: 1,
      size: '1024x1024',
      quality: 'standard'
    };

    const response = await this.makeRequest('/images/generations', data);
    return response.data[0].url;
  }

  // Generate tags using AI
  async generateTags(content) {
    const prompt = `Based on the following article content, generate 3-5 relevant tags that would help readers discover this content. The tags should be specific, relevant, and commonly used in content discovery:

"${content.substring(0, 300)}..."

Tags (comma-separated):`;

    const data = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a content tagging expert. Your task is to generate relevant, specific tags that help with content discovery and SEO.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 100,
      temperature: 0.5
    };

    const response = await this.makeRequest('/chat/completions', data);
    const tags = response.choices[0].message.content.trim();
    return tags.split(',').map(tag => tag.trim().toLowerCase());
  }

  // Improve writing style
  async improveWriting(content) {
    const prompt = `Please improve the following text to make it more engaging, professional, and well-written. Fix any grammar issues, improve flow, and enhance readability while maintaining the original message:

"${content}"

Improved version:`;

    const data = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a professional editor and writing coach. Your task is to improve text quality, fix grammar, enhance flow, and make content more engaging while preserving the original message.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 1500,
      temperature: 0.6
    };

    const response = await this.makeRequest('/chat/completions', data);
    return response.choices[0].message.content.trim();
  }

  // Generate content summary
  async generateSummary(content) {
    const prompt = `Please create a concise, engaging summary of the following content that captures the main points and key insights:

"${content}"

Summary:`;

    const data = {
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a content summarizer. Your task is to create concise, engaging summaries that capture the main points and key insights of longer content.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      max_tokens: 200,
      temperature: 0.5
    };

    const response = await this.makeRequest('/chat/completions', data);
    return response.choices[0].message.content.trim();
  }
}

// Create a singleton instance
const aiService = new AIService();

export default aiService;
