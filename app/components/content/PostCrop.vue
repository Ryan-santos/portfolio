<template>
    <ProjectFigure>
        <UiCrop v-bind="props" />
        <template
            v-if="$slots.default"
            #caption
        >
            <slot mdc-unwrap="p" />
        </template>
    </ProjectFigure>
</template>

<script setup lang="ts">
    const props = defineProps<{
        src: string;
        alt: string;
        width: number;
        height: number;
        ratio: string;
        zoom: number;
        origin: string;
    }>();
</script>