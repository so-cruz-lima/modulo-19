import { useEffect, useState } from "react";

import ProdutoForm from "../components/produtoForm/ProdutoForm";
import ProdutoList from "../components/produtoList/ProdutoList";

import ProdutoService from "../services/produtoService.js";
import "./Home.css"


function Home() {
  const [produtos, setProdutos] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const produtos = ProdutoService.listar();

        setProdutos(produtos);
      } catch (error) {
        setErro(error.message);
      } finally {
        setCarregando(false);
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  function adicionarProduto(novoProduto) {
    try {
      const produto =
        ProdutoService.cadastrar(novoProduto);

      setProdutos((produtosAtuais) => [
        ...produtosAtuais,
        produto,
      ]);

      setErro("");
    } catch (error) {
      setErro(error.message);
    }
  }

  return (
    <main className="container">
      <section className="cabecalho">
        <h1>Catálogo de Produtos</h1>

        <p>
          Confira nossos produtos e cadastre novos
          itens.
        </p>
      </section>

      <ProdutoForm
        onAdicionarProduto={adicionarProduto}
      />

      {erro && (
        <p className="erro">
          {erro}
        </p>
      )}

      {carregando ? (
        <p className="carregando">
          Carregando...
        </p>
      ) : (
        <ProdutoList listaDeProdutos={produtos} />
      )}
    </main>
  );
}

export default Home;
