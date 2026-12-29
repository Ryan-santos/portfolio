<template>
    <NuxtLayout>
        <ProjectHeader
            :title="notFound ? 'Página não encontrada' : 'Algo deu errado'"
            :description="
                notFound
                    ? 'O endereço pode ter mudado ou nunca existiu.'
                    : 'Tente abrir a página de novo.'
            "
        />
        <LayoutGuideLine />
        <LayoutContainer class="flex flow-py-16 justify-center">
            <UiButton
                variant="solid"
                @click="clearError({ redirect: '/' })"
            >
                Ir para o início
            </UiButton>
        </LayoutContainer>
        <LayoutGuideLine />
    </NuxtLayout>
</template>

<script setup lang="ts">
    import type { NuxtError } from "#app";

    const { error } = defineProps<{ error: NuxtError }>();

    const notFound = computed(() => error.status === 404);

    useSeoMeta({
        title: () => (notFound.value ? "Página não encontrada" : "Erro"),
        robots: "noindex"
    });
</script>