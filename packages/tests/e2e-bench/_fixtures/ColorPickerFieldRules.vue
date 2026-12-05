<template>
    <origam-color-picker-field
            v-model="color"
            label="Required colour"
            :rules="colorRequiredRule"
            validate-on="blur"
            style="max-width: 320px"
            data-cy="colorpickerfield-rules"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Prop — rules` Variant of `OrigamColorPickerField` (#1727, G3): the
     * `rules` prop only takes a function, which a JSON scene cannot carry. The `Functional`
     * Variant reuses it (its `rules` was the same function) — scene attributes
     * (`disabled`, `closeOnSelect`, `validateOn`…) fall through and win over these defaults.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const color = ref(null)
    const colorRequiredRule = [(v: unknown) => !!v || 'Color required']

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
