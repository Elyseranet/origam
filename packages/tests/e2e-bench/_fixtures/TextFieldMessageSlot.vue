<template>
    <origam-text-field>
        <template #message="{ message }">
            <span style="font-style: italic;">{{ message }}</span>
        </template>
    </origam-text-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamTextField` with the scoped `#message="{ message }"` slot of the
     * Histoire `Slots - Message` Variant (#1727, G3). Every attribute of the
     * scene falls through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
