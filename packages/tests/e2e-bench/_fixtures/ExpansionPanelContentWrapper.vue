<template>
    <origam-expansion-panels>
        <origam-expansion-panel
                title="Design variant"
                content="placeholder"
        >
            <template #wrapper="wrapperProps">
                <origam-expansion-panel-content
                        v-bind="wrapperProps"
                        content="Lorem ipsum body."
                />
            </template>
        </origam-expansion-panel>
    </origam-expansion-panels>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `#wrapper` receives the panel's wrapper props, spread on `OrigamExpansionPanelContent`.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
