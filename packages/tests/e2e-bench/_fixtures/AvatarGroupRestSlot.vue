<template>
    <origam-avatar-group
            :items="PEOPLE"
            :max="3"
    >
        <template #rest="{ length }">
            <origam-avatar
                    class="origam-avatar-group__rest"
                    bg-color="info"
                    :text="`+${length}`"
            />
        </template>
    </origam-avatar-group>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5, G3 — `Slots - Rest` of `OrigamAvatarGroup.story.vue`: the
     * `#rest` slot receives `{ length }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const PEOPLE = [
        { text: 'AP', bgColor: 'primary' },
        { text: 'JC', bgColor: 'secondary' },
        { text: 'MS', bgColor: 'success' },
        { text: 'KL', bgColor: 'warning' },
        { text: 'RT', bgColor: 'danger' },
        { text: 'NB', bgColor: 'info' },
        { text: 'OT', bgColor: 'neutral' }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
