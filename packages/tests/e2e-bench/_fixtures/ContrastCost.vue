<template>
    <origam-card bg-color="surface">
        <origam-card v-for="(bg, i) in cards" :key="i" :bg-color="bg" :title="`c${i}`" text="Texte" />
    </origam-card>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — v-contrast cost (#1638)
     *
     * @description
     * `count` cards inside a root card, cycling through light, dark, opaque and
     * translucent fills. A JSON scene cannot carry 1 000 instances: the scene
     * travels in the URL and Node refuses a request line past 16 KB.
     ********************************************************/
    const props = withDefaults(defineProps<{ count?: number }>(), { count: 1000 })
    const BGS = ['primary', 'warning', 'success', 'danger', 'surface', '#ffe27a', 'rgba(20, 20, 120, 0.6)', 'neutral']
    const cards = Array.from({ length: props.count }, (_, i) => BGS[i % BGS.length])
</script>
