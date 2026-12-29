export const usePageSeo = (seo?: { title: string; description: string }) => {
    useSeoMeta({
        title: seo?.title,
        description: seo?.description,
        ogTitle: seo?.title,
        ogDescription: seo?.description
    });
};