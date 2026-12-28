import { defineConfig } from "oxlint";

export default defineConfig({
    options: {
        typeAware: true,

        // O tsgolint não entende `.vue`: com o `typeCheck` ligado, todo import de
        // componente volta como `TS2307: Cannot find module`.
        typeCheck: false
    },
    plugins: ["eslint", "typescript", "unicorn", "oxc", "vue", "import"],
    rules: {
        eqeqeq: ["error", "always"],
        curly: "error",
        "no-console": ["warn", { allow: ["warn", "error"] }],
        "logical-assignment-operators": "error",
        "no-implied-eval": "error",
        "func-name-matching": "error",
        "prefer-arrow-callback": "warn",
        "vue/return-in-computed-property": "error",
        "vue/no-dupe-keys": "error",
        "import/newline-after-import": "warn"
    },
    ignorePatterns: [".nuxt", ".output", ".wrangler", "public"]
});