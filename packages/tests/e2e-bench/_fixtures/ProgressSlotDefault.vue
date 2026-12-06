<template>
    <origam-progress-linear
            v-if="kind === 'linear'"
            :model-value="73"
            :buffer-value="90"
            :thickness="20"
            color="primary"
    >
        <template #default="{ value, buffer }">
            <small style="color: white; font-weight: 600;">
                {{ Math.round(Number(value)) }}% (buffer {{ Math.round(Number(buffer)) }}%)
            </small>
        </template>
    </origam-progress-linear>
    <origam-progress-circular
            v-else-if="kind === 'circular'"
            :model-value="73"
            size="x-large"
            color="primary"
    >
        <template #default="{ value }">
            <strong>{{ Math.round(Number(value)) }}%</strong>
        </template>
    </origam-progress-circular>
    <origam-progress
            v-else
            type="circular"
            :model-value="73"
            size="x-large"
            color="primary"
    >
        <template #default="{ value }">
            <strong>{{ Math.round(Number(value)) }}%</strong>
        </template>
    </origam-progress>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The three `Slots - Default` Variants of the Histoire Progress stories
     * (ProgressLinear, ProgressCircular, Progress dispatcher): the `#default`
     * slot receives `{ value, buffer }` / `{ value }` and cannot travel in a JSON
     * scene (G3/G4). `kind` picks the Variant.
     ********************************************************/
    withDefaults(defineProps<{ kind?: 'linear' | 'circular' | 'dispatcher' }>(), {
        kind: 'dispatcher'
    })

    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
