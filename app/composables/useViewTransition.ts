type TransitionKind = "route" | "theme" | "skill";

let latest = 0;

/** Único lugar que chama `document.startViewTransition`. */
export const useViewTransition = () => {
    const { motion } = useCustomizer();

    /** Roda a mudança dentro de uma View Transition. Sem suporte ou sem movimento, só muda. */
    const run = async (
        kind: TransitionKind,
        update: () => void | Promise<void>,
        onFinish?: () => void
    ) => {
        if (!document.startViewTransition || !motion.value || document.hidden) {
            await update();
            onFinish?.();
            return;
        }

        const id = ++latest;
        const root = document.documentElement;
        root.dataset.transition = kind;

        const transition = document.startViewTransition(async () => {
            await update();
        });
        // `ready` rejeita quando outra transição atropela esta; não é erro.
        transition.ready.catch(() => {});
        await transition.finished.catch(() => {});

        if (id === latest) {
            delete root.dataset.transition;
            onFinish?.();
        }
    };

    const runFrom = (x: number, y: number, update: () => void | Promise<void>) => {
        const { style } = document.documentElement;
        const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
        style.setProperty("--circle-x", `${x}px`);
        style.setProperty("--circle-y", `${y}px`);
        style.setProperty("--circle-radius", `${radius}px`);

        return run("theme", update);
    };

    return { run, runFrom };
};