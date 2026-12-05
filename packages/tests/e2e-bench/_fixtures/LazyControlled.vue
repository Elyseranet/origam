<template>
    <div style="display: flex; flex-direction: column; gap: 16px; align-items: flex-start;">
        <origam-lazy
                :model-value="visible"
                height="80"
        >
            <div style="padding: 16px; border-radius: 4px;">
                Content is visible: {{ visible }}
            </div>
        </origam-lazy>
        <origam-btn
                text="Toggle"
                @click="visible = !visible"
        />
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Prop — modelValue (controlled)` Variant of the Histoire Lazy story: the
     * parent owns `modelValue` and a real Btn toggles it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const visible = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
