<template>
    <origam-calendar
            view="month"
            :current-date="REFERENCE_DATE"
            :events="EVENTS"
    >
        <template #day="{ date, events, isToday }">
            <div
                    class="custom-day"
                    :data-today="isToday || undefined"
            >
                <span class="custom-day__number">{{ date.getDate() }}</span>
                <span
                        v-if="events.length > 0"
                        class="custom-day__count"
                        data-cy="custom-day-count"
                >{{ events.length }}</span>
            </div>
        </template>
    </origam-calendar>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Same data as the `Slots - Day` Variant of the Histoire story:
     * 15 events across May 2026, anchored on 14 May. Dates are built here
     * because a `Date` cannot travel in a JSON scene.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const REFERENCE_DATE = new Date(2026, 4, 14)

    const EVENTS = [
        { id: 1, title: 'Sprint planning', start: new Date(2026, 4, 4, 10, 0), end: new Date(2026, 4, 4, 11, 30) },
        { id: 2, title: 'Design review', start: new Date(2026, 4, 6, 14, 0), end: new Date(2026, 4, 6, 15, 0) },
        { id: 3, title: 'Focus block', start: new Date(2026, 4, 7, 9, 0), end: new Date(2026, 4, 7, 12, 0) },
        { id: 4, title: 'Lunch', start: new Date(2026, 4, 8, 12, 30), end: new Date(2026, 4, 8, 13, 30) },
        { id: 5, title: 'All-hands', start: new Date(2026, 4, 11, 16, 0), end: new Date(2026, 4, 11, 17, 0) },
        { id: 6, title: 'Token sync', start: new Date(2026, 4, 13, 10, 0), end: new Date(2026, 4, 13, 10, 30) },
        { id: 7, title: 'Doctor appointment', start: new Date(2026, 4, 14, 8, 30), end: new Date(2026, 4, 14, 9, 30) },
        { id: 8, title: 'Pair programming', start: new Date(2026, 4, 14, 14, 0), end: new Date(2026, 4, 14, 16, 0) },
        { id: 9, title: 'Off-site', start: new Date(2026, 4, 15, 9, 0), end: new Date(2026, 4, 15, 18, 0) },
        { id: 10, title: 'Off-site', start: new Date(2026, 4, 16, 9, 0), end: new Date(2026, 4, 16, 18, 0) },
        { id: 11, title: 'Train', start: new Date(2026, 4, 18, 7, 30), end: new Date(2026, 4, 18, 10, 0) },
        { id: 12, title: 'Demo day', start: new Date(2026, 4, 20, 15, 0), end: new Date(2026, 4, 20, 17, 0) },
        { id: 13, title: 'Retrospective', start: new Date(2026, 4, 22, 11, 0), end: new Date(2026, 4, 22, 12, 0) },
        { id: 14, title: 'Tokens hack', start: new Date(2026, 4, 25, 9, 0), end: new Date(2026, 4, 25, 17, 0) },
        { id: 15, title: 'Birthday', start: new Date(2026, 4, 28, 19, 0), allDay: true }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
