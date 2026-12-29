<template>
    <UiFrame :frame>
        <div
            class="relative size-full overflow-hidden bg-surface-strong"
            :style="{ aspectRatio: `${size.width} / ${size.height}` }"
        >
            <video
                ref="video"
                :src="near ? src : undefined"
                :poster="near ? poster : undefined"
                :width="size.width"
                :height="size.height"
                :aria-label="label"
                muted
                loop
                playsinline
                preload="none"
                class="size-full object-cover object-top"
                @play="playing = true"
                @pause="playing = false"
            />
            <button
                type="button"
                :aria-label="playing ? 'Pausar vídeo' : 'Reproduzir vídeo'"
                class="absolute right-2.5 bottom-2.5 grid size-11 place-items-center rounded-small outlined pressable"
                @click="toggle"
            >
                <!-- Dois ícones, e não um nome que muda: o @nuxt/icon só carrega do pacote ao montar. -->
                <Icon
                    v-if="playing"
                    name="local:pause"
                    class="size-[18px]"
                />
                <Icon
                    v-else
                    name="local:play"
                    class="size-[18px]"
                />
            </button>
        </div>
    </UiFrame>
</template>

<script setup lang="ts">
    const { src, frame = "plain" } = defineProps<{
        /** A primeira imagem fica ao lado do vídeo, com o mesmo nome, em PNG. */
        src: string;
        label: string;
        frame?: Frame;
    }>();

    const size = computed(() => screenSize(frame));
    const poster = computed(() => src.replace(/\.\w+$/, ".png"));

    const { motion } = useCustomizer();

    const video = useTemplateRef<HTMLVideoElement>("video");
    const near = ref(false);
    const visible = ref(false);
    const playing = ref(false);
    /** A pessoa pausou: não volta sozinho. */
    let paused = false;

    const play = () => video.value?.play().catch(() => {});

    const toggle = () => {
        paused = playing.value;
        if (paused) {
            video.value?.pause();
        } else {
            void play();
        }
    };

    useIntersectionObserver(
        video,
        ([entry]) => {
            near.value ||= entry?.isIntersecting ?? false;
        },
        { rootMargin: "400px" }
    );

    useIntersectionObserver(
        video,
        ([entry]) => {
            visible.value = entry?.isIntersecting ?? false;
        },
        { threshold: 0.3 }
    );

    watch([near, visible, motion], async () => {
        // O `src` pode ter acabado de entrar.
        await nextTick();
        if (visible.value && motion.value && !paused) {
            void play();
        } else {
            video.value?.pause();
        }
    });
</script>