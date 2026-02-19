
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = process.env.API_KEY;

export const generateSmartDescription = async (productName: string) => {
  if (!API_KEY) return "No description available.";
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Write a short, appetizing 2-sentence marketing description for a Nigerian grocery item called "${productName}". Mention its freshness and local quality.`,
    });
    return response.text?.trim() || "Quality product from HasbyStores.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Fresh and high-quality Nigerian foodstuff.";
  }
};

export const getSmartShoppingAssistant = async (query: string) => {
  if (!API_KEY) return null;
  
  const ai = new GoogleGenAI({ apiKey: API_KEY });
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `You are a shopping assistant for HASBYSTORES, a Nigerian grocery store. A customer asks: "${query}". Provide a helpful, short response in Nigerian English (Pidgin or Formal) recommending what they might need. Keep it under 50 words.`,
    });
    return response.text?.trim();
  } catch (error) {
    return "I can help you find the best groceries! What are you looking for today?";
  }
};
