<template>
    <origam-messages>
        <template #default="{ message }">
            <span style="color: var(--origam-color__feedback--danger---fg, #b00020); font-weight: 600;">{{ message }}</span>
        </template>
    </origam-messages>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamMessages` with the scoped `#default="{ message }"` slot of the Histoire
     * `Slots - Default` Variant (#1727, G3): the slot receives each message, so a JSON
     * scene cannot express it. Scene props fall through onto the component.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
