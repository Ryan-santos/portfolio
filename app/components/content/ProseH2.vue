<template>
    <h2
        :id
        class="heading text-[clamp(23px,2.3cqi,30px)]"
    >
        <slot />
    </h2>
</template>

<script setup lang="ts">
    defineProps<{ id?: string }>();
</script>