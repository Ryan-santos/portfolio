<template>
    <ul class="flex flex-wrap gap-y-1 text-[15px] text-muted">
        <li
            v-for="(tech, index) in techs"
            :key="tech"
            class="whitespace-nowrap"
        >
            <UiTechText :text="tech" />
            <i
                v-if="separated && index < techs.length - 1"
                class="mx-2.5 inline-block size-[5px] border border-line-strong align-[3px]"
            />
        </li>
    </ul>
</template>

<script setup lang="ts">
    defineProps<{
        techs: string[];
        separated?: boolean;
    }>();
</script>