import { Router } from "express";
import { generatePaletteWithGemini } from "../services/geminiService.js";

const paletteRoutes = Router();

paletteRoutes.post("/", async (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      message: "O prompt é obrigatório.",
    });
  }

  try {
    const palette = await generatePaletteWithGemini(prompt);

    return res.status(200).json(palette);
  } catch (error) {
    console.error("Erro ao gerar paleta:", error);

    return res.status(502).json({
      message: "Não foi possível gerar sua paleta.",
    });
  }
});

export default paletteRoutes;
