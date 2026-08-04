import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return null;
  return new GoogleGenAI({
    apiKey: key,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
};

// Algorithmic Fallback for Suggested Bid calculation
function calculateAlgorithmicSuggestedBid(item: any, currencySymbol: string = '$') {
  const currentBid = Number(item.currentBid) || 0;
  const startingBid = Number(item.startingBid) || 0;
  const bidsCount = Number(item.bidsCount) || (item.bids ? item.bids.length : 0);
  const buyItNowPrice = item.buyItNowPrice ? Number(item.buyItNowPrice) : null;

  // Calculate increment step based on price magnitude
  let baseIncrement = 10;
  if (currentBid < 30) baseIncrement = 2.5;
  else if (currentBid < 100) baseIncrement = 5;
  else if (currentBid < 300) baseIncrement = 15;
  else if (currentBid < 1000) baseIncrement = 25;
  else if (currentBid < 2500) baseIncrement = 50;
  else baseIncrement = 100;

  // Velocity factor
  if (bidsCount > 8) {
    baseIncrement = Math.round(baseIncrement * 1.5);
  } else if (bidsCount > 4) {
    baseIncrement = Math.round(baseIncrement * 1.25);
  }

  let conservativeInc = Math.max(1, Math.round(baseIncrement * 0.5));
  let optimalInc = baseIncrement;
  let aggressiveInc = Math.round(baseIncrement * 2);

  let suggestedBidAmount = currentBid + optimalInc;

  // Cap at Buy It Now if present
  if (buyItNowPrice && suggestedBidAmount >= buyItNowPrice) {
    suggestedBidAmount = buyItNowPrice;
  }

  const conservativeBid = Math.min(buyItNowPrice || Infinity, currentBid + conservativeInc);
  const aggressiveBid = Math.min(buyItNowPrice || Infinity, currentBid + aggressiveInc);

  // Strategy tag selection
  let strategyTag = "Momentum Strike";
  if (bidsCount > 6) strategyTag = "Aggressive Outbid";
  else if (buyItNowPrice && (buyItNowPrice - currentBid) < baseIncrement * 3) strategyTag = "Value Lock";
  else if (currentBid < startingBid * 1.2) strategyTag = "Early Advantage";

  const winProb = Math.min(94, Math.max(68, 75 + Math.round((optimalInc / Math.max(1, currentBid)) * 100)));

  return {
    suggestedBidAmount,
    winningProbability: winProb,
    strategyTag,
    rationale: `An optimal bid of ${currencySymbol}${suggestedBidAmount.toLocaleString()} (+${currencySymbol}${optimalInc}) outperforms recent bid momentum while staying within fair market valuation for ${item.category || 'this category'}.`,
    marketTrendInsight: `Items in '${item.category || 'general'}' with ${bidsCount} active bids show a 78% winning conversion when advancing the bid by ~${Math.round((optimalInc / Math.max(1, currentBid)) * 100 || 10)}%.`,
    tiers: {
      conservative: conservativeBid,
      optimal: suggestedBidAmount,
      aggressive: aggressiveBid
    }
  };
}

// API Route for AI Suggested Bid
app.post('/api/suggest-bid', async (req, res) => {
  try {
    const { item, countryCode, currencySymbol = '$' } = req.body;

    if (!item || typeof item.currentBid !== 'number') {
      return res.status(400).json({ error: 'Valid item object with currentBid required' });
    }

    const ai = getGeminiClient();

    if (!ai) {
      // Fallback if no API key is present
      const fallback = calculateAlgorithmicSuggestedBid(item, currencySymbol);
      return res.json(fallback);
    }

    // Prepare Gemini Request
    const prompt = `You are the Bidding Wars AI Market Engine. Analyze this item auction and compute the optimal suggested bid increment and strategy.

Item Details:
- Title: "${item.title}"
- Category: "${item.category}"
- Condition: "${item.condition || 'Good'}"
- Starting Price: ${currencySymbol}${item.startingBid}
- Current Highest Bid: ${currencySymbol}${item.currentBid}
- Buy-It-Now Price: ${item.buyItNowPrice ? currencySymbol + item.buyItNowPrice : 'None'}
- Number of Bids: ${item.bidsCount || (item.bids ? item.bids.length : 0)}
- Country/Market context: ${countryCode || 'Global'}

Generate a strategic bid recommendation in JSON format matching the schema.
Requirements:
1. "suggestedBidAmount" MUST be strictly greater than ${item.currentBid}.
2. "winningProbability" MUST be an integer percentage between 65 and 96.
3. "strategyTag" MUST be one of: "Aggressive Outbid", "Momentum Strike", "Value Lock", "Sniper Increment", or "Market Advantage".
4. "rationale" MUST be a clear 2-sentence explanation of why this bid increment gives the bidder an advantage over current momentum.
5. "marketTrendInsight" MUST give a 1-sentence market trend comparison for ${item.category}.
6. "tiers" MUST contain "conservative", "optimal", and "aggressive" bid amounts, all > ${item.currentBid}.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.6-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            suggestedBidAmount: { type: Type.NUMBER },
            winningProbability: { type: Type.NUMBER },
            strategyTag: { type: Type.STRING },
            rationale: { type: Type.STRING },
            marketTrendInsight: { type: Type.STRING },
            tiers: {
              type: Type.OBJECT,
              properties: {
                conservative: { type: Type.NUMBER },
                optimal: { type: Type.NUMBER },
                aggressive: { type: Type.NUMBER }
              },
              required: ["conservative", "optimal", "aggressive"]
            }
          },
          required: ["suggestedBidAmount", "winningProbability", "strategyTag", "rationale", "marketTrendInsight", "tiers"]
        }
      }
    });

    if (response && response.text) {
      const parsed = JSON.parse(response.text.trim());
      // Validate that suggested bid is strictly greater than current bid
      if (parsed.suggestedBidAmount <= item.currentBid) {
        parsed.suggestedBidAmount = item.currentBid + 10;
        parsed.tiers.optimal = parsed.suggestedBidAmount;
      }
      return res.json(parsed);
    } else {
      throw new Error('Empty Gemini response');
    }

  } catch (error) {
    console.warn('Gemini API call error or fallback:', error);
    // Graceful Fallback
    const fallback = calculateAlgorithmicSuggestedBid(req.body?.item || {}, req.body?.currencySymbol || '$');
    return res.json(fallback);
  }
});

// Health Endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Setup Vite Development or Production Static Serving
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bidding Wars Full-Stack Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
