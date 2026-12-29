<template>
    <template
        v-for="(part, index) in parts"
        :key="index"
    >
        <UiTechIcon
            v-if="part.kind === 'tech'"
            :icon="part.icon!"
            >{{ part.text }}</UiTechIcon
        >
        <UiInlineCode v-else-if="part.kind === 'code'">{{ part.text }}</UiInlineCode>
        <span
            v-else-if="part.kind === 'nowrap'"
            class="whitespace-nowrap"
            >{{ part.text }}</span
        >
        <template v-else>{{ part.text }}</template>
    </template>
</template>

<script setup lang="ts">
    /** Texto com o ícone ao lado de cada tecnologia citada. Crases viram código. */
    const { text } = defineProps<{ text: string }>();

    const parts = computed(() => parseTechText(text));
</script>