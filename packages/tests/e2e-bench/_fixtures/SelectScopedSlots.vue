<template>
    <origam-select
            v-model="model"
            :items="items"
            multiple
            :chips="kind === 'chip'"
            :label="kind === 'chip' ? 'Chip slot' : 'Selection slot'"
    >
        <template
                v-if="kind === 'chip'"
                #chip="{ item }"
        >
            <origam-chip
                    :text="String(item.title ?? item.value ?? item)"
                    color="primary"
                    data-cy="select-slot-chip-item"
            />
        </template>
        <template
                v-else
                #selection="{ item }"
        >
            <origam-chip
                    :text="String(item.title ?? item.value ?? item)"
                    size="small"
                    data-cy="select-slot-selection-chip"
            />
        </template>
    </origam-select>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The scoped-slot Variants of `OrigamSelect` (#1727, G3): `Slots - Chip`
     * (`#chip="{ item }"`, `chips` on) and `Slots - Selection` (`#selection="{ item }"`),
     * both `multiple` over the story's string items. `kind` picks one; the scene's
     * attributes (`data-cy`) fall through onto the `OrigamSelect`.
     ********************************************************/
    import { ref } from 'vue'

    defineProps<{ kind: 'chip' | 'selection' }>()
    defineSlots<Record<string, never>>()

    const items = ['France', 'Germany', 'Spain', 'Italy', 'Portugal']
    const model = ref<string[]>([])

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
