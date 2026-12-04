<template>
    <origam-breadcrumb>
        <ol class="origam-breadcrumb__items">
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item title="With custom prepend" href="/">
                    <template #prepend>
                        <origam-icon :icon="homeIcon"/>
                    </template>
                </origam-breadcrumb-item>
            </li>
        </ol>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Prepend" (#1727, lot L4)
     *
     * @description
     * Ported from variant #7 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/
    import { MDI_ICONS } from 'origam/enums'

    defineSlots<Record<string, never>>()

    const homeIcon = MDI_ICONS.HOME

    defineExpose({})
</script>
