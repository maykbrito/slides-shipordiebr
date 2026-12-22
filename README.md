# Sua primeira versão em 2 dias

Slides da minha palestra no [Ship or Die Brasil](https://shipordie.com.br), sobre construir POC e MVP com IA.

Este repositório serve pra duas coisas:

1. Publicar os slides (pasta `public/`).
2. Ensinar a sua IA a criar slides nesse mesmo formato, com a sua marca.

## Ver os slides

Abra `public/index.html` no navegador. Funciona sem internet.

| Tecla | O que faz |
|---|---|
| Setas, espaço, PageUp e PageDown | Avança e volta |
| Home e End | Primeiro e último slide |
| F | Tela cheia |

No celular, é só arrastar pro lado.

## Criar os seus

1. Baixe este repositório e abra a pasta na sua ferramenta de IA (Claude Code, Codex, Cursor, opencode...).
2. Junte o que você já tem: a história, números, prints, as cores e as fontes da marca.
3. Mande este pedido:

> Leia `.agents/skills/slides-html/SKILL.md` e crie uma apresentação nova em `minha-palestra/`.
> O tema é **[tema]**, pra **[quem vai assistir]**, com **[minutos]** minutos.
> Quando terminar, a pessoa precisa conseguir **[o que ela vai fazer]**.
> Minha marca: **[cores, fontes, logo]**. Um texto meu, pra você pegar meu jeito de falar: **[cole aqui]**.
> Antes de criar, me entreviste: uma pergunta por vez. Depois me mostre a lista de slides e espere eu aprovar.

4. Responda as perguntas e ajuste a lista de slides **antes** de ela montar o visual. É a parte que mais muda o resultado.
5. Peça pra ela testar em vários tamanhos de tela e olhar slide por slide.

Se a sua ferramenta não encontrar a skill sozinha, tudo bem: o pedido já diz onde ela está.

### Prefere fazer na mão?

Copie `.agents/skills/slides-html/template.html`. Ele tem um exemplo de cada tipo de slide. As cores, fontes e artes ficam no bloco `BRAND`, no começo do arquivo. As animações já vêm prontas.

## Publicar

Qualquer hospedagem de site estático serve: é só publicar a pasta `public/`. Pra quem usa Coolify ou Docker, o `Dockerfile` já está pronto (porta 80).

## Artes e marca

A marca Ship or Die e as ilustrações são do evento. Nos seus slides, use as suas.
