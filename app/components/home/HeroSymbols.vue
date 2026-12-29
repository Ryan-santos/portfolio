<template>
    <canvas
        ref="canvas"
        class="pointer-events-none absolute inset-0 size-full"
        aria-hidden="true"
    />
</template>

<script setup lang="ts">
    /** Fundo de símbolos de JS e TS. Acendem perto do ponteiro e trocam sozinhos em repouso. */
    const { obstacles } = defineProps<{
        obstacles: () => DOMRect[];
    }>();

    // prettier-ignore
    const symbols = [
        "@", "[]", "{}", "()", "<>", "+", "-", "=>", "??", "?.", "&&", "||", ";", ":", "...", "===",
        "!", "|", "&", "#", "$", "``", "!==", "++", "*", "/>", "??=", "as", "%", "~", "<T>", "[0]"
    ];

    const cellSizes = [68, 56, 46, 40, 34];
    const reach = 170;

    type Cell = {
        symbol: string;
        /** De 0 a 1: quanto da cor de destaque aparece. */
        energy: number;
        /** De 0 a 1: some atrás do texto e das guias. */
        visibility: number;
        /** Antes desta hora o símbolo não troca de novo. */
        nextChange: number;
        secondary: boolean;
    };

    const { config, motion } = useCustomizer();
    const canvas = useTemplateRef("canvas");
    const visible = useElementVisibility(canvas);

    let context: CanvasRenderingContext2D | null = null;
    let cells: Cell[] = [];
    let columns = 0;
    let rows = 0;
    let cellWidth = 0;
    let cellHeight = 0;
    let frame = 0;
    let lastTime = 0;
    let colors = { base: "", primary: "", secondary: "", alpha: 0 };
    const active = new Set<number>();
    const pointer = { x: 0, y: 0, time: Number.NEGATIVE_INFINITY };

    const randomSymbol = () => symbols[Math.floor(Math.random() * symbols.length)]!;

    const canAnimate = () => visible.value && motion.value && cells.length > 0;

    const draw = (index: number) => {
        const cell = cells[index];
        if (!context || !cell) {
            return;
        }

        const x = (index % columns) * cellWidth;
        const y = Math.floor(index / columns) * cellHeight;
        context.clearRect(x, y, cellWidth, cellHeight);
        if (cell.visibility <= 0.01) {
            return;
        }

        const write = (color: string, alpha: number) => {
            context!.fillStyle = color;
            context!.globalAlpha = alpha * cell.visibility;
            context!.fillText(cell.symbol, x + cellWidth / 2, y + cellHeight / 2);
        };
        write(colors.base, colors.alpha * (1 - cell.energy));
        if (cell.energy > 0.01) {
            write(cell.secondary ? colors.secondary : colors.primary, cell.energy);
        }
    };

    const paint = () => {
        if (!context) {
            return;
        }

        const styles = getComputedStyle(document.documentElement);
        const token = (name: string) => styles.getPropertyValue(name).trim();
        colors = {
            base: token("--muted"),
            primary: token("--primary-text"),
            secondary: token("--secondary-text"),
            alpha: document.documentElement.dataset.theme === "light" ? 0.34 : 0.26
        };
        context.textAlign = "center";
        context.textBaseline = "middle";
        context.font = `500 ${Math.round(Math.min(16, cellWidth * 0.36))}px ${token("--measure-font")}`;
        for (const index of cells.keys()) {
            draw(index);
        }
    };

    /** Refaz a grade. Cada posição guarda o símbolo, para a página mudar de largura sem piscar. */
    const layout = () => {
        const element = canvas.value;
        const box = element?.getBoundingClientRect();
        if (!element || !box?.width || !box.height) {
            return;
        }

        const ratio = Math.min(devicePixelRatio || 1, 2);
        element.width = box.width * ratio;
        element.height = box.height * ratio;
        context = element.getContext("2d");
        context?.setTransform(ratio, 0, 0, ratio, 0, 0);

        const previousColumns = columns;
        const cellSize = cellSizes[config.value.symbolsDensity - 1] ?? 46;
        columns = Math.ceil(box.width / cellSize);
        rows = Math.ceil(box.height / (cellSize * 0.82));
        cellWidth = box.width / columns;
        cellHeight = box.height / rows;

        const areas = obstacles().map((area) => ({
            left: area.left - box.left,
            right: area.right - box.left,
            top: area.top - box.top,
            bottom: area.bottom - box.top
        }));
        const container = document.querySelector("#container")?.getBoundingClientRect();
        const rails = container ? [container.left, container.right] : [];

        const previous = cells;
        active.clear();
        cells = Array.from({ length: columns * rows }, (_, index) => {
            const column = index % columns;
            const row = Math.floor(index / columns);
            const x = (column + 0.5) * cellWidth;
            const y = (row + 0.5) * cellHeight;
            const old =
                column < previousColumns ? previous[row * previousColumns + column] : undefined;
            const distance = Math.min(
                ...areas.map((area) =>
                    Math.hypot(
                        Math.max(area.left - x, 0, x - area.right),
                        Math.max(area.top - y, 0, y - area.bottom)
                    )
                )
            );
            const fade = Math.max(0, Math.min(1, (distance - cellWidth * 0.5) / 170));

            return {
                symbol: old?.symbol ?? randomSymbol(),
                energy: 0,
                visibility: rails.some((rail) => Math.abs(x - rail) < 19)
                    ? 0
                    : fade * fade * (3 - 2 * fade),
                nextChange: 0,
                secondary: old?.secondary ?? Math.random() < 0.22
            };
        });

        paint();
    };

    const energize = (time: number) => {
        const { x, y } = pointer;
        const lastRow = Math.min(rows, (y + reach) / cellHeight);
        const lastColumn = Math.min(columns, (x + reach) / cellWidth);

        for (let row = Math.max(0, Math.floor((y - reach) / cellHeight)); row < lastRow; row++) {
            for (
                let column = Math.max(0, Math.floor((x - reach) / cellWidth));
                column < lastColumn;
                column++
            ) {
                const distance =
                    Math.hypot((column + 0.5) * cellWidth - x, (row + 0.5) * cellHeight - y) /
                    reach;
                const index = row * columns + column;
                const cell = cells[index];
                if (distance >= 1 || !cell?.visibility) {
                    continue;
                }

                cell.energy = Math.max(cell.energy, (1 - distance * distance) ** 1.4);
                if (time >= cell.nextChange) {
                    cell.symbol = randomSymbol();
                    cell.nextChange = time + 90 + Math.random() * 260;
                }
                active.add(index);
            }
        }
    };

    const step = (time: number) => {
        frame = 0;
        const elapsed = Math.min(64, time - lastTime);
        lastTime = time;
        if (!canAnimate()) {
            return;
        }

        const near = time - pointer.time < 260;
        if (near) {
            energize(time);
        }

        const decay = Math.exp(-elapsed / 520);
        for (const index of active) {
            const cell = cells[index]!;
            cell.energy *= decay;
            if (cell.energy < 0.012) {
                cell.energy = 0;
                active.delete(index);
            }
            draw(index);
        }

        if (active.size || near) {
            frame = requestAnimationFrame(step);
        }
    };

    const wake = () => {
        if (!frame && canAnimate()) {
            lastTime = performance.now();
            frame = requestAnimationFrame(step);
        }
    };

    const follow = (event: PointerEvent | TouchEvent) => {
        const box = visible.value && canvas.value?.getBoundingClientRect();
        const point = "touches" in event ? event.touches[0] : event;
        if (!box || !point || point.clientY > box.bottom + 100) {
            return;
        }

        pointer.x = point.clientX - box.left;
        pointer.y = point.clientY - box.top;
        pointer.time = performance.now();
        wake();
    };

    useEventListener(["pointermove", "pointerdown", "touchmove"], follow, { passive: true });

    useIntervalFn(() => {
        if (!canAnimate() || document.hidden) {
            return;
        }

        for (let count = 0; count < 3; count++) {
            const index = Math.floor(Math.random() * cells.length);
            const cell = cells[index]!;
            cell.energy = Math.max(cell.energy, 0.55);
            cell.symbol = randomSymbol();
            active.add(index);
        }
        wake();
    }, 900);

    useResizeObserver(canvas, layout);

    // Fonte, espaço e quantidade mudam as áreas de texto; tema e cor, só a pintura.
    watch(config, layout, { flush: "post" });

    onMounted(() => {
        void document.fonts.ready.then(layout);
        useEventListener(document.fonts, "loadingdone", () => requestAnimationFrame(layout));
    });

    onBeforeUnmount(() => cancelAnimationFrame(frame));
</script>