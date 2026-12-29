import { themeOptions } from "~/utils/customizer";
import { applyTheme } from "~/utils/theme";

/**
 * O site é estático, então o tema salvo só é conhecido no navegador. Este script roda no
 * `<head>`, antes da primeira pintura, com a mesma função que o painel usa.
 */
export default defineNuxtPlugin(() => {
    const options = JSON.stringify(themeOptions);

    useHead({
        htmlAttrs: { "data-theme": "dark", "data-motion": "off" },
        script: [
            {
                key: "theme",
                tagPriority: "critical",
                innerHTML: `(()=>{const o=${options};let c;try{c=JSON.parse(localStorage.getItem(o.storageKey))}catch{}(${applyTheme.toString()})(c,o,window)})()`
            }
        ]
    });
});