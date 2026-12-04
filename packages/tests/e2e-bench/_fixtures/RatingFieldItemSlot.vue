<template>
    <div style="padding: 24px; display: flex; gap: 4px; align-items: center;">
        <origam-rating-field-item
                v-for="star in 5"
                :key="star"
                :value="star"
                name="rating-slot-demo"
                :is-filled="star <= slotValue"
                color="warning"
        >
            <template #item="{ props: itemProps, value }">
                <origam-btn
                        v-bind="itemProps"
                        :aria-label="`${value}`"
                        @click="slotValue = value"
                />
            </template>
        </origam-rating-field-item>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * Five `OrigamRatingFieldItem` with the scoped `#item="{ props, value }"`
     * slot of the Histoire `Slots - Item` Variant (#1727, G3).
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const slotValue = ref(3)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
