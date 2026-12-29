<template>
    <UiFrame :frame>
        <div
            class="relative size-full overflow-hidden bg-surface-strong"
            :style="{ aspectRatio: fill ? undefined : `${size.width} / ${size.height}` }"
        >
            <img
                v-for="image in images"
                :key="image.src"
                :src="image.src"
                :alt
                :width="size.width"
                :height="size.height"
                :loading="eager && images.length === 1 ? 'eager' : 'lazy'"
                class="size-full object-cover object-top"
                :class="[image.class, { 'absolute inset-0': fill }]"
            />
        </div>
    </UiFrame>
</template>

<script setup lang="ts">
    const {
        src,
        alt = "",
        frame = "plain"
    } = defineProps<{
        /** `{theme}` no endereço vira `dark` ou `light`, e só a do tema em uso é baixada. */
        src: string;
        /** Vazio em imagem repetida ou decorativa. */
        alt?: string;
        frame?: Frame;
        fill?: boolean;
        /**
         * Carrega logo, para a capa. Imagem com versão clara e escura continua `lazy`: é o que
         * evita baixar a do outro tema.
         */
        eager?: boolean;
    }>();

    const size = computed(() => screenSize(frame));

    const images = computed(() =>
        src.includes("{theme}")
            ? ["dark", "light"].map((theme) => ({
                  src: src.replace("{theme}", theme),
                  class: `only-${theme}`
              }))
            : [{ src, class: "" }]
    );
</script>