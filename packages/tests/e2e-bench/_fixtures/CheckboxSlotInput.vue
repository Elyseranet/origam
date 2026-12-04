<template>
    <div>
        <origam-checkbox
                v-model="model"
                label="Custom input"
        >
            <template #input="{ props: inputProps, icon, model: value }">
                <div
                        v-bind="inputProps"
                        style="width: 24px; height: 24px; border: 2px solid var(--origam-color__action--primary---bg); border-radius: 4px; display: flex; align-items: center; justify-content: center; cursor: pointer;"
                >
                    <origam-icon
                            v-if="icon"
                            :icon="icon"
                    />
                    <span
                            v-else-if="value"
                            style="font-size: 12px; color: var(--origam-color__action--primary---bg);"
                    >✓</span>
                </div>
            </template>
        </origam-checkbox>
        <div>value = {{ model }}</div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Slots - Input` Variant of `OrigamCheckbox` (#1727, G3): the
     * scoped `#input` slot `{ props, icon, model }` replaces the native input
     * with a `<div v-bind="props">`, which a JSON scene cannot express.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const model = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
