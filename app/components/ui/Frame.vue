<template>
    <div :class="frames[frame]">
        <slot />
    </div>
</template>

<script setup lang="ts">
    const { frame = "plain" } = defineProps<{ frame?: Frame }>();

    // O raio do aparelho nunca passa de uma fração da largura, senão o celular pequeno vira pílula.
    const frames: Record<Frame, string> = {
        window: "overflow-hidden rounded-base border border-line-strong bg-surface",
        plain: "overflow-hidden rounded-base",
        phone: "rounded-[calc(var(--corner)*1.3+7px)] border border-line-strong bg-device p-[5px] *:rounded-[calc(var(--corner)*1.3+2px)]",
        "phone-fluid":
            "rounded-[min(calc(var(--corner)*1.3+7px),3.4cqi)] border border-line-strong bg-device p-[clamp(2px,0.4cqi,5px)] *:rounded-[min(calc(var(--corner)*1.3+2px),3cqi)]"
    };
</script>