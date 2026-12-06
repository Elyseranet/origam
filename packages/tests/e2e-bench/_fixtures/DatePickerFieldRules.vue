<template>
    <div style="display: flex; flex-direction: column; gap: 24px; padding: 16px;">
        <origam-date-picker-field
                v-model="single"
                label="Required date"
                :rules="requiredRule"
                validate-on="blur"
                style="max-width: 320px"
                data-cy="datepickerfield-rules-single"
        />
        <origam-date-picker-field
                v-model="range"
                label="Required range"
                range
                :rules="requiredRangeRule"
                validate-on="blur"
                style="max-width: 320px"
                data-cy="datepickerfield-rules-range"
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Prop — rules` Variant of `OrigamDatePickerField` (#1727, G3): two
     * fields (single / range) whose `rules` prop only takes a function, which a JSON
     * scene cannot carry.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const single = ref(null)
    const range = ref(null)

    const requiredRule = [(v: unknown) => {
        if (Array.isArray(v)) return v.length > 0 || 'Date required'
        return !!v || 'Date required'
    }]

    const requiredRangeRule = [(v: unknown) => {
        if (Array.isArray(v)) return v.length >= 2 || 'Select start and end date'
        return !!v || 'Date required'
    }]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
