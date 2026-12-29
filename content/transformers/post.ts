import { defineTransformer } from "@nuxt/content";

import { parseTechText } from "../../app/utils/tech-text";

type Node = string | [tag: string, props: Record<string, unknown>, ...children: Node[]];

/** Em código, o nome de uma tecnologia é só texto. */
const untouched = new Set(["pre", "code"]);

const markTechs = (node: Node): Node[] => {
    if (typeof node === "string") {
        return parseTechText(node).map(({ kind, text, icon }): Node => {
            if (kind === "tech") {
                return ["post-tech", { icon }, text];
            }
            return kind === "nowrap" ? ["span", { class: "whitespace-nowrap" }, text] : text;
        });
    }

    const [tag, props, ...children] = node;
    return untouched.has(tag) ? [node] : [[tag, props, ...children.flatMap(markTechs)]];
};

const groupSections = (nodes: Node[]) => {
    const sections: Node[] = [];

    for (const node of nodes) {
        const section = sections.at(-1);
        if (section && node[0] !== "h2") {
            (section as Node[]).push(node);
        } else {
            sections.push(["post-section", {}, node]);
        }
    }

    return sections;
};

/**
 * Põe o ícone ao lado de cada tecnologia citada no Markdown e separa as seções dos posts.
 * Aqui, e não no navegador, para o HTML já sair pronto. Quem mudar este arquivo com o
 * `pnpm dev` aberto precisa apagar a pasta `.data`: o texto lido fica guardado lá.
 */
export default defineTransformer({
    name: "post",
    extensions: [".md"],
    transform(content) {
        const { body } = content as { body?: { value: Node[] } };
        if (body) {
            const nodes = body.value.flatMap(markTechs);
            body.value = content.id.startsWith("projects/") ? groupSections(nodes) : nodes;
        }
        return content;
    }
});