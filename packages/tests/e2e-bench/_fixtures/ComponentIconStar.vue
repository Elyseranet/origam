<template>
    <origam-component-icon
            v-bind="$attrs"
            :icon="StarSvgComponent"
    />
</template>

<script setup lang="ts">
    import { defineComponent, h } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * `icon` takes a Vue component, which a JSON scene cannot carry. Same
     * `StarSvgComponent` as the `Design` Variant of the Histoire
     * `OrigamComponentIcon` story; scene props are forwarded to the icon.
     ********************************************************/
    defineOptions({ inheritAttrs: false })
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
