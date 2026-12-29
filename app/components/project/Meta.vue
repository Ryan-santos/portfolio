<template>
    <aside
        class="sticky top-(--nav-height) flow-py-14 gutter-x @max-stack/app:static @max-stack/app:pb-0"
        aria-label="Sobre o projeto"
    >
        <dl
            class="grid flow-gap-6 @max-stack/app:grid-cols-2 [&_dt]:mb-1.5 [&_dt]:font-semibold [&_ul]:grid"
        >
            <div v-if="project.discontinued">
                <dt>Situação</dt>
                <dd><ProjectDiscontinued /></dd>
            </div>
            <div>
                <dt>Tipo</dt>
                <dd>{{ project.kind }}</dd>
            </div>
            <div v-if="project.year">
                <dt>Ano</dt>
                <dd>{{ project.year }}</dd>
            </div>
            <div v-if="project.platforms">
                <dt>Plataformas</dt>
                <dd><ProjectPlatforms :platforms="project.platforms" /></dd>
            </div>
            <div>
                <dt>Tecnologias</dt>
                <dd><ProjectTechs :techs="project.techs" /></dd>
            </div>
            <div v-if="linkCount">
                <dt>{{ linkCount > 1 ? "Links" : "Link" }}</dt>
                <dd>
                    <UiTextLink
                        v-if="project.site"
                        :to="project.site.url"
                        class="py-[3px]"
                    >
                        <template #leading>
                            <img
                                :src="project.site.logo"
                                alt=""
                                width="20"
                                height="20"
                                class="rounded-small"
                            />
                        </template>
                        {{ host }}
                    </UiTextLink>
                    <div
                        v-if="repositories.length"
                        class="mt-2.5 flex gap-2"
                    >
                        <a
                            v-for="link in repositories"
                            :key="link.href"
                            :href="link.href"
                            :title="link.label"
                            :aria-label="link.label"
                            target="_blank"
                            rel="noopener"
                            class="grid size-11 place-items-center rounded-base outlined pressable"
                        >
                            <Icon
                                :name="link.icon"
                                class="size-[22px]"
                            />
                        </a>
                    </div>
                </dd>
            </div>
        </dl>
    </aside>
</template>

<script setup lang="ts">
    const { project } = defineProps<{ project: Project }>();

    const host = computed(() => project.site && new URL(project.site.url).host);

    const repositories = computed(() =>
        [
            { href: project.github, label: `${project.title} no GitHub`, icon: "local:github" },
            {
                href: project.npm,
                label: `${project.title} no npm`,
                icon: "tech:npm"
            }
        ].filter((link) => link.href)
    );

    const linkCount = computed(() => repositories.value.length + (project.site ? 1 : 0));
</script>