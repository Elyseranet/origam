<template>
    <origam-form
            data-cy="form-slot-actions"
            @submit.prevent
            @reset="() => undefined"
    >
        <origam-text-field
                v-model="name"
                label="Name"
                data-cy="form-slot-actions-field"
        />
        <template #actions="{ submit, reset }">
            <origam-btn
                    text="Submit"
                    color="primary"
                    data-cy="form-slot-actions-submit"
                    @click="submit"
            />
            <origam-btn
                    text="Reset"
                    variant="outlined"
                    data-cy="form-slot-actions-reset"
                    @click="reset"
            />
        </template>
    </origam-form>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Slots - Actions` Variant of `OrigamForm` (#1727, G3): the `#actions`
     * slot receives `{ submit, reset }` from the form, which a JSON scene cannot wire.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const name = ref('')

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
