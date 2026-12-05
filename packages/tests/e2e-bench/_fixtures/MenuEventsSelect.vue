<template>
    <div style="padding: 48px; display: flex; justify-content: center;">
        <origam-menu
                :items="defaultItems"
                @select="logEvent('select', $event)"
        >
            <template #activator="{ props: a }">
                <origam-btn v-bind="a" text="Pick an item (watch Events)"/>
            </template>
        </origam-menu>
    </div>
    <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Events - select" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const defaultItems = [
            { title: 'Edit', prependIcon: 'mdi-pencil' },
            { title: 'Duplicate', prependIcon: 'mdi-content-copy' },
            { title: 'Delete', prependIcon: 'mdi-delete' }
        ]

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

    defineExpose({})
</script>
