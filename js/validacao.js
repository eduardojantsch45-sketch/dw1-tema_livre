// Valida os campos do formulário e apresenta mensagens na própria página.
const formularioContato = document.querySelector("#form-contato");

if (formularioContato) {
  const campoNome = document.querySelector("#nome");
  const campoEmail = document.querySelector("#email");
  const campoMensagem = document.querySelector("#mensagem");
  const confirmacao = document.querySelector("#confirmacao-formulario");

  formularioContato.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const mensagem = campoMensagem.value.trim();
    let formularioValido = true;

    document.querySelector("#erro-nome").textContent = "";
    document.querySelector("#erro-email").textContent = "";
    document.querySelector("#erro-mensagem").textContent = "";
    confirmacao.textContent = "";

    if (nome.length < 2) {
      document.querySelector("#erro-nome").textContent =
        "Informe seu nome com pelo menos 2 caracteres.";
      formularioValido = false;
    }

    if (email === "" || !campoEmail.validity.valid) {
      document.querySelector("#erro-email").textContent =
        "Informe um e-mail válido.";
      formularioValido = false;
    }

    if (mensagem.length < 5) {
      document.querySelector("#erro-mensagem").textContent =
        "Escreva uma mensagem com pelo menos 5 caracteres.";
      formularioValido = false;
    }

    if (formularioValido) {
      confirmacao.textContent =
        "Mensagem validada! Este portal é demonstrativo e não envia dados.";
      formularioContato.reset();
    }
  });
}
