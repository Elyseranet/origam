<template>
    <div
            data-cy="story-wrapping"
            style="inline-size: 316px"
    >
        <origam-stepper :items="longItems" :model-value="1" orientation="vertical" />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Tokens - Wrapping" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import type { IStepperItem } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const longItems: Array<IStepperItem> = [
            { title: 'Qualifications', subtitle: 'En cours · 68 / 105 validés · 7 saisis · 30 sans score' },
            { title: 'Barrages', subtitle: 'À venir' }
        ]

    defineExpose({})
</script>
