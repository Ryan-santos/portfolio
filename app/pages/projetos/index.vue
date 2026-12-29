<template>
    <div v-if="page">
        <ProjectHeader
            :title="page.title"
            :description="page.seo.description"
        />
        <LayoutGuideLine>
            <UiMeasure
                target="#container"
                kind="width"
                class="-top-[9px] left-1/2 -translate-x-1/2"
            />
        </LayoutGuideLine>
        <ProjectList
            heading="h2"
            discontinued
        />
        <HomeContact />
    </div>
</template>

<script setup lang="ts">
    const { data: page } = await useProjectsPage();

    usePageSeo(page.value?.seo);
</script>