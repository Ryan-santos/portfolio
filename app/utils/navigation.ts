/**
 * Avisa quando a página nova já está no DOM. O `scrollBehavior` (router.options.ts) espera
 * por isso para rolar antes de a View Transition fotografar a tela.
 */
export const pageSwap = {
    ready: Promise.resolve(),
    resolve: () => {}
};

export const startPageSwap = () => {
    pageSwap.ready = new Promise((resolve) => {
        pageSwap.resolve = resolve;
    });
};

const cleanPath = (path: string) => path.replace(/\/+$/, "") || "/";

export const isSamePage = (a: { path: string }, b: { path: string }) =>
    cleanPath(a.path) === cleanPath(b.path);

/** Espera as imagens visíveis dentro do elemento, por no máximo 300 ms. */
export const imagesReady = (root: ParentNode, selector: string) => {
    const images = [...root.querySelectorAll<HTMLImageElement>(selector)].filter((image) => {
        const { width, top, bottom } = image.getBoundingClientRect();
        return width > 0 && bottom > 0 && top < innerHeight;
    });

    return Promise.race([
        Promise.all(images.map((image) => image.decode().catch(() => {}))),
        new Promise((resolve) => setTimeout(resolve, 300))
    ]);
};