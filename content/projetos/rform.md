---
title: rform
description: Módulo de formulários para Nuxt. O próprio campo define o modelo, os tipos e a validação.
order: 2
kind: Código aberto, licença MIT
year: "2026"
techs: [Nuxt, Vue, TypeScript, Zod, Tailwind CSS, Vitest]
site:
    url: https://rform.ryancode.dev
    logo: /projects/rform/logo.ico
github: https://github.com/Ryan-santos/nuxt-rform
npm: https://www.npmjs.com/package/nuxt-rform
cover:
    src: /projects/rform/home-{theme}.png
    alt: Página inicial da documentação do rform, com um exemplo de código e a lista de campos
    frame: plain
thumbnail: /projects/rform/demo-{theme}.png
---

## Do que se trata

O rform é um módulo para quem faz formulários em Nuxt. Em vez de escrever a tela, o modelo de dados, os tipos e a validação em lugares separados, você declara o campo, e o resto sai dele.

O código é aberto, com licença MIT, e o pacote está no npm com o nome `nuxt-rform`. São 14 versões publicadas em 2026.

## Tudo começa no campo

Três propriedades fazem a ligação: `name` liga o campo ao modelo, `rule` à validação e `mask` ao formato.

```vue
<RForm v-model="data">
  <RText name="nome" label="Nome" rule="required" />
  <RText name="cpf" label="CPF" mask="brCpf" rule="brCpf" />
</RForm>
```

::post-image{src="/projects/rform/demo-{theme}.png" alt="Formulário de demonstração com nome, CPF, e-mail e endereço, e o modelo de dados ao lado" frame="plain"}
Um formulário da documentação, com o modelo de dados mudando ao lado enquanto se digita.
::

## 16 campos prontos

Texto, número, seleção, data, calendário, hora, cor, arquivo, código PIN e senha estão entre eles. Há também campos para listas e objetos, que juntam outros campos dentro.

::post-image{src="/projects/rform/calendar-{theme}.png" alt="Página do campo Calendar com um calendário de dezembro de 2026" frame="plain"}
A página do calendário. Cada campo tem a sua, com demonstrações que funcionam.
::

## Feito para se adaptar

- as cores passam por variáveis CSS, então trocar o tema é trocar variáveis
- a validação aceita esquemas do Zod diretamente
- nenhuma mensagem é fixa, e os textos podem ser traduzidos
- a documentação está em português e inglês