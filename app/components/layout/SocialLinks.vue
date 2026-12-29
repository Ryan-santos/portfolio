<template>
    <ul class="flex flex-wrap gap-x-6 gap-y-1">
        <li
            v-for="link in links"
            :key="link.name"
        >
            <a
                :href="link.href"
                :target="link.href.startsWith('http') ? '_blank' : undefined"
                rel="noopener"
                class="inline-flex min-h-[42px] items-center gap-[9px] text-[15px] font-medium hover:text-primary-text"
            >
                <Icon
                    :name="link.icon"
                    class="size-[18px]"
                />
                {{ link.name }}
            </a>
        </li>
    </ul>
</template>

<script setup lang="ts">
    const { data: contact } = useContact();

    const links = computed(() => {
        if (!contact.value) {
            return [];
        }

        const { linkedin, github, instagram, email } = contact.value;
        return [
            { name: "LinkedIn", href: linkedin, icon: "local:linkedin" },
            { name: "GitHub", href: github, icon: "local:github" },
            { name: "Instagram", href: instagram, icon: "local:instagram" },
            { name: "E-mail", href: `mailto:${email}`, icon: "local:email" }
        ];
    });
</script>