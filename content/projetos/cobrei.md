---
title: Cobrei
description: Gestão de dinheiro emprestado entre pessoas. Quem emprestou vê quanto tem a receber e de quem; quem pegou vê quanto deve.
order: 1
kind: Projeto próprio
year: "2026"
platforms: [Web, Windows, Android]
techs: [Nuxt 4, Vue, TypeScript, Tailwind CSS 4, Cloudflare Workers, Tauri 2]
site:
    url: https://cobrei.ryancode.dev
    logo: /projects/cobrei/logo.png
cover:
    src: /projects/cobrei/desktop-{theme}.png
    alt: Tela inicial do Cobrei no computador
    phone:
        src: /projects/cobrei/phone-{theme}.png
        alt: Cobrei aberto no celular
---

## Do que se trata

O Cobrei organiza empréstimos entre pessoas. De um lado está quem emprestou, com o total a receber e o nome de cada devedor. Do outro, quem pegou emprestado, com o quanto ainda deve.

A mesma pessoa pode estar nos dois lados: emprestar para um amigo e dever para outro.

::post-devices{desktop="/projects/cobrei/demo-desktop.webm" phone="/projects/cobrei/demo-phone.webm" label="Demonstração do Cobrei"}
O mesmo aplicativo no computador e no celular. Os dados são fictícios.
::

## Quatro jeitos de cobrar

Na hora de lembrar alguém de uma dívida, dá para escolher o canal:

- notificação dentro do aplicativo
- e-mail
- WhatsApp
- copiar a mensagem e enviar por onde preferir

Os avisos recebidos ficam reunidos na central de notificações.

::post-image{src="/projects/cobrei/charging.png" alt="Tela de cobrança do Cobrei"}
A tela Cobrando mostra o que ainda não voltou, os pagamentos à espera de confirmação e quanto cada pessoa deve.
::

## Parcelas e pagamentos

Um empréstimo pode ser dividido em parcelas, e o histórico guarda o que já aconteceu. No perfil, cada pessoa informa as formas de receber.

::post-image{src="/projects/cobrei/installments.png" alt="Parcelas de um empréstimo no Cobrei"}
As parcelas do mês em um calendário, com filtro do que há a receber e a pagar.
::

::post-image{src="/projects/cobrei/history.png" alt="Histórico no Cobrei"}
O histórico lista tudo que foi lançado, do mais novo ao mais antigo, com busca por pessoa, nota ou valor.
::

## Web, Windows e Android

No navegador, o Cobrei pode ser instalado como PWA. No Windows, vem em um instalador, o CobreiSetup.exe. Há também uma versão para Android. As duas usam Tauri 2.

::post-image{src="/projects/cobrei/windows.png" alt="Janela do Cobrei no Windows" frame="plain"}
A janela do aplicativo no Windows, em montagem feita com a interface real.
::

O servidor roda em Cloudflare Workers, com D1, KV e R2. Para entrar, a pessoa usa senha, chave de acesso ou a conta Google.