import { Router } from "express";
import {
  criarProduto,
  listarProdutos,
  buscarProduto,
  precoCrescente,
  precoDecrescente,
  atualizarProduto,
  eliminarProduto // Nota: Nos slides finais aparece indicado como deletarProduto
} from "../controllers/produto.controller.js";

const router = Router();

// Rotas base apresentadas nos primeiros slides (Páginas 6 e 10)
router.post("/", criarProduto);
router.get("/", listarProdutos);

// Rotas de ordenação adicionadas a meio do documento (Páginas 14 e 16)
router.get("/crescente", precoCrescente);
router.get("/decrescente", precoDecrescente);

// Rotas de manipulação por ID adicionadas nos slides finais (Páginas 12 e finais)
router.get("/:id", buscarProduto);
router.put("/:id", atualizarProduto);
router.delete("/:id", eliminarProduto);

export default router;