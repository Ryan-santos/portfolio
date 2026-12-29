<template>
    <LayoutSection
        v-if="career?.jobs.length"
        id="trajetoria"
        :title="career.title"
    >
        <LayoutGuideLine />
        <LayoutContainer>
            <div
                class="relative grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_390px] @max-wide/app:grid-cols-[minmax(0,1fr)]"
            >
                <article
                    v-for="(job, index) in career.jobs"
                    :key="job.company"
                    class="relative flex flow-gap-5 flow-pt-11 flow-pb-13 flex-col gutter-x @max-stack/app:flow-py-9"
                    :class="{ '@max-wide/app:dash-top': index }"
                >
                    <LayoutGuideLine
                        v-if="index"
                        vertical
                        class="@max-wide/app:hidden"
                    />
                    <img
                        :src="job.logo"
                        :alt="`Logo da ${job.company}`"
                        width="64"
                        height="64"
                        loading="lazy"
                        class="size-16 object-contain"
                    />
                    <div>
                        <h3 class="heading text-[clamp(21px,2cqi,26px)]/[1.2]">
                            {{ job.company }}
                        </h3>
                        <p class="mt-2 font-semibold"><UiTechText :text="job.role" /></p>
                        <p class="text-[15px] text-muted">
                            <template v-if="job.end">{{ job.start }} a {{ job.end }}</template>
                            <template v-else>
                                {{ job.start }} até
                                <span class="font-semibold text-secondary-text"
                                    >hoje</span
                                ></template
                            >, {{ job.duration }}
                        </p>
                    </div>
                    <p class="max-w-[60ch] text-pretty text-muted">
                        <UiTechText :text="job.summary" />
                    </p>
                    <ul
                        class="mt-auto flex gap-[13px] text-sm font-medium whitespace-nowrap"
                        aria-label="Principais tecnologias"
                    >
                        <li
                            v-for="tech in job.techs"
                            :key="tech"
                        >
                            <UiTechText :text="tech" />
                        </li>
                    </ul>
                </article>
            </div>
        </LayoutContainer>
    </LayoutSection>
</template>

<script setup lang="ts">
    const { data: career } = useCareer();
</script>