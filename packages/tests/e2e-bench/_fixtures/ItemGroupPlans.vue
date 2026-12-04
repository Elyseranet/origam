
<template>
    <div class="ig-row">
        <origam-item-group
                v-model="model"
                :multiple="multiple"
                :mandatory="mandatory"
                :selected-class="selectedClass || undefined"
        >
            <origam-item-group-item
                    v-for="opt in PLANS"
                    :key="opt.value"
                    :value="opt.value"
            >
                <template #default="{ isSelected, toggle, disabled: itemDisabled }">
                    <origam-card
                            border
                            rounded="default"
                            :class="['ig-card', { 'ig-card--active': isSelected, 'ig-card--disabled': itemDisabled }]"
                            @click="!itemDisabled && toggle()"
                    >
                        <div class="ig-card__title">{{ opt.label }}</div>
                        <div class="ig-card__desc">{{ opt.desc }}</div>
                    </origam-card>
                </template>
            </origam-item-group-item>
        </origam-item-group>
        <div class="ig-status">selected = <strong>{{ JSON.stringify(model) }}</strong></div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Functional` / `Default` Variants of the Histoire `OrigamItemGroup`
     * story: `<origam-item-group-item>` hands `{ isSelected, toggle, disabled }`
     * to a scoped slot, which cannot travel in a JSON scene. The `multiple`,
     * `mandatory` and `selectedClass` props are the story's HstCheckbox / HstText
     * controls; `model` starts at `'m'` (Medium pre-selected), as in the story.
     ********************************************************/
    defineProps<{
        multiple?: boolean
        mandatory?: boolean
        selectedClass?: string
    }>()

    defineSlots<Record<string, never>>()

    const PLANS = [
        { value: 's', label: 'Small', desc: '~ 20 GB · 1 vCPU' },
        { value: 'm', label: 'Medium', desc: '~ 80 GB · 2 vCPU' },
        { value: 'l', label: 'Large', desc: '~ 320 GB · 4 vCPU' }
    ]

    const model = ref<unknown>('m')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
