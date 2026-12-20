
import ProdutoCard from "../produtoCard/ProdutoCard";
import "./ProdutoList.css";

function ProdutoList({ listaDeProdutos }) {
  return (
    <section className="catalogo">
      <h2>Produtos</h2>

      {listaDeProdutos.length === 0 ? (
        <p>Nenhum produto cadastrado.</p>
      ) : (
        <div className="produtos-grid">
          {listaDeProdutos.map((produto) => (
            <ProdutoCard
              key={produto.id}
              nome={produto.nome}
              preco={produto.preco}
              imagem={produto.imagem}
              descricao={produto.descricao}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProdutoList;
