<template>
    <origam-slider-field>
        <template #item="{ tick }">
            <span
                    class="slot-tick"
                    style="font-size: 0.6rem; color: var(--origam-color-primary);"
            >{{ tick.value }}</span>
        </template>
    </origam-slider-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamSliderField` with the scoped `#item="{ tick }"` slot of the Histoire
     * `Slots - Item` Variant (#1727, G3). Every attribute of the scene falls
     * through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
