<template>
    <section
        ref="panel"
        :role="docked ? undefined : 'dialog'"
        :aria-modal="docked ? undefined : true"
        aria-labelledby="customizer-title"
        class="panel fixed z-70 flex flex-col bg-surface max-xs:inset-x-0 max-xs:bottom-0 max-xs:h-[min(68dvh,600px)] max-xs:rounded-t-[max(var(--corner),12px)] max-xs:border-t max-xs:border-line-strong max-xs:shadow-elevation xs:inset-y-0 xs:right-0 xs:w-[352px] xs:max-dock:shadow-elevation"
        @pointerdown.capture="point = [$event.clientX, $event.clientY]"
        @keydown.capture="point = undefined"
    >
        <i
            class="pointer-events-none absolute inset-y-0 -left-px z-1 w-px dash-y max-xs:hidden"
            aria-hidden="true"
        >
            <i class="top-[calc(var(--nav-height)-4px)] -left-[3px] handle" />
        </i>

        <header
            class="flex h-(--nav-height) shrink-0 items-center justify-between bg-[image:var(--dash-x)] bg-[length:100%_1px] bg-bottom bg-no-repeat pr-3 pl-5"
        >
            <h2
                id="customizer-title"
                class="text-[17px] font-semibold"
            >
                Personalizar a página
            </h2>
            <UiIconButton
                icon="local:close"
                label="Fechar"
                @click="emit('close')"
            />
        </header>

        <RForm
            v-model="draft"
            ui="block min-h-0 flex-1 overflow-auto overscroll-contain"
        >
            <div
                role="group"
                aria-labelledby="customizer-theme"
                class="group"
            >
                <h3 id="customizer-theme">Tema</h3>
                <div class="grid grid-cols-3 gap-2">
                    <button
                        v-for="(preset, name) in themePresets"
                        :key="name"
                        type="button"
                        :aria-pressed="isCurrent(preset)"
                        class="grid gap-2 rounded-[min(var(--preset-corner),18px)] outlined pressable px-2.5 pt-2 pb-2.5 text-left aria-pressed:border-primary-text aria-pressed:inset-ring aria-pressed:inset-ring-primary-text"
                        :style="{ '--preset-corner': `${preset.radius}px` }"
                        @click="updateFrom($event, preset)"
                    >
                        <span
                            class="flex items-center justify-between"
                            aria-hidden="true"
                        >
                            <span
                                class="text-[22px]/[1.3]"
                                :style="sampleOf(preset)"
                                >Aa</span
                            >
                            <span
                                class="flex *:size-4.5 *:rounded-full *:border-2 *:border-surface"
                            >
                                <i :style="{ background: preset.primary }" />
                                <i
                                    class="-ml-1.5"
                                    :style="{ background: preset.secondary }"
                                />
                            </span>
                        </span>
                        <span class="text-[13px]/[1.2] font-medium">{{ name }}</span>
                    </button>
                </div>
                <RRadio
                    v-slot="{ option }"
                    name="theme"
                    :options="themeModes"
                    role="group"
                    aria-label="Aparência"
                >
                    <span class="flex items-center gap-1.5">
                        <Icon
                            :name="themeIcons[option.value as string] ?? ''"
                            class="size-4"
                        />
                        {{ option.label }}
                    </span>
                </RRadio>
            </div>

            <div
                role="group"
                aria-labelledby="customizer-colors"
                class="group"
            >
                <h3 id="customizer-colors">Cores</h3>
                <div
                    v-for="field in colorFields"
                    :key="field.name"
                    role="group"
                    :aria-label="field.label"
                    class="grid gap-2.5"
                >
                    <div class="flex items-center justify-between text-sm">
                        {{ field.short }}
                        <RColor
                            :name="field.name"
                            class="color-field"
                            :data-label="`Outra ${field.label.toLowerCase()}`"
                        />
                    </div>
                    <div class="grid grid-cols-5 gap-2">
                        <button
                            v-for="swatch in field.swatches"
                            :key="swatch.color"
                            type="button"
                            :aria-label="swatch.name"
                            :title="swatch.name"
                            :aria-pressed="config[field.name] === swatch.color"
                            class="swatch pressable relative h-8 rounded-small border border-line-strong after:absolute after:-inset-1 aria-pressed:ring-2 aria-pressed:ring-foreground aria-pressed:ring-offset-2"
                            :style="{ background: swatch.color }"
                            @click="updateFrom($event, { [field.name]: swatch.color })"
                        />
                    </div>
                </div>
            </div>

            <div
                role="group"
                aria-labelledby="customizer-shape"
                class="group"
            >
                <h3 id="customizer-shape">Forma</h3>
                <RRange
                    name="radius"
                    label="Arredondamento dos cantos"
                    :max="28"
                    unit=" px"
                />
                <RRadio
                    name="spacing"
                    label="Espaçamento"
                    :options="spacings"
                    role="group"
                    aria-label="Espaçamento"
                />
            </div>

            <div
                role="group"
                aria-labelledby="customizer-fonts"
                class="group"
            >
                <h3 id="customizer-fonts">Fontes</h3>
                <RSelect
                    v-for="field in fontFields"
                    :key="field.name"
                    :name="field.name"
                    :label="field.short"
                    :options="field.options"
                    class="select-field"
                    :data-label="field.label"
                />
            </div>

            <div
                role="group"
                aria-labelledby="customizer-motion"
                class="group"
            >
                <h3 id="customizer-motion">Fundo e movimento</h3>
                <RSwitch
                    name="motion"
                    placeholder="Animações"
                />
                <RRange
                    name="symbolsDensity"
                    label="Símbolos no fundo"
                    :min="1"
                    :max="5"
                    unit=" de 5"
                />
            </div>
        </RForm>

        <footer class="grid shrink-0 grid-cols-2 gap-2 dash-top px-5 py-3">
            <UiButton
                variant="ghost"
                size="sm"
                @click="updateFrom($event, defaultConfig)"
            >
                Restaurar padrão
            </UiButton>
            <UiCopyButton
                :text="JSON.stringify(config, null, 2)"
                label="Copiar ajustes"
                done="Copiados"
                class="min-h-10 rounded-small outlined [--edge:var(--line-button)] pressable px-2 text-sm font-semibold whitespace-nowrap"
            />
        </footer>
    </section>
</template>

<script setup lang="ts">
    import {
        bodyFonts,
        defaultConfig,
        headingFonts,
        primarySwatches,
        secondarySwatches,
        spacings,
        themeModes,
        themePresets,
        type ThemePreset
    } from "~/utils/customizer";
    import type { CustomizerConfig } from "~/utils/theme";

    const { docked } = defineProps<{
        /** Preso ao lado da página; sem isso é um drawer por cima dela. */
        docked: boolean;
    }>();

    const emit = defineEmits<{ close: [] }>();

    const { config, update } = useCustomizer();
    const { runFrom } = useViewTransition();

    const optionsOf = (fonts: Record<string, { name: string }>) =>
        Object.entries(fonts).map(([id, { name }]) => ({ id, name }));

    const fontFields = [
        { name: "font", label: "Fonte do texto", short: "Texto", options: optionsOf(bodyFonts) },
        {
            name: "headingFont",
            label: "Fonte dos títulos",
            short: "Títulos",
            options: optionsOf(headingFonts)
        }
    ];

    const colorFields = [
        { name: "primary", label: "Cor primária", short: "Primária", swatches: primarySwatches },
        {
            name: "secondary",
            label: "Cor secundária",
            short: "Secundária",
            swatches: secondarySwatches
        }
    ] as const;

    const themeIcons = Object.fromEntries(themeModes.map(({ id, icon }) => [id, icon]));

    const sampleOf = (preset: ThemePreset) => {
        const heading = headingFonts[preset.headingFont as keyof typeof headingFonts];
        const body = bodyFonts[preset.font as keyof typeof bodyFonts].stack;
        return {
            fontFamily: heading === headingFonts.body ? body : heading.stack,
            fontWeight: heading.weight,
            letterSpacing: heading.tracking
        };
    };

    const panel = useTemplateRef("panel");

    /** O formulário edita esta cópia; quem aplica e grava é o `useCustomizer`. */
    const draft = ref<CustomizerConfig>({ ...config.value });

    const isCurrent = (preset: ThemePreset) =>
        Object.entries(preset).every(
            ([key, value]) => config.value[key as keyof ThemePreset] === value
        );

    /** Último clique no painel. Pelo teclado não há ponto, e vale o centro do controle. */
    let point: [number, number] | undefined;

    const updateFrom = (event: Event, changes: Partial<CustomizerConfig>) => {
        updateWithCircle(event.currentTarget as HTMLElement, changes);
    };

    const updateWithCircle = (origin: Element | null, changes: Partial<CustomizerConfig>) => {
        const box = (origin ?? panel.value)?.getBoundingClientRect() ?? new DOMRect();
        const [x, y] = point ?? [box.left + box.width / 2, box.top + box.height / 2];

        void runFrom(x, y, async () => {
            update(changes);
            await nextTick();
            // As telas do outro tema só baixam agora.
            await imagesReady(document, "main img");
        });
    };

    watch(config, (value) => {
        draft.value = { ...value };
    });

    watch(
        draft,
        (value) => {
            const changes = Object.fromEntries(
                Object.entries(value).filter(
                    ([key, entry]) =>
                        String(entry).toLowerCase() !==
                        String(config.value[key as keyof CustomizerConfig]).toLowerCase()
                )
            ) as Partial<CustomizerConfig>;

            if (changes.theme) {
                updateWithCircle(document.activeElement, changes);
            } else if (Object.keys(changes).length) {
                update(changes);
            }
        },
        { deep: true }
    );

    useDropdownKeyboard(panel);

    onKeyStroke("Escape", (event) => {
        if (!event.defaultPrevented) {
            emit("close");
        }
    });

    onMounted(() =>
        panel.value?.querySelector<HTMLElement>("form button")?.focus({ preventScroll: true })
    );
</script>

<style scoped>
    .panel {
        --tw-ring-offset-color: var(--surface);

        view-transition-name: customizer;
    }

    /* Na troca de tema o painel entra no círculo junto com a página. */
    :root[data-transition="theme"] .panel {
        view-transition-name: none;
    }

    .swatch {
        --tw-ring-offset-color: var(--surface);
    }

    .group {
        display: grid;
        gap: 16px;
        padding: 18px 20px 22px;
        font-size: 14px;

        & + & {
            background: var(--dash-x) top / 100% 1px no-repeat;
        }

        h3 {
            font-weight: 600;
            font-size: 15px;
            line-height: 1.3;
        }
    }
</style>