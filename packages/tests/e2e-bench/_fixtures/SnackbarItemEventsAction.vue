<template>
    <origam-snackbar-item
            :actions="sampleActions"
            intent="warning"
            message="A row was removed from your list."
            title="Item deleted"
            @action="logEvent('action', $event)"
    />
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - action" (#1727, lot L4)
     *
     * @description
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'
    import type { ISnackbarGroupItemAction } from 'origam/interfaces'

    defineSlots<Record<string, never>>()

    const sampleActions: ReadonlyArray<ISnackbarGroupItemAction> = [
            {
                label: 'Undo',
                intent: 'primary',
                handler: () => undefined
            }
        ]

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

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
