<template>
    <!-- Mesmo topo e mesma base: a altura vem do celular, e a tela do computador é cortada nela. -->
    <div
        v-if="cover.phone"
        class="grid grid-cols-[minmax(0,1fr)_23.2%] gap-[2.4%]"
    >
        <UiMedia
            :src="cover.src"
            :alt="cover.alt"
            frame="window"
            fill
            class="h-0 min-h-full"
        />
        <UiMedia
            :src="cover.phone.src"
            :alt="cover.phone.alt"
            frame="phone-fluid"
        />
    </div>
    <UiMedia
        v-else
        :src="cover.src"
        :alt="cover.alt"
        :frame="cover.frame ?? 'window'"
        :eager
    />
</template>

<script setup lang="ts">
    defineProps<{ cover: Project["cover"]; eager?: boolean }>();
</script>