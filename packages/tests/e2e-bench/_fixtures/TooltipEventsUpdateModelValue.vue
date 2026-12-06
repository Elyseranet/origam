<template>
    <div class="tooltip-story-host">
        <origam-tooltip
                text="Watch Events tab"
                open-on-hover
                @update:model-value="logEvent('update:modelValue', $event)"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Hover (watch Events)"/>
            </template>
        </origam-tooltip>
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - update:modelValue" (#1727, lot L4)
     *
     * @description
     * Ported from variant #2 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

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
