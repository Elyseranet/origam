<template>
    <origam-radio
            v-if="kind === 'radio-label'"
            v-model="model"
            value="custom"
    >
        <template #label="{ props: labelProps }">
            <label
                    :for="labelProps.id"
                    style="font-style: italic; color: var(--origam-color__action--primary---bg);"
            >Custom label slot</label>
        </template>
    </origam-radio>
    <origam-radio
            v-else-if="kind === 'radio-message'"
            v-model="model"
            value="custom"
            label="With message"
            :error="true"
            :error-messages="['Error']"
    >
        <template #message="{ message }">
            <span style="font-style: italic;">{{ message }}</span>
        </template>
    </origam-radio>
    <origam-radio-group
            v-else-if="kind === 'group-label'"
            v-model="model"
            :items="items"
            required
    >
        <template #label="{ label, required }">
            <strong>Custom label</strong>
            <span
                    v-if="required"
                    style="color: var(--origam-color__feedback--danger---bg);"
            > *</span>
            <small style="display: block; color: var(--origam-color__text---secondary);">{{ label }}</small>
        </template>
    </origam-radio-group>
    <origam-radio-group
            v-else
            v-model="model"
            label="Custom-rendered options"
            :items="items"
    >
        <template #item="{ id }">
            <origam-radio
                    v-for="item in slotItems"
                    :key="item.value"
                    v-model="model"
                    :value="item.value"
                    :label="item.label"
                    :aria-describedby="id"
            />
        </template>
    </origam-radio-group>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The scoped-slot Variants of `OrigamRadio` / `OrigamRadioGroup` the Histoire
     * stories wrote as `<template #label="{ props }">` etc. (#1727, G3), which a
     * JSON scene cannot express. `kind` picks one: `radio-label` (`#label` with
     * `props.id`), `radio-message` (`#message` with `message`), `group-label`
     * (`#label` with `label` / `required`), `group-item` (`#item` with `id`).
     ********************************************************/
    import { ref } from 'vue'

    defineProps<{ kind: 'radio-label' | 'radio-message' | 'group-label' | 'group-item' }>()
    defineSlots<Record<string, never>>()

    const items = [
        { value: 'alpha', label: 'Alpha' },
        { value: 'bravo', label: 'Bravo' },
        { value: 'charlie', label: 'Charlie' }
    ]
    const slotItems = [
        { value: 'alpha', label: 'Alpha (slot)' },
        { value: 'bravo', label: 'Bravo (slot)' },
        { value: 'charlie', label: 'Charlie (slot)' }
    ]
    const model = ref()

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
