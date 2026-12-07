import express from "express";

import paletteRoutes from "./routes/paletteRoutes.js";

const app = express();

app.use(express.json());

// Registro de rotas
app.use("/api/palettes", paletteRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "Palettie Backend está funcionando!",
  });
});

export default app;
