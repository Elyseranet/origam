<template>
    <div style="padding: 16px;">
        <origam-dialog v-model="nestedOuterOpen" title="Outer">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open outer" data-cy="nested-outer-open"/>
            </template>
            <origam-dialog v-model="nestedInnerOpen" title="Inner">
                <template #activator="{ props: a }">
                    <origam-btn v-bind="a" text="Open inner" data-cy="nested-inner-open"/>
                </template>
                <span>Inner content.</span>
            </origam-dialog>
            <origam-menu :items="[{title: 'Menu item'}]">
                <template #activator="{ props: a }">
                    <origam-btn v-bind="a" text="Open menu" data-cy="nested-menu-open"/>
                </template>
            </origam-menu>
            <origam-select
                    v-model="nestedSelectValue"
                    :items="['Alpha', 'Beta', 'Gamma']"
                    label="Nested select"
                    data-cy="nested-select"
            />
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Nested overlays - Escape stacking" (#1727, lot L4)
     *
     * @description
     * Ported from variant #21 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const nestedOuterOpen = ref(false)

    const nestedSelectValue = ref<string | undefined>(undefined)

    const nestedInnerOpen = ref(false)

    defineExpose({})
</script>
