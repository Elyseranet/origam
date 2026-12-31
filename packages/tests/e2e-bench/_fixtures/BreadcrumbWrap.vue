<template>
    <div
            :dir="dir"
            :style="{ width: `${width}px` }"
    >
        <origam-breadcrumb
                :divider="divider"
                :items="items"
        >
            <template
                    v-if="menu"
                    #item.1="{item}"
            >
                <origam-menu>
                    <template #activator="{props: activator}">
                        <button
                                data-cy="crumb-menu"
                                type="button"
                                v-bind="activator"
                        >
                            {{ item.title }}
                        </button>
                    </template>

                    <origam-list :items="[{ title: 'Un', value: 1 }, { title: 'Deux', value: 2 }]"/>
                </origam-menu>
            </template>
        </origam-breadcrumb>
    </div>
</template>

<script setup lang="ts">
    /*********************************************************
     * Bench test component (#2086)
     *
     * @description
     * A breadcrumb in a box of a given width. `menu` puts an `<origam-menu>` in the slot of the second item.
     ********************************************************/
    withDefaults(defineProps<{ items: Array<Record<string, unknown>>, width?: number, dir?: string, divider?: string, menu?: boolean }>(), {
        width: 350,
        dir: 'ltr',
        divider: '/'
    })
</script>
