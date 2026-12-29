# Tokens e receitas

A fonte é `app/assets/css/main.css`. Se esta página discordar dele, vale o CSS, e esta página precisa de correção.

Em classe, use o nome do Tailwind. Em CSS próprio, use a variável.

## Cores do tema

| Papel                 | Classe               | Variável           | Escuro    | Claro     |
| --------------------- | -------------------- | ------------------ | --------- | --------- |
| fundo da página       | `bg-background`      | `--background`     | `#0c0d13` | `#f6f7fa` |
| painel, botão, cartão | `bg-surface`         | `--surface`        | `#13151d` | `#ffffff` |
| hover, fundo de mídia | `bg-surface-strong`  | `--surface-strong` | `#1c1f2a` | `#e9ecf3` |
| linha discreta        | `border-line`        | `--line`           | `#2a2e3b` | `#d5dae5` |
| borda de controle     | `border-line-strong` | `--line-strong`    | `#485066` | `#97a0b5` |
| guia tracejada        | `dash-x`, `dash-y`   | `--guide`          | `#313747` | `#c3c9d7` |
| texto                 | `text-foreground`    | `--foreground`     | `#eef0f6` | `#0c0d13` |
| texto secundário      | `text-muted`         | `--muted`          | `#a4abbd` | `#535b6e` |
| corpo do celular      | `bg-device`          | `--device`         | `#08090d` | igual     |
| sombra de painel      | `shadow-elevation`   | `--elevation`      |           |           |

## Mudam com o personalizador

| Papel                                 | Classe                                        | Variável                                                   | Padrão                                          |
| ------------------------------------- | --------------------------------------------- | ---------------------------------------------------------- | ----------------------------------------------- |
| primária, preenchimento               | `bg-primary`                                  | `--primary`                                                | `#2250f4`                                       |
| texto sobre a primária                | `text-primary-fg`                             | `--primary-fg`                                             | calculado                                       |
| primária como texto                   | `text-primary-text`                           | `--primary-text`                                           | calculado, AA                                   |
| borda do botão primário, logo         | `border-primary-border`                       | `--primary-border`                                         | a primária, ou a de texto se ela sumir no fundo |
| texto do botão sobre a faixa primária | `text-primary-inverse`                        | `--primary-inverse`                                        | calculado                                       |
| secundária                            | `secondary`, `secondary-fg`, `secondary-text` | `--secondary`, `--secondary-fg`, `--secondary-text`        | `#00dc82`                                       |
| raio                                  | `rounded-base`                                | `--corner`                                                 | 10 px (0 a 28)                                  |
| raio de peça pequena                  | `rounded-small`                               | `--corner-small`                                           | 70% do raio, até 14 px                          |
| unidade de espaço                     | `flow-*`                                      | `--space`                                                  | 4 px (× 0,75, 1 ou 1,3)                         |
| fonte do texto                        | `font-sans`                                   | `--body-font`                                              | Onest                                           |
| títulos                               | `heading`                                     | `--heading-font`, `--heading-weight`, `--heading-tracking` | Lexend Exa, 400, -0,055em                       |

Fixos: `--rail` (margem até a guia), `--gutter` (respiro do texto), `--nav-height` e `font-mono` (JetBrains Mono, nas medidas e no código).

## Classes próprias

| Classe                                                          | Para quê                                                              |
| --------------------------------------------------------------- | --------------------------------------------------------------------- |
| `rail-x`                                                        | margem até a guia; o `<LayoutContainer>` já usa                       |
| `gutter-x`, `gutter-l-wide`                                     | respiro do texto; o segundo é o largo, à esquerda, depois de uma guia |
| `rail-text-x`                                                   | margem e respiro juntos, sem container                                |
| `flow-py-*`, `-pt`, `-pb`, `-mt`, `-mb`, `-gap`, `-h`, `-min-h` | espaço que segue o painel                                             |
| `dash-top`, `dash-x`, `dash-y`                                  | tracejado                                                             |
| `pressable`, `outlined`                                         | efeito de todo botão; contorno de botão e de campo                    |
| `handle`                                                        | alça; o `<LayoutGuideLine>` já usa                                    |
| `text-section`, `text-page`                                     | tamanho do título de seção e de página                                |
| `only-dark`, `only-light`                                       | mostra em um tema só                                                  |
| `motion:`                                                       | variante que só vale com movimento ligado                             |

## Receitas

**Seção com guias e duas colunas**

```vue
<LayoutSection id="exemplo" title="Exemplo">
    <LayoutGuideLine />
    <LayoutContainer>
        <div class="relative grid grid-cols-[minmax(0,1fr)_390px] @max-stack/app:grid-cols-[minmax(0,1fr)]">
            <LayoutGuideLine vertical />
            <p class="flow-py-12 gutter-x">Um</p>
            <p class="flow-py-12 gutter-x @max-stack/app:dash-top">Dois</p>
        </div>
    </LayoutContainer>
</LayoutSection>
```

A linha entre uma seção e a outra fica na página, não dentro da seção.

**Realce suave com a cor primária**

```css
background: color-mix(in srgb, var(--primary) 13%, transparent);
```

**Transição só com movimento ligado**

```css
:root[data-motion="on"] .item {
    transition: translate 0.2s;
}
```

**Trocar um item com View Transition**

```ts
const { run } = useViewTransition();

void run("skill", async () => {
    selected.value = name;
    await nextTick();
});
```

**Guia sobre a faixa primária**: redefina `--guide` e repita `--dash-y` no mesmo elemento. O valor do `:root` já chega resolvido, com a cor antiga. Veja `home/Contact.vue`.