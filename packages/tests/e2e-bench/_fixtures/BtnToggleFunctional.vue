<template>
    <div>
        <origam-btn-toggle
                v-model="selected"
                v-bind="$attrs"
        >
            <origam-btn :value="1" text="One"/>
            <origam-btn :value="2" text="Two"/>
            <origam-btn :value="3" text="Three"/>
        </origam-btn-toggle>
        <div class="story-status">selected = <strong>{{ JSON.stringify(selected) }}</strong></div>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `Functional` of the Histoire story `OrigamBtnToggle`: the `v-model` is
     * owned by the story (`functionalValue`, starts at `1`) and echoed in a
     * `.story-status strong`, which is what the spec reads. A scene cannot own
     * a v-model, so this fixture does (#1727, G3). `multiple` / `mandatory` /
     * `disabled` / `max` / `selectedClass` are passed as the story's controls
     * were: through the scene's props, forwarded to the toggle.
     ********************************************************/
    defineOptions({ inheritAttrs: false })
    defineSlots<Record<string, never>>()

    const selected = ref<unknown>(1)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
