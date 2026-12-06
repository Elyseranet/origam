<template>
    <div>
        <origam-lazy
                :model-value="visible"
                height="120"
        >
            <div style="padding: 16px; border-radius: 4px; border: 2px dashed #e0e0e0;">
                Custom slot content revealed!
            </div>
        </origam-lazy>
        <origam-btn
                style="margin-top: 8px;"
                text="Reveal"
                @click="visible = true"
        />
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Slot — default` Variant of the Histoire Lazy story: the parent owns
     * `modelValue` and a real Btn reveals the slot.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const visible = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
