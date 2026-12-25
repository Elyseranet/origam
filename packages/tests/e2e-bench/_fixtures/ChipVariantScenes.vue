<template>
    <origam-chip
            data-cy="bare"
            text="Statut"
            color="success"
    />
    <origam-chip
            v-for="variant in Object.values(CHIP_VARIANT)"
            :key="variant"
            :data-cy="variant"
            :variant="variant"
            text="Statut"
            color="success"
    />
    <origam-chip
            data-cy="override"
            variant="status"
            text="Statut"
            text-transform="lowercase"
            bg-color="rgb(255, 0, 0)"
    />
    <origam-chip-group :model-value="0">
        <origam-chip
                data-cy="selected"
                variant="tonal"
                text="Statut"
        />
    </origam-chip-group>
</template>

<script setup lang="ts">
    import { CHIP_VARIANT } from '../../../ds/src/enums/Chip/chip.enum'
</script>
