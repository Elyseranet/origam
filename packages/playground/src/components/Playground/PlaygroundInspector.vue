<template>
    <aside
            class="pg-inspector"
            :aria-labelledby="hasIdentity ? 'pg-inspector-title' : undefined"
            :aria-label="hasIdentity ? undefined : inspectorAriaLabel"
            data-cy="playground-inspector"
    >
        <template v-if="definition">
            <div
                    v-if="hasIdentity"
                    class="pg-inspector__identity"
            >
                <origam-title
                        id="pg-inspector-title"
                        tag="h2"
                >
                    <template #default>{{ definition.label }}</template>
                </origam-title>
                <p
                        v-if="definition.category"
                        class="pg-inspector__meta"
                >
                    <span class="pg-inspector__chip">{{ definition.category }}</span>
                </p>
            </div>

            <origam-text-field
                    v-model="query"
                    data-cy="playground-prop-search"
                    type="search"
                    class="pg-inspector__search"
                    density="compact"
                    hide-details
                    prepend-inner-icon="mdi-magnify"
                    :aria-label="searchLabel"
                    :placeholder="searchPlaceholder"
            />

            <p
                    v-if="filteredGroups.length === 0"
                    class="pg-inspector__empty"
                    data-cy="playground-prop-empty"
            >
                {{ emptyLabel }}
            </p>

            <details
                    v-for="(group, index) in filteredGroups"
                    v-else
                    :key="group.id"
                    class="pg-inspector__group"
                    :open="isGroupOpen(index)"
                    :data-cy="`playground-group-${group.id}`"
            >
                <summary>
                    <span class="pg-inspector__group-name">{{ groupLabel(group.id) }}</span>
                    <span
                            class="pg-inspector__group-count"
                            :data-cy="`playground-group-count-${group.id}`"
                    >{{ groupCount(group) }}</span>
                </summary>

                <template
                        v-for="row in group.rows"
                        :key="row.definition.name"
                >
                    <slot
                            name="prop-row"
                            :row="row"
                            :values="values"
                            :set-prop="handleSetProp"
                            :reset-prop="handleResetProp"
                    >
                        <playground-prop-row
                                :row="row"
                                :values="values"
                                @set-prop="handleSetProp"
                                @reset-prop="handleResetProp"
                        />
                    </slot>
                </template>
            </details>

            <slot name="inspector-panels"/>
        </template>

        <p
                v-else
                class="pg-inspector__empty"
                data-cy="playground-inspector-no-selection"
        >
            {{ noSelectionLabel }}
        </p>
    </aside>
</template>

<script setup lang="ts">
    import { computed, ref } from 'vue'
    import PlaygroundPropRow from './PlaygroundPropRow.vue'
    import { useT } from '../../composables/I18n/useT'
    import { groupAndFoldProps } from '../../utils/Commons/prop-group.util'
    import type { IInspectorGroup } from '../../interfaces/Commons/inspector-group.interface'
    import type { IPlaygroundInspectorEmits, IPlaygroundInspectorProps, IPlaygroundInspectorSlots } from '../../interfaces/Components/playground-inspector.interface'
    import type { TPropGroupId } from '../../types/Commons/prop-group.type'
    import type { TPropValue } from '../../types/Commons/prop-value.type'

    /*********************************************************
     * Global
     ********************************************************/
    const props = defineProps<IPlaygroundInspectorProps>()

    const emits = defineEmits<IPlaygroundInspectorEmits>()

    defineSlots<IPlaygroundInspectorSlots>()

    const { t } = useT()

    /*********************************************************
     * Edit intents
     *
     * @description
     * Relayed to the playground root — the same two functions are handed to
     * a host's `prop-row` override, so an overridden row edits through the
     * identical contract.
     ********************************************************/
    const handleSetProp = (name: string, value: TPropValue) => {
        emits('set-prop', name, value)
    }

    const handleResetProp = (name: string) => {
        emits('reset-prop', name)
    }

    /*********************************************************
     * Groups
     *
     * @description
     * `groupAndFoldProps` (reused, not reimplemented) does the classify +
     * fold work this read-only panel renders. Filtering by the search query
     * happens AFTER grouping so a group with zero matching rows disappears
     * instead of rendering an empty `<details>`.
     ********************************************************/
    const query = ref('')

    const groups = computed<IInspectorGroup[]>(() => (props.definition ? groupAndFoldProps(props.definition.props) : []))

    const matchesQuery = (name: string) => name.toLowerCase().includes(query.value.trim().toLowerCase())

    const filteredGroups = computed<IInspectorGroup[]>(() => {
        const needle = query.value.trim()

        if (!needle) return groups.value

        return groups.value
            .map(group => ({
                ...group,
                rows: group.rows.filter(row => matchesQuery(row.definition.name) || row.fold?.definitions.some(d => matchesQuery(d.name)))
            }))
            .filter(group => group.rows.length > 0)
    })

    /* Un groupe n'est ouvert d'office que s'il est le premier, ou si une recherche est en cours. */
    const isGroupOpen = (index: number) => index === 0 || query.value.trim() !== ''

    const groupCount = (group: IInspectorGroup) => {
        const count = group.rows.length

        return count === 1
            ? t('playground.inspector.group_count_one', '{count} prop', { count })
            : t('playground.inspector.group_count_other', '{count} props', { count })
    }

    const GROUP_LABEL_KEYS: Record<TPropGroupId, string> = {
        color: 'playground.group.color',
        size: 'playground.group.size',
        shape: 'playground.group.shape',
        border: 'playground.group.border',
        elevation: 'playground.group.elevation',
        dimension: 'playground.group.dimension',
        spacing: 'playground.group.spacing',
        state: 'playground.group.state',
        icon: 'playground.group.icon',
        link: 'playground.group.link',
        layout: 'playground.group.layout',
        content: 'playground.group.content',
        other: 'playground.group.other'
    }

    const groupLabel = (id: TPropGroupId) => t(GROUP_LABEL_KEYS[id], id)

    /*********************************************************
     * Labels
     *
     * @description
     * No counter (#1173, owner's decision): the "N props / N emits" chips,
     * the "N props · N groups · N at rest · N folded" line and the per-group
     * count are gone. The search and the foldable groups stay.
     ********************************************************/
    const hasIdentity = computed(() => !!props.definition && !props.embedded)
    const inspectorAriaLabel = computed(() => (props.definition
        ? t('playground.inspector.aria_label', 'Props of {name}', { name: props.definition.label })
        : noSelectionAriaLabel.value))
    const searchLabel = computed(() => t('playground.inspector.search_label', 'Search a prop by name'))
    const searchPlaceholder = computed(() => t('playground.inspector.search_placeholder', 'Search among {count} props…', { count: props.definition?.props.length ?? 0 }))
    const emptyLabel = computed(() => t('playground.inspector.empty', 'No prop matches {query}.', { query: query.value }))
    const noSelectionLabel = computed(() => t('playground.inspector.no_selection', 'Select a component in the catalog to inspect its props.'))
    const noSelectionAriaLabel = computed(() => t('playground.inspector.aria_label_empty', 'Component props inspector — no selection'))

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style lang="scss" scoped>
    .pg-inspector {
        width: var(--pg-inspector---width, 300px);
        min-width: var(--pg-inspector---width, 300px);
        max-width: var(--pg-inspector---width, 300px);
        overflow-y: auto;
        padding: var(--pg-inspector---padding, 10px);
        border-inline-end: 1px solid var(--pg-inspector---border-color, var(--origam-color__border---default, #e5e5e5));
        display: flex;
        flex-direction: column;
        gap: var(--pg-inspector---gap, 6px);

        &__meta {
            display: flex;
            gap: 6px;
            flex-wrap: wrap;
        }

        &__chip {
            font-size: 0.75em;
            padding: 2px 8px;
            border-radius: 999px;
            background: var(--pg-inspector__chip---background-color, var(--origam-color__surface---sunken, #f1f1f1));
        }

        &__search {
            flex: 0 0 auto;
            position: sticky;
            inset-block-start: calc(var(--pg-inspector---padding, 10px) * -1);
            z-index: 1;
            padding-block: 2px;
            background: var(--pg-inspector---background-color, var(--origam-color__surface---raised, var(--origam-color__surface---default)));
        }

        &__group > summary {
            display: flex;
            align-items: baseline;
            justify-content: space-between;
            gap: 8px;
            min-block-size: 32px;
            align-items: center;
            font-size: 0.8rem;
            font-weight: 600;
            cursor: pointer;
        }

        &__group-count {
            font-size: 0.7rem;
            font-weight: 400;
            color: var(--origam-color__text---secondary);
        }

        &__empty {
            opacity: 0.7;
        }
    }
</style>

<style>
    :root {
        --pg-inspector---width: 300px;
        --pg-inspector---padding: 10px;
        --pg-inspector---gap: 6px;
    }
</style>
