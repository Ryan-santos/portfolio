<template>
    <span
        class="pointer-events-none absolute z-3 font-mono text-[12px] font-medium tracking-normal whitespace-nowrap tabular-nums empty:hidden"
        :class="variants[variant]"
        aria-hidden="true"
        >{{ text }}</span
    >
</template>

<script setup lang="ts">
    const {
        target,
        kind = "box",
        variant = "line"
    } = defineProps<{
        target: string;
        kind?: "box" | "width" | "height";
        /** `line` corta uma linha, `line-vertical` corta uma guia, `tag` e `primary` são etiquetas soltas. */
        variant?: "line" | "line-vertical" | "tag" | "primary";
    }>();

    const variants = {
        line: "bg-background px-2 leading-[18px] text-muted",
        "line-vertical":
            "rotate-180 bg-background py-2 leading-[18px] text-muted [writing-mode:vertical-rl]",
        tag: "rounded-[min(var(--corner-small),6px)] bg-background px-2 leading-[22px] text-muted",
        primary:
            "rounded-[min(var(--corner-small),6px)] bg-primary px-2 leading-[22px] text-primary-fg"
    };

    const element = shallowRef<HTMLElement | null>(null);
    const text = ref("");

    const measure = () => {
        const box = element.value?.getBoundingClientRect();
        if (!box) {
            return;
        }

        const width = Math.round(box.width);
        const height = Math.round(box.height);
        text.value = {
            box: `${width} × ${height}`,
            width: `${width} px`,
            height: `${height} px`
        }[kind];
    };

    onMounted(() => {
        element.value = document.querySelector<HTMLElement>(target);
        measure();
    });

    useResizeObserver(element, measure);
</script>