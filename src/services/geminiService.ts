import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateAgentContent(
  model: string,
  systemInstruction: string,
  userPrompt: string,
  onStream?: (chunk: string) => void
) {
  try {
    // Note: We use the provided model if it's a Gemini model, otherwise fallback to flash
    const modelName = model.startsWith('gemini') ? model : 'gemini-3-flash-preview';
    
    const response = await ai.models.generateContentStream({
      model: modelName,
      contents: userPrompt,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
    });

    let fullText = "";
    for await (const chunk of response) {
      const text = chunk.text || "";
      fullText += text;
      if (onStream) onStream(text);
    }

    return fullText;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
