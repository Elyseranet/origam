<template>
    <div>
        <component
                :is="resolveComponent(is)"
                v-model="model"
                v-bind="$attrs"
        >
            <template
                    v-for="name in forwardedSlots"
                    #[name]="scope"
            >
                <slot
                        :name="name"
                        v-bind="scope ?? {}"
                />
            </template>
        </component>
        <div :data-cy="statusCy">value = {{ model }}</div>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * The Histoire pattern `<origam-x v-model="m" …/><div>value = {{ m }}</div>`
     * (#1727, G3): a local model behind the component named by `is`, echoed in a
     * `value = …` line. The scene's other attributes fall through onto the
     * component, its slots are forwarded. `initial` seeds the model.
     ********************************************************/
    import { computed, ref, resolveComponent, useSlots } from 'vue'

    defineOptions({ inheritAttrs: false })

    const props = withDefaults(defineProps<{ is: string, initial?: unknown, statusCy?: string }>(), { initial: false, statusCy: undefined })
    defineSlots<Record<string, never>>()

    const slots = useSlots()
    const model = ref<unknown>(props.initial)
    const forwardedSlots = computed(() => Object.keys(slots))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
