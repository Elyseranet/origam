<template>
    <div style="padding: 16px;">
        <origam-dialog
                v-model="contentGapOpen"
                title="Content gap"
                content-gap="24px"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open content gap" data-cy="dialog-content-gap-open"/>
            </template>
            <template #content>
                <div id="gap-a" style="height: 40px; flex: 0 0 auto;">A</div>
                <div id="gap-b" style="height: 40px; flex: 0 0 auto;">B</div>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Prop — contentGap" (#1727, lot L4)
     *
     * @description
     * Ported from variant #20 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const contentGapOpen  = ref(false)

    defineExpose({})
</script>
