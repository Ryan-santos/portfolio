<template>
    <article
        class="group/project relative"
        :data-project="project.path"
    >
        <LayoutContainer>
            <div
                class="grid flow-py-12 grid-cols-2 items-start gap-x-12 gap-y-5 gutter-x @max-stack/app:grid-cols-[minmax(0,1fr)]"
            >
                <div class="grid flow-gap-5 justify-items-start">
                    <ProjectName
                        :project
                        :heading
                        class="text-section"
                    />
                    <ProjectPlatforms
                        v-if="project.platforms"
                        :platforms="project.platforms"
                    />
                </div>
                <div class="grid flow-gap-5 justify-items-start">
                    <p class="max-w-[60ch] text-lg/[1.6] text-pretty text-muted">
                        <UiTechText :text="project.description" />
                    </p>
                    <ProjectOpenHint />
                </div>
            </div>
        </LayoutContainer>
        <LayoutContainer>
            <ProjectCover
                :cover="project.cover"
                data-part="cover"
            />
        </LayoutContainer>
    </article>
</template>

<script setup lang="ts">
    defineProps<{ project: Project; heading: "h2" | "h3" }>();
</script>