<template>
    <div style="padding: 24px; min-height: 600px;">
        <button data-cy="before">before</button>

        <origam-dialog v-if="scenario === 'default'" v-model="open" title="My dialog">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content><input data-cy="in1" aria-label="in1"><button data-cy="in2">two</button></template>
        </origam-dialog>

        <origam-dialog v-if="scenario === 'empty'" v-model="open">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #header-append><span></span></template>
            <template #content><p>no focusable here</p></template>
        </origam-dialog>

        <template v-if="scenario === 'model'">
            <button data-cy="trigger" @click="open = true">open</button>
            <origam-dialog v-model="open" title="No activator">
                <template #content><button data-cy="in1" @click="open = false">close me</button></template>
            </origam-dialog>
        </template>

        <div v-if="scenario === 'contained'" style="position: relative; height: 400px;">
            <origam-dialog :model-value="true" contained title="Embedded">
                <template #content><button data-cy="in1">inside</button></template>
            </origam-dialog>
        </div>

        <button data-cy="after">after</button>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2051 */
    import { ref } from 'vue'

    defineProps<{ scenario: string }>()
    defineSlots<Record<string, never>>()

    const open = ref(false)

    defineExpose({})
</script>
