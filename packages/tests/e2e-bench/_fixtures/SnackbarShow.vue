<template>
    <div style="padding: 16px; position: relative; min-height: 120px;">
        <origam-btn
                text="Show"
                @click="open = true"
        />
        <origam-snackbar
                v-model="open"
                color="white"
                bg-color="primary"
                :timeout="-1"
                text="Snackbar message"
        />
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * A button that opens the snackbar: a click handler writing a local ref, which a JSON scene
     * cannot express. `Design` Variant of the Histoire `OrigamSnackbar` story.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const open = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
