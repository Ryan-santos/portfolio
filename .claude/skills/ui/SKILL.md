---
name: ui
description: Constrói e revisa a interface do portfólio. Use ao criar, mudar ou revisar componente, seção, página, estilo, cor, espaçamento, animação ou campo do painel de personalização, mesmo que o pedido seja só "ajusta isso aqui na tela".
---

# UI do portfólio

As regras estão em `.claude/rules/`. Aqui fica a ordem do trabalho e o que conferir no fim.

## Construir ou mudar

1. **Veja o que já existe.** Olhe a seção mais parecida e as peças prontas:
    - `ui/`: `Button`, `IconButton`, `TextLink`, `CopyButton`, `Media`, `Video`, `Frame`, `Crop`, `Measure`, `Level`, `TechText`, `Logo`
    - `layout/`: `Section` (com `id` e título), `Container`, `GuideLine`, `Gap`, `Rails`

2. **Leia as regras do que vai tocar.**
    - posição, guia, medida, tela pequena: [layout](../../rules/layout.md)
    - cor, raio, fonte, espaço: [design-tokens](../../rules/design-tokens.md) e [tokens.md](references/tokens.md)
    - arquivo novo ou prop: [components](../../rules/components.md)
    - transição ou efeito: [motion](../../rules/motion.md)
    - campo: [forms](../../rules/forms.md)
    - texto, dado ou imagem: [content](../../rules/content.md)
3. **Escolha a pasta** e reaproveite as peças. Texto e listas vão para `content/`.
4. **Escreva o HTML primeiro**: títulos em ordem, `<section>` com título, lista em `<ul>`, botão ou link certo. Depois o estilo, com tokens.
5. **Trate a tela pequena junto**, não no fim.
6. **Ligue o movimento por último.** A peça precisa funcionar sem ele.
7. **Verifique** com o checklist.

## Revisar

Leia a mudança com as mesmas regras e passe o checklist. Relate por gravidade: quebrado, difícil de usar, fora do padrão. Dê arquivo e linha. Formatação é do oxfmt e não entra na revisão.

## Checklist

Rode os comandos de [workflow](../../rules/workflow.md) e abra a página de verdade. Confira todas as páginas que usam a peça.

**Telas**

- [ ] 1440, 900 e 390 px de largura
- [ ] sem rolagem horizontal; no console, `document.documentElement.scrollWidth <= innerWidth` dá `true`
- [ ] guias alinhadas da navbar ao rodapé, com as alças nos cruzamentos
- [ ] nenhum texto cortado ou encostado na guia

**Tema e personalizador**

- [ ] claro e escuro
- [ ] primária azul (padrão), **branca** e **amarela**: texto legível no botão, no link e na faixa de contato
- [ ] raio 0 e 28; espaçamento compacto e amplo
- [ ] outra fonte de texto e outra de título
- [ ] recarregar mantém a escolha e não pisca; "Restaurar padrão" volta tudo

**Uso**

- [ ] só com o teclado: ordem certa, foco visível, `Esc` fecha painel e menu e devolve o foco
- [ ] botão só de ícone tem nome; alvo de toque com pelo menos 40 px
- [ ] com movimento reduzido no sistema e, à parte, com "Animações" desligado
- [ ] console sem erro nem aviso de hidratação, também com um tema salvo diferente do padrão

No relatório, diga o que conferiu e o que não deu para conferir.