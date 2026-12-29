export default defineNuxtPlugin(() => {
    const { load, refresh } = useCustomizer();

    load();

    for (const query of ["(prefers-color-scheme: dark)", "(prefers-reduced-motion: reduce)"]) {
        matchMedia(query).addEventListener("change", refresh);
    }
});