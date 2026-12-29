---
paths:
    - "app/**/*.vue"
    - "app/assets/css/**"
    - "app/composables/**"
    - "app/utils/**"
    - "app/plugins/**"
    - "app/rform/**"
---

# Tokens, cores e tema

O visitante muda cor, raio, fonte e espaçamento no painel de personalização, e a página responde na hora. Por isso **nada disso pode ser fixo em componente**. Os tokens ficam em `app/assets/css/main.css`. A tabela completa está em [tokens.md](../skills/ui/references/tokens.md).

## Uso

- Use as classes geradas pelos tokens: `bg-surface`, `text-muted`, `border-line-strong`, `rounded-base`. Espaço que deve seguir o painel usa `flow-*` (`flow-py-24`), não `py-*`.
- Cor, raio, fonte e espaçamento vêm de token. Nada de hex, `rgb()`, cor da paleta do Tailwind (`bg-zinc-800`) ou `rounded-[13px]`.
- Falta um tom? Crie o token no `main.css`, com valor para claro **e** escuro.
- Não use `dark:` em componente. O token já troca com o tema.
- Conta com token pode: `rounded-[min(var(--corner-small),6px)]`.
- Exceções para o hex: logos de terceiros, `app/utils/customizer.ts` (cores e temas prontos) e `app/utils/theme.ts` (cálculo de contraste).

## Papéis da cor primária e da secundária

Cada uma tem mais de um papel. Trocar um pelo outro quebra o contraste.

| Papel             | Classe                  | Onde usar                                                   |
| ----------------- | ----------------------- | ----------------------------------------------------------- |
| preenchimento     | `bg-primary`            | fundo de botão, faixa de contato, seleção                   |
| texto por cima    | `text-primary-fg`       | texto e ícone **sobre** o preenchimento; nunca `white` fixo |
| variante de texto | `text-primary-text`     | link, ícone, foco, alça e texto pequeno sobre o fundo       |
| borda             | `border-primary-border` | borda do botão primário e chaves do logo; não some no fundo |

- A primária marca ação e estrutura. A secundária marca nível, favorito e "hoje".
- A variante de texto é calculada para ter contraste **AA** (4,5:1) no tema atual. Azul puro em texto pequeno no escuro não passa.
- O visitante pode escolher branco ou amarelo. Teste os dois antes de dizer que uma cor funciona.

## Tema

- Escuro é o padrão. Há também claro e "do sistema". O tema fica em `data-theme` no `<html>`.
- Imagem com versão clara e escura usa `{theme}` no endereço do `<UiMedia>`. Outro elemento usa as classes `only-dark` e `only-light`.
- `color-scheme` precisa estar declarado no CSS para cada tema. Sem ele, `light-dark()` perde as cores no site gerado.
- O tema tem que estar certo **antes** da primeira pintura. Quem faz isso é `app/plugins/theme.server.ts`, que copia a função `applyTheme` para um script no `<head>`. Por isso `applyTheme` é **autocontida**: import ou função de fora ali quebra o script no navegador.

## Personalizador

- A configuração tem um dono só: `useCustomizer`. Só `applyTheme` escreve os tokens no `<html>`. Componente lê token ou `config`; não lê `localStorage`.
- Opção nova entra em três arquivos: tipo, validação e token em `app/utils/theme.ts`, valor padrão em `app/utils/customizer.ts` e campo em `layout/Customizer.vue`. "Restaurar padrão" e "Copiar ajustes" passam a incluí-la.
- O que veio do `localStorage` pode estar velho ou quebrado. O `applyTheme` valida cada campo e troca o inválido pelo padrão.
- O servidor não conhece a escolha do visitante. O HTML inicial **não pode depender** de `config` nem de `motion` no template, ou a hidratação acusa diferença. Use os atributos `data-theme` e `data-motion` pelo CSS.
- Raio vai de 0 a 28 px. Peça pequena usa `rounded-small`, senão vira bolinha.
- Título usa a classe `heading`, que traz fonte, peso e espaço entre letras. Fonte nova precisa ter **acentos** e entrar também em `fonts`, no `nuxt.config.ts`.