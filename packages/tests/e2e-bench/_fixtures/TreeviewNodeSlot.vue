<template>
    <origam-treeview
            :items="FILE_TREE"
            :expanded-value="['src', 'src/components', 'tokens']"
    >
        <template #node="{ node, depth, isExpanded, isSelected }">
            <span
                    :style="{
                        paddingInlineStart: `${(depth ?? 0) * 8}px`,
                        fontSize: '0.7rem',
                        color: isSelected ? 'var(--origam-color__action--primary---bg)' : 'var(--origam-color__text---secondary)',
                        fontStyle: 'italic'
                    }"
            >
                [slot] {{ node.label }} {{ isExpanded ? '(open)' : '' }}
            </span>
        </template>
    </origam-treeview>
</template>

<script setup lang="ts">
    /*********************************************************
     * Global
     *
     * @description
     * #1727 L5, G3 — `Slots - Node` of `OrigamTreeview.story.vue`: the `#node` slot
     * receives `{ node, depth, isExpanded, isSelected }`, so a scene cannot carry it.
     ********************************************************/
    defineSlots<Record<string, never>>()

    const FILE_TREE = [
        {
            id: 'src',
            label: 'src',
            children: [
                {
                    id: 'src/components',
                    label: 'components',
                    children: [
                        { id: 'src/components/Btn.vue', label: 'Btn.vue', size: '12.4 KB' },
                        { id: 'src/components/Card.vue', label: 'Card.vue', size: '8.1 KB' }
                    ]
                },
                {
                    id: 'src/types',
                    label: 'types',
                    children: [
                        { id: 'src/types/commons.type.ts', label: 'commons.type.ts', size: '2.3 KB' }
                    ]
                }
            ]
        },
        {
            id: 'tokens',
            label: 'tokens',
            children: [
                { id: 'tokens/primitive.json', label: 'primitive.json', size: '24 KB' },
                { id: 'tokens/semantic.light.json', label: 'semantic.light.json', size: '12 KB' },
                { id: 'tokens/semantic.dark.json', label: 'semantic.dark.json', size: '12 KB' }
            ]
        },
        {
            id: 'README.md',
            label: 'README.md',
            size: '3.2 KB'
        }
    ]

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
