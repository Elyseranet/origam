<template>
    <origam-app-bar title="T"/>
    <origam-toolbar title="T"/>
</template>

<script setup lang="ts">
    /* Bench test component — #2064: an app bar with no layout above it */
    import { provide } from 'vue'
    import { ORIGAM_LAYOUT_KEY } from 'origam/consts'

    defineSlots<Record<string, never>>()

    // the bench always mounts <origam-app>: hide its layout from the two bars
    provide(ORIGAM_LAYOUT_KEY, undefined as never)

    defineExpose({})
</script>
