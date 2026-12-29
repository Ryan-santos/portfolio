<template>
    <div
        class="overflow-hidden rounded-base"
        :style="{ aspectRatio: ratio }"
    >
        <img
            :src
            :alt
            :width
            :height
            loading="lazy"
            class="size-full object-cover"
            :style="{ scale: zoom, transformOrigin: origin, objectPosition: origin }"
        />
    </div>
</template>

<script setup lang="ts">
    defineProps<{
        src: string;
        alt: string;
        width: number;
        height: number;
        ratio: string;
        zoom: number;
        origin: string;
    }>();
</script>