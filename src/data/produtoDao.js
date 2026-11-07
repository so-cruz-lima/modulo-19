import produtosMock from "../assets/produtos.js";

let produtos = [...produtosMock];

const ProdutoDAO = {
  listar() {
    return [...produtos];
  },

  buscarPorId(id) {
    return produtos.find(
      (produto) => produto.id === id
    );
  },

  inserir(produto) {
    const novoProduto = {
      ...produto,
      id: Date.now(),
    };

    produtos.push(novoProduto);

    return novoProduto;
  },

  atualizar(id, dados) {
    produtos = produtos.map((produto) =>
      produto.id === id
        ? { ...produto, ...dados }
        : produto
    );

    return this.buscarPorId(id);
  },

  remover(id) {
    produtos = produtos.filter(
      (produto) => produto.id !== id
    );
  }
};

export default ProdutoDAO;