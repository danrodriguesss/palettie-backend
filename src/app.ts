import express from "express";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.status(200).json({
    message: "Palettie Backend está funcionando!",
  });
});

export default app;