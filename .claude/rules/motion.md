---
paths:
    - "app/**/*.vue"
    - "app/assets/css/**"
    - "app/composables/**"
    - "app/plugins/**"
    - "app/utils/navigation.ts"
    - "app/router.options.ts"
---

# Movimento

## Quando a página pode se mexer

Duas coisas desligam o movimento: `prefers-reduced-motion` e o botão "Animações" do personalizador. **Basta uma.** O `applyTheme` já junta as duas. No script, use `motion` do `useCustomizer`. No CSS, `:root[data-motion="on"]` ou a variante `motion:`. Não consulte `prefers-reduced-motion` em componente.

Sem movimento, tudo continua funcionando:

- a mudança acontece na hora;
- o título mostra a primeira palavra e não troca;
- os símbolos do fundo ficam parados;
- o vídeo não toca sozinho, mas tem botão de reproduzir;
- a rolagem até a âncora é direta.

## View Transitions

São a primeira escolha em troca de tela, tema e item selecionado. Passe pelo `useViewTransition`: `run(tipo, mudança)`, ou `runFrom(x, y, mudança)` para o círculo. Só ele chama `document.startViewTransition`, porque trata navegador sem suporte e movimento desligado.

A mudança precisa terminar com o DOM pronto: use `await nextTick()` depois de alterar o estado. O desenho de cada tipo (`route`, `theme`, `skill`) fica no `main.css`, por `data-transition`.

| Mudança              | O que acontece                                                                                     |
| -------------------- | -------------------------------------------------------------------------------------------------- |
| lista para o projeto | capa e nome viram a capa e o título do post                                                        |
| tema ou cor          | a página nova abre em círculo a partir do clique, com a borda desfocada e uma onda nas cores novas |
| conhecimento         | só a moldura anda até o item escolhido                                                             |

- `view-transition-name` é **único na tela**. Nome repetido cancela a transição inteira. Na troca de página, `plugins/page-transition.client.ts` dá o nome só ao projeto aberto. Para participar, o bloco tem `data-project` com o endereço, e dentro dele a capa tem `data-part="cover"` e o título, `data-part="title"`.
- A navbar tem nome próprio para não piscar. Na troca de tema ela perde o nome, para entrar no círculo.
- A tela congela enquanto a mudança roda. `imagesReady` espera as imagens por no máximo 300 ms.
- Não ligue `experimental.viewTransition` do Nuxt: ele libera a tela antes de a rolagem voltar e não conhece o botão "Animações".

## Efeitos

- 200 a 350 ms para resposta a uma ação, e até 550 ms para troca de tela. A troca de tema leva 1,1 s, para a onda ser vista. O desenho do logo e a moldura do título podem passar um pouco disso.
- Anime `opacity`, `translate`, `scale` e `clip-path`. Largura e altura só em peça isolada, como a moldura do título. A exceção é o painel de personalização: ele **empurra** a página quadro a quadro, sem View Transition nem opacidade.
- Nada que se repete roda fora da tela ou com a aba escondida. Prefira os composables do VueUse, que se limpam sozinhos; `requestAnimationFrame` próprio você cancela ao desmontar.
- Vídeo de demonstração usa `<UiVideo>`: não tem som, fica parado fora da tela e tem botão de pausar. Se a pessoa pausou, ele não volta sozinho.