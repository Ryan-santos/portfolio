import type { ProjectsCollectionItem } from "@nuxt/content";

const projectFields = [
    "path",
    "title",
    "description",
    "kind",
    "year",
    "discontinued",
    "platforms",
    "techs",
    "site",
    "github",
    "npm",
    "cover",
    "thumbnail"
] as const;

export type Project = Pick<ProjectsCollectionItem, (typeof projectFields)[number]>;

/**
 * Consulta gravada ao gerar o site. Ao passar de uma página a outra, o Nuxt lê o resultado
 * no `_payload.json` do destino e a consulta não roda.
 *
 * A exceção é a página de erro, que não tem payload: ela usa o da inicial. Sem isso, o
 * Nuxt Content baixaria o SQLite em WASM e o banco inteiro.
 */
const useStaticContent = <T>(key: string, query: () => Promise<T>) =>
    useAsyncData(key, async () => {
        if (import.meta.server || import.meta.dev) {
            return query();
        }

        const payload = await loadPayload("/");
        return (payload?.data[key] ?? null) as T;
    });

export const useHome = () =>
    useStaticContent("home", () =>
        queryCollection("home").select("seo", "title", "intro", "featured").first()
    );

export const useAbout = () =>
    useStaticContent("about", () =>
        queryCollection("about").select("title", "role", "photo", "body").first()
    );

export const useCareer = () =>
    useStaticContent("career", () => queryCollection("career").select("title", "jobs").first());

export const useSkills = () =>
    useStaticContent("skills", () =>
        queryCollection("skills").select("title", "featured", "items", "others").first()
    );

export const useContact = () =>
    useStaticContent("contact", () =>
        queryCollection("contact")
            .select("title", "text", "email", "linkedin", "github", "instagram")
            .first()
    );

export const useProjectsPage = () =>
    useStaticContent("projects-page", () =>
        queryCollection("projectsPage").select("seo", "title").first()
    );

export const useProjects = () =>
    useStaticContent("projects", () =>
        queryCollection("projects")
            .order("order", "ASC")
            .select(...projectFields)
            .all()
    );

export const useProjectPost = (path: string) =>
    useStaticContent(`post-${path}`, () =>
        queryCollection("projects").select("body").path(path).first()
    );