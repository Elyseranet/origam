<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn text="Show (watch Events)" @click="emitOpen = true"/>
        <origam-snackbar
                v-model="emitOpen"
                text="Watch the Events tab."
                :timeout="-1"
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
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const emitOpen = ref(false)

    /** Histoire's Events panel: an in-fixture log, read by the spec at `[data-cy="fixture-events"]`. */
    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: payload === undefined ? '' : JSON.stringify(payload, (_k, v) => (typeof v === 'object' && v && 'nodeType' in v ? '[node]' : v)) ?? '' })
    }

    defineExpose({})
</script>
