---
paths:
    - "app/rform/**"
    - "app/**/*.vue"
---

# Formulários

Todo campo de formulário usa o **rform** (`nuxt-rform`), inclusive os do painel de personalização. Não escreva `<input>` ou `<select>` solto em componente. O único `<input>` do projeto está dentro de `app/rform/fields/Range.vue`.

## Antes de escrever

Consulte o MCP do rform: `get-component-api` para props e slots, `get-documentation-page` para o resto. Não deduza as props pelos arquivos de tipo.

## O que costuma dar errado

- `label`, `placeholder`, `description` e `error` são `TrInput`, uma chave de tradução. Este site não tem `@nuxtjs/i18n`, então o texto direto funciona e o prefixo `~~` **aparece na tela**.
- Regra com argumento usa nome: `{ name: "min", min: 3 }`, nunca `args: [3]`.
- No `RSwitch`, `placeholder` é o texto ao lado do botão.

```vue
<RForm v-model="data">
    <RText name="name" label="Nome" :rule="{ name: 'min', min: 3 }" />
</RForm>
```

## Teclado no RSelect e no RColor

No rform 0.5.1, o gatilho do `RSelect` e do `RColor` é uma `<div>` que só reage a clique: não recebe foco e não abre pelo teclado. O `useDropdownKeyboard` contorna isso. Todo formulário com um desses campos precisa dele:

```vue
<RSelect name="font" label="Fonte" :options class="select-field" data-label="Fonte" />
<RColor name="primary" class="color-field" data-label="Outra cor primária" />
```

- Chame `useDropdownKeyboard(root)` com a ref do elemento que envolve os campos.
- A classe acha o campo, e `data-label` dá o nome para leitor de tela.
- Ele procura os campos **ao montar**. Campo que aparece depois, por `v-if`, fica de fora.
- A lista aberta mora em `#teleports`, fora do painel. Clique fora e `Esc` precisam contar com isso.
- Ao abrir a lista, o rform trava a rolagem mexendo no `body`. No painel isso é desfeito no `main.css` (`:root:has(#customizer) body`), senão a página salta.
- Ao atualizar o rform, teste sem o composable. Se o teclado funcionar, apague-o.

## Aparência

- O que vale para todos os campos fica em `app/rform/defaults.ts`. A prop `ui` no campo é para exceção.
- As cores do rform (`--rf-*`) seguem os tokens do site, em `@layer rform` no `main.css`. Não repinte campo por campo.

## Campo próprio

- Só quando o rform não tem. Vai em `app/rform/fields/`: `Range.vue` vira `<RRange>`.
- O arquivo exporta `defaults` e `Props` e chama `useField`. O elemento nativo usa `:value` e `@input`, **nunca `v-model`**. Siga a página `/concepts/campos-proprios` do MCP.