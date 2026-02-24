
import { GoogleGenAI, Type } from "@google/genai";
import { Product } from "../types";

// Fix: Moved AI initialization inside functions to ensure up-to-date API key usage and added responseSchema
export const getSmartProductSearch = async (query: string, products: Product[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `
        You are a smart shopping assistant for an e-commerce store in Bangladesh.
        The user query is: "${query}"
        The available products are provided in JSON format below.
        Return a list of IDs of products that match the user's intent the best. 
        Intent can be name, category, or even conceptual (e.g., "something for a wedding").
        Products: ${JSON.stringify(products.map(p => ({ id: p.id, name: p.name, nameBn: p.nameBn, category: p.category, description: p.description })))}
        
        Respond ONLY with a JSON array of IDs.
      `,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.STRING,
            description: "The ID of the matching product"
          }
        }
      }
    });

    const text = response.text || "[]";
    const result = JSON.parse(text);
    return result as string[];
  } catch (error) {
    console.error("Gemini Search Error:", error);
    return null;
  }
};

export const getAIRecommendation = async (userHistory: string[]) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Suggest a shopping category or item for a user who previously looked at: ${userHistory.join(", ")}. Keep it short and friendly in both English and Bengali.`
    });
    return response.text;
  } catch (error) {
    return "Check out our latest arrivals!";
  }
};
