<template>
    <origam-form
            data-cy="form-emit-submit"
            @submit.prevent="count++"
    >
        <origam-text-field
                v-model="name"
                label="Name"
                data-cy="form-emit-submit-field"
        />
        <origam-btn
                type="submit"
                text="Submit"
                color="primary"
                data-cy="form-emit-submit-btn"
        />
        <p data-cy="form-emit-submit-count">submit count = {{ count }}</p>
    </origam-form>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire `Events - submit` Variant of `OrigamForm` (#1727, G3): the story listens
     * with `@submit.prevent`. The `.prevent` is load-bearing — without it the native form
     * submission reloads the page — and a scene listener cannot carry it, so the handler lives
     * here and the emit is read back from a counter instead of the bench's event log.
     ********************************************************/
    import { ref } from 'vue'

    defineSlots<Record<string, never>>()

    const name = ref('')
    const count = ref(0)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
