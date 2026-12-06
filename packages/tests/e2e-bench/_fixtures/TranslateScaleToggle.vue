
<template>
    <div class="story-shell">
        <button
                class="story-toggle"
                data-cy="toggle-design"
                @click="shown = !shown"
        >Toggle</button>
        <origam-translate-scale
                name="origam-transition--transform-scale"
                :origin="origin || undefined"
                :target="useTarget ? ([targetX, targetY] as [number, number]) : undefined"
        >
            <div
                    v-if="shown"
                    class="story-target"
                    data-cy="target-design"
            >Animate me</div>
        </origam-translate-scale>
    </div>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The `Design` Variant of the Histoire `OrigamTranslateScale` story: a toggle
     * button and a `v-if`-ed target inside the transition. `origin`, `useTarget`
     * (switches the CSS-only path to WAAPI), `targetX` and `targetY` are the story's
     * HstText / HstCheckbox / HstNumber controls. The `target` prop is a tuple built
     * here, hence the fixture.
     ********************************************************/
    defineProps<{
        origin?: string
        useTarget?: boolean
        targetX?: number
        targetY?: number
    }>()

    defineSlots<Record<string, never>>()

    const shown = ref(false)

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
