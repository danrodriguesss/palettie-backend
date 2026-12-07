import { Router } from "express";

const paletteRoutes = Router();

paletteRoutes.post("/", (req, res) => {
  const { prompt } = req.body;

  if (!prompt || typeof prompt !== "string" || !prompt.trim()) {
    return res.status(400).json({
      message: "O prompt é obrigatório.",
    });
  }

  return res.status(200).json({
    message: "Prompt recebido com sucesso!",
    prompt,
  });
});

export default paletteRoutes;
