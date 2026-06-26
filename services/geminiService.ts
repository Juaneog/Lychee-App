import { GoogleGenAI } from "@google/genai";
import { getSystemInstruction } from '../constants';
import { Profile } from "../App";
import { Translation } from "../localization/en";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        resolve(''); // Should not happen with readAsDataURL
      }
    };
    reader.readAsDataURL(file);
  });
  
  const base64EncodedData = await base64EncodedDataPromise;
  
  return {
    inlineData: {
      data: base64EncodedData,
      mimeType: file.type,
    },
  };
};

export const analyzeArtwork = async (imageFile: File, profile: Profile, t: Translation): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  const imagePart = await fileToGenerativePart(imageFile);
  const systemInstruction = getSystemInstruction(profile, t);

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: {
      parts: [
        imagePart,
        { text: t.prompts.user }
      ]
    },
    config: {
      systemInstruction: systemInstruction
    }
  });

  // Extract the text and clean up the markdown backticks if Gemini adds them
  let text = response.text.trim();
  if (text.startsWith('```') && text.endsWith('```')) {
    text = text.replace(/^```(markdown)?\n|```$/g, '').trim();
  }
  
  return text;
};