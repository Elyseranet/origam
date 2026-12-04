<template>
    <origam-expansion-panels>
        <origam-expansion-panel
                :title="panelTitle"
                content="placeholder"
        >
            <template #wrapper="wrapperProps">
                <origam-expansion-panel-content v-bind="{ ...wrapperProps, ...$attrs }">
                    <template
                            v-if="$slots.default"
                            #default
                    >
                        <slot />
                    </template>
                    <template
                            v-if="$slots.loader"
                            #loader
                    >
                        <slot name="loader" />
                    </template>
                </origam-expansion-panel-content>
            </template>
        </origam-expansion-panel>
    </origam-expansion-panels>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the Variants of `OrigamExpansionPanelContent.story.vue` render
     * the content through the panel's `#wrapper="wrapperProps"` scoped slot, so a
     * scene cannot carry it. The scene's props (content, eager, loading, rounded…)
     * are forwarded to `<origam-expansion-panel-content>` and stay reactive
     * (`setProps`); its default and `loader` slots are forwarded when present.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    defineProps<{ panelTitle?: string }>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
