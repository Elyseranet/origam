<template>
    <origam-chart-streamgraph
            :series="FIXTURE_MUSIC"
            :categories="FIXTURE_MUSIC_CATEGORIES"
            :height="380"
            title="Custom multi-series tooltip"
    >
        <template #tooltip="{ category, allPoints }">
            <div class="custom-tooltip">
                <strong class="custom-tooltip__category">{{ category }}</strong>
                <ul class="custom-tooltip__list">
                    <li
                            v-for="p in allPoints"
                            :key="p.series.name"
                            class="custom-tooltip__row"
                    >
                        <span
                                class="custom-tooltip__swatch"
                                :style="{ background: p.color }"
                        />
                        <span class="custom-tooltip__name">{{ p.series.name }}</span>
                        <span class="custom-tooltip__value">{{ p.value.toLocaleString() }}</span>
                    </li>
                </ul>
            </div>
        </template>
    </origam-chart-streamgraph>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `#tooltip` slot receives `{ category, allPoints }` and cannot travel in a
     * JSON scene. Same slot and data as the `Slots - Tooltip` Variant of the
     * Histoire story.
     ********************************************************/
    defineSlots<Record<string, never>>()

const FIXTURE_MUSIC_CATEGORIES = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'
]
const FIXTURE_MUSIC = [
    {
        name: 'Pop',
        data: [420, 480, 510, 460, 440, 490, 530, 560, 520, 480, 460, 500],
        color: 'primary'
    },
    {
        name: 'Rock',
        data: [320, 300, 280, 310, 350, 370, 360, 340, 380, 400, 420, 390],
        color: 'danger'
    },
    {
        name: 'Hip-Hop',
        data: [260, 310, 380, 420, 400, 380, 350, 330, 310, 340, 360, 390],
        color: 'warning'
    },
    {
        name: 'Electronic',
        data: [180, 200, 220, 190, 210, 260, 300, 340, 310, 280, 250, 230],
        color: 'info'
    },
    {
        name: 'Jazz',
        data: [90, 80, 75, 85, 95, 100, 88, 92, 110, 120, 130, 115],
        color: 'success'
    }
]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
