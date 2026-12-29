---
paths:
    - "app/app.vue"
    - "app/components/**"
    - "app/layouts/**"
    - "app/pages/**"
---

# Componentes

## Onde cada um mora

| Pasta      | O que entra                                 | Exemplo                         |
| ---------- | ------------------------------------------- | ------------------------------- |
| `ui/`      | peça genérica, que serviria em outro site   | botão, logo, moldura de mídia   |
| `layout/`  | estrutura que aparece em mais de uma página | navbar, rodapé, container, guia |
| `home/`    | uma seção da página inicial                 | Hero, Trajetória                |
| `project/` | peça da lista ou do post de projeto         | cartão, ficha do projeto        |
| `content/` | componente usado dentro do Markdown         | figura ou vídeo de um post      |

- `ui/` **não consulta o Nuxt Content** nem tem texto do Ryan. Recebe tudo por prop ou slot. Precisou de um conteúdo do site, o lugar é outra pasta. Há duas exceções: `UiLogo`, que é a marca do site, e `UiTechText`, que lê o mapa de ícones de tecnologia.
- `components/content/` é uma camada **fina**: recebe o que vem do Markdown e repassa para uma peça de `ui/` ou `project/`. `Post*` se escreve no Markdown; `Prose*` troca a marca comum (`ProseH2` é o `##`).
- Página só monta seções. O conteúdo vem da pasta `content/` da raiz, como explica [content](content.md).
- `app.vue` fica só com `NuxtLayout` e `NuxtPage`. Navbar e rodapé moram em `layouts/default.vue`. A `app/error.vue` usa o mesmo layout.

## Nomes

- Arquivo, componente, prop e variável em **inglês**. Texto da página e comentário em português.
- Na pasta `content/` da raiz, o caminho segue o endereço da página, em português: `content/projetos` vira `/projetos/...`.
- O Nuxt junta pasta e arquivo: `ui/Button.vue` vira `<UiButton>`, `home/Hero.vue` vira `<HomeHero>`. A exceção é `components/content/`, que fica sem prefixo: `PostImage.vue` vira `::post-image`. Não repita a pasta no nome (`ui/UiButton.vue`).

## Quando criar

- Procure antes em `ui/` e `layout/`.
- Crie quando a peça se repete ou quando a seção ficou difícil de ler. Usada uma vez e curta, deixe no lugar.
- Aparência que se repete vira **variante** por prop, não uma lista de classes copiada.

## Como escrever

- `<template>` primeiro, depois `<script setup lang="ts">`.
- Props com tipo e padrão na desestruturação:

```ts
const { to, variant = "outline" } = defineProps<{
    /** Com endereço vira link; sem ele, botão. */
    to?: string;
    /** `inverse` é para usar sobre a cor primária. */
    variant?: "solid" | "outline" | "inverse";
}>();
```

- Prop com nome claro e poucos valores. Evite dois booleanos que não podem valer juntos.
- Navega é link; faz algo é `<button type="button">`. Link externo leva `rel="noopener"`.
- Botão só com ícone é `<UiIconButton icon label>`. Link só com ícone tem `aria-label`.
- **Todo ícone fica em `app/assets/icons/`**, nunca em `public/`. Ícone de interface é `<Icon name="local:nome" />`: o SVG usa `currentColor` e pega a cor do texto. Ícone de tecnologia fica em `techs/` e é `<Icon name="tech:nome" />`: sem `currentColor`, mantém as cores dele. Logo de empresa e de projeto é imagem: `public/images/companies/` e `public/projects/<id>/`.
- **Todo botão tem o mesmo efeito ao passar o mouse e ao apertar**: a classe `pressable`. Só a cor muda, pelas variáveis `--fill` (fundo em repouso) e `--tone` (realce). Botão de contorno usa também `outlined`. Não escreva outro `hover:` em botão.
- Elemento decorativo feito à mão leva `aria-hidden`.
- Comentário explica o **porquê**: a armadilha ou a decisão. Não descreva a linha de baixo.