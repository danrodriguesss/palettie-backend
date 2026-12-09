import express from "express";
import cors from "cors";

import paletteRoutes from "./routes/paletteRoutes.js";

const app = express();

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "http://localhost:5173",
  }),
);

app.use(express.json());

// Registro de rotas
app.use("/api/palettes", paletteRoutes);

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "Palettie Backend está funcionando!",
  });
});

export default app;
