<template>
    <origam-breadcrumb>
        <ol class="origam-breadcrumb__items">
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item title="Home" href="/"/>
            </li>
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-divider divider="/"/>
            </li>
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item title="Section" href="/section"/>
            </li>
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-divider divider="/"/>
            </li>
            <li class="origam-breadcrumb__item">
                <origam-breadcrumb-item title="Current"/>
            </li>
        </ol>
    </origam-breadcrumb>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component — Histoire Variant "Slots - Default" (#1727, lot L4)
     *
     * @description
     * Ported from variant #2 of the story, markup unchanged: a scoped
     * slot or a function cannot travel in a JSON scene. Attributes fall through
     * to the root on purpose: that is how the bench's `data-playground-instance`
     * marker reaches it.
     ********************************************************/


    defineSlots<Record<string, never>>()

    defineExpose({})
</script>
