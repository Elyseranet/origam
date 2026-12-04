<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu>
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Custom content"/>
            </template>
            <ul style="list-style: none; margin: 0; padding: 8px 0; min-width: 160px;">
                <li style="padding: 8px 16px; font-weight: 700;">Custom slot</li>
                <li style="padding: 4px 16px;">Any markup goes here.</li>
            </ul>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #6 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    defineExpose({})
</script>
