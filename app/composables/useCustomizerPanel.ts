import type { Component } from "vue";

/** Só carrega ao abrir: o rform não pesa para quem não usa o painel. */
const panel = shallowRef<Component>();

/** Tempo da animação no main.css, com folga. */
const duration = 420;

/**
 * Segura no lugar o que a pessoa estava lendo enquanto a página muda de largura. O navegador
 * não faz isso sozinho quando quem muda é o recuo do `body`.
 */
const holdReading = () => {
    if (scrollY === 0) {
        return;
    }

    // O título de seção à vista vem antes: colunas que viram uma só empurram o que está abaixo.
    const visible = (selector: string) =>
        [...document.querySelectorAll(selector)]
            .map((block) => ({ block, top: block.getBoundingClientRect().top }))
            .filter(({ top }) => top >= 0 && top < innerHeight * 0.8);
    const target = innerHeight * 0.4;
    const element = [
        ...visible("main h2"),
        ...visible("main :is(h3, p, li, figure)").sort(
            (a, b) => Math.abs(a.top - target) - Math.abs(b.top - target)
        )
    ][0]?.block;
    if (!element) {
        return;
    }

    const top = element.getBoundingClientRect().top;
    const start = performance.now();
    const follow = () => {
        scrollBy({ top: element.getBoundingClientRect().top - top, behavior: "instant" });
        if (performance.now() - start < duration) {
            requestAnimationFrame(follow);
        }
    };
    requestAnimationFrame(follow);
};

/**
 * Abre e fecha o painel de personalização. Com espaço ele fica preso ao lado e a página
 * é empurrada (`docked`); sem espaço, é um drawer por cima. A mesma largura está na variável
 * `--panel`, no main.css.
 */
export const useCustomizerPanel = () => {
    const open = useState("customizer-open", () => false);
    const docked = useMediaQuery("(width >= 1240px)");

    const setOpen = async (value: boolean) => {
        if (value) {
            panel.value ??= (await import("~/components/layout/Customizer.vue")).default;
        }
        if (docked.value) {
            holdReading();
        }
        open.value = value;

        if (!value) {
            // Com o drawer, a página só volta a aceitar foco depois de o `inert` sair.
            await nextTick();
            document
                .querySelector<HTMLElement>("[aria-controls='customizer']")
                ?.focus({ preventScroll: true });
        }
    };

    return {
        open: readonly(open),
        docked,
        panel,
        toggle: () => setOpen(!open.value),
        close: () => setOpen(false)
    };
};