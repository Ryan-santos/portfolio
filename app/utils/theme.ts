export type CustomizerConfig = {
    theme: "dark" | "light" | "system";
    primary: string;
    secondary: string;
    /** Em px, de 0 a 28. */
    radius: number;
    /** Multiplicador da unidade de espaço. */
    spacing: number;
    font: string;
    headingFont: string;
    /** De 1 a 5. */
    symbolsDensity: number;
    motion: boolean;
};

export type ThemeOptions = {
    storageKey: string;
    defaults: CustomizerConfig;
    bodyFonts: Record<string, { stack: string }>;
    headingFonts: Record<string, { stack: string; weight: number; tracking: string }>;
};

/**
 * Valida a configuração e escreve tema, cores e fontes no `<html>`. É o único lugar
 * que faz isso.
 *
 * Precisa ser autocontida: `plugins/theme.server.ts` a transforma em texto e a põe no
 * `<head>`, para rodar antes da primeira pintura. Nada de import ou função de fora aqui. O
 * `view` vem por parâmetro porque o build do servidor troca `document` por `undefined`.
 */
export function applyTheme(input: unknown, options: ThemeOptions, view: Window) {
    const { defaults } = options;
    const source = (typeof input === "object" && input ? input : {}) as Record<string, unknown>;

    const oneOf = <T>(value: unknown, allowed: readonly T[], fallback: T) =>
        allowed.includes(value as T) ? (value as T) : fallback;
    const color = (value: unknown, fallback: string) =>
        typeof value === "string" && /^#[\da-f]{6}$/i.test(value) ? value.toLowerCase() : fallback;
    const integer = (value: unknown, min: number, max: number, fallback: number) =>
        typeof value === "number" && Number.isFinite(value)
            ? Math.min(max, Math.max(min, Math.round(value)))
            : fallback;
    const flag = (value: unknown, fallback: boolean) =>
        typeof value === "boolean" ? value : fallback;

    const config: CustomizerConfig = {
        theme: oneOf(source.theme, ["dark", "light", "system"] as const, defaults.theme),
        primary: color(source.primary, defaults.primary),
        secondary: color(source.secondary, defaults.secondary),
        radius: integer(source.radius, 0, 28, defaults.radius),
        spacing: oneOf(source.spacing, [0.75, 1, 1.3], defaults.spacing),
        font: oneOf(source.font, Object.keys(options.bodyFonts), defaults.font),
        headingFont: oneOf(
            source.headingFont,
            Object.keys(options.headingFonts),
            defaults.headingFont
        ),
        symbolsDensity: integer(source.symbolsDensity, 1, 5, defaults.symbolsDensity),
        motion: flag(source.motion, defaults.motion)
    };

    const channels = (hex: string) =>
        [1, 3, 5].map((start) => Number.parseInt(hex.slice(start, start + 2), 16));
    const luminance = (hex: string) => {
        const [r = 0, g = 0, b = 0] = channels(hex).map((channel) => {
            const value = channel / 255;
            return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const contrast = (a: string, b: string) => {
        const [x, y] = [luminance(a), luminance(b)];
        return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
    };
    const foregroundOn = (hex: string) =>
        contrast(hex, "#ffffff") >= contrast(hex, "#0c0d13") ? "#ffffff" : "#0c0d13";

    const dark =
        config.theme === "system"
            ? view.matchMedia("(prefers-color-scheme: dark)").matches
            : config.theme === "dark";
    const motion = config.motion && !view.matchMedia("(prefers-reduced-motion: reduce)").matches;

    /** Clareia ou escurece a cor até ela ter contraste AA como texto. */
    const asText = (hex: string) => {
        const target = dark ? 255 : 0;
        const surface = dark ? "#1c1f2a" : "#e9ecf3";
        let result = hex;
        for (let step = 0; step <= 1 && contrast(result, surface) < 4.6; step += 0.04) {
            const mixed = channels(hex).map((channel) =>
                Math.round(channel + (target - channel) * step)
                    .toString(16)
                    .padStart(2, "0")
            );
            result = `#${mixed.join("")}`;
        }
        return result;
    };

    const { primary, secondary } = config;
    const primaryFg = foregroundOn(primary);
    const heading = options.headingFonts[config.headingFont];

    const variables: Record<string, string> = {
        "--primary": primary,
        "--primary-fg": primaryFg,
        "--primary-text": asText(primary),
        // Quando a cor some no fundo, a borda e a logo usam a variante de texto.
        "--primary-border":
            contrast(primary, dark ? "#0c0d13" : "#f6f7fa") < 2 ? asText(primary) : primary,
        // Texto do botão que fica sobre a faixa da cor primária.
        "--primary-inverse":
            contrast(primary, primaryFg) >= 4.5 ? primary : foregroundOn(primaryFg),
        "--secondary": secondary,
        "--secondary-fg": foregroundOn(secondary),
        "--secondary-text": asText(secondary),
        "--corner": `${config.radius}px`,
        "--space": `${4 * config.spacing}px`,
        "--body-font": options.bodyFonts[config.font]?.stack ?? "",
        "--heading-font": heading?.stack ?? "",
        "--heading-weight": String(heading?.weight ?? ""),
        "--heading-tracking": heading?.tracking ?? ""
    };

    const root = view.document.documentElement;
    root.dataset.theme = dark ? "dark" : "light";
    root.dataset.motion = motion ? "on" : "off";
    for (const [name, value] of Object.entries(variables)) {
        root.style.setProperty(name, value);
    }

    return { config, motion };
}