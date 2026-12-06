<template>
    <div style="padding: 16px;">
        <origam-dialog
                v-model="overflowContentOpen"
                title="Overflowing content"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Open overflowing"/>
            </template>
            <template #content>
                <div
                        id="probe-body"
                        style="height: 1600px; background: linear-gradient(#cfd8ff, #ffd8cf); flex: 0 0 auto;"
                />
            </template>
            <template #footer>
                <div id="probe-tail" style="padding: 8px 16px; text-align: right;">
                    <origam-btn text="Close" @click="overflowContentOpen = false"/>
                </div>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Overflowing content - reachability probe" (#1727, lot L4)
     *
     * @description
     * Ported from variant #19 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const overflowContentOpen  = ref(false)

    defineExpose({})
</script>
