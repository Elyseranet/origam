<template>
    <origam-icon
            icon="mdi:mdi-close"
            aria-label="Close"
            @click="clicks++"
    />
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Events - click` Variant of the Histoire Icon story. The icon decides it is
     * "clickable" from an `onClick` listener in its attrs, which a JSON scene cannot
     * carry (a function) and which the bench emit log does not attach (OrigamIcon
     * declares no `click` emit) — hence a test component with a real `@click`.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const clicks = ref(0)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({ clicks })
</script>
