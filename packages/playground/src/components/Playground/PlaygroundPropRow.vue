<template>
    <div
            class="pg-prop"
            :class="rowClasses"
            :data-cy="`playground-prop-${row.definition.name}`"
    >
        <div class="pg-prop__line">
            <origam-tooltip
                    :text="typeLabel"
                    :aria-label="typeLabel"
                    location="start"
            >
                <template #activator="{ props: activatorProps }">
                    <span
                            v-bind="activatorProps"
                            class="pg-prop__name"
                            tabindex="0"
                            :data-cy="`playground-prop-name-${row.definition.name}`"
                    >
                        <span
                                v-if="isSet"
                                class="pg-prop__dot"
                                aria-hidden="true"
                        />
                        <span class="pg-prop__label">{{ row.definition.name }}</span>
                        <span
                                v-if="row.definition.required"
                                class="pg-prop__badge"
                        >{{ requiredLabel }}</span>
                    </span>
                </template>
            </origam-tooltip>

            <playground-prop-control
                    :definition="row.definition"
                    :value="values[row.definition.name]"
                    :is-set="isSet"
                    @set="handleSet(row.definition.name, $event)"
                    @reset="handleReset(row.definition.name)"
            />
        </div>

        <details
                v-if="row.fold"
                class="pg-prop__fold"
                :data-cy="`playground-prop-fold-${row.definition.name}`"
        >
            <summary>{{ foldSummary }}</summary>
            <div
                    v-for="axis in row.fold.axes"
                    :key="axis.label"
                    class="pg-prop__axis"
            >
                <p class="pg-prop__axis-label">{{ axis.label }}</p>
                <template
                        v-for="definition in foldDefinitionsFor(axis.names)"
                        :key="definition.name"
                >
                    <div class="pg-prop__line">
                        <span class="pg-prop__name">
                            <span
                                    v-if="isNameSet(definition.name)"
                                    class="pg-prop__dot"
                                    aria-hidden="true"
                            />
                            <span class="pg-prop__label">{{ definition.name }}</span>
                        </span>
                        <playground-prop-control
                                :definition="definition"
                                :value="values[definition.name]"
                                :is-set="isNameSet(definition.name)"
                                @set="handleSet(definition.name, $event)"
                                @reset="handleReset(definition.name)"
                        />
                    </div>
                </template>
            </div>
        </details>
    </div>
</template>

<script setup lang="ts">
    import { computed } from 'vue'
    import PlaygroundPropControl from './PlaygroundPropControl.vue'
    import { useT } from '../../composables/I18n/useT'
    import type { IPropDefinition } from '../../interfaces/Catalog/prop-definition.interface'
    import type { IPlaygroundPropRowEmits, IPlaygroundPropRowProps, IPlaygroundPropRowSlots } from '../../interfaces/Components/playground-prop-row.interface'
    import type { TPropValue } from '../../types/Commons/prop-value.type'

    /*********************************************************
     * Global
     ********************************************************/
    const props = defineProps<IPlaygroundPropRowProps>()

    const emits = defineEmits<IPlaygroundPropRowEmits>()

    defineSlots<IPlaygroundPropRowSlots>()

    const { t } = useT()

    /*********************************************************
     * Display
     *
     * @description
     * `tsType` wins over `runtimeType` when present (a human-readable union
     * beats a constructor-name array). The value itself is no longer printed
     * here: the control shows it, and shows the default (source A) apart
     * from a value the user set.
     ********************************************************/
    const requiredLabel = computed(() => t('playground.inspector.required_badge', 'required'))
    const noValueLabel = computed(() => t('playground.prop_row.no_value', '—'))

    const typeLabel = computed(() => {
        const { tsType, runtimeType } = props.row.definition

        if (tsType) return tsType
        if (Array.isArray(runtimeType)) return runtimeType.join(' | ')
        if (runtimeType) return runtimeType

        return noValueLabel.value
    })

    const isNameSet = (name: string) => Object.prototype.hasOwnProperty.call(props.values, name)

    const isSet = computed(() => isNameSet(props.row.definition.name))

    const foldDefinitionsFor = (names: string[]): IPropDefinition[] => (props.row.fold?.definitions ?? []).filter(definition => names.includes(definition.name))

    const foldSummary = computed(() => t('playground.inspector.fold_summary', '+{count} folded', { count: props.row.fold?.definitions.length ?? 0 }))

    /*********************************************************
     * Class & Style
     ********************************************************/
    const rowClasses = computed(() => ({ 'pg-prop--set': isSet.value }))

    /*********************************************************
     * Edit intents
     *
     * @description
     * Relayed up unchanged — the row writes nothing; `useSceneEditor` does.
     ********************************************************/
    const handleSet = (name: string, value: TPropValue) => {
        emits('set-prop', name, value)
    }

    const handleReset = (name: string) => {
        emits('reset-prop', name)
    }

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>

<style lang="scss" scoped>
    .pg-prop {
        border-block-end: 1px solid var(--pg-prop---border-color, var(--origam-color__border---subtle));

        &__line {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.15fr);
            align-items: center;
            gap: var(--pg-prop---gap, 8px);
            min-block-size: var(--pg-prop---row-height, 34px);
            padding-inline: var(--pg-prop---padding-inline, 4px);
        }

        &__name {
            display: flex;
            align-items: center;
            gap: var(--pg-prop__head---gap, 5px);
            min-inline-size: 0;
            font-size: var(--pg-prop__name---font-size, 0.8rem);
            font-weight: 500;
            cursor: help;
        }

        &__label {
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        &__dot {
            flex: none;
            inline-size: 6px;
            block-size: 6px;
            border-radius: 50%;
            background: var(--pg-prop--set---accent-color, var(--origam-color__sun---500, var(--origam-color__action--primary---bg)));
        }

        &__badge {
            font-size: 0.7em;
            padding: 0 4px;
            border-radius: var(--pg-prop__badge---border-radius, 4px);
            background: var(--pg-prop__badge---background-color, var(--origam-color__feedback--warning---bg));
        }

        &__fold > summary {
            padding: 4px;
            font-size: 0.75rem;
            color: var(--origam-color__text---secondary);
            cursor: pointer;
        }

        &__axis {
            display: grid;
        }

        &__axis-label {
            margin: 4px 4px 2px;
            font-size: 0.7rem;
            opacity: 0.6;
        }
    }
</style>

<style>
    :root {
        --pg-prop---gap: 8px;
        --pg-prop---row-height: 34px;
        --pg-prop---padding-inline: 4px;
        --pg-prop__head---gap: 5px;
        --pg-prop__badge---border-radius: 4px;
    }
</style>
