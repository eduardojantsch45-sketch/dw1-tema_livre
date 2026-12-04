# Habbi's — Portal de lanchonete

Portal demonstrativo de uma lanchonete, desenvolvido como projeto individual de Desenvolvimento Web I. O site apresenta um cardápio de esfihas, uma página de contato e uma página de carrinho.

## Objetivo

Aplicar HTML, CSS e JavaScript na construção de um portal com páginas navegáveis, identidade visual consistente e interações executadas no navegador.

## Público-alvo

Pessoas que desejam consultar opções de esfihas e conhecer o portal demonstrativo da lanchonete.

## Mapa de páginas

- `index.html` — página inicial e cardápio; contém os cards de produtos e a pesquisa.
- `account.html` — página de contato; contém o formulário validado por JavaScript.
- `carrinho.html` — página demonstrativa do carrinho.

## Funcionalidades com JavaScript

### Alternância de tema

- **Objetivo:** permitir que o visitante alterne entre tema claro e escuro.
- **Página:** todas as páginas HTML.
- **Evento:** `click`, registrado com `addEventListener()`.
- **Elementos manipulados:** botão `#alternar-tema` e classe `tema-escuro` no `body`.
- **Como testar:** clique no botão “Tema escuro” e confira a mudança visual; clique novamente para voltar ao tema claro.

### Filtro de pesquisa do cardápio

- **Objetivo:** localizar esfihas pelo texto dos cards.
- **Página:** `index.html`.
- **Evento:** `input`, registrado com `addEventListener()`.
- **Elementos manipulados:** campo `#search`, cards `.cardbox` e mensagem `#resultado-pesquisa`.
- **Como testar:** digite termos como “carne”, “frango” ou “queijo”; experimente também um termo que não exista e confira a mensagem de nenhum resultado. A pesquisa não diferencia letras maiúsculas e minúsculas.

### Validação do formulário

- **Objetivo:** verificar nome, e-mail e mensagem antes de aceitar o formulário.
- **Página:** `account.html`.
- **Evento:** `submit`, registrado com `addEventListener()`; o envio padrão é interrompido com `preventDefault()`.
- **Elementos manipulados:** formulário `#form-contato`, campos `#nome`, `#email` e `#mensagem`, mensagens de erro e confirmação.
- **Como testar:** envie o formulário vazio para ver as mensagens; depois preencha os campos com dados válidos e confira a confirmação. O portal é demonstrativo e não envia dados para um servidor.
