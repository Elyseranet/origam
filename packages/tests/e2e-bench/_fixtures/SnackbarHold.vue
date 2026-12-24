<template>
    <div style="padding: 16px; display: flex; gap: 12px;">
        <origam-btn data-cy="hold-single" text="Single" @click="isOpen = true"/>
        <origam-btn data-cy="hold-group" text="Stack" @click="handleStack"/>
        <origam-snackbar v-model="isOpen" text="Item deleted." :timeout="duration">
            <template #action>
                <origam-btn data-cy="hold-undo" text="Undo" @click="isOpen = false"/>
            </template>
        </origam-snackbar>
        <origam-snackbar-group id="hold" location="top-right" :default-duration="duration"/>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — #2057, countdown hold and focus return
     *
     * @description
     * A slot and `notify()` cannot travel in a JSON scene.
     ********************************************************/
    import { ref } from 'vue'
    import { useSnackbarGroup } from 'origam/composables'

    defineProps<{ duration: number }>()

    defineSlots<Record<string, never>>()

    const isOpen = ref(false)

    const handleStack = () => {
        const { notify } = useSnackbarGroup({ id: 'hold' })

        notify({ message: 'First' })
        notify({ message: 'Second' })
    }

    defineExpose({})
</script>
