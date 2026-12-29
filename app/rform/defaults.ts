import { defineFieldDefaults } from "#rform/utils";

const control =
    "min-h-10 outlined pressable outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary-text";

/** Aparência dos campos em todo o site. As cores vêm das variáveis `--rf-*`, no main.css. */
export default defineFieldDefaults({
    Radio: {
        ui: {
            container: "gap-2",
            group: {
                container:
                    "grid auto-cols-fr grid-flow-col gap-1 rounded-[calc(var(--corner-small)+3px)] border border-line bg-background p-[3px]"
            },
            option: {
                container:
                    "min-h-9 justify-center gap-0 rounded-small border border-transparent px-1 text-center text-sm font-medium text-muted pressable hover:text-foreground has-checked:border-primary-border has-checked:bg-primary has-checked:text-primary-fg! has-focus-visible:outline-2 has-focus-visible:outline-offset-1 has-focus-visible:outline-primary-text",
                input: "inset-0 size-full",
                indicator: "hidden"
            }
        }
    },
    Select: {
        clearable: false,
        ui: {
            container: "gap-2",
            group: {
                wrapper: {
                    container: control,
                    open: "text-foreground outline-primary-text",
                    closed: "outline-transparent"
                },
                field: { selected: "min-h-9 px-2.5 py-0 text-sm" },
                icon: "m-2"
            },
            list: {
                option: { container: "px-2.5 py-2 text-sm" },
                footer: { container: "hidden" }
            }
        }
    },
    Color: {
        ui: {
            container: "w-auto",
            group: {
                wrapper: {
                    container: `${control} min-h-8 w-auto`,
                    open: "text-foreground outline-primary-text",
                    closed: "outline-transparent"
                },
                field: {
                    container: "items-center gap-[7px] py-0 pr-2 pl-[5px]",
                    swatch: "size-[22px]",
                    text: "text-sm font-normal tracking-normal normal-case"
                }
            }
        }
    },
    Switch: {
        ui: {
            group: {
                ifPlaceholder: "rounded-none border-0 p-0",
                button: {
                    container:
                        "bg-line-strong has-checked:bg-primary has-checked:shadow-[0_0_0_1px_var(--primary-border)] has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-primary-text",
                    indicator:
                        "bg-surface text-primary peer-checked:bg-primary-fg peer-checked:text-primary"
                }
            }
        }
    }
});