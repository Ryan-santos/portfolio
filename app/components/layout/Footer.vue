<template>
    <footer
        class="relative flex flow-py-8 flex-wrap items-center justify-between gap-x-6 gap-y-3 rail-text-x text-[15px] text-muted"
    >
        <span>Ryan Santos, v{{ version }}, © {{ year }}</span>
        <LayoutSocialLinks />
    </footer>
</template>

<script setup lang="ts">
    import { version } from "~~/package.json";

    // Guardado no payload: o ano do navegador pode ser outro que o da geração do site.
    const year = useState("year", () => new Date().getFullYear());
</script>