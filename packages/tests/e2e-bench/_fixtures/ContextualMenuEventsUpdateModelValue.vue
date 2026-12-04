<template>
    <div style="padding: 48px; display: flex; align-items: center; justify-content: center;">
        <div
                style="padding: 40px; border: 2px dashed var(--origam-color__border---subtle, #ccc); text-align: center; border-radius: 8px; cursor: context-menu;"
                data-cy="contextual-menu-emit-zone"
        >
            Right-click to open/close
        </div>
        <origam-contextual-menu
                :items="defaultItems"
                @update:model-value="logEvent('update:modelValue', $event)"
        />
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - update:modelValue" (#1727, lot L4)
     *
     * @description
     * Ported from variant #5 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const defaultItems = [
            { title: 'Copy' },
            { title: 'Paste' },
            { title: 'Select all' }
        ]

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

    defineExpose({})
</script>
