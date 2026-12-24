<template>
    <div style="padding: 24px; min-height: 600px;">
        <origam-dialog v-model="open" title="Stack dialog">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content>
                <origam-tooltip text="tip in dialog">
                    <template #activator="{ props: a }"><button v-bind="a" data-cy="tip-trigger">tip</button></template>
                </origam-tooltip>
                <button data-cy="palette-trigger" @click="palette = true">palette</button>
                <origam-command-palette v-model="palette" :commands="commands"/>
            </template>
        </origam-dialog>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2053 */
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const open = ref(false)
    const palette = ref(false)
    const commands = [{ id: 'a', label: 'Alpha' }, { id: 'b', label: 'Beta' }]

    defineExpose({})
</script>
