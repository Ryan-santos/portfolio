<template>
    <UiTechIcon :icon><slot /></UiTechIcon>
</template>

<!-- Não se escreve no Markdown: `content/transformers/post.ts` põe uma em cada tecnologia citada. -->

<script setup lang="ts">
    defineProps<{ icon: string }>();
</script>