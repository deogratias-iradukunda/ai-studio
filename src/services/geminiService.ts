import { GoogleGenAI, Type, Modality } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export const geminiService = {
  async chat(message: string, history: { role: string, text: string }[], systemInstruction: string) {
    // We use generateContent with historical context for stateless calls
    const contents = history.map(h => ({
      role: h.role === 'ai' || h.role === 'model' ? 'model' : 'user',
      parts: [{ text: h.text }]
    }));

    // Add the new message
    contents.push({
      role: 'user',
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents,
      config: {
        systemInstruction,
      },
    });

    return response.text || "I'm sorry, I couldn't process that.";
  },

  async correctGrammar(text: string, language: string) {
    const prompt = `Correct the grammar of the following ${language} text. If there are no errors, say "Perfect!". Otherwise, provide the correction and a brief explanation in English. Use JSON format.`;
    
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt + "\n\nText: " + text,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              isCorrect: { type: Type.BOOLEAN },
              correction: { type: Type.STRING },
              explanation: { type: Type.STRING }
            },
            required: ["isCorrect", "correction", "explanation"]
          }
        }
      });

      return JSON.parse(response.text || "{}");
    } catch (error) {
      console.error("Grammar check failed:", error);
      return { isCorrect: true, correction: text, explanation: "" };
    }
  },

  async translate(text: string, targetLang: string) {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Translate the following text to ${targetLang}: "${text}"`
    });
    return response.text || text;
  },

  async generateTTS(text: string, voice: 'Puck' | 'Charon' | 'Kore' | 'Fenrir' | 'Zephyr' = 'Kore') {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.1-flash-tts-preview",
        contents: [{ parts: [{ text }] }],
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: voice },
            },
          },
        },
      });

      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (base64Audio) {
        return `data:audio/wav;base64,${base64Audio}`;
      }
    } catch (error) {
      console.error("TTS generation failed:", error);
    }
    return null;
  }
};
