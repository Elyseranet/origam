<template>
    <origam-input v-bind="$attrs">
        <template #default="{ id, isDisabled, isReadonly }">
            <input
                    :id="id"
                    :disabled="isDisabled"
                    :readonly="isReadonly"
                    placeholder="Type here…"
                    style="border: none; outline: none; background: transparent; width: 100%;"
            >
        </template>
    </origam-input>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The `#default` slot receives `{ id, isDisabled, isReadonly }`. Scene props are forwarded to
     * `origam-input` (the `Design` and `Prop — color` Variants of the Histoire story).
     ********************************************************/
    defineOptions({ inheritAttrs: false })
    defineSlots<Record<string, never>>()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
