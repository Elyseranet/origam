<template>
    <origam-textarea-field v-model="model">
        <template #counter>
            <span>{{ model.length }} / 200</span>
        </template>
    </origam-textarea-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamTextareaField` with the `#counter` slot of the Histoire
     * `Slots - Counter` Variant (#1727, G3): the slot reads the field's own
     * v-model, which a JSON scene cannot express. Every other attribute of the
     * scene falls through onto the field.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref('')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
