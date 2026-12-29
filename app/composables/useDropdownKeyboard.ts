import type { Ref } from "vue";

/**
 * Contorna o rform 0.5.1: o gatilho do `RSelect` e do `RColor` é uma `<div>` que só reage a
 * clique, sem foco nem teclado. Aqui ele entra na ordem do Tab, ganha nome e responde a
 * Enter, espaço, setas e Esc. Quando o módulo resolver, apague este arquivo.
 *
 * O campo precisa de `data-label` e da classe `select-field` ou `color-field`.
 */
export const useDropdownKeyboard = (root: Readonly<Ref<HTMLElement | null>>) => {
    const triggerOf = (field: Element) =>
        field.querySelector<HTMLElement>("[role=combobox]") ??
        field.querySelector<HTMLElement>(":scope > div");

    /** O painel aberto mora em `#teleports`. */
    const openPopover = () =>
        [...document.querySelectorAll<HTMLElement>("#teleports > div")].find((popover) =>
            popover.checkVisibility()
        );

    const pick = (popover: HTMLElement | undefined, direction: 1 | -1) => {
        const options = [...(popover?.querySelectorAll<HTMLElement>("[role=option]") ?? [])];
        const current = options.findIndex(
            (option) => option.getAttribute("aria-selected") === "true"
        );
        options[Math.min(options.length - 1, Math.max(0, current + direction))]?.click();
    };

    let opened: HTMLElement | undefined;

    /** Esquece o gatilho: ao sair, a lista ainda fica visível por um instante. */
    const close = () => {
        opened?.click();
        opened = undefined;
    };

    onMounted(() => {
        // Sem clique fora, o módulo não percebe que o foco saiu e deixaria duas listas abertas.
        useEventListener(document, "focusin", ({ target }) => {
            if (
                opened &&
                openPopover() &&
                target instanceof Element &&
                !opened.contains(target) &&
                !target.closest("#teleports")
            ) {
                close();
            }
        });

        const fields = root.value?.querySelectorAll<HTMLElement>(".select-field, .color-field");

        for (const field of fields ?? []) {
            const trigger = triggerOf(field);
            if (!trigger) {
                continue;
            }

            const isSelect = trigger.role === "combobox";
            trigger.tabIndex = 0;
            trigger.role ??= "button";
            trigger.ariaLabel = field.dataset.label ?? null;

            useEventListener(trigger, "keydown", async (event: KeyboardEvent) => {
                const arrow = { ArrowDown: 1, ArrowUp: -1 }[event.key] as 1 | -1 | undefined;

                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    trigger.click();
                    if (!isSelect) {
                        await nextTick();
                        openPopover()?.querySelector("input")?.focus();
                    }
                } else if (arrow && isSelect) {
                    event.preventDefault();
                    if (!openPopover()) {
                        trigger.click();
                        await nextTick();
                    }
                    pick(openPopover(), arrow);
                }
            });

            // Esc fecha só a lista aberta; em captura, antes de o painel inteiro fechar.
            useEventListener(
                document,
                "keydown",
                (event: KeyboardEvent) => {
                    if (event.key === "Escape" && openPopover() && opened === trigger) {
                        event.preventDefault();
                        close();
                        trigger.focus();
                    }
                },
                { capture: true }
            );
            useEventListener(trigger, "click", () => {
                opened = trigger;
            });
        }
    });
};