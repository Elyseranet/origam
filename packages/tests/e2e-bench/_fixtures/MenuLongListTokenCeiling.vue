<template>
    <div style="padding: 48px; display: flex; justify-content: center; --origam-menu---max-height: 240px;">
        <origam-menu :items="longItems">
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open long menu"/>
            </template>
        </origam-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Long list - token ceiling" (#1727, lot L4)
     *
     * @description
     * Ported from variant #9 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    const longItems = Array.from({ length: 30 }, (_, i) => ({
            title: `Option ${ i + 1 }`
        }))

    defineExpose({})
</script>
