<template>
    <section
        :id
        :aria-labelledby="`${id}-title`"
        class="relative"
    >
        <LayoutContainer v-if="title">
            <div
                class="flex flow-pt-16 flow-pb-9 flex-wrap items-baseline justify-between gap-x-8 gap-y-2 gutter-x"
            >
                <h2
                    :id="`${id}-title`"
                    class="heading text-section"
                >
                    {{ title }}
                </h2>
                <slot name="action" />
            </div>
        </LayoutContainer>
        <slot />
    </section>
</template>

<script setup lang="ts">
    defineProps<{
        id: string;
        /** Sem título aqui, a seção precisa de um elemento com `${id}-title`. */
        title?: string;
    }>();
</script>