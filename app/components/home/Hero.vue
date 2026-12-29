<template>
    <section
        v-if="home && contact"
        id="inicio"
        class="relative overflow-hidden"
    >
        <HomeHeroSymbols :obstacles />
        <LayoutContainer
            class="flex flow-py-12 min-h-[min(calc(100svh-var(--nav-height)),860px)] flex-col items-center justify-center text-center"
        >
            <HomeHeroTitle
                ref="title"
                :fixed-word="home.title.fixed"
                :words="home.title.words"
            />
            <p
                ref="intro"
                class="flow-mt-5 max-w-[calc(60ch+2*var(--gutter))] gutter-x pt-11 text-[clamp(17px,1.45cqi,20px)]/[1.55] text-balance"
            >
                <UiTechText :text="home.intro" />
            </p>
            <div
                ref="actions"
                class="flow-mt-8 flex flex-wrap justify-center gap-3 gutter-x"
            >
                <UiButton
                    to="/#projetos"
                    variant="solid"
                >
                    Ver projetos
                </UiButton>
                <UiButton :to="contact.linkedin">
                    <Icon
                        name="local:linkedin"
                        class="size-[18px]"
                    />
                    <span class="@max-tiny/app:hidden">Me chamar no LinkedIn</span>
                    <span class="hidden @max-tiny/app:inline">Falar no LinkedIn</span>
                </UiButton>
            </div>
        </LayoutContainer>
    </section>
</template>

<script setup lang="ts">
    const { data: home } = useHome();
    const { data: contact } = useContact();

    const title = useTemplateRef("title");
    const intro = useTemplateRef("intro");
    const actions = useTemplateRef("actions");

    const obstacles = () => {
        const texts = [intro.value, actions.value].filter((element) => element !== null);

        return [
            ...(title.value?.obstacles() ?? []),
            ...texts.map((element) => {
                const range = document.createRange();
                range.selectNodeContents(element);
                return range.getBoundingClientRect();
            })
        ];
    };
</script>