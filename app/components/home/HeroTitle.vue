<template>
    <div class="title-box w-full">
        <h1
            ref="heading"
            tabindex="-1"
            class="heading title relative w-full leading-none"
            :style="{ '--title-size': size ? `${size}px` : undefined }"
        >
            <span class="sr-only">{{ label }}</span>
            <span aria-hidden="true">
                <span
                    ref="fixed"
                    class="fixed-word"
                    >{{ fixedWord }}</span
                >
                <span
                    id="title-frame"
                    ref="frame"
                    class="frame"
                    :class="{ ready }"
                    :style="{ width: size ? `${widthOf(current)}px` : undefined }"
                >
                    <span class="invisible px-[0.27em]">{{ size ? "" : words[0] }}</span>
                    <span
                        class="absolute inset-0 overflow-clip border border-dashed border-primary-text bg-[color-mix(in_srgb,var(--primary)_13%,var(--background))]"
                    >
                        <Transition name="word">
                            <span
                                :key="current"
                                class="word"
                                >{{ words[current] }}</span
                            >
                        </Transition>
                    </span>
                    <i
                        v-for="corner in corners"
                        :key="corner"
                        class="absolute size-[9px] border-[1.5px] border-primary-text bg-background"
                        :class="corner"
                    />
                    <UiMeasure
                        target="#title-frame"
                        variant="primary"
                        class="top-[calc(100%+10px)] left-1/2 -translate-x-1/2"
                    />
                </span>
                <span
                    ref="ruler"
                    class="invisible absolute top-0 left-0 text-[100px] whitespace-nowrap"
                />
            </span>
        </h1>
    </div>
</template>

<script setup lang="ts">
    const { fixedWord, words } = defineProps<{
        fixedWord: string;
        /** Revezam na moldura. A primeira é a que fica quando não há movimento. */
        words: string[];
    }>();

    const label = computed(() => `${fixedWord} ${new Intl.ListFormat("pt-BR").format(words)}`);

    const corners = [
        "-top-1 -left-1",
        "-top-1 -right-1",
        "-bottom-1 -left-1",
        "-right-1 -bottom-1"
    ];

    const maxSize = 124;
    const padding = 0.27;
    const interval = 2600;

    const { config, motion } = useCustomizer();

    const heading = useTemplateRef("heading");
    const fixed = useTemplateRef("fixed");
    const frame = useTemplateRef("frame");
    const ruler = useTemplateRef("ruler");

    const current = ref(0);
    /** Zero até medir: antes disso o tamanho vem do CSS. */
    const size = ref(0);
    const widths = ref<number[]>([]);
    /** Liga a transição da moldura só depois da primeira medida. */
    const ready = ref(false);

    /** Mesma paridade do container, para o centro cair em pixel inteiro. */
    const widthOf = (index: number) => {
        const width = Math.round(((widths.value[index] ?? 0) + 2 * padding) * size.value);
        return width + ((width ^ (heading.value?.clientWidth ?? 0)) & 1);
    };

    /** Escolhe um corpo em que a palavra mais larga cabe: nenhuma troca muda a altura. */
    const fit = async () => {
        if (!heading.value || !ruler.value) {
            return;
        }

        const element = ruler.value;
        const measure = (word: string) => {
            element.textContent = word;
            return element.getBoundingClientRect().width / 100;
        };
        widths.value = words.map(measure);
        const widest = Math.max(Math.max(...widths.value) + 2 * padding, measure(fixedWord) + 0.5);
        element.textContent = "";

        ready.value = false;
        size.value = Math.floor(
            Math.min(maxSize, innerHeight * 0.15, (heading.value.clientWidth - 24) / widest)
        );
        await nextTick();
        requestAnimationFrame(() => {
            ready.value = true;
        });
    };

    const visible = useElementVisibility(heading);
    const documentVisibility = useDocumentVisibility();
    const running = computed(
        () => motion.value && visible.value && documentVisibility.value === "visible"
    );

    const { pause, resume } = useIntervalFn(
        () => {
            current.value = (current.value + 1) % words.length;
        },
        interval,
        { immediate: false }
    );

    watch(running, (on) => (on ? resume() : pause()));
    watch(motion, (on) => {
        if (!on) {
            current.value = 0;
        }
    });
    watch(() => [config.value.font, config.value.headingFont], fit, { flush: "post" });

    let lastWidth = 0;
    useResizeObserver(heading, ([entry]) => {
        // Só a largura importa: a altura muda por causa do próprio ajuste.
        const width = entry?.contentRect.width ?? 0;
        if (width !== lastWidth) {
            lastWidth = width;
            void fit();
        }
    });

    onMounted(() => {
        void fit();
        // A fonte pode chegar depois, na carga ou ao trocar no painel.
        useEventListener(document.fonts, "loadingdone", fit);
    });

    defineExpose({
        obstacles: () => {
            if (!fixed.value || !frame.value || !size.value) {
                return [];
            }

            const box = frame.value.getBoundingClientRect();
            const width = Math.max(...words.map((_, index) => widthOf(index)));
            const center = box.left + box.width / 2;

            return [
                fixed.value.getBoundingClientRect(),
                new DOMRect(center - width / 2, box.top, width, box.height + 34)
            ];
        }
    });
</script>

<style scoped>
    .title-box {
        container: title / inline-size;
    }

    .title {
        /* Estimativa com a fonte padrão, até o script medir. */
        font-size: var(--title-size, min(124px, 15vh, (100cqi - 24px) / 9.12));
    }

    .fixed-word {
        display: block;
        width: fit-content;
        margin: 0 auto 0.26em;
        /* O espaço entre letras sobra depois da última: compensa para centralizar. */
        translate: calc((var(--heading-tracking) - 0.05em) / 2) 0;
    }

    .frame {
        display: block;
        position: relative;
        width: fit-content;
        height: 1.46em;
        margin-inline: auto;

        /* As linhas de cima e de baixo seguem até as bordas da tela. */
        &::before {
            position: absolute;
            inset: 0 -100vw;
            background:
                var(--dash-x) top / 100% 1px no-repeat,
                var(--dash-x) bottom / 100% 1px no-repeat;
            content: "";
        }
    }

    :root[data-motion="on"] .frame.ready {
        transition: width 0.62s cubic-bezier(0.7, 0, 0.15, 1);
    }

    .word {
        display: grid;
        position: absolute;
        inset: 0;
        place-items: center;
        padding: 0 calc(0.05em - var(--heading-tracking)) 0.06em 0;
        white-space: nowrap;
    }

    :root[data-motion="on"] {
        .word-leave-active {
            animation: word-leave 0.26s cubic-bezier(0.5, 0, 1, 0.6) both;
        }

        .word-enter-active {
            animation: word-enter 0.46s 0.2s cubic-bezier(0.15, 0.8, 0.25, 1) both;
        }
    }

    @keyframes word-leave {
        to {
            translate: 0 -45%;
            opacity: 0;
        }
    }

    @keyframes word-enter {
        from {
            translate: 0 55%;
            opacity: 0;
        }
    }
</style>