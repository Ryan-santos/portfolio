<template>
    <ul class="flex flex-wrap gap-x-5 gap-y-1.5">
        <li
            v-for="platform in platforms"
            :key="platform"
            class="flex items-center gap-2 text-[15px] font-medium"
        >
            <Icon
                :name="`local:${platform.toLowerCase()}`"
                class="size-[18px] text-secondary-text"
            />
            {{ platform }}
        </li>
    </ul>
</template>

<script setup lang="ts">
    defineProps<{ platforms: NonNullable<Project["platforms"]> }>();
</script>