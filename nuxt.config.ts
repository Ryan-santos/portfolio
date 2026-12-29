import tailwindcss from "@tailwindcss/vite";

import { name } from "./package.json";

export default defineNuxtConfig({
    modules: [
        "@nuxt/fonts",
        "@vueuse/nuxt",
        "nuxt-gtag",
        "@nuxt/icon",
        "@nuxt/content",
        "nuxt-rform"
    ],

    devtools: {
        enabled: true
    },

    app: {
        head: {
            htmlAttrs: {
                lang: "pt-BR"
            },
            meta: [
                {
                    name: "language",
                    content: "pt-BR"
                },
                {
                    name: "robots",
                    content: "all"
                },
                {
                    name: "author",
                    content: "Ryan santos"
                },
                {
                    property: "og:image",
                    content: "https://ryancode.dev/favicon/og.png?v=2"
                },
                { property: "og:image:width", content: "1200" },
                { property: "og:image:height", content: "630" },
                {
                    property: "og:image:alt",
                    content: "Ryan Santos, arquiteto de front-end. ryancode.dev"
                },
                { name: "twitter:card", content: "summary_large_image" }
            ],
            link: [
                {
                    rel: "icon",
                    type: "image/svg+xml",
                    href: "/favicon/favicon.svg"
                },
                {
                    rel: "icon",
                    type: "image/x-icon",
                    href: "/favicon/favicon.ico"
                },
                {
                    rel: "icon",
                    type: "image/png",
                    sizes: "16x16",
                    href: "/favicon/16.png"
                },
                {
                    rel: "icon",
                    type: "image/png",
                    sizes: "32x32",
                    href: "/favicon/32.png"
                },
                {
                    rel: "apple-touch-icon",
                    sizes: "180x180",
                    href: "/favicon/180.png"
                },
                {
                    rel: "icon",
                    type: "image/png",
                    sizes: "192x192",
                    href: "/favicon/192.png"
                },
                {
                    rel: "icon",
                    type: "image/png",
                    sizes: "512x512",
                    href: "/favicon/512.png"
                }
            ]
        }
    },

    css: ["~/assets/css/main.css"],

    compatibilityDate: "latest",

    nitro: {
        preset: "cloudflare_module",
        prerender: {
            crawlLinks: true,
            failOnError: true
        },
        cloudflare: {
            deployConfig: true,
            wrangler: {
                name,
                assets: {
                    not_found_handling: "404-page"
                }
            }
        }
    },

    content: {
        // SQLite do próprio Node, só enquanto o site é gerado: nada nativo para instalar.
        experimental: {
            sqliteConnector: "native"
        },
        build: {
            transformers: ["~~/content/transformers/post"],
            markdown: {
                highlight: false
            }
        }
    },

    vite: {
        plugins: [tailwindcss()]
    },

    typescript: {
        strict: true
    },

    // As famílias entram por custom property, que o módulo não lê: por isso `global`. O
    // navegador só baixa a que está em uso.
    fonts: {
        defaults: {
            styles: ["normal"],
            subsets: ["latin", "latin-ext"]
        },
        families: [
            { name: "Onest", provider: "google", weights: ["400 700"], global: true },
            { name: "Lexend Exa", provider: "google", weights: [400], global: true },
            { name: "JetBrains Mono", provider: "google", weights: ["400 700"], global: true },
            { name: "Urbanist", provider: "google", weights: ["400 700"], global: true },
            { name: "Source Serif 4", provider: "google", weights: ["400 700"], global: true }
        ]
    },

    gtag: {
        id: "G-TSXEY9CR96"
    },

    icon: {
        // Sem a camada, o tamanho padrão do ícone venceria as classes do Tailwind.
        cssLayer: "base",
        class: "block shrink-0",
        customCollections: [
            { prefix: "local", dir: "./app/assets/icons" },
            { prefix: "tech", dir: "./app/assets/icons/techs" }
        ],
        // O site é estático: todo ícone vai no pacote, nenhum é buscado depois.
        clientBundle: {
            scan: true,
            includeCustomCollections: true
        },
        aliases: {
            "rform:alert": "local:alert",
            "rform:check": "local:check",
            "rform:loading": "local:loading",
            "rform:remove": "local:close",
            "rform:search": "local:search",
            "rform:select": "local:chevron-down"
        }
    }
});