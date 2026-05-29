import express from "express";
import produtoRoutes from "./routes/produto.routes.js";

const app = express();

// Middleware para permitir que o Express entenda corpos em formato JSON
app.use(express.json());

// Definição do prefixo global de rotas para produtos
app.use("/produtos", produtoRoutes);

export default app;