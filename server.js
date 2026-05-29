import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

// Inicializa a ligação com o MongoDB
connectDB();

// Coloca o servidor a escutar na porta 3000
app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});