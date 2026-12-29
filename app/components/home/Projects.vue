<template>
    <LayoutSection
        v-if="home"
        id="projetos"
        :title="home.featured"
    >
        <template #action>
            <UiTextLink
                to="/projetos"
                icon="local:arrow-right"
            >
                Todos os projetos
            </UiTextLink>
        </template>
        <LayoutGuideLine />
        <ProjectList heading="h3" />
        <LayoutGuideLine />
        <div class="flow-h-16" />
    </LayoutSection>
</template>

<script setup lang="ts">
    const { data: home } = useHome();
</script>