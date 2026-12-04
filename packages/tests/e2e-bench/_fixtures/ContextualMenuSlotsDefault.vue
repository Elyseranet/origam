<template>
    <div style="padding: 48px; display: flex; align-items: center; justify-content: center;">
        <div
                style="padding: 40px; border: 2px dashed var(--origam-color__border---subtle, #ccc); text-align: center; border-radius: 8px; cursor: context-menu;"
                data-cy="contextual-menu-slot-zone"
        >
            Right-click for custom content
        </div>
        <origam-contextual-menu>
            <template #default>
                <div style="padding: 8px 16px; min-width: 180px;">
                    <p style="margin: 0; font-weight: 700;">Custom menu</p>
                    <p style="margin: 4px 0 0; font-size: 0.875rem;">Any content goes here.</p>
                </div>
            </template>
        </origam-contextual-menu>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    defineExpose({})
</script>
