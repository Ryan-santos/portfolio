<template>
    <div>
        <HomeHero />
        <LayoutGuideLine>
            <UiMeasure
                target="#container"
                kind="width"
                class="-top-[9px] left-1/2 -translate-x-1/2"
            />
        </LayoutGuideLine>
        <HomeAbout />
        <LayoutGuideLine />
        <template v-if="career?.jobs.length">
            <HomeCareer />
            <LayoutGuideLine />
        </template>
        <HomeSkills />
        <LayoutGuideLine />
        <HomeProjects />
        <HomeContact />
    </div>
</template>

<script setup lang="ts">
    const { data: home } = await useHome();
    const { data: career } = useCareer();

    usePageSeo(home.value?.seo);
</script>