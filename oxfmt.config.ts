import { defineConfig } from "oxfmt";

export default defineConfig({
    ignorePatterns: ["public", "pnpm-lock.yaml", "**/*.yml"],

    tabWidth: 4,
    singleQuote: false,
    semi: true,
    trailingComma: "none",
    insertFinalNewline: false,
    singleAttributePerLine: true,
    vueIndentScriptAndStyle: true,
    sortImports: true,

    // O default reordena as chaves de topo do `package.json`.
    sortPackageJson: false,

    // O oxlint não lê o `<template>` dos `.vue`, então a ordem das classes sai daqui.
    sortTailwindcss: {
        stylesheet: "./app/assets/css/main.css"
    }
});