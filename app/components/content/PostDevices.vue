<template>
    <ProjectFigure>
        <ProjectDeviceVideos
            :desktop
            :phone
            :label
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
    defineProps<{ desktop: string; phone: string; label: string }>();
</script>