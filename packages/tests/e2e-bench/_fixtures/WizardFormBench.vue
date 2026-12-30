<template>
    <div style="inline-size: 480px">
        <origam-wizard-form
                v-bind="$attrs"
                v-model="values"
                v-model:step="activeStep"
                :items="items"
                @update:step="logEvent('update:step', $event)"
                @update:model-value="logEvent('update:modelValue', $event)"
                @submit="logEvent('submit', $event)"
        >
            <template #step-0="{ values: current, update }">
                <origam-text-field
                        name="name"
                        label="Name"
                        data-cy="field-name"
                        :rules="[required]"
                        :model-value="current.name"
                        @update:model-value="update({ name: $event })"
                />
                <origam-text-field
                        name="email"
                        label="Email"
                        data-cy="field-email"
                        :rules="[required]"
                        :model-value="current.email"
                        @update:model-value="update({ email: $event })"
                />
            </template>
            <template #step-1="{ values: current, update }">
                <origam-text-field
                        name="company"
                        label="Company"
                        data-cy="field-company"
                        :rules="[available]"
                        :model-value="current.company"
                        @update:model-value="update({ company: $event })"
                />
            </template>
            <template #step-2="{ values: current }">
                <p data-cy="summary">{{ current.name }} / {{ current.company }}</p>
            </template>
        </origam-wizard-form>
        <ol data-cy="fixture-events"><li v-for="(event, index) in events" :key="index" :data-payload="event.payload">{{ event.name }}</li></ol>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — OrigamWizardForm (#1712)
     *
     * @description
     * Slots are scoped and the rules are functions, so the wizard cannot travel
     * in a JSON scene. `$attrs` go to the wizard: `setProps` drives its props.
     ********************************************************/
    import { ref } from 'vue'

    defineOptions({ inheritAttrs: false })
    defineSlots<Record<string, never>>()
    const props = defineProps<{ step?: number, syncRules?: boolean }>()

    const items = [{ title: 'Account' }, { title: 'Company' }, { title: 'Summary' }]
    const values = ref<Record<string, any>>({})
    const activeStep = ref(props.step ?? 0)

    const required = (value: string) => !!value || 'Required'
    const check = (value: string) => value && value !== 'taken' ? true : 'Already taken'
    const available = (value: string) => props.syncRules
        ? check(value)
        : new Promise<boolean | string>(resolve => setTimeout(() => resolve(check(value)), 300))

    const events = ref<{ name: string, payload: string }[]>([])
    const logEvent = (name: string, payload?: unknown) => {
        events.value.unshift({ name, payload: JSON.stringify(payload) })
    }

    defineExpose({})
</script>
