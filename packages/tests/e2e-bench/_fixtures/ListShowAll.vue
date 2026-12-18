<template>
    <origam-list
            id="show-all-list"
            v-model:expanded="expanded"
            :items="items"
            :limit="2"
    >
        <template #show-all="{ expanded: isOpen, toggle, hiddenCount, total, controls }">
            <button
                    type="button"
                    data-cy="custom-toggle"
                    :aria-expanded="isOpen"
                    :aria-controls="controls"
                    @click="toggle"
            >
                {{ isOpen ? 'less' : `${ hiddenCount } more of ${ total }` }}
            </button>
        </template>
    </origam-list>
</template>

<script setup lang="ts">
    import { ref } from 'vue'

    /*********************************************************
     * Global
     *
     * @description
     * #1171 — `#show-all` slot scope (expanded / toggle / hiddenCount / total / controls).
     ********************************************************/
    defineSlots<Record<string, never>>()

    const expanded = ref(false)
    const items = ['A', 'B', 'C', 'D', 'E'].map(title => ({ title }))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
