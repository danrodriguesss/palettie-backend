import "dotenv/config";

import { generatePaletteWithGemini } from "../src/services/geminiService.js";

const testGemini = async () => {
  try {
    console.log("Solicitando paleta ao Gemini...\n");

    const result = await generatePaletteWithGemini(
      "Uma paleta minimalista inspirada na natureza, com tons terrosos e suaves.",
    );

    console.log("Paleta gerada com sucesso!\n");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("Erro ao testar Gemini:", error);
  }
};

testGemini();
