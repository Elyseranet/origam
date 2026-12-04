<template>
    <div data-cy="textarea-rich-emit-format">
        <origam-textarea-field
                v-model="model"
                mode="rich"
                label="Rich — format emit"
                @format="handleFormat"
        />
        <div style="margin-top: 8px; font-size: 0.75rem; font-family: monospace;">
            Count: <span data-cy="textarea-rich-emit-format-count">{{ count }}</span>
            — Last: <span data-cy="textarea-rich-emit-format-last">{{ last }}</span>
        </div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Rich `OrigamTextareaField` whose `@format` handler counts the events and
     * keeps the last name, as the Histoire `Events - format` Variant does
     * (#1727, G3). A JSON scene cannot wire a handler to a counter.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref('')
    const count = ref(0)
    const last = ref('')

    const handleFormat = (name: string) => {
        count.value++
        last.value = name
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
