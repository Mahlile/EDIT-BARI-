
import { GoogleGenAI, Type } from "@google/genai";
import { GeneratorInput, GeneratedContent } from "../types";

export const generateBengaliContent = async (input: GeneratorInput): Promise<GeneratedContent> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `
    Generate creative, rhythmic, and emotional Bengali content for a personalized gift.
    User Details:
    - Name: ${input.name}
    - Occasion: ${input.occasion}
    - Mood: ${input.mood}
    - Additional Details: ${input.additionalInfo || 'N/A'}

    Please provide:
    1. "lyrics": A FULL SONG (at least 16-20 lines). 
       - Format the lyrics in stanzas (4 lines per block, then a blank line/double newline).
       - Use proper Bengali punctuation (comma, dari ।).
       - Ensure it is a complete, well-structured song.
    2. "caption": A catchy social media style caption with emojis.
    3. "wishes": A warm, heart-touching wish in Bengali.

    Guidelines:
    - Language: Poetic, natural, and soulful Bengali.
    - Rhyme: High-quality rhyming scheme (chondo).
    - Tone: ${input.mood} and celebratory.
    - Personalization: Naturally include "${input.name}".
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          lyrics: { type: Type.STRING, description: 'Long stanza-based Bengali lyrics.' },
          caption: { type: Type.STRING, description: 'Social media caption.' },
          wishes: { type: Type.STRING, description: 'Heartfelt wish.' },
        },
        required: ['lyrics', 'caption', 'wishes']
      }
    }
  });

  try {
    const data = JSON.parse(response.text.trim());
    return data as GeneratedContent;
  } catch (error) {
    console.error("Failed to parse Gemini response:", error);
    throw new Error("Bengali content generation failed. Please try again.");
  }
};
