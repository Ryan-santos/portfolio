<template>
    <div :data-project="project.path">
        <ProjectHeader
            :title="project.title"
            :description="project.description"
        >
            <template #before>
                <NuxtLink
                    to="/projetos"
                    class="flow-mb-5 inline-flex items-center gap-2 py-2 font-medium text-muted hover:text-foreground"
                    @click.capture="goBack"
                >
                    <Icon
                        name="local:arrow-left"
                        class="size-[18px]"
                    />
                    Projetos
                </NuxtLink>
            </template>
        </ProjectHeader>
        <LayoutContainer>
            <ProjectCover
                :cover="project.cover"
                eager
                data-part="cover"
            />
        </LayoutContainer>
        <LayoutGuideLine />
        <LayoutContainer>
            <div
                class="relative grid grid-cols-[300px_minmax(0,1fr)] items-start @max-wide/app:grid-cols-[250px_minmax(0,1fr)] @max-stack/app:grid-cols-[minmax(0,1fr)]"
            >
                <LayoutGuideLine vertical />
                <ProjectMeta :project />
                <ContentRenderer
                    v-if="post"
                    :value="post"
                    tag="article"
                    class="min-w-0"
                />
            </div>
        </LayoutContainer>
        <LayoutGuideLine />
        <ProjectNext :project="next" />
        <LayoutGuideLine />
    </div>
</template>

<script setup lang="ts">
    const route = useRoute("projetos-id");
    const router = useRouter();

    const path = `/projetos/${route.params.id}`;

    const { data: projects } = await useProjects();
    const all = projects.value ?? [];
    const index = all.findIndex((item) => item.path === path);
    const project = all[index];

    if (!project) {
        throw createError({ status: 404, message: "Projeto não encontrado", fatal: true });
    }

    const next = all[(index + 1) % all.length]!;

    const { data: post } = await useProjectPost(path);

    usePageSeo({
        title: `${project.title}, projeto de Ryan Santos`,
        description: project.description
    });

    /** Quem veio da lista volta para o ponto em que estava. Em captura, antes do roteador. */
    const goBack = (event: MouseEvent) => {
        const { back } = router.options.history.state;
        if (typeof back === "string" && isSamePage({ path: back }, { path: "/projetos" })) {
            event.preventDefault();
            router.back();
        }
    };
</script>