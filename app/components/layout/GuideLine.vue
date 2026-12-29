<template>
    <i
        v-if="vertical"
        class="pointer-events-none absolute inset-y-0 left-0 z-3 col-start-2 w-px dash-y @max-stack/app:hidden"
        aria-hidden="true"
    >
        <i class="-top-1 -left-[3px] handle" />
        <i class="-bottom-1 -left-[3px] handle" />
    </i>
    <div
        v-else
        class="relative z-2 h-px dash-x"
        aria-hidden="true"
    >
        <i class="-top-[3px] left-[calc(var(--rail)-4px)] handle" />
        <i class="-top-[3px] right-[calc(var(--rail)-4px)] handle" />
        <slot />
    </div>
</template>

<script setup lang="ts">
    defineProps<{ vertical?: boolean }>();
</script>