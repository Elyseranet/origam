<template>
    <div style="padding: 24px; min-height: 400px;">
        <origam-dialog-confirmation v-model="open" title="Delete file?">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">open</button></template>
            <template #content><p>Irreversible.</p></template>
        </origam-dialog-confirmation>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2054 */
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const open = ref(false)

    defineExpose({})
</script>
