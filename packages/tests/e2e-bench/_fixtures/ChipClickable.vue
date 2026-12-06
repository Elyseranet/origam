<template>
    <origam-chip
            v-bind="$attrs"
            @click="onClick"
            @click:close="onClick"
    />
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5b — the `Default` Variant of `OrigamChip.story.vue` binds a
     * `@click` listener (`logEvent`). That listener is what makes a chip a
     * real `<button>` (#530, `isButtonSafe`), and the bench scene only carries
     * props, so the fixture supplies it. The scene's props are forwarded.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    const onClick = (): void => undefined

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
