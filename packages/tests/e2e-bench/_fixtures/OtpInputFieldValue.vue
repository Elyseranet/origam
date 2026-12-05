<template>
    <div>
        <origam-otp-input-field
                v-model="model"
                v-bind="$attrs"
        />
        <div data-cy="otp-value">value = {{ model }}</div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * `OrigamOtpInputField` bound to a model of its own, with the
     * `<div>value = {{ model }}</div>` the Histoire `Events - update:modelValue`,
     * `Events - finish` and `Default` Variants print under it (#1727, G3): the
     * model is read back from the DOM, which a JSON scene cannot wire. The scene's
     * attributes fall through onto the field.
     ********************************************************/
    import { ref } from 'vue'

    defineOptions({ inheritAttrs: false })

    defineSlots<Record<string, never>>()

    const model = ref<string | null>(null)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
