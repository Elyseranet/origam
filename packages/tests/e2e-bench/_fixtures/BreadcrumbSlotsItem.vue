<template>
    <origam-breadcrumb :items="items">
        <template #item="{ item, index }">
            <origam-breadcrumb-item
                    v-bind="item"
                    :prepend-icon="index === 0 ? homeIcon : undefined"
            />
        </template>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Item" (#1727, lot L4)
     *
     * @description
     * Ported from variant #3 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'
    import type { TBreadcrumbItem } from 'origam/types'

    defineSlots<Record<string, never>>()

    const homeIcon = MDI_ICONS.HOME

    const items: Array<TBreadcrumbItem> = [
            { title: 'Home',    href: '/'        },
            { title: 'Section', href: '/section' },
            { title: 'Current'                   },
        ]

    defineExpose({})
</script>
