<template>
    <div :class="[props.ui?.container, props.disabled && props.ui?.disabled]">
        <div :class="props.ui?.header">
            <RUtilsLabel :for="inputId" />
            <output
                v-if="props.unit !== undefined"
                :for="inputId"
                :class="props.ui?.output"
            >
                {{ model }}{{ props.unit }}
            </output>
        </div>
        <input
            :id="inputId"
            type="range"
            :value="model"
            :min="props.min"
            :max="props.max"
            :step="props.step"
            :disabled="props.disabled"
            class="range"
            :class="props.ui?.input"
            :style="{ '--ratio': ratio }"
            @input="model = Number(inputValue($event))"
        />
        <RUtilsError />
    </div>
</template>

<script lang="ts">
    import { computed, useId } from "vue";

    import { useField } from "#rform/composables";
    import type { Element } from "#rform/types";
    import type Utils from "#rform/types/components/utils/props";
    import { defineDefaults, inputValue } from "#rform/utils";

    /**
     * Número em uma faixa, com controle deslizante. O rform não tem este campo.
     */
    export const defaults = defineDefaults({
        ui: {
            container: "flex w-full flex-col gap-2",
            disabled: "pointer-events-none opacity-60",
            header: "flex items-center justify-between gap-2.5",
            output: "font-mono text-[13px] text-foreground tabular-nums",
            input: ""
        },
        default: 0,
        min: 0,
        max: 100,
        step: 1
    });

    export type Props = Element<typeof defaults, "range"> &
        Utils["Label"] &
        Utils["Error"] & {
            min?: number;
            max?: number;
            step?: number;
            unit?: string;
        };
</script>

<script setup lang="ts">
    const _props = withDefaults(defineProps<Props>(), {
        required: undefined,
        loading: undefined,
        disabled: undefined
    });

    const { model, props } = useField(_props);

    const inputId = useId();

    const ratio = computed(() => {
        const { min, max } = props.value;
        return (Number(model.value) - min) / (max - min);
    });
</script>

<style scoped>
    /*
     * Trilho grosso, cheio até a alça e com um vão em volta dela. WebKit e Firefox
     * ignoram a regra inteira se os seletores deles vierem juntos: por isso a repetição.
     */
    .range {
        --thumb: 4px;
        --gap: 5px;
        --at: calc(var(--thumb) / 2 + (100% - var(--thumb)) * var(--ratio));
        --track: linear-gradient(
            90deg,
            var(--primary-border) calc(var(--at) - var(--gap)),
            transparent 0 calc(var(--at) + var(--gap)),
            var(--line) 0
        );

        appearance: none;
        display: block;
        width: 100%;
        height: 40px;
        margin: -4px 0;
        border-radius: var(--corner-small);
        background: transparent;
        cursor: pointer;
        touch-action: pan-y;
    }

    .range::-webkit-slider-runnable-track {
        height: 16px;
        border-radius: min(var(--corner-small), 8px);
        background: var(--track);
    }

    .range::-moz-range-track {
        height: 16px;
        border-radius: min(var(--corner-small), 8px);
        background: var(--track);
    }

    .range::-webkit-slider-thumb {
        appearance: none;
        margin-top: -6px;
        width: var(--thumb);
        height: 28px;
        border-radius: 2px;
        background: var(--foreground);
    }

    .range::-moz-range-thumb {
        width: var(--thumb);
        height: 28px;
        border: 0;
        border-radius: 2px;
        background: var(--foreground);
    }

    .range:hover::-webkit-slider-thumb {
        background: var(--primary-text);
    }

    .range:hover::-moz-range-thumb {
        background: var(--primary-text);
    }

    :root[data-motion="on"] .range {
        &::-webkit-slider-thumb {
            transition:
                scale 0.2s,
                background-color 0.2s;
        }

        &::-moz-range-thumb {
            transition:
                scale 0.2s,
                background-color 0.2s;
        }

        &:active::-webkit-slider-thumb {
            scale: 1 1.2;
        }

        &:active::-moz-range-thumb {
            scale: 1 1.2;
        }
    }

    @media (forced-colors: active) {
        .range {
            appearance: auto;
        }
    }
</style>