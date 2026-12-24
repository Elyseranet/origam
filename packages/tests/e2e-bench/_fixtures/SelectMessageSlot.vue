<template>
    <origam-select>
        <template #message="{ message }">
            <span data-cy="select-slot-message-item">{{ message }}</span>
        </template>
    </origam-select>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamSelect` with the scoped `#message="{ message }"` slot (#2043): the slot
     * receives each message, so a JSON scene cannot express it. Scene props fall through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
