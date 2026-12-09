import { GoogleGenAI, Type } from "@google/genai";

import { retry } from "../utils/retry.js";
import type { PaletteResponse } from "../types/palette.js";

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  throw new Error("GEMINI_API_KEY não foi definida no arquivo .env");
}

export const ai = new GoogleGenAI({ apiKey });

export const generatePaletteWithGemini = async (
  prompt: string,
): Promise<PaletteResponse> => {
  const response = await retry(() =>
    ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: `Crie uma paleta de cores com base nesta descrição: ${prompt}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            description: {
              type: Type.STRING,
            },
            colors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: {
                    type: Type.STRING,
                  },
                  hex: {
                    type: Type.STRING,
                  },
                },
                required: ["name", "hex"],
              },
            },
          },
          required: ["description", "colors"],
        },
      },
    }),
  );

  const result = JSON.parse(response.text ?? "");

  if (!Array.isArray(result.colors) || result.colors.length !== 5) {
    throw new Error("O Gemini não retornou exatamente cinco cores.");
  }

  return result as PaletteResponse;
};
