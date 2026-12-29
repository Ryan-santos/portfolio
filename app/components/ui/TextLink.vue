<template>
    <NuxtLink
        :to
        :target="external ? '_blank' : undefined"
        :rel="external ? 'noopener' : undefined"
        class="font-semibold text-primary-text underline decoration-1 underline-offset-4 hover:decoration-2"
        :class="{ 'inline-flex items-center gap-2 py-2': icon || $slots.leading }"
    >
        <slot name="leading" />
        <slot />
        <Icon
            v-if="icon"
            :name="icon"
            class="size-[18px]"
        />
    </NuxtLink>
</template>

<script setup lang="ts">
    const { to } = defineProps<{
        to: string;
        icon?: string;
    }>();

    const external = computed(() => to.startsWith("http"));
</script>