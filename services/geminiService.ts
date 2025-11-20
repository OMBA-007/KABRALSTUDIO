import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateMarketingIdea = async (businessType: string, goal: string): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please configure the environment.";
  }

  try {
    const model = 'gemini-2.5-flash';
    const prompt = `You are a senior marketing strategist for Kabran Studio. 
    Generate a creative, actionable social media content idea for a business in the "${businessType}" industry. 
    Their main goal is: "${goal}".
    
    Format the response as a short, punchy paragraph followed by 3 relevant hashtags. Keep it under 150 words.`;

    const response = await ai.models.generateContent({
      model,
      contents: prompt,
    });

    return response.text || "Could not generate an idea at this time.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "An error occurred while contacting our AI strategist. Please try again later.";
  }
};
