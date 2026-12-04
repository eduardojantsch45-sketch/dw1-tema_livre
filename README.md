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

## Tecnologias

- HTML semântico
- CSS e Flexbox
- JavaScript (DOM, eventos, funções, condições e manipulação de classes)
- Git e GitHub Pages

## Como executar

Abra `index.html` em um navegador. Para testar a publicação, acesse o endereço do GitHub Pages configurado para o repositório.

## Dificuldades e soluções

- O formulário inicial era de login e não possuía os campos exigidos na atividade. Foi adaptado para contato, com nome, e-mail e mensagem.
- O campo de pesquisa existia visualmente, mas não filtrava os cards. Foi conectado ao JavaScript para ocultar itens incompatíveis e informar quando não há resultados.
- As funcionalidades foram separadas em arquivos externos para manter a organização e facilitar a compreensão.

## Referências

- Enunciado da atividade final — JavaScript aplicado ao Portal.
- Aula 3 — JavaScript: DOM e eventos.

## Melhorias visuais e de organização

- Cabeçalho padronizado nas três páginas, com links identificados para contato e carrinho.
- Cardápio reorganizado em cards responsivos, com imagens dimensionadas e destaque para os preços.
- Formulário e carrinho com largura adaptável, espaçamento consistente e estados de foco visíveis.
- Rodapé unificado e telefones com links `tel:` para dispositivos compatíveis.
- Ajustes de contraste, navegação por teclado e respeito à preferência por movimento reduzido.
- O carrinho continua demonstrativo: não adiciona nem armazena produtos.


## Melhorias extras do portal

- **Carrinho funcional:** os botões do cardápio adicionam produtos ao carrinho; na página do carrinho é possível alterar quantidades, remover itens, limpar o carrinho e visualizar o total.
- **Persistência local:** os itens ficam salvos no navegador com `localStorage`, inclusive ao navegar entre as páginas. O carrinho é demonstrativo e não realiza pedidos nem pagamentos.
- **Pesquisa aprimorada:** a busca ignora maiúsculas, minúsculas e diferenças de acentuação.

### Como testar as melhorias

1. No cardápio, clique em **Adicionar ao carrinho** em um ou mais produtos.
2. Abra o carrinho pelo ícone no cabeçalho.
3. Use os botões `+` e `−`, remova um item ou limpe o carrinho; confira o total atualizado.
4. Volte ao cardápio e pesquise um termo com ou sem acento para conferir a busca.
