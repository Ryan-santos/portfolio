<template>
    <LayoutSection
        v-if="about"
        id="quem-sou"
    >
        <LayoutContainer>
            <div
                class="relative grid grid-cols-[480px_minmax(0,1fr)] items-center @max-wide/app:grid-cols-[40%_minmax(0,1fr)] @max-stack/app:grid-cols-[minmax(0,1fr)]"
            >
                <LayoutGuideLine vertical />
                <div
                    class="relative min-h-[560px] self-stretch @max-stack/app:aspect-square @max-stack/app:min-h-0"
                >
                    <img
                        id="portrait"
                        src="/images/eu.png"
                        :alt="about.photo"
                        width="393"
                        height="393"
                        loading="lazy"
                        class="absolute inset-0 size-full rounded-base object-cover object-[50%_30%]"
                    />
                    <UiMeasure
                        target="#portrait"
                        variant="tag"
                        class="bottom-3.5 left-1/2 -translate-x-1/2"
                    />
                </div>
                <div
                    class="grid flow-gap-6 flow-py-24 pr-(--gutter) gutter-l-wide @max-stack/app:flow-pt-12 @max-stack/app:flow-pb-16 @max-stack/app:gutter-x"
                >
                    <div>
                        <h2
                            id="quem-sou-title"
                            class="heading text-section"
                        >
                            {{ about.title }}
                        </h2>
                        <p class="mt-1.5 text-[19px] font-semibold">
                            <UiTechText :text="about.role" />
                        </p>
                    </div>
                    <!-- Do Markdown dos posts, só o link: o parágrafo deles tem outra largura e entrelinha. -->
                    <ContentRenderer
                        :value="about"
                        :prose="false"
                        :components="{ a: 'prose-a' }"
                        class="grid max-w-[60ch] gap-3.5 text-lg/[1.6] text-pretty text-muted"
                    />
                    <LayoutSocialLinks />
                </div>
            </div>
        </LayoutContainer>
        <UiMeasure
            target="#quem-sou"
            kind="height"
            variant="line-vertical"
            class="top-1/2 right-[calc(var(--rail)-10px)] -translate-y-1/2 max-nav:hidden"
        />
    </LayoutSection>
</template>

<script setup lang="ts">
    const { data: about } = useAbout();
</script>