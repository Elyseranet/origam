<template>
    <origam-slider-field>
        <template #default="{ id, isDisabled }">
            <p style="font-size: 0.75rem; opacity: 0.6;">Custom default slot — id: {{ id }} / disabled: {{ isDisabled }}</p>
        </template>
    </origam-slider-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamSliderField` with the scoped `#default="{ id, isDisabled }"` slot of
     * the Histoire `Slots - Default` Variant (#1727, G3). Every attribute of the
     * scene falls through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
