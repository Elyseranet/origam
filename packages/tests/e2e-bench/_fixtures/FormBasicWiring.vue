<template>
    <origam-form
            data-cy="form-basic"
            @submit.prevent="handleSubmit"
    >
        <origam-text-field
                v-model="name"
                label="Name"
                :rules="[v => !!v || 'Name is required']"
                data-cy="form-basic-name"
        />
        <origam-number-field
                v-model="age"
                label="Age"
                :min="0"
                :max="150"
                data-cy="form-basic-age"
        />
        <origam-btn
                type="submit"
                text="Submit"
                color="primary"
                data-cy="form-basic-submit"
        />
        <p data-cy="form-basic-submit-status">submitted = {{ submitted }}</p>
    </origam-form>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Prop — basic wiring (TextField + NumberField)` Variant of `OrigamForm`
     * (#1727, G3): a `@submit` handler that flips a status line, and a `rules` function on the
     * name field — neither can be written in a JSON scene.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const name = ref('')
    const age = ref<number | null>(null)
    const submitted = ref(false)
    const handleSubmit = () => { submitted.value = true }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
