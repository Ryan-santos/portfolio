<template>
    <button
        type="button"
        @click="copy()"
    >
        {{ copied ? done : label }}
        <span
            class="sr-only"
            role="status"
        >
            {{ copied ? done : "" }}
        </span>
    </button>
</template>

<script setup lang="ts">
    const { text } = defineProps<{
        text: string;
        label: string;
        done: string;
    }>();

    const { copy, copied } = useClipboard({
        source: () => text,
        copiedDuring: 1800,
        legacy: true
    });
</script>