<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show with action" @click="actionSlotOpen = true"/>
        <origam-snackbar v-model="actionSlotOpen" text="Item deleted." :timeout="-1">
            <template #action="{ isActive }">
                <origam-btn
                        text="Undo"
                        color="primary"
                        @click="isActive.value = false"
                />
            </template>
        </origam-snackbar>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Action" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const actionSlotOpen = ref(false)

    defineExpose({})
</script>
