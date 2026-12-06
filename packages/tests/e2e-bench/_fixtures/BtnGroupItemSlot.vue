<template>
    <origam-btn-group :items="ACTIONS">
        <template #item="{ item, index }">
            <origam-btn
                    v-bind="item"
                    :data-cy="`btn-group-item-slot-${index}`"
                    :append-icon="MDI_ICONS.CHEVRON_RIGHT"
            />
        </template>
    </origam-btn-group>
</template>

<script setup lang="ts">
    import { MDI_ICONS } from '../../../ds/src/enums/Commons/mdi.enum'

    /*********************************************************
     * Global
     *
     * @description
     * `Slots - Item` of the Histoire story `OrigamBtnGroup`: the `#item` slot
     * receives `{ item, index }` and cannot travel in a JSON scene (#1727, G3).
     * Same `items`, same chevron, same per-index `data-cy`.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const ACTIONS = [{ text: 'Save' }, { text: 'Edit' }, { text: 'Delete' }]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
