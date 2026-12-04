<template>
    <origam-selection-control-group
            v-model="model"
            type="checkbox"
            :true-icon="MDI_ICONS.CHECKBOX_MARKED_OUTLINE"
            :false-icon="MDI_ICONS.CHECKBOX_BLANK_OUTLINE"
            :items="items"
    >
        <template #item="{ item, index }">
            <div style="display: flex; align-items: center; gap: 8px; padding: 4px 0;">
                <origam-selection-control :value="item.value" />
                <span style="font-weight: 600;">{{ index + 1 }}. {{ item.label }}</span>
            </div>
        </template>
    </origam-selection-control-group>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Slots - Item` Variant of `OrigamSelectionControlGroup`
     * (#1727, G3): the scoped `#item` slot `{ item, index }` renders each entry
     * as an `OrigamSelectionControl` prefixed with its 1-based index.
     ********************************************************/
    import { ref } from 'vue'
    import { MDI_ICONS } from '../../../ds/src/enums/Commons/mdi.enum'

    defineSlots<Record<string, never>>()

    const items = [
        { value: 'alpha', label: 'Alpha' },
        { value: 'beta', label: 'Beta' },
        { value: 'gamma', label: 'Gamma' }
    ]
    const model = ref<string[]>([])

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
