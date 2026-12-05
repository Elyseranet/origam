<template>
    <origam-component-icon
            v-if="kind === 'default'"
            :icon="StarSvgComponent"
            tag="div"
            size="default"
    />
    <div
            v-else-if="kind === 'size'"
            style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;"
    >
        <origam-component-icon :icon="StarSvgComponent" />
        <origam-component-icon
                :icon="StarSvgComponent"
                size="x-small"
        />
        <origam-component-icon
                :icon="StarSvgComponent"
                size="small"
        />
        <origam-component-icon
                :icon="StarSvgComponent"
                size="default"
        />
        <origam-component-icon
                :icon="StarSvgComponent"
                size="large"
        />
        <origam-component-icon
                :icon="StarSvgComponent"
                size="x-large"
        />
    </div>
    <div
            v-else-if="kind === 'numeric'"
            style="display: flex; gap: 16px; align-items: center; flex-wrap: wrap;"
    >
        <origam-component-icon
                v-for="px in [16, 24, 36, 48]"
                :key="px"
                :icon="StarSvgComponent"
                :size="px"
        />
    </div>
    <origam-component-icon v-else>
        <svg
                viewBox="0 0 24 24"
                style="width:1em;height:1em;fill:currentColor;"
                aria-hidden="true"
        >
            <path d="M20 12l-1.41-1.41L13 16.17V4h-2v12.17l-5.58-5.59L4 12l8 8 8-8z" />
        </svg>
    </origam-component-icon>
</template>

<script setup lang="ts">
    import { defineComponent, h } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * The four Histoire ComponentIcon Variants the icons spec reads (`Default`,
     * `Prop — size`, `Prop — size (numeric override)`, `Slots - Default`): the
     * `icon` prop is a Vue component and the slot holds an inline `<svg>` (not in
     * the bench's native vocabulary), so none of them can travel in a JSON scene
     * (G3/G4). `kind` picks the Variant.
     ********************************************************/
    withDefaults(defineProps<{ kind?: 'default' | 'size' | 'numeric' | 'slot' }>(), {
        kind: 'default'
    })

    defineSlots<Record<string, never>>()

    const StarSvgComponent = defineComponent({
        name: 'StarSvgComponent',
        setup () {
            return () => h('svg', {
                viewBox: '0 0 24 24',
                style: 'width:1em;height:1em;fill:currentColor;',
                'aria-hidden': 'true'
            }, [
                h('path', {
                    d: 'M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z'
                })
            ])
        }
    })

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
