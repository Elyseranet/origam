<template>
    <origam-field data-cy="field-functional">
        <template #default="{ id, onFocus, onBlur, 'aria-required': ariaRequired }">
            <input
                    :id="id"
                    class="origam-field__input"
                    value="Some value"
                    :aria-required="ariaRequired"
                    data-cy="field-functional-input"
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
     * `OrigamField` with the native `<input>` of the Histoire `Functional` Variant (#1727, G3):
     * the scoped `#default` slot forwards the field's `aria-required` onto the input — the very
     * contract of #422 — which a JSON scene cannot express. Scene attributes (`required`, …)
     * fall through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
