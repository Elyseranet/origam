<template>
    <origam-stepper :items="defaultItems" :model-value="1">
        <span>Custom slot content</span>
    </origam-stepper>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import type { IStepperItem } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const defaultItems: Array<IStepperItem> = [
            { title: 'Account', subtitle: 'Email & password' },
            { title: 'Profile', subtitle: 'Personal info' },
            { title: 'Plan', subtitle: 'Choose plan' },
            { title: 'Confirm', subtitle: 'Review & submit' }
        ]

    defineExpose({})
</script>
