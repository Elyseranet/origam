<template>
    <div data-cy="textarea-rich-slot-toolbar">
        <origam-textarea-field
                v-model="model"
                mode="rich"
                label="Custom toolbar slot"
        >
            <template #toolbar="{ format, isFormat }">
                <div
                        role="toolbar"
                        aria-label="Custom toolbar"
                        data-cy="textarea-rich-slot-toolbar-custom"
                        style="display: flex; gap: 8px; padding: 8px;"
                >
                    <button type="button" :aria-pressed="isFormat('bold') ? 'true' : 'false'" @click="format('bold')">B</button>
                    <button type="button" :aria-pressed="isFormat('italic') ? 'true' : 'false'" @click="format('italic')">I</button>
                    <button type="button" :aria-pressed="isFormat('list-bullet') ? 'true' : 'false'" @click="format('list-bullet')">UL</button>
                </div>
            </template>
        </origam-textarea-field>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Rich `OrigamTextareaField` with the scoped `#toolbar="{ format, isFormat }"`
     * slot of the Histoire `Slots - Toolbar` Variant (#1727, G3).
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref('')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
