<template>
    <origam-field
            label="Inner slots"
            variant="outlined"
            data-cy="field-slot-inner"
    >
        <template #prependInner>
            <origam-icon
                    :icon="MDI_ICONS.MAGNIFY"
                    size="small"
            />
        </template>
        <template #appendInner>
            <origam-icon
                    :icon="MDI_ICONS.INFORMATION_OUTLINE"
                    size="small"
            />
        </template>
        <template #default="{ id, onFocus, onBlur }">
            <input
                    :id="id"
                    class="origam-field__input"
                    @focus="onFocus"
                    @blur="onBlur"
            />
        </template>
    </origam-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Slot — prependInner / appendInner` Variant of `OrigamField` (#1727, G3):
     * two named slots next to the scoped `#default` slot that receives the field's id and
     * handlers — together beyond a JSON scene.
     ********************************************************/
    import { MDI_ICONS } from '../../../ds/src/enums/Commons/mdi.enum'

    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
