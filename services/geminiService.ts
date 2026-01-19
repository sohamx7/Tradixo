
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getGeminiHelp = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: "You are a friendly and knowledgeable gaming marketplace assistant called 'Nexus AI'. Help users with account valuations, safe trading tips, and game-specific questions. Keep answers concise and gamer-friendly.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Sorry, I'm having trouble connecting to the Nexus network right now.";
  }
};

export const generateListingDescription = async (details: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate a catchy, professional gaming account marketplace description for these details: ${details}`,
      config: {
        systemInstruction: "You create high-converting sales descriptions for gaming accounts. Use bullet points and emphasize key features. Don't be too wordy.",
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return details;
  }
};
