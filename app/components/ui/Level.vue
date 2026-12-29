<template>
    <span
        role="img"
        :aria-label="`nível ${value} de 5`"
        class="inline-flex shrink-0 gap-1"
    >
        <i
            v-for="step in 5"
            :key="step"
            class="border"
            :class="[
                size === 'lg' ? 'size-[15px]' : 'size-[7px]',
                step <= value ? 'border-secondary-text bg-secondary-text' : 'border-line-strong'
            ]"
        />
    </span>
</template>

<script setup lang="ts">
    const { size = "sm" } = defineProps<{
        /** De 1 a 5. */
        value: number;
        size?: "sm" | "lg";
    }>();
</script>