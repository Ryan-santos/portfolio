<template>
    <nav
        aria-label="Próximo projeto"
        :data-project="project.path"
    >
        <NuxtLink
            :to="project.path"
            class="group/next flex flow-py-13 items-center gap-6 rail-text-x @max-tiny/app:gap-4"
        >
            <UiMedia
                :src="project.thumbnail ?? project.cover.src"
                frame="window"
                data-part="cover"
                class="w-[clamp(120px,24cqi,300px)] shrink-0 [&_img]:group-hover/next:scale-104 motion:[&_img]:transition-transform motion:[&_img]:duration-350"
            />
            <span>
                <small class="block text-base text-muted">Próximo projeto</small>
                <span
                    data-part="title"
                    class="block heading text-[clamp(27px,4.4cqi,56px)] group-hover/next:text-primary-text"
                >
                    {{ project.title }}
                </span>
            </span>
            <Icon
                name="local:arrow-right"
                class="ml-auto size-10 @max-tiny/app:size-6"
            />
        </NuxtLink>
    </nav>
</template>

<script setup lang="ts">
    defineProps<{ project: Project }>();
</script>