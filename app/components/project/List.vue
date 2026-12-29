<template>
    <template
        v-for="(project, index) in projects"
        :key="project.path"
    >
        <ProjectFeature
            v-if="index === 0"
            :project
            :heading
        />
        <template v-else>
            <LayoutGap />
            <ProjectRow
                :project
                :heading
                :flipped="index % 2 === 0"
            />
        </template>
    </template>
</template>

<script setup lang="ts">
    const { discontinued } = defineProps<{
        heading: "h2" | "h3";
        discontinued?: boolean;
    }>();

    const { data } = useProjects();

    const projects = computed(() => {
        const all = data.value ?? [];
        const active = all.filter((project) => !project.discontinued);
        return discontinued
            ? [...active, ...all.filter((project) => project.discontinued)]
            : active;
    });
</script>