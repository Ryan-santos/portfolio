---
paths:
    - "content/**"
    - "content.config.ts"
    - "app/composables/useContent.ts"
    - "app/utils/tech*.ts"
    - "app/components/**/*.vue"
    - "app/pages/**"
    - "nuxt.config.ts"
---

# Conteúdo

## Texto

- Português do Brasil, simples e direto, em primeira pessoa. Diga o que foi feito.
- Sem frase de efeito, superlativo ou jargão. "Lidero uma equipe e cuido da arquitetura do front-end" serve; "apaixonado por experiências incríveis" não.
- Na Trajetória, cada empresa tem no máximo **4 linhas**: o que o Ryan fez e qual era o objetivo.
- "Quem sou" não lista empresas. Isso é da Trajetória.
- Não invente fato, número, data ou opinião do Ryan. Falta a informação, pergunte.

## Onde fica cada coisa

O site usa **Nuxt Content 3**. Texto e lista ficam em `content/`. No componente ficam só rótulos de interface, como botão, menu e "Tecnologias".

| Arquivo em `content/` | Coleção        | Composable                      |
| --------------------- | -------------- | ------------------------------- |
| `projetos/<id>.md`    | `projects`     | `useProjects`, `useProjectPost` |
| `quem-sou.md`         | `about`        | `useAbout`                      |
| `inicio.yml`          | `home`         | `useHome`                       |
| `trajetoria.yml`      | `career`       | `useCareer`                     |
| `conhecimentos.yml`   | `skills`       | `useSkills`                     |
| `projetos.yml`        | `projectsPage` | `useProjectsPage`               |
| `contato.yml`         | `contact`      | `useContact`                    |

- O formato de cada coleção está em `content.config.ts`, com zod. Importe `z` de `zod`, não de `@nuxt/content`.
- Campo novo entra no schema **e** no `select` do composable, em `app/composables/useContent.ts`. Campo de projeto entra na lista `projectFields`. Sem isso, ele não chega à página.

## Consulta

- Toda consulta passa por `app/composables/useContent.ts`. Componente e página chamam `useProjects()`, nunca `queryCollection`.
- Consulta nova usa `useStaticContent(chave, consulta)`, com chave fixa e única. O resultado é gravado ao gerar o site e lido do `_payload.json` na troca de página.
- **Uma consulta que roda no navegador baixa o SQLite em WASM e o banco inteiro.** Não consulte em clique, `watch` ou `onMounted`. Para filtrar ou trocar um item, use o que já foi carregado.
- O layout também aparece na página de erro, que não tem payload e usa o da inicial. Conteúdo do layout precisa ser carregado na inicial.
- Confira no site gerado, com a aba de rede aberta e passando de uma página a outra: não pode aparecer `.wasm` nem `sql_dump`.

## Tecnologias

Tecnologia citada leva o **ícone ao lado do nome**, também no meio de uma frase. Não monte ícone e nome à mão:

- texto de YAML ou frontmatter: `<UiTechText :text="..." />`;
- corpo do Markdown: `content/transformers/post.ts` põe o ícone sozinho.

O mapa fica em `app/utils/techs.ts` e o SVG em `app/assets/icons/techs/`. O nome tem que ser **igual** ao do mapa, com maiúsculas: "typescript" não ganha ícone. Código também não.

Mudou o mapa ou o transformer com o `pnpm dev` aberto? Apague a pasta `.data` e abra de novo, porque o Markdown já lido fica guardado lá.

## Projetos

- Projeto **descontinuado** é marcado como "Descontinuado" e não tem link externo. Na lista, só a marca avisa; o post explica que saiu do ar.
- No post, GitHub e npm aparecem **só com a logo**, com nome acessível ("rform no GitHub"). O site do projeto aparece com a logo dele e o endereço.
- Tela de computador entra sem barra de janela. Captura usa `<UiMedia>`, que já reserva o tamanho. Toda imagem tem `alt`; vazio se for repetida ou decorativa.
- Dados nas telas são fictícios. Nome, valor ou foto de pessoa real não entra.

### Como adicionar um projeto

1. Crie `content/projetos/<id>.md`. O nome do arquivo é o endereço: `cobrei.md` abre em `/projetos/cobrei`. Use minúsculas e hífen.
2. Preencha o frontmatter:

    ```yaml
    title: Nome
    description: O que é, em uma ou duas frases.
    order: 5
    kind: Projeto próprio
    year: "2026"
    techs: [Nuxt, Vue, TypeScript]
    site:
        url: https://exemplo.dev
        logo: /projects/nome/logo.png
    cover:
        src: /projects/nome/home-{theme}.png
        alt: Página inicial do Nome
    ```

    - Obrigatórios: `title`, `description`, `order`, `kind`, `techs` e `cover`. Os outros campos estão em `content.config.ts`.
    - `order` decide a lista e o "Próximo projeto". O menor número entre os ativos ocupa a largura toda. Não repita número.
    - Saiu do ar? `discontinued: true`, sem `site`, `github` nem `npm`. Ele aparece só em `/projetos`, no fim, um embaixo do outro como os demais.

3. Ponha as imagens em `public/projects/<id>/`. Tela de computador tem 1440 × 900 e de celular, 780 × 1688. Com `{theme}` no endereço, crie os dois arquivos: `-dark` e `-light`.
4. Ponha os vídeos em `public/projects/<id>/`, em WebM, com a primeira imagem ao lado e o mesmo nome: `demo.webm` e `demo.png`.
5. Escreva o post. Cada `##` abre uma seção, então comece por um. O texto dentro do componente vira a legenda:

    ```md
    ## Do que se trata

    ::post-image{src="/projects/nome/tela.png" alt="Tela de busca"}
    A busca por nome ou valor.
    ::
    ```

    | Componente       | Para quê                                                                |
    | ---------------- | ----------------------------------------------------------------------- |
    | `::post-image`   | captura de tela; `frame` pode ser `window` (padrão), `plain` ou `phone` |
    | `::post-video`   | vídeo, com `src` e `label`                                              |
    | `::post-devices` | vídeos do computador e do celular, com `desktop`, `phone` e `label`     |
    | `::post-crop`    | pedaço ampliado de uma imagem                                           |

    `PostSection` e `PostTech` são do transformer. Não os escreva no Markdown.

6. Tecnologia nova? Ponha o SVG em `app/assets/icons/techs/` e a linha em `app/utils/techs.ts`.
7. Rode `pnpm generate` e confira a lista, o post e o "Próximo projeto".

## Contato

- A chamada para conversar usa só **LinkedIn e e-mail**. Sem telefone, WhatsApp ou formulário.

## Privacidade

- O repositório é público, e o histórico do Git guarda o que foi apagado.
- Nada interno das empresas em que o Ryan trabalha ou trabalhou: cliente, número, código, tela, nome de projeto.
- Perfil, currículo ou anotação pessoal que estiver na máquina não é copiado nem citado, nem em comentário. Na dúvida, pergunte antes de escrever.