<template>
    <div :data-cy="`textarea-rich-${output}`">
        <origam-textarea-field
                v-model="model"
                mode="rich"
                :output="output"
                :label="output === 'html' ? 'Rich editor (HTML)' : 'Rich editor (Markdown)'"
        />
        <pre
                :data-cy="`textarea-rich-${output}-output`"
                style="margin-top: 8px; padding: 8px; font-size: 0.75rem; white-space: pre-wrap;"
        >{{ model }}</pre>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Rich `OrigamTextareaField` and the `<pre>` that prints its v-model, as the
     * Histoire `Mode — rich (HTML output)` / `(Markdown output)` Variants do
     * (#1727, G3): the `<pre>` follows the model, which a JSON scene cannot
     * express. The scene sets `output` (`html` or `markdown`).
     ********************************************************/
    import { ref } from 'vue'

    defineProps<{ output: 'html' | 'markdown' }>()
    defineSlots<Record<string, never>>()

    const model = ref('')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
