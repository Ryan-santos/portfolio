<template>
    <article
        class="group/project relative rail-x"
        :data-project="project.path"
    >
        <div
            class="relative grid items-center @max-stack/app:grid-cols-[minmax(0,1fr)]"
            :class="
                flipped
                    ? 'grid-cols-[minmax(0,1fr)_720px] @max-wide/app:grid-cols-[minmax(0,1fr)_60%]'
                    : 'grid-cols-[720px_minmax(0,1fr)] @max-wide/app:grid-cols-[60%_minmax(0,1fr)]'
            "
        >
            <LayoutGuideLine vertical />
            <UiMedia
                :src="project.thumbnail ?? project.cover.src"
                data-part="cover"
                :class="{ 'order-2 @max-stack/app:order-none': flipped }"
            />
            <div
                class="grid flow-gap-5 flow-py-8 justify-items-start pr-(--gutter) pl-[calc(var(--gutter)*1.2)] @max-stack/app:gutter-x"
            >
                <ProjectName
                    :project
                    :heading
                    class="text-section"
                />
                <ProjectDiscontinued v-if="project.discontinued" />
                <p class="max-w-[60ch] text-pretty text-muted">
                    <UiTechText :text="project.description" />
                </p>
                <ProjectTechs
                    :techs="project.techs"
                    separated
                />
                <ProjectOpenHint />
            </div>
        </div>
    </article>
</template>

<script setup lang="ts">
    defineProps<{
        project: Project;
        heading: "h2" | "h3";
        flipped?: boolean;
    }>();
</script>