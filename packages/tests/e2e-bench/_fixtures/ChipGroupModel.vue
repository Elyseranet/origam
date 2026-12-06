<template>
    <div>
        <origam-chip-group
                v-bind="$attrs"
                v-model="model"
        >
            <origam-chip
                    :value="1"
                    link
                    text="Alpha"
            />
            <origam-chip
                    :value="2"
                    link
                    text="Beta"
            />
            <origam-chip
                    :value="3"
                    link
                    text="Gamma"
            />
        </origam-chip-group>
        <span class="story-status">selected = <strong>{{ JSON.stringify(model) }}</strong></span>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5 — the `Functional` / `Default` Variants of `OrigamChipGroup.story.vue`:
     * the group is bound with a story-local `v-model` and its value is printed in
     * `.story-status`. A scene cannot hold that state, so the fixture does; the
     * scene passes the group's props (multiple, mandatory, filter…) and they are
     * forwarded to it.
     ********************************************************/
    defineOptions({ inheritAttrs: false })

    const model = ref<number | Array<number> | undefined>(undefined)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style scoped>
    .story-status {
        font: 0.875rem/1.4 system-ui, sans-serif;
    }
</style>
