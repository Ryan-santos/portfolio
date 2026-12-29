<template>
    <NuxtLink
        v-if="to"
        :to
        :target="external ? '_blank' : undefined"
        :rel="external ? 'noopener' : undefined"
        :class="classes"
    >
        <slot />
    </NuxtLink>
    <button
        v-else
        type="button"
        :class="classes"
    >
        <slot />
    </button>
</template>

<script setup lang="ts">
    const {
        to,
        variant = "outline",
        size = "md"
    } = defineProps<{
        to?: string;
        /** `ghost` não tem borda nem fundo; `inverse` é para usar sobre a cor primária. */
        variant?: "solid" | "outline" | "ghost" | "inverse";
        size?: "sm" | "md" | "lg";
    }>();

    const variants = {
        solid: "border border-primary-border bg-primary text-primary-fg [--fill:var(--primary)]",
        outline: "outlined [--edge:var(--line-button)]",
        ghost: "border border-transparent",
        inverse:
            "border border-primary-fg bg-primary-fg text-primary-inverse [--fill:var(--primary-fg)] [--tone:var(--primary-fg)]"
    };

    const sizes = {
        sm: "min-h-10 rounded-small px-2 text-sm whitespace-nowrap",
        md: "min-h-12 rounded-base px-[22px] @max-tiny/app:gap-2 @max-tiny/app:px-[15px] @max-tiny/app:text-[15px]",
        lg: "min-h-[54px] rounded-base px-7 text-lg"
    };

    const external = computed(() => to?.startsWith("http"));

    const classes = computed(() => [
        "inline-flex items-center justify-center pressable gap-2.5 font-semibold",
        variants[variant],
        sizes[size]
    ]);
</script>