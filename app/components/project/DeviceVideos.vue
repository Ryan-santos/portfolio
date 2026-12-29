<template>
    <div
        class="grid grid-cols-[minmax(0,1fr)_minmax(0,200px)] items-center gap-6 @max-stack/app:grid-cols-[minmax(0,1fr)]"
    >
        <UiVideo
            :src="desktop"
            :label="`${label} no computador`"
            frame="window"
        />
        <UiVideo
            :src="phone"
            :label="`${label} no celular`"
            frame="phone"
            class="@max-stack/app:max-w-[220px]"
        />
    </div>
</template>

<script setup lang="ts">
    defineProps<{ desktop: string; phone: string; label: string }>();
</script>