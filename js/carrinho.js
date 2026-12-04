// Mantém o carrinho entre as páginas usando localStorage.
const CHAVE_CARRINHO = "habbis-carrinho";

function lerCarrinho() {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_CARRINHO)) || [];
    return Array.isArray(dados) ? dados : [];
  } catch {
    return [];
  }
}

function salvarCarrinho(carrinho) {
  localStorage.setItem(CHAVE_CARRINHO, JSON.stringify(carrinho));
}

function formatarPreco(centavos) {
  return (centavos / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

function adicionarProduto(id, nome, preco) {
  const carrinho = lerCarrinho();
  const produto = carrinho.find((item) => item.id === id);

  if (produto) {
    produto.quantidade++;
  } else {
    carrinho.push({ id, nome, preco, quantidade: 1 });
  }

  salvarCarrinho(carrinho);
}

// Os botões só existem no cardápio; esta condição permite reutilizar o arquivo nas páginas.
const botoesAdicionar = document.querySelectorAll("[data-adicionar-carrinho]");
const statusCarrinho = document.querySelector("#status-carrinho");

for (const botao of botoesAdicionar) {
  botao.addEventListener("click", function () {
    const card = botao.closest("[data-produto-id]");
    if (!card) return;

    adicionarProduto(
      card.dataset.produtoId,
      card.dataset.produtoNome,
      Number(card.dataset.precoCentavos),
    );

    if (statusCarrinho) {
      statusCarrinho.textContent = `${card.dataset.produtoNome} adicionado ao carrinho.`;
    }
  });
}

const conteudoCarrinho = document.querySelector("#conteudo-carrinho");

function criarBotao(texto, classe, acao, rotulo) {
  const botao = document.createElement("button");
  botao.type = "button";
  botao.className = classe;
  botao.textContent = texto;
  botao.setAttribute("aria-label", rotulo);
  botao.addEventListener("click", acao);
  return botao;
}

function renderizarCarrinho() {
  if (!conteudoCarrinho) return;

  const carrinho = lerCarrinho();
  conteudoCarrinho.replaceChildren();

  if (carrinho.length === 0) {
    const vazio = document.createElement("div");
    vazio.className = "item";
    const titulo = document.createElement("h2");
    titulo.textContent = "Seu carrinho está vazio";
    const texto = document.createElement("p");
    texto.textContent = "Explore o cardápio e escolha suas esfihas favoritas.";
    const link = document.createElement("a");
    link.className = "botao-cardapio";
    link.href = "./index.html";
    link.textContent = "Ver cardápio";
    vazio.append(titulo, texto, link);
    conteudoCarrinho.append(vazio);
    return;
  }

  const lista = document.createElement("div");
  lista.className = "lista-carrinho";
  let total = 0;

  for (const produto of carrinho) {
    const linha = document.createElement("article");
    linha.className = "linha-carrinho";

    const informacoes = document.createElement("div");
    informacoes.className = "info-produto-carrinho";
    const nome = document.createElement("h2");
    nome.textContent = produto.nome;
    const subtotal = produto.preco * produto.quantidade;
    total += subtotal;
    const preco = document.createElement("p");
    preco.textContent = `${produto.quantidade} × ${formatarPreco(produto.preco)} — ${formatarPreco(subtotal)}`;
    informacoes.append(nome, preco);

    const controles = document.createElement("div");
    controles.className = "controles-carrinho";
    controles.append(
      criarBotao("−", "botao-quantidade", function () {
        alterarQuantidade(produto.id, -1);
      }, `Diminuir quantidade de ${produto.nome}`),
      criarBotao("+", "botao-quantidade", function () {
        alterarQuantidade(produto.id, 1);
      }, `Aumentar quantidade de ${produto.nome}`),
      criarBotao("Remover", "botao-remover", function () {
        removerProduto(produto.id);
      }, `Remover ${produto.nome} do carrinho`),
    );

    linha.append(informacoes, controles);
    lista.append(linha);
  }

  const resumo = document.createElement("div");
  resumo.className = "resumo-carrinho";
  const totalTexto = document.createElement("strong");
  totalTexto.textContent = `Total: ${formatarPreco(total)}`;
  const limpar = criarBotao("Limpar carrinho", "botao-remover", function () {
    salvarCarrinho([]);
    renderizarCarrinho();
  }, "Limpar todos os produtos do carrinho");
  resumo.append(totalTexto, limpar);
  conteudoCarrinho.append(lista, resumo);
}

function alterarQuantidade(id, diferenca) {
  const carrinho = lerCarrinho();
  const produto = carrinho.find((item) => item.id === id);
  if (!produto) return;

  produto.quantidade += diferenca;
  salvarCarrinho(carrinho.filter((item) => item.quantidade > 0));
  renderizarCarrinho();
}

function removerProduto(id) {
  salvarCarrinho(lerCarrinho().filter((item) => item.id !== id));
  renderizarCarrinho();
}

renderizarCarrinho();
