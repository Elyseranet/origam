<template>
    <origam-expansion-panels>
        <origam-expansion-panel>
            <template #header="{ collapseIcon, expandIcon, expanded }">
                <origam-expansion-panel-header
                        :collapse-icon="collapseIcon"
                        :expand-icon="expandIcon"
                        :prepend-icon="expanded ? 'mdi:mdi-folder-open' : 'mdi:mdi-folder'"
                        title="Custom header slot"
                />
            </template>
            <template #default>
                <p>Content shown when open.</p>
            </template>
        </origam-expansion-panel>
    </origam-expansion-panels>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — `Slots - Header` of `OrigamExpansionPanels.story.vue`: the
     * `#header` slot receives `{ collapseIcon, expandIcon, expanded }`, so a scene
     * cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
