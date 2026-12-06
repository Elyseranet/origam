<template>
    <origam-rating-field
            :model-value="3"
            color="primary"
            :length="5"
            label="Rating"
            @update:model-value="refuse"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The REFUSING parent of the Histoire `Default` Variant (#1727, G3): the
     * model is pinned to 3 and `update:modelValue` is not applied back (the story
     * only logged it — here a no-op listener, because `useVModel` treats a prop
     * WITHOUT an `onUpdate:` listener as uncontrolled). The bench host writes `update:*` back into a scene prop
     * that is set — i.e. it plays an ACCEPTING parent — so a refusing one has to
     * be a component of its own.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const refuse = () => undefined

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
