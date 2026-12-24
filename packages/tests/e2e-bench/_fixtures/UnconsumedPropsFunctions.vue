<template>
    <origam-chip-group
            model-value="2"
            :value-comparator="compare"
    >
        <origam-chip
                v-for="value in [1, 2, 3]"
                :key="value"
                :value="value"
                :text="`Chip ${value}`"
        />
    </origam-chip-group>
</template>

<script setup lang="ts">
    /*********************************************************
     * #752 — a prop that only takes a function.
     ********************************************************/
    const compare = (a: unknown, b: unknown) => String(a) === String(b)
</script>
