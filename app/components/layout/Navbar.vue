<template>
    <nav
        class="navbar fixed top-0 right-(--panel) left-0 z-50 h-(--nav-height)"
        aria-label="Principal"
    >
        <LayoutRails />
        <div
            class="relative grid h-[calc(100%-1px)] grid-cols-[1fr_auto_1fr] items-center gap-2 rail-text-x"
        >
            <NuxtLink
                to="/"
                aria-label="Ryan Santos, página inicial"
                class="justify-self-start py-2 hover:pr-10.5 focus-visible:pr-10.5"
            >
                <UiLogo class="h-[26px] w-[39px]" />
            </NuxtLink>

            <div
                id="menu"
                ref="menu"
                class="nav:relative nav:flex nav:self-stretch max-nav:absolute max-nav:inset-x-0 max-nav:top-[calc(100%+1px)] max-nav:border-b max-nav:border-line max-nav:bg-surface max-nav:px-[calc(var(--rail)+var(--gutter)-14px)] max-nav:pt-2 max-nav:pb-3.5 max-nav:shadow-elevation"
                :class="menuOpen ? 'max-nav:grid' : 'max-nav:hidden'"
            >
                <NuxtLink
                    v-for="link in links"
                    :key="link.id"
                    :to="link.to"
                    :aria-current="link.id === current ? currentKind : undefined"
                    class="menu-link flex items-center px-1.5 py-3 text-[17px] font-medium whitespace-nowrap nav:text-[15px]"
                    @click="menuOpen = false"
                >
                    {{ link.label }}
                </NuxtLink>
                <span
                    class="menu-guide absolute -bottom-px left-0 z-10 h-px bg-primary-text max-nav:hidden"
                    :class="{ shown: current, sliding: guide.sliding }"
                    :style="{ translate: `${guide.left}px`, width: `${guide.width}px` }"
                    aria-hidden="true"
                >
                    <i class="handle top-[-3px] left-0" />
                    <i class="handle top-[-3px] right-0" />
                </span>
            </div>

            <div class="col-start-3 -mr-2.5 flex gap-2 justify-self-end">
                <UiIconButton
                    icon="local:palette"
                    label="Personalizar a página"
                    aria-controls="customizer"
                    :aria-expanded="customizerOpen"
                    @click="toggleCustomizer"
                />
                <UiIconButton
                    ref="menuButton"
                    icon="local:menu"
                    label="Menu"
                    aria-controls="menu"
                    :aria-expanded="menuOpen"
                    class="nav:hidden"
                    @click="toggleMenu"
                />
            </div>
        </div>
        <LayoutGuideLine />
    </nav>
</template>

<script setup lang="ts">
    const route = useRoute();
    const isHome = computed(() => route.path === "/");

    const links = computed(() => [
        { id: "quem-sou", label: "Quem sou", to: "/#quem-sou" },
        { id: "conhecimentos", label: "Conhecimentos", to: "/#conhecimentos" },
        { id: "projetos", label: "Projetos", to: isHome.value ? "/#projetos" : "/projetos" },
        { id: "contato", label: "Contato", to: "/#contato" }
    ]);

    const section = useActiveSection(links.value.map(({ id }) => id));

    const current = computed(() => {
        if (isHome.value) {
            return section.value;
        }
        return route.path.startsWith("/projetos") ? "projetos" : undefined;
    });

    const currentKind = computed(() => {
        if (isHome.value) {
            return "location";
        }
        return route.params.id ? "true" : "page";
    });

    const menu = useTemplateRef("menu");
    const guide = ref({ left: 0, width: 0, sliding: false });

    const placeGuide = (sliding: boolean) => {
        const link = menu.value?.querySelector<HTMLElement>("[aria-current]");
        if (link) {
            guide.value = { left: link.offsetLeft + 8, width: link.offsetWidth - 16, sliding };
        }
    };

    // Vinda do topo da página, a linha abre já no lugar; entre dois itens, desliza.
    watch(current, (_, previous) => placeGuide(previous !== undefined), { flush: "post" });
    useResizeObserver(menu, () => placeGuide(false));

    const menuOpen = ref(false);
    const menuButton = useTemplateRef("menuButton");
    const { open: customizerOpen, toggle } = useCustomizerPanel();

    const toggleMenu = () => {
        menuOpen.value = !menuOpen.value;
    };

    const toggleCustomizer = () => {
        menuOpen.value = false;
        void toggle();
    };

    onKeyStroke("Escape", () => {
        if (menuOpen.value) {
            menuOpen.value = false;
            menuButton.value?.$el.focus();
        }
    });
</script>

<style scoped>
    .navbar {
        view-transition-name: nav;
        background: color-mix(in srgb, var(--background) 62%, transparent);
        backdrop-filter: blur(16px) saturate(1.5);
    }

    /* Na troca de tema a navbar entra no círculo junto com a página. */
    :root[data-transition="theme"] .navbar {
        view-transition-name: none;
    }

    .menu-link {
        &::before,
        &::after {
            color: var(--primary-text);
            font-weight: 700;
            white-space: pre;
            opacity: 0;
        }

        &::before {
            content: "{ ";
            translate: 8px;
        }

        &::after {
            content: " }";
            translate: -8px;
        }

        &:is(:hover, :focus-visible, [aria-current]) {
            &::before,
            &::after {
                opacity: 1;
                translate: 0;
            }
        }
    }

    .menu-guide {
        clip-path: inset(-4px 50%);

        &.shown {
            clip-path: inset(-4px 0);
        }
    }

    :root[data-motion="on"] {
        .menu-link::before,
        .menu-link::after {
            transition:
                opacity 0.15s,
                translate 0.3s cubic-bezier(0.3, 1.6, 0.5, 1);
        }

        .menu-guide {
            transition: clip-path 0.3s cubic-bezier(0.3, 0, 0.1, 1);

            &.sliding {
                transition:
                    translate 0.35s cubic-bezier(0.3, 0, 0.1, 1),
                    width 0.35s cubic-bezier(0.3, 0, 0.1, 1),
                    clip-path 0.3s cubic-bezier(0.3, 0, 0.1, 1);
            }
        }
    }
</style>