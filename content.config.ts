import { defineCollection, defineContentConfig } from "@nuxt/content";
import { z } from "zod";

const seo = z.object({ title: z.string(), description: z.string() });

const file = (source: string, shape: z.ZodRawShape) =>
    defineCollection({ type: "data", source, schema: z.object(shape) });

export default defineContentConfig({
    collections: {
        /** Metadados no frontmatter, post no corpo. O nome do arquivo é o endereço. */
        projects: defineCollection({
            type: "page",
            source: "projetos/*.md",
            schema: z.object({
                /** Posição na lista e em "Próximo projeto". */
                order: z.number(),
                kind: z.string(),
                year: z.string().optional(),
                /** Vai para o fim da lista, com o aviso. */
                discontinued: z.boolean().optional(),
                platforms: z.array(z.enum(["Web", "Windows", "Android"])).optional(),
                techs: z.array(z.string()),
                site: z.object({ url: z.string(), logo: z.string() }).optional(),
                github: z.string().optional(),
                npm: z.string().optional(),
                /** `{theme}` no endereço de uma imagem vira `dark` ou `light`. */
                cover: z.object({
                    src: z.string(),
                    alt: z.string(),
                    frame: z.enum(["window", "plain"]).optional(),
                    phone: z.object({ src: z.string(), alt: z.string() }).optional()
                }),
                thumbnail: z.string().optional()
            })
        }),

        about: defineCollection({
            type: "page",
            source: "quem-sou.md",
            schema: z.object({ role: z.string(), photo: z.string() })
        }),

        home: file("inicio.yml", {
            seo,
            title: z.object({ fixed: z.string(), words: z.array(z.string()).min(1) }),
            intro: z.string(),
            featured: z.string()
        }),

        career: file("trajetoria.yml", {
            title: z.string(),
            /** Sem empresas, a seção some da página. */
            jobs: z.array(
                z.object({
                    company: z.string(),
                    logo: z.string(),
                    role: z.string(),
                    start: z.string(),
                    /** Sem ela, é o emprego atual. */
                    end: z.string().optional(),
                    duration: z.string(),
                    summary: z.string(),
                    techs: z.array(z.string())
                })
            )
        }),

        skills: file("conhecimentos.yml", {
            title: z.string(),
            featured: z.number(),
            items: z
                .array(
                    z.object({
                        name: z.string(),
                        level: z.number().min(1).max(5),
                        favorite: z.boolean().optional(),
                        description: z.string(),
                        docs: z.string(),
                        /** "mais de N anos" para o que uso hoje; "entre X e Y" para o que já usei. */
                        usage: z.string()
                    })
                )
                .min(1),
            others: z.string()
        }),

        projectsPage: file("projetos.yml", { seo, title: z.string() }),

        contact: file("contato.yml", {
            title: z.string(),
            text: z.string(),
            email: z.string(),
            linkedin: z.string(),
            github: z.string(),
            instagram: z.string()
        })
    }
});