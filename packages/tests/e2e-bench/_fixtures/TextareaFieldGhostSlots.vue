<template>
    <origam-textarea-field
            v-model="model"
            mode="rich"
            label="Toolbar item slot"
            :toolbar="['bold', 'italic']"
            data-cy="textarea-toolbar-item-slot"
    >
        <template #toolbar-item="{command, label, isActive, onClick}">
            <button
                    type="button"
                    :data-cy="`mine-${command}`"
                    :aria-pressed="isActive"
                    @click="onClick"
            >
                {{ label }}
            </button>
        </template>
    </origam-textarea-field>

    <origam-textarea-field label="Field slot">
        <template #field="{id}">
            <input
                    :id="id"
                    aria-label="Field slot"
                    data-cy="mine-field"
            >
        </template>
    </origam-textarea-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #2109 — the two slots that were typed but never rendered.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref('hello')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
