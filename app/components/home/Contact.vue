<template>
    <section
        v-if="contact"
        id="contato"
        aria-labelledby="contato-title"
        class="contact relative z-1 bg-primary text-primary-fg"
    >
        <LayoutRails />
        <LayoutContainer class="grid flow-py-26 justify-items-center text-center">
            <h2
                id="contato-title"
                class="heading gutter-x text-[clamp(34px,6cqi,80px)]"
            >
                {{ contact.title }}
            </h2>
            <p class="flow-mt-5 max-w-[44ch] gutter-x text-[19px] text-balance">
                {{ contact.text }}
            </p>
            <div class="flow-mt-8 gutter-x">
                <UiButton
                    :to="contact.linkedin"
                    variant="inverse"
                    size="lg"
                >
                    <Icon
                        name="local:linkedin"
                        class="size-[18px]"
                    />
                    Me chamar no LinkedIn
                </UiButton>
            </div>
            <div
                class="flow-mt-5 flex flex-wrap justify-center gap-x-6 gap-y-1 gutter-x *:inline-flex *:min-h-11 *:items-center *:font-medium *:underline *:decoration-1 *:underline-offset-5 *:hover:decoration-2"
            >
                <a :href="`mailto:${contact.email}`">Enviar e-mail</a>
                <UiCopyButton
                    :text="contact.email"
                    label="Copiar endereço de e-mail"
                    done="Endereço copiado"
                />
            </div>
        </LayoutContainer>
    </section>
</template>

<script setup lang="ts">
    const { data: contact } = useContact();
</script>

<style scoped>
    .contact {
        --guide: color-mix(in srgb, var(--primary-fg) 50%, transparent);
        /* Repetido aqui para o tracejado usar a guia clara: o do `:root` já vem resolvido. */
        --dash-y: repeating-linear-gradient(var(--guide) 0 5px, transparent 5px 9px);
    }

    .contact :focus-visible {
        outline-color: var(--primary-fg);
    }
</style>