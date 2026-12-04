<template>
    <div>
        <origam-chart-pareto
                :series="FIXTURE_DEFECTS"
                :height="320"
                title="Click a column"
                @point-click="lastPayload = $event"
        />
        <pre data-cy="chart-point-click-payload">{{ payload }}</pre>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Imports
     ********************************************************/
    import { computed, ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The bench's emit log carries the event NAME only, whereas Histoire's Events
     * panel also showed the payload. `chart-pareto.spec.ts` asserts the payload of
     * `point-click` (« carries correct x value »), so this fixture prints it.
     * Same data as the `Events - point-click` Variant of the Histoire story.
     ********************************************************/
    defineSlots<Record<string, never>>()

const DEFECT_DATA = [
    { category: 'Bad welding', value: 89 },
    { category: 'Wrong size', value: 66 },
    { category: 'Loose fastener', value: 52 },
    { category: 'Surface scratch', value: 41 },
    { category: 'Bent frame', value: 28 },
    { category: 'Misalignment', value: 19 },
    { category: 'Paint chip', value: 14 },
    { category: 'Cracking', value: 9 },
    { category: 'Discoloration', value: 6 },
    { category: 'Other', value: 4 }
]
const FIXTURE_DEFECTS = [
    { name: 'Defect causes', data: DEFECT_DATA }
]

    const lastPayload = ref<unknown>(null)
    const payload = computed(() => lastPayload.value === null ? '' : JSON.stringify(lastPayload.value))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
