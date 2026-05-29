import Produto from "../models/Produto.js";

// Criar um novo produto (POST)
export async function criarProduto(req, res) {
  const produto = await Produto.create(req.body);
  res.status(201).json(produto);
}

// Listar todos os produtos (GET)
export async function listarProdutos(req, res) {
  const produtos = await Produto.find();
  res.json(produtos);
}

// Buscar um produto específico por ID (GET)
export async function buscarProduto(req, res) {
  const produto = await Produto.findById(req.params.id);
  res.json(produto);
}

// Listar produtos por preço crescente (GET)
export async function precoCrescente(req, res) {
  const produtos = await Produto.find().sort({ preco: 1 });
  res.json(produtos);
}

// Listar produtos por preço decrescente (GET)
export async function precoDecrescente(req, res) {
  const produtos = await Produto.find().sort({ preco: -1 });
  res.json(produtos);
}

// Atualizar um produto por ID (PUT)
export async function atualizarProduto(req, res) {
  const produto = await Produto.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(produto);
}

// Eliminar um produto por ID (DELETE)
export async function eliminarProduto(req, res) {
  await Produto.findByIdAndDelete(req.params.id);
  res.json({ mensagem: "Produto eliminado com sucesso" });
}