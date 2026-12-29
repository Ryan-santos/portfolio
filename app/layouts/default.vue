<template>
    <div>
        <div
            class="relative"
            :inert="drawerOpen"
        >
            <a
                href="#content"
                class="fixed top-[-60px] left-3 z-99 rounded-small bg-primary px-4 py-2.5 text-primary-fg focus:top-2.5"
            >
                Pular para o conteúdo
            </a>

            <LayoutRails />
            <!-- Referência das medidas: a largura entre as guias. -->
            <div
                id="container"
                class="absolute inset-x-(--rail) top-0"
            />

            <LayoutNavbar />

            <div class="@container/app relative">
                <main
                    id="content"
                    tabindex="-1"
                    class="relative min-h-[calc(100vh-var(--nav-height))]"
                >
                    <slot />
                </main>
                <LayoutFooter />
            </div>
        </div>

        <!-- Só empresta o nome para a onda da troca de tema, desenhada no main.css. -->
        <i
            class="theme-wave pointer-events-none fixed top-0 left-0 size-px"
            aria-hidden="true"
        />

        <!-- Fora da navbar: o `backdrop-filter` dela prenderia o painel fixo. -->
        <Transition name="backdrop">
            <div
                v-if="drawerOpen"
                class="fixed inset-0 z-60 touch-none bg-black/45"
                aria-hidden="true"
                @click="close"
                @wheel.prevent
            />
        </Transition>
        <Transition name="panel">
            <component
                :is="panel"
                v-if="open"
                id="customizer"
                :docked
                @close="close"
            />
        </Transition>
    </div>
</template>

<script setup lang="ts">
    const { open, docked, panel, close } = useCustomizerPanel();

    const drawerOpen = computed(() => open.value && !docked.value);
</script>