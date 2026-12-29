<template>
    <figure class="flow-mt-3 min-w-0">
        <slot />
        <figcaption
            v-if="$slots.caption"
            class="mt-2.5 max-w-[64ch] text-[15px] text-muted"
        >
            <slot name="caption" />
        </figcaption>
    </figure>
</template>