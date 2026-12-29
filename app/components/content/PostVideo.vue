<template>
    <ProjectFigure>
        <UiVideo
            :src
            :label
            frame="window"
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
    defineProps<{ src: string; label: string }>();
</script>