# Fluxo de trabalho

## Escopo

- Faça o que foi pedido, onde foi pedido. Viu outro problema, avise.
- Aprovou um padrão novo? Atualize a regra dele aqui em `.claude/`, em um lugar só.

## Verificação

Antes de dizer que terminou:

1. `pnpm format`
2. `pnpm lint`
3. `pnpm generate`, que mostra link interno quebrado e código que depende do navegador
4. mudou algo visual: confira na tela com o checklist da skill [ui](../skills/ui/SKILL.md)

- O oxlint não lê o `<template>` dos `.vue`. Lint limpo não prova que a tela está certa.
- Não há testes automáticos nem comando de checagem de tipos no `package.json`. Diga o que não foi verificado.
- Encerre só o servidor que você abriu.

## Commits

Só quando o Ryan pedir, com apenas os arquivos da tarefa. O formato é o do histórico:

```
:gitmoji: tipo: descrição no gerúndio, em português
```

- `:package: build: gerando o site de forma estática`
- ``:bug: fix: declarando `color-scheme` no CSS``

Outros pares usados: `:lipstick: feat`, `:recycle: refactor`, `:wrench: chore`, `:bricks: ci`, `:sparkles: feat`. Nome de pacote, arquivo ou código vai entre crases. O corpo é opcional e explica o porquê.

O trabalho fica em `main`. Para publicar, suba a `version` do `package.json`, faça o commit e envie a tag `vx.y.z` com o mesmo número. O deploy roda com a tag ou manualmente, pelo botão "Run workflow" do GitHub Actions; os dois publicam no site.