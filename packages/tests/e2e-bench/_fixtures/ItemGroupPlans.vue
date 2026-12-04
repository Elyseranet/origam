<template>
    <div class="ig-row">
        <origam-item-group v-model="model">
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
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `OrigamItemGroupItem`'s `#default` slot receives `{ isSelected, toggle, disabled }`.
     * `Functional` Variant of the Histoire `OrigamItemGroup` story (the `OrigamItem` story renders
     * the same group with `button` cards).
     ********************************************************/
    defineSlots<Record<string, never>>()

    const PLANS = [
        { value: 's', label: 'Small', desc: '~ 20 GB · 1 vCPU' },
        { value: 'm', label: 'Medium', desc: '~ 80 GB · 2 vCPU' },
        { value: 'l', label: 'Large', desc: '~ 320 GB · 4 vCPU' }
    ]
    const model = ref<unknown>(undefined)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
