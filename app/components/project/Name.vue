<template>
    <component
        :is="heading"
        class="w-fit heading outline-offset-6 group-hover/project:text-primary-text has-focus-visible:rounded-small has-focus-visible:outline-2 has-focus-visible:outline-primary-text"
    >
        <NuxtLink
            :to="project.path"
            data-part="title"
            class="inline-block outline-none after:absolute after:inset-0 after:z-1"
        >
            {{ project.title }}
        </NuxtLink>
    </component>
</template>

<script setup lang="ts">
    defineProps<{ project: Project; heading: "h2" | "h3" }>();
</script>