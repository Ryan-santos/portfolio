<template>
    <span class="whitespace-nowrap"
        ><Icon
            :name="icon"
            class="mr-[0.32em] inline-block! size-[1.08em] align-[-0.17em]" /><slot
    /></span>
</template>

<script setup lang="ts">
    defineProps<{ icon: string }>();
</script>