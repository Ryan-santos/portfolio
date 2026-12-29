<template>
    <LayoutContainer>
        <header
            class="relative grid flow-pt-18 flow-pb-16 justify-items-center gutter-x text-center"
        >
            <slot name="before" />
            <h1
                class="heading text-page"
                tabindex="-1"
                data-part="title"
            >
                {{ title }}
            </h1>
            <p class="flow-mt-5 max-w-[60ch] text-[19px] text-balance text-muted">
                <UiTechText :text="description" />
            </p>
        </header>
    </LayoutContainer>
</template>

<script setup lang="ts">
    defineProps<{ title: string; description: string }>();
</script>