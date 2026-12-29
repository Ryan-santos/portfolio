/** `window` tem borda, `plain` só arredonda, `phone` é o aparelho e `phone-fluid` encolhe com a página. */
export type Frame = "window" | "plain" | "phone" | "phone-fluid";

/** Tamanho das capturas de tela, em px, para reservar o espaço antes de a imagem chegar. */
export const screenSize = (frame: Frame) =>
    frame.startsWith("phone") ? { width: 780, height: 1688 } : { width: 1440, height: 900 };