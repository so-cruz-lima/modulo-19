import ProdutoDAO from "../data/produtoDao.js";

const ProdutoService = {
  listar() {
    return ProdutoDAO.listar();
  },

  cadastrar(produto) {
    if (!produto.nome?.trim()) {
      throw new Error("Nome é obrigatório");
    }

    if (!produto.preco || produto.preco <= 0) {
      throw new Error("Preço deve ser maior que zero");
    }

    if (!produto.descricao?.trim()) {
      throw new Error("Descrição é obrigatória");
    }

    if (!produto.imagem?.trim()) {
      throw new Error("Imagem é obrigatória");
    }

    return ProdutoDAO.inserir(produto);
  },

  atualizar(id, dados) {
    const produto = ProdutoDAO.buscarPorId(id);

    if (!produto) {
      throw new Error("Produto não encontrado");
    }

    return ProdutoDAO.atualizar(id, dados);
  },

  remover(id) {
    const produto = ProdutoDAO.buscarPorId(id);

    if (!produto) {
      throw new Error("Produto não encontrado");
    }

    return ProdutoDAO.remover(id);
  },
};

export default ProdutoService;
