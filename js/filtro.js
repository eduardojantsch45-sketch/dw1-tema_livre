// Filtra os cards do cardápio conforme o texto digitado.
const campoBusca = document.querySelector("#search");
const cardsCardapio = document.querySelectorAll(".cardbox");
const mensagemPesquisa = document.querySelector("#resultado-pesquisa");

function normalizarTexto(texto) {
  return texto
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

if (campoBusca && mensagemPesquisa) {
  campoBusca.addEventListener("input", function () {
    const termo = normalizarTexto(campoBusca.value.trim());
    let quantidadeVisivel = 0;

    for (const card of cardsCardapio) {
      const conteudo = normalizarTexto(card.textContent);
      const corresponde = conteudo.includes(termo);

      card.hidden = !corresponde;
      if (corresponde) quantidadeVisivel++;
    }

    if (termo === "") {
      mensagemPesquisa.textContent = "";
    } else if (quantidadeVisivel === 0) {
      mensagemPesquisa.textContent = "Nenhuma esfiha encontrada. Tente outro termo.";
    } else {
      mensagemPesquisa.textContent = `${quantidadeVisivel} produto(s) encontrado(s).`;
    }
  });
}
