<template>
    <div style="padding: 24px;">
        <origam-card title="Card">
            <template #header.append><button data-cy="card-append" @click="log += 'append;'">x</button></template>
        </origam-card>
        <origam-card title="Card">
            <template #header.prepend><button data-cy="card-prepend" @click="log += 'prepend;'">p</button></template>
        </origam-card>
        <origam-text-field label="Field">
            <template #append><button data-cy="field-append" type="button" @click="log += 'field;'">y</button></template>
        </origam-text-field>
        <origam-dialog v-model="open" title="Closable">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content><p>body</p></template>
        </origam-dialog>
        <p data-cy="log">{{ log }}</p>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2050 */
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const log = ref('')
    const open = ref(false)

    defineExpose({})
</script>
