<template>
    <origam-field>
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
     * `OrigamField` with the native `<input>` the Histoire `OrigamField` story
     * puts in its scoped `#default` slot (`{ id, onFocus, onBlur }`). That slot
     * receives the field's own id and handlers, so a JSON scene cannot express
     * it (#1727, G3). Every attribute of the scene falls through onto the field.
     ********************************************************/
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
