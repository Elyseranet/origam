<template>
    <origam-stepper :items="defaultItems" :model-value="1">
        <template #item-prepend="{ index }">
            <span data-cy="story-item-prepend">#{{ index }}</span>
        </template>
    </origam-stepper>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Item prepend" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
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
