<template>
    <LayoutSection
        v-if="skills && selected"
        id="conhecimentos"
    >
        <LayoutContainer>
            <div
                class="relative grid grid-cols-[minmax(0,1fr)_390px] @max-wide/app:grid-cols-[minmax(0,1fr)_34%] @max-stack/app:grid-cols-[minmax(0,1fr)]"
            >
                <LayoutGuideLine vertical />

                <div class="flow-pt-22">
                    <h2
                        id="conhecimentos-title"
                        class="flow-mb-11 heading gutter-x text-section"
                    >
                        {{ skills.title }}
                    </h2>
                    <ul class="grid grid-cols-2">
                        <li
                            v-for="skill in skills.items.slice(0, skills.featured)"
                            :key="skill.name"
                            class="dash-top"
                        >
                            <button
                                type="button"
                                class="skill flow-min-h-34 flex-col justify-center gap-3"
                                :aria-pressed="skill.name === selected.name"
                                @click="select(skill.name)"
                            >
                                <span
                                    class="flex items-center gap-3 heading text-[clamp(24px,2.7cqi,36px)]/[1.1] @max-tiny/app:gap-1.5 @max-tiny/app:text-[clamp(14px,4.2cqi,22px)]"
                                >
                                    <UiTechText :text="skill.name" />
                                    <span
                                        v-if="skill.favorite"
                                        class="text-secondary-text"
                                    >
                                        <Icon
                                            name="local:heart"
                                            class="size-[18px] @max-tiny/app:size-3.5"
                                        />
                                        <span class="sr-only">favorito</span>
                                    </span>
                                </span>
                                <span
                                    class="flex items-center gap-3.5 text-[15px] text-muted @max-tiny/app:flex-col @max-tiny/app:items-start @max-tiny/app:gap-1.5"
                                >
                                    <UiLevel :value="skill.level" />
                                    <span>{{ skill.usage }}</span>
                                </span>
                            </button>
                        </li>
                    </ul>
                    <ul class="grid grid-cols-3 @max-mid/app:grid-cols-2">
                        <li
                            v-for="skill in skills.items.slice(skills.featured)"
                            :key="skill.name"
                            class="dash-top"
                        >
                            <button
                                type="button"
                                class="skill min-h-[max(46px,calc(var(--space)*15))] items-center justify-between gap-2.5 text-[17px] font-medium @max-tiny/app:text-[15px]"
                                :aria-pressed="skill.name === selected.name"
                                @click="select(skill.name)"
                            >
                                <span><UiTechText :text="skill.name" /></span>
                                <UiLevel
                                    :value="skill.level"
                                    class="@max-tiny/app:gap-0.5 @max-tiny/app:*:w-1.5"
                                />
                            </button>
                        </li>
                    </ul>
                    <p class="flow-pt-6 flow-pb-8 dash-top gutter-x text-muted">
                        <UiTechText :text="skills.others" />
                    </p>
                </div>

                <div
                    class="details sticky top-(--nav-height) flex flow-gap-5 flow-pt-22 flow-pb-12 flex-col items-start self-start gutter-x @max-stack/app:static @max-stack/app:min-h-[330px] @max-stack/app:flow-pt-9 @max-stack/app:flow-pb-14 @max-stack/app:dash-top"
                    aria-live="polite"
                >
                    <h3 class="heading text-[clamp(30px,3.1cqi,42px)]">
                        <UiTechText :text="selected.name" />
                    </h3>
                    <div class="grid gap-2">
                        <UiLevel
                            :value="selected.level"
                            size="lg"
                        />
                        <span>Nível {{ selected.level }} de 5, {{ usage }}</span>
                    </div>
                    <p class="text-lg/[1.6] text-pretty text-muted">
                        <UiTechText :text="selected.description" />
                    </p>
                    <UiTextLink
                        :to="selected.docs"
                        icon="local:external"
                    >
                        Documentação oficial
                    </UiTextLink>
                </div>
            </div>
        </LayoutContainer>
    </LayoutSection>
</template>

<script setup lang="ts">
    const { run } = useViewTransition();

    const { data: skills } = useSkills();

    const selectedName = ref<string>();
    const selected = computed(
        () =>
            skills.value?.items.find(({ name }) => name === selectedName.value) ??
            skills.value?.items[0]
    );

    const usage = computed(() => {
        const text = selected.value?.usage ?? "";
        return text.startsWith("mais") ? `uso há ${text}` : `usei ${text}`;
    });

    const select = (name: string) => {
        if (name === selected.value?.name) {
            return;
        }

        void run("skill", async () => {
            selectedName.value = name;
            await nextTick();
        });
    };
</script>

<style scoped>
    .skill {
        position: relative;
        display: flex;
        width: 100%;
        height: 100%;
        padding-inline: var(--gutter) 24px;
        text-align: left;

        & > * {
            position: relative;
        }

        &:hover {
            color: var(--primary-text);
        }

        &:focus-visible {
            outline-offset: -4px;
        }

        &::before {
            --corner-fill: conic-gradient(var(--primary-text) 0 0);

            position: absolute;
            inset: 9px 9px 8px 14px;
            border: 1px dashed var(--primary-text);
            background:
                var(--corner-fill) 0 0 / 5px 5px,
                var(--corner-fill) 100% 0 / 5px 5px,
                var(--corner-fill) 0 100% / 5px 5px,
                var(--corner-fill) 100% 100% / 5px 5px,
                color-mix(in srgb, var(--primary) 13%, transparent);
            background-repeat: no-repeat;
            background-origin: border-box;
            content: "";
            opacity: 0;
        }

        &[aria-pressed="true"]::before {
            opacity: 1;
        }
    }

    :root[data-transition="skill"] {
        .skill[aria-pressed="true"]::before {
            view-transition-name: skill-frame;
        }

        .details {
            view-transition-name: skill-details;
        }
    }

    @container app (width < 521px) {
        .skill {
            padding-inline: var(--gutter) 12px;

            &::before {
                inset: 6px 5px 5px;
            }
        }
    }
</style>