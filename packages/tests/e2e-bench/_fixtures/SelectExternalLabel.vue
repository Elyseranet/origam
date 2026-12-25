<template>
    <div data-cy="select-external-label">
        <label for="select-external">{{ name }}</label>
        <origam-select
                id="select-external"
                :items="items"
                :eager="eager"
        />
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — select named by an external `<label for>` (#2061)
     ********************************************************/

    withDefaults(defineProps<{ name?: string, eager?: boolean }>(), { name: 'Country', eager: false })

    defineSlots<Record<string, never>>()

    const items = ['France', 'Germany', 'Spain']

    defineExpose({})
</script>
