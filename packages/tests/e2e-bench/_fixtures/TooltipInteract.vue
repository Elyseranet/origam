<template>
    <div class="tooltip-story-host">
        <origam-tooltip
                text="Tooltip text"
                location="right"
                open-on-hover
                :open-on-click="false"
                :offset="10"
        >
            <template #activator="{ props: a }">
                <origam-btn
                        v-bind="a"
                        text="Interact with me"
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
     * Scoped `#activator` slot. `Default` Variant of the Histoire `OrigamTooltip` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
