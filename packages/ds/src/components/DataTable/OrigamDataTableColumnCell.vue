<template>
	<component
			:is="tag"
			:id="id"
			:class="dataTableColumnClasses"
			:scope="tag === 'th' ? 'col' : undefined"
			:style="dataTableColumnStyles"
	>
		<slot name="default"/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * OrigamDataTableColumnCell
	 *
	 * @description
	 * Table cell of a data table column, handling alignment, dimensions
	 * and padding.
	 ********************************************************/

	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { ALIGN } from '../../enums/Commons/align.enum'

	import type { IDataTableColumnCellEmits, IDataTableColumnCellSlots, IDataTableColumnProps } from '../../interfaces/DataTable/column.interface'

	import { convertToUnit } from '../../utils/Commons/commons.util'

	import { computed, StyleValue } from 'vue'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IDataTableColumnProps>(), {
		align: ALIGN.START,
		tag: 'td'
	})

	defineEmits<IDataTableColumnCellEmits>()

	defineSlots<IDataTableColumnCellSlots>()

	const {filterProps} = useProps<IDataTableColumnProps>(props)

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {dimensionStyles} = useDimension(props)
	const {paddingStyles, paddingClasses} = usePadding(props)

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const dataTableColumnClasses = computed(() => {
		return [
			'origam-data-table-cell',
			`origam-data-table-cell--align-${props.align}`,
			{
				'origam-data-table-cell--fixed': props.fixed,
				'origam-data-table-cell--last-fixed': props.lastFixed,
				'origam-data-table-cell--nowrap': props.nowrap
			},
			paddingClasses.value,
			props.class
		]
	})
	const dataTableColumnStyles = computed(() => {
		return [
			paddingStyles.value,
			dimensionStyles.value,
			{
				left: convertToUnit(props.fixedOffset || null)
			},
			props.style
		] as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(dataTableColumnStyles, () => props.id)


	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-data-table-cell {
		&--align-end {
			text-align: end;

			&:deep(.origam-data-table-header-cell__content) {
				flex-direction: row-reverse;
			}
		}

		&--align-center {
			text-align: center;

			&:deep(.origam-data-table-header-cell__content) {
				justify-content: center;
			}
		}

		&--align-start {
			text-align: start;
		}

		&--nowrap {
			text-overflow: ellipsis;
			text-wrap: nowrap;
			overflow: hidden;

			&:deep(.origam-data-table-header-cell__content) {
				display: contents;
			}
		}

		&--fixed {
			position: sticky;
			background: var(--origam-data-table-cell--fixed---background, var(--origam-color__surface---raised));
			left: 0;
			z-index: var(--origam-data-table-cell--fixed---z-index, 1)
		}

		&--last-fixed {
			border-right: var(--origam-data-table-cell--last-fixed---border-right-width, 1px) var(--origam-data-table__cell---last-fixed-border-right-style, solid) var(--origam-data-table-cell--last-fixed---border-right-color, var(--origam-color__border---subtle));
		}
	}
</style>

