<template>
    <origam-breadcrumb>
        <ol class="origam-breadcrumb__items">
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item title="With custom append" href="/">
                    <template #append>
                        <origam-icon :icon="openInNewIcon"/>
                    </template>
                </origam-breadcrumb-item>
            </li>
        </ol>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Append" (#1727, lot L4)
     *
     * @description
     * Ported from variant #8 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const openInNewIcon = MDI_ICONS.OPEN_IN_NEW

    defineExpose({})
</script>
