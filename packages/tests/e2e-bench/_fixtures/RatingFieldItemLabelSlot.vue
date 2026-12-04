<template>
    <origam-rating-field>
        <template #itemLabel="{ label }">
            <strong>{{ label }}</strong>
        </template>
    </origam-rating-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamRatingField` with the scoped `#itemLabel="{ label }"` slot of the
     * Histoire `Slots - ItemLabel` Variant (#1727, G3). Every attribute of the
     * scene falls through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
