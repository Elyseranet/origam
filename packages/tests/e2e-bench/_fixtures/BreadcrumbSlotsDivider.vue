<template>
    <origam-breadcrumb :items="items">
        <template #divider>
            <origam-icon :icon="chevronDoubleRightIcon"/>
        </template>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Divider" (#1727, lot L4)
     *
     * @description
     * Ported from variant #4 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'
    import type { TBreadcrumbItem } from 'origam/types'

    defineSlots<Record<string, never>>()

    const chevronDoubleRightIcon = MDI_ICONS.CHEVRON_DOUBLE_RIGHT

    const items: Array<TBreadcrumbItem> = [
            { title: 'Home',    href: '/'        },
            { title: 'Section', href: '/section' },
            { title: 'Current'                   },
        ]

    defineExpose({})
</script>
