<template>
    <div style="padding: 120px; min-height: 600px;">
        <origam-tooltip text="A longer helpful tooltip text" location="bottom" v-bind="scenario === 'no-focus' ? { openOnFocus: false } : {}">
            <template #activator="{ props: a }"><button v-bind="a" data-cy="trigger">hover me</button></template>
        </origam-tooltip>
    </div>
</template>

<script setup lang="ts">
    /* Bench test component — #2055 */
    defineProps<{ scenario?: string }>()
    defineSlots<Record<string, never>>()

    defineExpose({})
</script>
