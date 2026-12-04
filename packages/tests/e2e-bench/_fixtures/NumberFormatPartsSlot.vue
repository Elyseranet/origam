<template>
    <origam-number-format>
        <template #default="{ parts }">
            <span
                    v-for="(part, index) in parts"
                    :key="index"
                    :class="`number-format-slot-part-${part.type}`"
                    :style="part.type === 'currency' ? 'color: orange; font-weight: 700;' : undefined"
            >{{ part.value }}</span>
        </template>
    </origam-number-format>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamNumberFormat` with the scoped `#default="{ parts }"` slot of the Histoire
     * `Slots - Default` Variant (#1727, G3): the slot receives the Intl parts, so a
     * JSON scene cannot express it. The story paints the currency part orange from a
     * scoped rule; here the same colour is an inline style. Scene props fall through
     * onto the component.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
