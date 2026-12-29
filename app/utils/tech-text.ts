import { techs } from "./techs";

export type TextPart = {
    kind: "text" | "tech" | "code" | "nowrap";
    text: string;
    /** Só em `tech`: nome do ícone. */
    icon?: string;
};

// Nomes mais longos primeiro: "Tailwind CSS" antes de "Tailwind".
const names = Object.keys(techs)
    .toSorted((a, b) => b.length - a.length)
    .map((name) => name.replace(".", "\\."))
    .join("|");

const pattern = new RegExp(
    `\`(?<code>[^\`]+)\`|(?<nowrap>(?:front|back)-end)|(?<![\\w-])(?<tech>${names})(?![\\w-])`,
    "gi"
);

/** Separa tecnologias, trechos entre crases e palavras que não podem quebrar no hífen. */
export const parseTechText = (source: string): TextPart[] => {
    const parts: TextPart[] = [];
    let end = 0;

    for (const match of source.matchAll(pattern)) {
        const { code, nowrap, tech } = match.groups ?? {};
        const icon = tech && techs[tech];
        // A busca ignora maiúsculas por causa de "Front-end"; tecnologia exige o nome exato.
        if (tech && !icon) {
            continue;
        }

        if (match.index > end) {
            parts.push({ kind: "text", text: source.slice(end, match.index) });
        }
        if (code) {
            parts.push({ kind: "code", text: code });
        } else if (nowrap) {
            parts.push({ kind: "nowrap", text: nowrap });
        } else if (tech) {
            parts.push({ kind: "tech", text: tech, icon: `tech:${icon}` });
        }
        end = match.index + match[0].length;
    }

    if (end < source.length) {
        parts.push({ kind: "text", text: source.slice(end) });
    }

    return parts;
};