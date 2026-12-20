
import { useState } from "react";
import styled from "styled-components";

// Card principal
const Card = styled.article`
  overflow: hidden;
  background: white;
  border-radius: 12px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);

  transition:
    transform 0.2s,
    box-shadow 0.2s;

  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.12);
  }
`;

// Imagem do produto
const Imagem = styled.img`
  display: block;
  width: 100%;
  height: 200px;
  object-fit: cover;
`;

// Conteúdo do produto
const Conteudo = styled.div`
  padding: 20px;

  h2 {
    margin-bottom: 10px;
  }
`;

// Descrição
const Descricao = styled.p`
  min-height: 48px;
  margin-bottom: 15px;
  color: #6b7280;
  line-height: 1.5;
`;

// Preço
const Preco = styled.strong`
  color: #4f46e5;
  font-size: 1.2rem;
`;

// Botão com cor dinâmica
const Botao = styled.button`
  width: 100%;
  margin-top: 15px;
  padding: 10px;
  border: none;
  border-radius: 6px;

  background-color: ${({ $adicionado }) =>
    $adicionado ? "#198754" : "#6c757d"};

  color: white;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;

  transition: background-color 0.2s;

  &:hover {
    opacity: 0.9;
  }
`;

function ProdutoCard({ nome, preco, imagem, descricao }) {
  const [adicionado, setAdicionado] = useState(false);

  function handleAdicionar() {
    setAdicionado(!adicionado);
  }

  return (
    <Card>
      <Imagem src={imagem} alt={nome} />

      <Conteudo>
        <h2>{nome}</h2>

        <Descricao>{descricao}</Descricao>

        <Preco>
          R$ {Number(preco).toFixed(2).replace(".", ",")}
        </Preco>

        <Botao
          $adicionado={adicionado}
          onClick={handleAdicionar}
        >
          {adicionado
            ? "Adicionado ao carrinho"
            : "Adicionar ao carrinho"}
        </Botao>
      </Conteudo>
    </Card>
  );
}

export default ProdutoCard;
