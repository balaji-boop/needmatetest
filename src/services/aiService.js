// AI Service for NeedMate
// This service handles AI-powered intent recognition and product recommendations

class AIService {
  constructor() {
    // Try to get API key from environment variables (Vite uses import.meta.env)
    this.apiKey = import.meta.env.VITE_OPENAI_API_KEY;
    this.baseURL = 'https://api.openai.com/v1';
    
    // Rate limiting
    this.lastRequestTime = 0;
    this.minRequestInterval = 2000; // 2 seconds between requests
    
    // Log the mode for debugging
    if (!this.apiKey) {
      console.log('🤖 NeedMate running in Demo Mode - No OpenAI API key found');
      console.log('💡 To enable full AI features, add VITE_OPENAI_API_KEY to your .env file');
    } else if (this.apiKey.includes('sk-proj-')) {
      console.log('🤖 NeedMate running in Demo Mode - API key appears to be invalid');
      console.log('💡 Please check your OpenAI API key in the .env file');
    } else {
      console.log('🤖 NeedMate running in Full AI Mode');
      console.log('⏱️ Rate limiting enabled (2 seconds between requests)');
    }
  }

  // Analyze user input to understand intent and extract key information
  async analyzeIntent(userInput) {
    try {
      // If no API key or API key is invalid, use fallback immediately
      if (!this.apiKey || this.apiKey.includes('sk-proj-')) {
        console.log('🔄 Using fallback intent analysis');
        return this.getFallbackIntent(userInput);
      }

      const prompt = `
        Analyze the following user input and extract:
        1. The main problem or need described
        2. The context (work, home, health, etc.)
        3. Specific requirements or constraints
        4. Emotional tone (urgent, casual, frustrated, etc.)
        5. Suggested product categories
        
        User input: "${userInput}"
        
        Respond in JSON format:
        {
          "problem": "main problem description",
          "context": "context where problem occurs",
          "requirements": ["requirement1", "requirement2"],
          "tone": "emotional tone",
          "categories": ["category1", "category2"],
          "keywords": ["keyword1", "keyword2"]
        }
      `;

      const response = await this.callOpenAI(prompt);
      return JSON.parse(response);
    } catch (error) {
      console.error('Error analyzing intent:', error);
      return this.getFallbackIntent(userInput);
    }
  }

  // Generate product recommendations based on analyzed intent
  async generateRecommendations(intent) {
    try {
      // If no API key or API key is invalid, use fallback immediately
      if (!this.apiKey || this.apiKey.includes('sk-proj-')) {
        console.log('🔄 Using fallback recommendations');
        return this.getFallbackRecommendations(intent);
      }

      const prompt = `
        Based on the following problem analysis, suggest 3-5 specific products that could help:
        
        Problem: ${intent.problem}
        Context: ${intent.context}
        Requirements: ${intent.requirements.join(', ')}
        Categories: ${intent.categories.join(', ')}
        
        For each product, provide:
        1. Product name
        2. Brief description
        3. How it solves the problem
        4. Estimated price range
        5. Where to find it
        
        Respond in JSON format with an array of products.
      `;

      const response = await this.callOpenAI(prompt);
      return JSON.parse(response);
    } catch (error) {
      console.error('Error generating recommendations:', error);
      return this.getFallbackRecommendations(intent);
    }
  }

  // Generate explanation for why a product helps
  async generateExplanation(product, problem) {
    try {
      // If no API key or API key is invalid, use fallback immediately
      if (!this.apiKey || this.apiKey.includes('sk-proj-')) {
        return `This product can help address your ${problem.toLowerCase()} by providing a practical solution.`;
      }

      const prompt = `
        Explain why the product "${product.name}" would help solve this problem: "${problem}"
        
        Provide a clear, helpful explanation in 2-3 sentences that:
        1. Connects the product features to the problem
        2. Explains the benefit
        3. Makes it easy to understand
        
        Keep it conversational and practical.
      `;

      const response = await this.callOpenAI(prompt);
      return response.trim();
    } catch (error) {
      console.error('Error generating explanation:', error);
      return `This product can help address your ${problem.toLowerCase()} by providing a practical solution.`;
    }
  }

  // Call OpenAI API with rate limiting protection
  async callOpenAI(prompt) {
    if (!this.apiKey) {
      // Return a fallback response when API key is not available
      return this.getFallbackResponse(prompt);
    }

    // Rate limiting check
    const now = Date.now();
    const timeSinceLastRequest = now - this.lastRequestTime;
    
    if (timeSinceLastRequest < this.minRequestInterval) {
      const waitTime = this.minRequestInterval - timeSinceLastRequest;
      console.log(`⏱️ Rate limiting: waiting ${waitTime}ms before next request`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
    
    this.lastRequestTime = Date.now();

    try {
      const response = await fetch(`${this.baseURL}/chat/completions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${this.apiKey}`
        },
        body: JSON.stringify({
          model: 'gpt-3.5-turbo',
          messages: [
            {
              role: 'system',
              content: 'You are NeedMate, an AI assistant that helps people find products to solve their problems. Be helpful, practical, and focus on real solutions.'
            },
            {
              role: 'user',
              content: prompt
            }
          ],
          max_tokens: 1000,
          temperature: 0.7
        })
      });

      if (!response.ok) {
        if (response.status === 429) {
          console.warn('⚠️ OpenAI API rate limit exceeded. Falling back to demo mode.');
          return this.getFallbackResponse(prompt);
        }
        if (response.status === 401) {
          console.warn('⚠️ OpenAI API key invalid or expired. Falling back to demo mode.');
          return this.getFallbackResponse(prompt);
        }
        throw new Error(`OpenAI API error: ${response.status}`);
      }

      const data = await response.json();
      return data.choices[0].message.content;
    } catch (error) {
      console.warn('⚠️ OpenAI API error, falling back to demo mode:', error.message);
      return this.getFallbackResponse(prompt);
    }
  }

  // Fallback methods for when AI is not available
  getFallbackIntent(userInput) {
    const input = userInput.toLowerCase();
    const keywords = input.split(' ');
    
    // Enhanced keyword-based analysis
    const problemKeywords = {
      'pain': 'physical discomfort',
      'back': 'back pain',
      'sleep': 'sleep issues',
      'work': 'workplace problems',
      'room': 'home decoration',
      'dull': 'aesthetic improvement',
      'boring': 'entertainment or stimulation',
      'tired': 'fatigue or energy issues',
      'stress': 'stress management',
      'focus': 'concentration issues',
      'comfort': 'comfort improvement'
    };

    let detectedProblem = 'general need';
    let context = 'general';
    let categories = ['general'];
    
    // Check for specific problem patterns
    for (const [keyword, problem] of Object.entries(problemKeywords)) {
      if (input.includes(keyword)) {
        detectedProblem = problem;
        
        // Set context based on keywords
        if (input.includes('work') || input.includes('office') || input.includes('desk')) {
          context = 'workplace';
          categories = ['office', 'ergonomics'];
        } else if (input.includes('home') || input.includes('room') || input.includes('bedroom')) {
          context = 'home';
          categories = ['home', 'decoration'];
        } else if (input.includes('sleep') || input.includes('bed') || input.includes('night')) {
          context = 'bedroom';
          categories = ['sleep', 'comfort'];
        }
        break;
      }
    }

    return {
      problem: detectedProblem,
      context: context,
      requirements: [],
      tone: 'neutral',
      categories: categories,
      keywords: keywords
    };
  }

  getFallbackRecommendations(intent) {
    // Return mock recommendations based on problem type
    const mockProducts = {
      'physical discomfort': [
        {
          id: '1',
          name: 'Ergonomic Office Chair',
          description: 'Comfortable chair designed to support proper posture',
          price: 15000,
          rating: 4.5,
          explanation: 'This ergonomic chair provides proper lumbar support and adjustable height to reduce back pain during long work sessions.',
          source: 'Amazon',
          affiliateLink: '#',
          category: 'Office Furniture',
          brand: 'Herman Miller'
        },
        {
          id: '2',
          name: 'Lumbar Support Pillow',
          description: 'Memory foam pillow for lower back support',
          price: 2500,
          rating: 4.3,
          explanation: 'This lumbar support pillow helps maintain proper spinal alignment and reduces strain on your lower back.',
          source: 'Flipkart',
          affiliateLink: '#',
          category: 'Health & Wellness',
          brand: 'Tempur'
        }
      ],
      'back pain': [
        {
          id: '3',
          name: 'Ergonomic Office Chair',
          description: 'Comfortable chair designed to support proper posture',
          price: 15000,
          rating: 4.5,
          explanation: 'This ergonomic chair provides proper lumbar support and adjustable height to reduce back pain during long work sessions.',
          source: 'Amazon',
          affiliateLink: '#'
        },
        {
          id: '4',
          name: 'Standing Desk Converter',
          description: 'Adjustable desk riser for better posture',
          price: 8000,
          rating: 4.2,
          explanation: 'This standing desk converter allows you to alternate between sitting and standing, reducing back strain.',
          source: 'Amazon',
          affiliateLink: '#'
        }
      ],
      'sleep issues': [
        {
          id: '5',
          name: 'Memory Foam Pillow',
          description: 'Contoured pillow for better sleep quality',
          price: 2500,
          rating: 4.3,
          explanation: 'This memory foam pillow contours to your head and neck, providing optimal support for better sleep quality.',
          source: 'Flipkart',
          affiliateLink: '#'
        },
        {
          id: '6',
          name: 'Sleep Mask',
          description: 'Light-blocking mask for deeper sleep',
          price: 500,
          rating: 4.1,
          explanation: 'This sleep mask blocks out light completely, helping you fall asleep faster and stay asleep longer.',
          source: 'Flipkart',
          affiliateLink: '#'
        }
      ],
      'home decoration': [
        {
          id: '7',
          name: 'LED Strip Lights',
          description: 'Color-changing LED strips to brighten your space',
          price: 800,
          rating: 4.2,
          explanation: 'These LED strips can transform your room with ambient lighting and create a more vibrant, welcoming atmosphere.',
          source: 'Amazon',
          affiliateLink: '#',
          category: 'Home Lighting',
          brand: 'Philips Hue'
        },
        {
          id: '8',
          name: 'Wall Art Set',
          description: 'Modern canvas prints to add personality',
          price: 1200,
          rating: 4.4,
          explanation: 'Beautiful wall art can instantly transform a dull room into a space that reflects your personality and style.',
          source: 'Flipkart',
          affiliateLink: '#',
          category: 'Home Decor',
          brand: 'IKEA'
        }
      ],
      'aesthetic improvement': [
        {
          id: '9',
          name: 'LED Strip Lights',
          description: 'Color-changing LED strips to brighten your space',
          price: 800,
          rating: 4.2,
          explanation: 'These LED strips can transform your room with ambient lighting and create a more vibrant, welcoming atmosphere.',
          source: 'Amazon',
          affiliateLink: '#'
        },
        {
          id: '10',
          name: 'Indoor Plants Set',
          description: 'Low-maintenance plants to add life to your space',
          price: 1500,
          rating: 4.6,
          explanation: 'Indoor plants not only improve air quality but also add natural beauty and life to any room.',
          source: 'Amazon',
          affiliateLink: '#'
        }
      ],
      'general': [
        {
          id: '11',
          name: 'Universal Problem Solver',
          description: 'A versatile product that can help with various needs',
          price: 2000,
          rating: 4.0,
          explanation: 'This product is designed to address common everyday problems and improve your quality of life.',
          source: 'Demo Store',
          affiliateLink: '#'
        }
      ]
    };

    const byProblem = mockProducts[intent.problem];
    if (byProblem && byProblem.length > 0) return byProblem;

    // Universal fallback: keyword-based recommendations (1 primary + related variants)
    const query = (intent?.keywords?.join(' ') || intent?.problem || 'recommended').toString();
    return this.generateKeywordBasedRecommendations(query);
  }

  // Generate store search result items as product-like cards
  generateStoreSearchResults(query) {
    const q = encodeURIComponent(query);
    return [
      {
        id: `search-amazon-${q}`,
        name: `Search on Amazon for "${query}"`,
        description: 'Open Amazon results tailored to your query',
        price: 0,
        rating: 0,
        explanation: 'Browse Amazon listings matching your need to compare options and prices.',
        source: 'Amazon',
        brand: 'Amazon',
        category: 'Search',
        affiliateLink: `https://www.amazon.in/s?k=${q}`
      },
      {
        id: `search-flipkart-${q}`,
        name: `Search on Flipkart for "${query}"`,
        description: 'Open Flipkart results tailored to your query',
        price: 0,
        rating: 0,
        explanation: 'Browse Flipkart listings matching your need to compare options and prices.',
        source: 'Flipkart',
        brand: 'Flipkart',
        category: 'Search',
        affiliateLink: `https://www.flipkart.com/search?q=${q}`
      },
      {
        id: `search-croma-${q}`,
        name: `Search on Croma for "${query}"`,
        description: 'Open Croma results tailored to your query',
        price: 0,
        rating: 0,
        explanation: 'Check electronics options on Croma matching your query.',
        source: 'Croma',
        brand: 'Croma',
        category: 'Search',
        affiliateLink: `https://www.croma.com/search/?text=${q}`
      },
      {
        id: `search-reliance-${q}`,
        name: `Search on Reliance Digital for "${query}"`,
        description: 'Open Reliance Digital results tailored to your query',
        price: 0,
        rating: 0,
        explanation: 'Explore Reliance Digital listings matching your need.',
        source: 'Reliance Digital',
        brand: 'Reliance Digital',
        category: 'Search',
        affiliateLink: `https://www.reliancedigital.in/search?q=${q}:relevance`
      },
      {
        id: `search-google-${q}`,
        name: `Google Shopping results for "${query}"`,
        description: 'Open Google Shopping for broad comparison',
        price: 0,
        rating: 0,
        explanation: 'Compare across multiple stores and filter by price and rating.',
        source: 'Google Shopping',
        brand: 'Google',
        category: 'Search',
        affiliateLink: `https://www.google.com/search?tbm=shop&q=${q}`
      }
    ];
  }

  // Generate keyword-based recommendations: 1 primary (exact) + related variants
  generateKeywordBasedRecommendations(query) {
    const base = (query || '').trim();
    if (!base) {
      return [];
    }
    const variants = this.expandQueryVariants(base);
    const toCard = (name, idx) => ({
      id: `kw-${encodeURIComponent(name)}-${idx}`,
      name,
      description: idx === 0 ? `Primary search for "${base}"` : `Related to "${base}"`,
      price: 0,
      rating: 0,
      explanation: idx === 0
        ? `Primary search for "${base}". Use compare buttons to view across stores.`
        : `Related alternative for "${base}" you might consider.`,
      source: 'Amazon',
      category: 'Search',
      affiliateLink: `https://www.amazon.in/s?k=${encodeURIComponent(name)}`
    });
    const cards = [toCard(base, 0), ...variants.map((v, i) => toCard(v, i + 1))];
    return cards.slice(0, 8);
  }

  // Expand a query into related variants (simple heuristics)
  expandQueryVariants(base) {
    const words = base.toLowerCase();
    const suggestions = new Set();

    // Generic expansions applicable to most queries
    suggestions.add(`${base} kit`);
    suggestions.add(`${base} set`);
    suggestions.add(`${base} accessories`);
    suggestions.add(`${base} best`);
    suggestions.add(`${base} budget`);
    suggestions.add(`${base} premium`);

    // Domain-specific examples
    if (words.includes('biryani')) {
      ['biryani maker', 'non veg biryani', 'biryani bowl', 'biryani ingredients', 'biryani rice', 'biryani masala']
        .forEach(s => suggestions.add(s));
    }
    if (words.includes('led') || words.includes('light')) {
      ['led strip', 'rgb led strip', 'ambient led lights', 'smart led strip', 'warm white led strip']
        .forEach(s => suggestions.add(s));
    }
    if (words.includes('back') && words.includes('pain')) {
      ['lumbar support pillow', 'ergonomic office chair', 'standing desk converter', 'back support belt', 'footrest under desk']
        .forEach(s => suggestions.add(s));
    }

    return Array.from(suggestions);
  }

  // Fallback response when API is not available
  getFallbackResponse(prompt) {
    // Simple keyword-based responses for demo purposes
    if (prompt.includes('analyze') && prompt.includes('intent')) {
      return JSON.stringify({
        problem: "general need",
        context: "general",
        requirements: [],
        tone: "neutral",
        categories: ["general"],
        keywords: ["help", "need"]
      });
    }
    
    if (prompt.includes('recommendations')) {
      return JSON.stringify([
        {
          id: 'demo-1',
          name: 'Demo Product',
          description: 'This is a demo product for testing purposes',
          price: 1000,
          rating: 4.0,
          explanation: 'This product can help with your needs.',
          source: 'Demo Store',
          affiliateLink: '#'
        }
      ]);
    }
    
    // For explanation requests, return a simple string
    return 'This product can help address your needs by providing a practical solution.';
  }
}

export default new AIService();
