<template>
    <div ref="hostRef"/>
</template>

<script setup lang="ts">
    import { createApp, h, onBeforeUnmount, onMounted, ref } from 'vue'
    import type { App } from 'vue'
    import { createOrigam } from 'origam'
    import { OrigamField } from 'origam/components'
    import { origamTheme } from 'origam/themes'
    import type { IOrigamTheme } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1011 — a theme that redefines a DS preset through `variants`. The
     * registry is merged once, by `createOrigam()`, and the bench's own call
     * registers only `origamTheme`: this fixture mounts its own app.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const hostRef = ref<HTMLElement>()
    let app: App | undefined

    onMounted(() => {
        const theme = { variants: { 'origam-field': { filled: { bgColor: 'rgb(0, 128, 0)' } } } } as unknown as IOrigamTheme

        app = createApp({ render: () => h(OrigamField, { label: 'Themed', variant: 'filled', id: 'themed' }) })
        app.use(createOrigam({ themes: [...origamTheme, theme] })).mount(hostRef.value!)
    })

    onBeforeUnmount(() => app?.unmount())

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
