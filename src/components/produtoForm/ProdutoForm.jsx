import { useState } from "react";
import "./ProdutoForm.css";

function ProdutoForm({ onAdicionarProduto }) {
  const [nome, setNome] = useState("");
  const [preco, setPreco] = useState("");
  const [descricao, setDescricao] = useState("");
  const [imagem, setImagem] = useState("");
  

  function handleSubmit(event) {
    event.preventDefault();

    const novoProduto = {
      id: Date.now(),
      nome,
      preco: Number(preco),
      descricao,
      imagem,
    };

    onAdicionarProduto(novoProduto);

    setNome("");
    setPreco("");
    setDescricao("");
    setImagem("");
    
  }

  return (
    <form className="produto-form" onSubmit={handleSubmit}>
      <h2>Cadastrar produto</h2>

      <div className="campo">
        <label htmlFor="nome">Nome</label>

        <input
          id="nome"
          type="text"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
          placeholder="Nome do produto"
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="preco">Preço</label>

        <input
          id="preco"
          type="number"
          min="0"
          step="0.01"
          value={preco}
          onChange={(event) => setPreco(event.target.value)}
          placeholder="99.90"
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="imagem">Imagem</label>

        <input
          id="Imagem"
          type="text"
          value={imagem}
          onChange={(event) => setImagem(event.target.value)}
          placeholder="https://picsum.photos/400/300"
          required
        />
      </div>

      <div className="campo">
        <label htmlFor="descricao">Descrição</label>

        <textarea
          id="descricao"
          value={descricao}
          onChange={(event) => setDescricao(event.target.value)}
          placeholder="Descrição do produto"
          required
        />
      </div>

      <button type="submit">
        Adicionar produto
      </button>
    </form>
  );
}

export default ProdutoForm;
