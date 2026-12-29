---
paths:
    - "app/app.vue"
    - "app/layouts/**"
    - "app/pages/**"
    - "app/components/**/*.vue"
    - "app/assets/css/**"
---

# Layout

A página parece um arquivo de design aberto: linhas tracejadas mostram a estrutura. O layout está aprovado. Mudança de estrutura só com pedido do Ryan.

## Container e guias

- Container central de **1180 px**, com uma guia vertical tracejada de cada lado, da navbar ao rodapé.
- A margem até a guia é sempre um **pixel inteiro**. Meio pixel borra a linha de 1 px.
- Quem dá a margem é o `<LayoutContainer>`. O texto não encosta na guia: use `gutter-x` para o respiro. Imagem pode ir de guia a guia.

| Largura da tela | Margem mínima até a guia | Respiro do texto |
| --------------- | ------------------------ | ---------------- |
| acima de 860 px | 40 px                    | 36 px            |
| até 860 px      | 24 px                    | 24 px            |
| até 600 px      | 10 px                    | 14 px            |

## Linhas e alças

- Uma linha horizontal tracejada separa as seções. Ela vai de **ponta a ponta da tela**, não só do container.
- Texto do projeto com a capa logo embaixo é um bloco só: sem linha entre os dois.
- Onde a linha cruza a guia fica uma **alça**: quadrado de 7 px, com o fundo da página e a borda na cor primária de texto.
- Colunas dentro de uma seção são separadas por guia vertical, com alça nas duas pontas.
- O tracejado é um gradiente repetido (5 px de traço, 4 px de vão). `border-dashed` muda de ritmo entre navegadores e não alinha com as guias.
- Guia, linha e alça são decoração: `aria-hidden="true"` e sem receber clique.
- Use `<LayoutGuideLine>` para a linha horizontal e `<LayoutGuideLine vertical>` dentro de uma grade `relative`: ela divide no começo da segunda coluna. `<LayoutGap>` é o vão entre duas linhas. As guias laterais são o `<LayoutRails>`.
- Só a linha simples, sem alça, entre itens: `dash-top`.

## Medidas em px

- Aparecem em **poucos pontos**: palavra do título, largura do container, foto, altura da seção "Quem sou" e capa do projeto. Em todo lugar, viram ruído.
- Use `<UiMeasure target="#id">`. Ele lê o **tamanho real** do elemento, acompanha a mudança e já fica fora da leitura de tela. Nunca escreva o número à mão.

## Responsivo

- Dentro da página, quem decide é a largura do **conteúdo** (container query, `@container/app`). Navbar e margens usam a largura da tela.

| Vale até       | Classe            | O que muda                                       |
| -------------- | ----------------- | ------------------------------------------------ |
| 1240 px        | `@max-wide/app:`  | colunas em porcentagem; Trajetória em uma coluna |
| 1000 px        | `@max-mid/app:`   | lista de conhecimentos em duas colunas           |
| 820 px         | `@max-stack/app:` | tudo em uma coluna                               |
| 520 px         | `@max-tiny/app:`  | textos e respiros menores                        |
| 860 px da tela | `max-nav:`        | menu da navbar                                   |

- Até 820 px tudo vira uma coluna, as guias internas somem e uma linha horizontal separa os blocos.
- Não pode haver rolagem horizontal, nem em 390 px. Código comprido rola dentro da própria caixa.
- Item de grade com conteúdo largo precisa de `minmax(0, 1fr)`. Com `1fr` puro, o conteúdo empurra a coluna.
- Na Trajetória, as tecnologias ficam em **uma linha só**, no fim do bloco e alinhadas entre as empresas.

## Navbar

- Fixa, 60 px de altura, com o fundo semitransparente e `backdrop-filter: blur`. Não use fundo opaco.
- Três colunas: logo à esquerda, links **no centro da tela** e botões à direita. As laterais têm a mesma largura (`1fr auto 1fr`), senão os links saem do centro.
- Até 860 px, os links vão para um menu. `Esc` fecha e devolve o foco ao botão.
- O fundo e a largura descontam o painel de personalização (`--panel`).
- Âncora desconta a altura da navbar (`scroll-padding-top`).
- Na página inicial, todo item do menu e o botão "Ver projetos" rolam até a seção. Fora dela, "Projetos" abre `/projetos`.
- No hover, só as chaves abrem. A linha azul marca onde a pessoa está (`useActiveSection`) e **desliza** de um item a outro.

## Painel de personalização

- De **1240 px** de tela para cima, fica preso à direita (352 px, altura toda) e **empurra a página**: a variável `--panel` vira o recuo do `body` e da navbar. Continua aberto ao clicar na página e ao trocar de tela.
- Abaixo disso é um drawer por cima, com fundo escurecido e a página `inert`: pela direita, ou de baixo até 600 px, para a mudança aparecer atrás.
- Quem abre e fecha é o `useCustomizerPanel`. O 1240 está nele e no `main.css`: mude nos dois.
- Elemento `fixed` colado à direita precisa de `right: var(--panel)`.