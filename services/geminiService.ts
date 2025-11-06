
import { GoogleGenAI } from "@google/genai";
import { fileToBase64 } from "../utils/fileUtils";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY is not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export async function extractTextFromFile(file: File): Promise<string> {
  const base64Data = await fileToBase64(file);
  const filePart = {
    inlineData: {
      mimeType: file.type,
      data: base64Data,
    },
  };
  
  const prompt = "Extraire tout le texte lisible de ce fichier. Si c'est une image ou un PDF scanné, utilise l'OCR. Si c'est un document texte, un PDF, ou une feuille de calcul, extrais le contenu textuel de manière structurée. Ne fournis aucune explication ou formatage markdown, seulement le texte brut extrait.";

  const textPart = {
    text: prompt
  };

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: { parts: [filePart, textPart] },
  });

  return response.text;
}
