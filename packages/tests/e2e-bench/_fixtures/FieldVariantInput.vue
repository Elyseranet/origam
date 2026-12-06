<template>
    <origam-field>
        <template #default="{ id, onFocus, onBlur }">
            <input
                    :id="id"
                    class="origam-field__input"
                    data-cy="field-variant-input"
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
     * `OrigamField` with the native `<input data-cy="field-variant-input">` of the Histoire
     * `Prop — variant` Variant (#1727, G3): the scoped `#default` slot receives the field's own
     * id and handlers, which a JSON scene cannot express. Scene attributes fall through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
