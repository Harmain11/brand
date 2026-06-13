import { GoogleGenAI } from "@google/genai";
import { BrandInfo } from "../types";

export async function fetchBrandInfo(brandName: string): Promise<Partial<BrandInfo>> {
  const apiKey = process.env.API_KEY;

  if (!apiKey) {
    throw new Error("REPLIT SETUP ERROR: Go to the Padlock (Secrets) icon on the left. Add a secret with key 'API_KEY' and paste your Gemini key.");
  }

  const ai = new GoogleGenAI({ apiKey });

  try {
    const prompt = `Perform research for the brand: "${brandName}". 
    Look for information relevant to an Amazon Wholesale distributor.
    
    If you can't find something, say "Not found". 
    Don't use bolding (**).
    
    Labels to use:
    WEBSITE: 
    EMAIL: 
    PHONE: 
    ADDRESS: 
    WHOLESALE_PORTAL: 
    MAP_POLICY: 
    AMAZON_POLICY: 
    CONTACT_PERSON: 
    LINKEDIN_URL: `;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }],
      },
    });

    const text = (response.text || "").replace(/\*\*/g, ""); 
    
    const sources: string[] = [];
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    if (chunks) {
      chunks.forEach((chunk: any) => {
        if (chunk.web?.uri) sources.push(chunk.web.uri);
      });
    }

    const extract = (label: string) => {
      const regex = new RegExp(`${label}:\\s*(.*)`, 'i');
      const match = text.match(regex);
      return match?.[1]?.trim() || "Not found";
    };

    return {
      website: extract("WEBSITE"),
      email: extract("EMAIL"),
      phone: extract("PHONE"),
      address: extract("ADDRESS"),
      wholesaleUrl: extract("WHOLESALE_PORTAL"),
      mapPolicy: extract("MAP_POLICY"),
      amazonPolicy: extract("AMAZON_POLICY"),
      contactPerson: extract("CONTACT_PERSON"),
      linkedinUrl: extract("LINKEDIN_URL"),
      sources: Array.from(new Set(sources))
    };
  } catch (error: any) {
    console.error("Gemini Error:", error);
    if (error.message?.includes("API_KEY")) {
       throw new Error("API KEY ERROR: Your key is incorrect or missing from the Replit Padlock tool.");
    }
    throw new Error("Search Error: The AI is busy or reached its limit. Wait 1 minute and try again.");
  }
}
