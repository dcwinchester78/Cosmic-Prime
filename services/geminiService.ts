import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getCosmicExplanation(
  numberStr: string,
  isPrime: boolean,
  factor: string | null
): Promise<string> {
  try {
    const status = isPrime ? "PRIME" : "COMPOSITE";
    const factorText = factor ? `(divisible by ${factor})` : "";
    
    const prompt = `
      You are the Silver Surfer, wielding the Power Cosmic. 
      A user has presented the number "${numberStr}".
      Mathematical analysis confirms it is ${status} ${factorText}.
      
      Provide a brief, educational, and philosophically "cosmic" explanation of this result.
      If it is prime, explain why primes are the atoms of the universe.
      If it is composite, explain how it is built from smaller building blocks.
      Keep it under 100 words. Use a tone of vast, ancient wisdom.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    return response.text || "The cosmos is silent on this matter.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "The Power Cosmic is currently disrupted. I cannot explain this number further, but the mathematical truth stands.";
  }
}