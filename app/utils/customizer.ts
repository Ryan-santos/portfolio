import type { CustomizerConfig, ThemeOptions } from "~/utils/theme";

export const bodyFonts = {
    onest: { name: "Onest", stack: '"Onest", system-ui, sans-serif' },
    urbanist: { name: "Urbanist", stack: '"Urbanist", system-ui, sans-serif' },
    serif: { name: "Source Serif", stack: '"Source Serif 4", Georgia, serif' },
    mono: { name: "JetBrains Mono", stack: '"JetBrains Mono", Consolas, monospace' },
    system: { name: "Do sistema", stack: 'system-ui, "Segoe UI", sans-serif' }
} as const;

export const headingFonts = {
    lexend: {
        name: "Lexend Exa",
        stack: '"Lexend Exa", var(--body-font)',
        weight: 400,
        tracking: "-0.055em"
    },
    body: {
        name: "Igual à do texto",
        stack: "var(--body-font)",
        weight: 600,
        tracking: "-0.025em"
    }
} as const;

export const defaultConfig: CustomizerConfig = {
    theme: "dark",
    primary: "#2250f4",
    secondary: "#00dc82",
    radius: 10,
    spacing: 1,
    font: "onest",
    headingFont: "lexend",
    symbolsDensity: 3,
    motion: true
};

export const themeOptions: ThemeOptions = {
    storageKey: "ryan-portfolio",
    defaults: defaultConfig,
    bodyFonts,
    headingFonts
};

export const themeModes = [
    { id: "dark", name: "Escura", icon: "local:moon" },
    { id: "light", name: "Clara", icon: "local:sun" },
    { id: "system", name: "Sistema", icon: "local:monitor" }
];

export const spacings = [
    { id: 0.75, name: "Compacto" },
    { id: 1, name: "Normal" },
    { id: 1.3, name: "Amplo" }
];

export type ThemePreset = Pick<
    CustomizerConfig,
    "primary" | "secondary" | "radius" | "font" | "headingFont"
>;

export const themePresets: Record<string, ThemePreset> = {
    Original: {
        primary: "#2250f4",
        secondary: "#00dc82",
        radius: 10,
        font: "onest",
        headingFont: "lexend"
    },
    Clorofila: {
        primary: "#00dc82",
        secondary: "#22c3e6",
        radius: 14,
        font: "urbanist",
        headingFont: "body"
    },
    Brasa: {
        primary: "#ff6b4a",
        secondary: "#ffb224",
        radius: 20,
        font: "urbanist",
        headingFont: "lexend"
    },
    Terminal: {
        primary: "#ffcb05",
        secondary: "#00dc82",
        radius: 0,
        font: "mono",
        headingFont: "body"
    },
    Nanquim: {
        primary: "#e5383b",
        secondary: "#22c3e6",
        radius: 2,
        font: "serif",
        headingFont: "body"
    },
    Piscina: {
        primary: "#0f8b8d",
        secondary: "#ff6b4a",
        radius: 28,
        font: "onest",
        headingFont: "body"
    }
};

export const primarySwatches = [
    { color: "#2250f4", name: "Azul" },
    { color: "#e5383b", name: "Vermelho" },
    { color: "#ffcb05", name: "Amarelo" },
    { color: "#0f8b8d", name: "Petróleo" },
    { color: "#ffffff", name: "Branco" }
];

export const secondarySwatches = [
    { color: "#00dc82", name: "Verde" },
    { color: "#2250f4", name: "Azul" },
    { color: "#ffb224", name: "Âmbar" },
    { color: "#ff6b4a", name: "Coral" },
    { color: "#22c3e6", name: "Ciano" }
];