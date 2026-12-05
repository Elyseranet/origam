<template>
    <origam-number-field>
        <template #message="{ message }">
            <span>{{ message }}</span>
        </template>
    </origam-number-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamNumberField` with the scoped `#message="{ message }"` slot of the Histoire
     * `Slots - Message` Variant (#1727, G3): the slot receives each message, so a JSON
     * scene cannot express it. Scene props fall through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
