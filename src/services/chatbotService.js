import axios from 'axios';

// IMPORTANT: In a real production app, this call should be proxied through a backend 
// to protect the API key. Since this is a frontend-only demo environment or prototype, 
// we will simulate the structure or use a direct call if a key was provided (but one isn't by default).
// For now, we will mock the response if no key is present to ensure functionality.

const OPENAI_API_URL = 'https://api.openai.com/v1/chat/completions';

export const sendMessageToAI = async (messages, portfolioContext) => {
  const apiKey = import.meta.env.VITE_OPENAI_API_KEY;

  // Prepare system prompt with portfolio context
  const systemPrompt = {
    role: 'system',
    content: `You are an expert financial portfolio assistant. You have access to the user's current portfolio data:
    
    Current Portfolio:
    - Total Value: $${portfolioContext.totalValue}
    - Total Gain/Loss: $${portfolioContext.totalGainLoss}
    - Stocks: $${portfolioContext.stocksValue} (${portfolioContext.stocksPercentage}%)
    - Bonds: $${portfolioContext.bondsValue} (${portfolioContext.bondsPercentage}%)
    - Cash: $${portfolioContext.cashValue} (${portfolioContext.cashPercentage}%)
    
    Top Holdings:
    ${JSON.stringify(portfolioContext.topHoldings, null, 2)}
    
    Provide concise, helpful, and financially sound insights based on this data. Be professional but conversational. Format currency appropriately.`
  };

  if (!apiKey) {
    // Mock response for demo purposes if no API key is set
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simple keyword matching for mock responses
        const lastMsg = messages[messages.length - 1].content.toLowerCase();
        let responseContent = "I can analyze your portfolio based on the current market data. What would you like to know?";

        if (lastMsg.includes('best') || lastMsg.includes('perform')) {
          responseContent = "Based on your current holdings, I'd need to analyze the specific return rates of your individual stocks. Generally, look for the assets with the highest 'Return %' in your Stocks table.";
        } else if (lastMsg.includes('profit') || lastMsg.includes('gain')) {
          responseContent = `Your total portfolio gain/loss is currently ${portfolioContext.totalGainLoss >= 0 ? '+' : ''}$${portfolioContext.totalGainLoss}. This represents your overall performance across all tracked assets.`;
        } else if (lastMsg.includes('allocation') || lastMsg.includes('split')) {
          responseContent = `Your portfolio is allocated as follows: ${portfolioContext.stocksPercentage}% in Stocks, ${portfolioContext.bondsPercentage}% in Bonds, and ${portfolioContext.cashPercentage}% in Cash.`;
        } else if (lastMsg.includes('hello') || lastMsg.includes('hi')) {
           responseContent = "Hello! I'm your AI financial assistant. I have access to your real-time portfolio data. How can I help you today?";
        }

        resolve({
          role: 'assistant',
          content: responseContent
        });
      }, 1500);
    });
  }

  try {
    const response = await axios.post(
      OPENAI_API_URL,
      {
        model: 'gpt-3.5-turbo',
        messages: [systemPrompt, ...messages],
        
        temperature: 0.7,
        max_tokens: 500,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
        },
      }
    );

    return response.data.choices[0].message;
  } catch (error) {
    console.error('Error calling AI service:', error);
    throw new Error('Failed to get response from AI service.');
  }
};