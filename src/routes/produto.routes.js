import {Router} from "express";
import {
    criarProduto
} from "../controllers/produto.controller.js";
const router = Router();
router.post("/", criarProduto);
export default router;