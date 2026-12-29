import type { RouteLocationNormalized } from "vue-router";

const projectOf = (route: RouteLocationNormalized) =>
    typeof route.params.id === "string" ? `/projetos/${route.params.id}` : undefined;

/**
 * Transição entre páginas. O plugin do Nuxt (`experimental.viewTransition`) não serve aqui:
 * ele libera a tela antes de a rolagem ser restaurada e não conhece o botão "Animações".
 */
export default defineNuxtPlugin((nuxtApp) => {
    const router = useRouter();
    const { motion } = useCustomizer();
    const { run } = useViewTransition();

    let project: string | undefined;
    let named: HTMLElement[] = [];
    let release: (() => void) | undefined;
    let animatedByBrowser = false;

    const clearNames = () => {
        for (const element of named) {
            element.style.viewTransitionName = "";
        }
        named = [];
    };

    const nameProject = () => {
        clearNames();

        const block = project && document.querySelector(`[data-project="${CSS.escape(project)}"]`);
        if (!block || !motion.value) {
            return;
        }

        for (const part of ["cover", "title"]) {
            const element = block.querySelector<HTMLElement>(`[data-part="${part}"]`);
            const box = element?.getBoundingClientRect();
            if (element && box && box.bottom > 60 && box.top < innerHeight) {
                element.style.viewTransitionName = `project-${part}`;
                named.push(element);
            }
        }
    };

    window.addEventListener("popstate", (event) => {
        animatedByBrowser = event.hasUAVisualTransition;
    });

    router.beforeResolve((to, from) => {
        if (from.matched.length === 0 || isSamePage(to, from)) {
            return;
        }

        release?.();
        startPageSwap();

        if (animatedByBrowser) {
            animatedByBrowser = false;
            return;
        }

        project = projectOf(to) ?? projectOf(from);
        nameProject();

        return new Promise<void>((proceed) => {
            void run(
                "route",
                () => {
                    proceed();
                    return new Promise<void>((resolve) => {
                        release = resolve;
                    });
                },
                clearNames
            );
        });
    });

    nuxtApp.hook("page:finish", async () => {
        pageSwap.resolve();

        if (!release) {
            return;
        }

        const finish = release;
        release = undefined;

        // Um passo do relógio basta para o roteador aplicar a rolagem.
        await new Promise((resolve) => setTimeout(resolve));

        const { hash } = router.currentRoute.value;
        const target = document.querySelector<HTMLElement>(hash || "h1");
        if (target) {
            target.tabIndex = -1;
            target.focus({ preventScroll: true });
        }

        if (motion.value) {
            await imagesReady(document, '[data-part="cover"] img');
            nameProject();
        }

        finish();
    });

    const abort = () => {
        pageSwap.resolve();
        release?.();
        release = undefined;
    };

    router.onError(abort);
    nuxtApp.hook("app:error", abort);
});