<template>
    <svg
        ref="logo"
        class="logo"
        viewBox="0 0 48 32"
        fill="none"
        aria-hidden="true"
    >
        <g
            ref="left"
            class="brace brace-left"
        >
            <path
                pathLength="1"
                d="M12.5 2.6H10.6a4.4 4.4 0 0 0-4.4 4.4v4.6c0 2.7-1.5 4.4-4.7 4.4 3.2 0 4.7 1.7 4.7 4.4V25a4.4 4.4 0 0 0 4.4 4.4h1.9"
            />
        </g>
        <path
            class="letter"
            pathLength="1"
            d="M17.7 27.5V6.3h7.8a5.7 5.7 0 0 1 0 11.4h-7.8M24.7 17.7l5.6 9.8"
        />
        <g class="name">
            <path
                pathLength="1"
                d="M36.3 12.2l5.6 14M47.5 12.2l-7 17.3c-.8 2-1.8 2.9-4 2.9"
            />
            <path
                pathLength="1"
                d="M63.5 12.2v15.3M63.5 19.8a6.2 6.2 0 1 0-12.4 0a6.2 6.2 0 1 0 12.4 0"
            />
            <path
                pathLength="1"
                d="M69.5 27.5V12.2M69.5 19.2c0-3.6 2.2-5.6 5.3-5.6s5.2 2 5.2 5.6v8.3"
            />
        </g>
        <g
            ref="right"
            class="brace brace-right"
        >
            <path
                pathLength="1"
                d="M35.5 2.6h1.9a4.4 4.4 0 0 1 4.4 4.4v4.6c0 2.7 1.5 4.4 4.7 4.4-3.2 0-4.7 1.7-4.7 4.4V25a4.4 4.4 0 0 1-4.4 4.4h-1.9"
            />
        </g>
    </svg>
</template>

<script setup lang="ts">
    const { motion } = useCustomizer();

    const logo = useTemplateRef("logo");
    const left = useTemplateRef("left");
    const right = useTemplateRef("right");

    const squeeze = () => {
        if (!motion.value) {
            return;
        }

        for (const [brace, direction] of [
            [left.value, 1],
            [right.value, -1]
        ] as const) {
            brace?.animate(
                { translate: ["0", `${3 * direction}px`, `${-1.5 * direction}px`, "0"] },
                { duration: 380, easing: "ease-out", composite: "add" }
            );
        }
    };

    // O clique vale na área toda do link, e também pelo teclado.
    useEventListener(() => logo.value?.closest("a, button") ?? logo.value, "click", squeeze);
</script>

<style scoped>
    .logo {
        overflow: visible;
        /* Quem recebe o mouse é o link: entre os traços das letras há vãos, e a logo fecharia. */
        pointer-events: none;
        stroke-width: 3;
        stroke-linejoin: round;
    }

    .brace {
        /* A mesma cor do botão primário; vira a variante de borda quando some no fundo. */
        stroke: var(--primary-border);
    }

    .letter,
    .name {
        stroke: var(--foreground);
    }

    .name path {
        opacity: 0;
        stroke-dasharray: 1;
        stroke-dashoffset: 1;
    }

    :is(a, button):is(:hover, :focus-visible) .logo {
        .brace-left {
            translate: -2px;
        }

        .brace-right {
            translate: 50px;
        }

        .name path {
            opacity: 1;
            stroke-dashoffset: 0;
        }
    }

    :root[data-motion="on"] .logo {
        .brace {
            transition: translate 0.4s cubic-bezier(0.3, 1.3, 0.5, 1);
        }

        .name path {
            transition:
                stroke-dashoffset 0.35s ease-out,
                opacity 0.1s;
        }

        .brace path,
        .letter {
            stroke-dasharray: 1;
            animation: draw 0.7s cubic-bezier(0.6, 0, 0.2, 1) both;
        }

        .letter {
            animation-delay: 0.25s;
        }
    }

    :root[data-motion="on"] :is(a, button):is(:hover, :focus-visible) .logo .name path {
        transition-delay: 0.1s;

        &:nth-child(2) {
            transition-delay: 0.17s;
        }

        &:nth-child(3) {
            transition-delay: 0.24s;
        }
    }

    @keyframes draw {
        from {
            stroke-dashoffset: 1;
        }

        to {
            stroke-dashoffset: 0;
        }
    }
</style>