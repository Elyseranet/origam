<template>
    <origam-chart-polar-bar
            :series="FIXTURE_WEEKLY"
            :categories="FIXTURE_WEEKLY_CATEGORIES"
            :height="380"
            title="Custom tooltip — hover a wedge"
    >
        <template #tooltip="{ point, category, percentage }">
            <div class="custom-tooltip">
                <strong>{{ category }}</strong>
                <span>{{ typeof point?.y === 'number' ? point.y : (point?.y ?? '') }} hrs</span>
                <span class="custom-tooltip__pct">{{ percentage }} of week</span>
            </div>
        </template>
    </origam-chart-polar-bar>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `#tooltip` slot receives `{ point, category, percentage }` and cannot
     * travel in a JSON scene. Same slot and data as the `Slots - Tooltip` Variant
     * of the Histoire story.
     ********************************************************/
    defineSlots<Record<string, never>>()

const FIXTURE_WEEKLY_CATEGORIES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIXTURE_WEEKLY = [
    { name: 'Activity (hrs)', data: [8, 9, 7, 8, 10, 4, 3] }
]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
