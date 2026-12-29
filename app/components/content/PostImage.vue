<template>
    <ProjectFigure>
        <UiMedia
            :src
            :alt
            :frame
            :class="{ 'max-w-[260px]': frame === 'phone' }"
        />
        <template
            v-if="$slots.default"
            #caption
        >
            <slot mdc-unwrap="p" />
        </template>
    </ProjectFigure>
</template>

<script setup lang="ts">
    const { frame = "window" } = defineProps<{
        src: string;
        alt: string;
        frame?: Frame;
    }>();
</script>