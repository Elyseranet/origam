<template>
    <origam-field v-bind="$attrs">
        <template #default="{ id, onFocus, onBlur }">
            <input
                    :id="id"
                    class="origam-field__input"
                    @focus="onFocus"
                    @blur="onBlur"
            >
        </template>
    </origam-field>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `#default` slot receives `{ id, onFocus, onBlur }` for the native input. Scene props
     * are forwarded to `origam-field` (the `Design` and `Prop — color` Variants of the Histoire story).
     ********************************************************/
    defineOptions({ inheritAttrs: false })
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
