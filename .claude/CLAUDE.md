# Portfólio do Ryan Santos

Site pessoal, publicado em arquivos estáticos no Cloudflare. Nuxt 4, Vue 3.5, Tailwind 4, TypeScript estrito, Nuxt Content nos textos, rform nos formulários e pnpm. **O repositório é público**: tudo que entra aqui pode ser lido por qualquer pessoa.

Responda sempre em português do Brasil.

## Comandos

| Comando                             | Para quê                                                   |
| ----------------------------------- | ---------------------------------------------------------- |
| `pnpm dev`                          | servidor local; antes, veja se já há um na porta 3000      |
| `pnpm lint` / `pnpm lint:fix`       | oxlint                                                     |
| `pnpm format` / `pnpm format:check` | oxfmt, que também ordena as classes do Tailwind            |
| `pnpm generate`                     | gera o site e falha se algum link interno estiver quebrado |
| `pnpm preview`                      | abre o site gerado                                         |

## Pastas

```
content.config.ts     coleções e formato de cada conteúdo
content/              textos e listas do site
  projetos/<id>.md    um arquivo por projeto
  transformers/       prepara o Markdown: ícones de tecnologia e seções do post
app/
  app.vue             NuxtLayout + NuxtPage
  layouts/default.vue Navbar + página + Footer
  components/ui       peças genéricas
  components/layout   estrutura da página: navbar, rodapé, container, guias
  components/home     seções da página inicial
  components/project  peças da lista e do post de projeto
  components/content  componentes usados dentro do Markdown
  composables         consultas ao conteúdo, personalizador, transições
  plugins             tema antes da primeira pintura, transição entre páginas
  utils               tema, opções do painel, mapa de ícones de tecnologia
  pages               index, projetos/index, projetos/[id]
  rform               padrões e campos próprios do rform
  assets/css/main.css tokens e base
```

## Regras

Ficam em `.claude/rules/`. As que têm `paths` só carregam ao abrir um arquivo daquele caminho. Se for criar um arquivo do zero, leia a regra antes.

- [layout](rules/layout.md): container, guias, medidas, responsivo, navbar
- [design-tokens](rules/design-tokens.md): cores, contraste, tema, personalizador
- [components](rules/components.md): onde cada componente mora e como se escreve
- [motion](rules/motion.md): transições e movimento reduzido
- [forms](rules/forms.md): rform
- [content](rules/content.md): textos, Nuxt Content, como adicionar um projeto, privacidade
- [workflow](rules/workflow.md): verificação e commits

Para criar, mudar ou revisar algo visual, use a skill [ui](skills/ui/SKILL.md).

## Nunca

- Commit, push, troca de branch ou deploy sem o Ryan pedir. **Push de tag `v*` e deploy manual publicam o site**. Push de branch não publica, mas o código fica visível no repositório.
- Python. Script é em Node.js, e arquivo temporário fica fora do projeto.
- Cor em hex solta em componente ([design-tokens](rules/design-tokens.md)).
- Dado pessoal ou de trabalho que o site ainda não mostra ([content](rules/content.md)).