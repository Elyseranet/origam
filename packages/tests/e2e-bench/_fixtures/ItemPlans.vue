<template>
    <div style="padding: 24px;">
        <origam-item-group v-model="model">
            <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                <origam-item-group-item
                        v-for="opt in PLANS"
                        :key="opt.value"
                        :value="opt.value"
                        tag="div"
                >
                    <template #default="{ isSelected, toggle }">
                        <button
                                :aria-pressed="isSelected"
                                @click="toggle"
                        >
                            <div>{{ opt.title }}</div>
                            <div>{{ opt.price }}</div>
                            <div>{{ opt.hint }}</div>
                        </button>
                    </template>
                </origam-item-group-item>
            </div>
        </origam-item-group>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Functional` Variant of the Histoire `OrigamItem` story: `button` cards inside the
     * slot-scoped `{ isSelected, toggle }` of `OrigamItemGroupItem`.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const PLANS = [
        { value: 'starter', title: 'Starter', price: '$0 /mo', hint: 'Up to 3 projects' },
        { value: 'pro', title: 'Pro', price: '$24 /mo', hint: 'Unlimited projects' },
        { value: 'team', title: 'Team', price: '$96 /mo', hint: 'Multi-seat + SSO' }
    ]
    const model = ref<unknown>(undefined)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
