
import { GoogleGenAI } from "@google/genai";

export const generateInteriorDesign = async (base64Image: string, style: string): Promise<string[]> => {
  // Directly using process.env.API_KEY to initialize GoogleGenAI client
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  // Clean base64 string
  const data = base64Image.replace(/^data:image\/(png|jpeg|webp);base64,/, "");

  const prompt = `Redesign this room in a ${style} style. Ensure the furniture layout remains similar but the aesthetic, materials, and lighting are transformed to perfectly match the ${style} interior design style. High quality, professional architectural photography style.`;

  try {
    // Generate 4 proposals. Note: Gemini currently handles one generation per request best.
    // To get 4 "unique" ones quickly, we can run them in parallel.
    const tasks = Array(4).fill(null).map(() => 
      ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [
            { inlineData: { data, mimeType: 'image/png' } },
            { text: prompt }
          ]
        }
      })
    );

    const results = await Promise.all(tasks);
    
    const imageUrls: string[] = [];
    
    for (const response of results) {
        if (response.candidates?.[0]?.content?.parts) {
            for (const part of response.candidates[0].content.parts) {
                if (part.inlineData) {
                    imageUrls.push(`data:image/png;base64,${part.inlineData.data}`);
                }
            }
        }
    }

    return imageUrls;
  } catch (error) {
    console.error("Error generating design:", error);
    throw error;
  }
};
