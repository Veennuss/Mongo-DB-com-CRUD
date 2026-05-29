import mongoose from "mongoose";

const produtoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: true
    },
    preco: {
      type: Number,
      required: true
    },
    estoque: {
      type: Number,
      default: 0
    }
  },
  {
    versionKey: false // Remove o campo __v gerado automaticamente pelo Mongoose
  }
);

export default mongoose.model("Produto", produtoSchema);