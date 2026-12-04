<template>
    <div style="padding: 48px;">
        <origam-tooltip
                text="Tooltip text"
                location="right"
                :offset="10"
                open-on-hover
        >
            <template #activator="{ props: a }">
                <origam-btn
                        v-bind="a"
                        text="Hover me"
                />
            </template>
        </origam-tooltip>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Scoped `#activator` slot, `Design` Variant of the Histoire `OrigamTooltip` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
