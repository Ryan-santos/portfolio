<template>
    <button
        type="button"
        :aria-label="label"
        :title="label"
        class="pressable inline-grid size-[42px] place-items-center rounded-small border border-transparent aria-expanded:border-primary-border aria-expanded:bg-primary aria-expanded:text-primary-fg aria-expanded:[--fill:var(--primary)]"
    >
        <Icon
            :name="icon"
            class="size-[21px]"
        />
    </button>
</template>

<script setup lang="ts">
    defineProps<{
        icon: string;
        label: string;
    }>();
</script>