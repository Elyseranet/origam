<template>
    <origam-chip-group
            v-if="variant === 'chip-group'"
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
    <origam-otp-input-field
            v-else
            validation-value="ok"
            :length="2"
            :rules="rules"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * #752 — props that only take a function.
     ********************************************************/
    defineProps<{ variant: 'chip-group' | 'otp' }>()

    const compare = (a: unknown, b: unknown) => String(a) === String(b)
    const rules = [(value: unknown) => value === 'ok' || 'validation-value ignored']
</script>
