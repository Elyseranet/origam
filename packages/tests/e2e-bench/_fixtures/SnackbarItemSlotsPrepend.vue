<template>
    <origam-snackbar-item
            intent="info"
            message="Custom prepend icon via slot."
            title="Custom icon"
    >
        <template #prepend>
            <origam-icon
                    :icon="MDI_ICONS.HEART"
                    :size="24"
            />
        </template>
    </origam-snackbar-item>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Prepend" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    defineExpose({})
</script>

<style scoped>
	.story-btn {
		background: transparent;
		border: 1px solid currentColor;
		border-radius: 4px;
		cursor: pointer;
		font: inherit;
		font-weight: 600;
		padding: 4px 12px;
	}
</style>
