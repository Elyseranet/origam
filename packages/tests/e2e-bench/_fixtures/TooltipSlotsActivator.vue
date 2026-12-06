<template>
    <div class="tooltip-story-host">
        <origam-tooltip text="Tooltip text" open-on-hover>
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Custom activator"/>
            </template>
        </origam-tooltip>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Activator" (#1727, lot L4)
     *
     * @description
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    defineExpose({})
</script>

<style scoped>
	.tooltip-story-host {
		padding: 48px;
		display: flex;
		align-items: center;
		justify-content: center;
	}
</style>
