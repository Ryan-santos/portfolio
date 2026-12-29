<template>
    <UiTextLink :to="href"><slot /></UiTextLink>
</template>

<script setup lang="ts">
    defineProps<{ href: string }>();
</script>