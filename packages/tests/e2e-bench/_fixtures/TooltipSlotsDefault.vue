<template>
    <div class="tooltip-story-host">
        <origam-tooltip location="top" open-on-hover>
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Rich tooltip"/>
            </template>
            <strong>Bold</strong> tooltip with <em>custom markup</em>.
        </origam-tooltip>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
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
