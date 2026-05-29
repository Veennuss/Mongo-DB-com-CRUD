import Produto from "../models/Produto.js";
export async function criarProduto(req, res) {
    const produto = await Produto.create(req.body);
    res.status(201).json(produto);
}