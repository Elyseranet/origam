<template>
    <div
            class="story-shell"
            data-cy="cal-slot-event"
    >
        <origam-calendar
                view="agenda"
                :current-date="REFERENCE_DATE"
                :events="FIXTURE_EVENTS"
                data-cy="cal-slot-event-cal"
        >
            <template #event="{ event, isPast: pastFlag }">
                <span
                        class="custom-event"
                        :class="{ 'custom-event--past': pastFlag }"
                >
                    <span class="custom-event__dot" />
                    <strong>{{ event.title }}</strong>
                    <em>{{ event.category }}</em>
                </span>
            </template>
        </origam-calendar>
    </div>
</template>

<script setup lang="ts">
    import { FIXTURE_EVENTS, REFERENCE_DATE } from '../_support/calendar-events'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Event` of `OrigamCalendar.story.vue`: the `#event` slot
     * receives `{ event, isPast }`, so a scene cannot carry it. Events are local
     * ISO strings (`ICalendarEvent.start` accepts `string | Date`), the same
     * instants as the story's `Date` objects.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
