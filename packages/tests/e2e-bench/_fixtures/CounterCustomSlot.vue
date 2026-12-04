<template>
    <origam-counter>
        <template #default="{ counter }">
            <strong>{{ counter }}</strong> items
        </template>
    </origam-counter>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamCounter` with the scoped `#default="{ counter }"` slot of the Histoire
     * `Slots - Default` Variant (#1727, G3): the slot receives the formatted counter,
     * so a JSON scene cannot express it. Scene props fall through onto the component.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
