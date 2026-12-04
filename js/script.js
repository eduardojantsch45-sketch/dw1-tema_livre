// Alterna o tema visual em todas as páginas do portal.
const botaoTema = document.querySelector("#alternar-tema");

if (botaoTema) {
  botaoTema.addEventListener("click", function () {
    const temaAtivo = document.body.classList.toggle("tema-escuro");
    botaoTema.textContent = temaAtivo ? "Tema claro" : "Tema escuro";
    botaoTema.setAttribute("aria-pressed", temaAtivo);
  });
}
