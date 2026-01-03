
import { GoogleGenAI } from "@google/genai";

export const getHRInsights = async (data: string) => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `As an HR analytics assistant, analyze the following organizational data and provide a brief, professional summary of 3 key insights or trends. Keep it concise. Data: ${data}`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 500,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate insights at this time.";
  }
};
