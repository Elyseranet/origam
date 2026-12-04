<template>
    <origam-avatar-group
            :items="PEOPLE"
            :max="4"
    >
        <template #avatar="{ item, index }">
            <origam-avatar
                    :bg-color="index % 2 === 0 ? 'primary' : 'secondary'"
                    class="origam-avatar-group__item"
                    :text="(item as { text: string }).text"
            />
        </template>
    </origam-avatar-group>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5, G3 — `Slots - Avatar` of `OrigamAvatarGroup.story.vue`: the
     * `#avatar` slot receives `{ item, index }`, so a scene cannot carry it.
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
