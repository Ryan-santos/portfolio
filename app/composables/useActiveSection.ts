/**
 * A seção da página inicial que está sendo lida, entre as do menu. Uma seção fora da lista
 * conta como parte da anterior. Ao clicar em uma âncora, o destino vale desde o clique: a
 * rolagem passa pelas seções do meio sem marcar nenhuma.
 */
export const useActiveSection = (ids: string[]) => {
    const active = ref<string>();
    let target: string | undefined;

    const measure = () => {
        const sections = ids.flatMap((id) => document.getElementById(id) ?? []);
        if (target || sections.length === 0) {
            return;
        }

        // A última pode ser baixa demais para chegar à linha de leitura.
        const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
        active.value = atEnd
            ? sections.at(-1)?.id
            : sections.findLast(
                  (section) => section.getBoundingClientRect().top <= innerHeight * 0.4
              )?.id;
    };

    const { start: settle } = useTimeoutFn(
        () => {
            target = undefined;
            measure();
        },
        200,
        { immediate: false }
    );

    const update = () => {
        measure();
        settle();
    };

    useEventListener("scroll", update, { passive: true });
    useEventListener("resize", update, { passive: true });
    onMounted(measure);

    onScopeDispose(
        useRouter().afterEach((to) => {
            target = ids.find((id) => to.path === "/" && to.hash === `#${id}`);
            active.value = target ?? (to.path === "/" ? active.value : undefined);
            settle();
        })
    );
    onScopeDispose(useNuxtApp().hook("page:finish", settle));

    return readonly(active);
};