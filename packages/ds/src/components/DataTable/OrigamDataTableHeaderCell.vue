<template>
	<origam-data-table-column-cell
			:id="id"
			:align="column.align"
			:aria-sort="column.sortable && !disableSort ? (isSorted(column) ? (sortBy.find((s: IDataTableSortItem) => s.key === column.key)?.order === 'desc' ? 'descending' : 'ascending') : 'none') : undefined"
			:class="dataTableHeaderCellClasses"
			:colspan="column.colspan"
			:fixed="column.fixed"
			:last-fixed="column.lastFixed"
			:nowrap="column.nowrap"
			:padding="getPadding(column)"
			:rowspan="column.rowspan"
			:style="dataTableHeaderCellStyles"
			tag="th"
			v-bind="{ ...headerProps }"
			@click="handleClick"
	>
		<template #default>
			<slot
					:name="`header.${column.key}`"
					v-bind="slotProps"
			>

				<template v-if="hasColumn('data-table-select')">
					<origam-checkbox-btn
							:indeterminate="someSelected && !allSelected"
							:model-value="allSelected"
							@update:model-value="selectAll"
					/>
				</template>

				<template v-else>
					<component
							:is="column.sortable && !disableSort ? 'button' : 'div'"
							:type="column.sortable && !disableSort ? 'button' : undefined"
							class="origam-data-table-header-cell__content"
					>
						<span>{{ column.title }}</span>

						<template v-if="column.sortable && !disableSort">
							<origam-icon
									key="icon"
									:class="{'origam-data-table-header-cell__sort-icon--active': isSorted(column)}"
									:icon="getSortIcon(column)"
									class="origam-data-table-header-cell__sort-icon"
							/>
						</template>

						<template v-if="multiSort && isSorted(column)">
							<div
									key="badge"
									:style="colorStyles"
									class="origam-data-table-header-cell__sort-badge"
							>
								{{ sortedItems(column) }}
							</div>
						</template>
					</component>
				</template>
			</slot>
		</template>
	</origam-data-table-column-cell>
</template><script
		lang="ts"
		setup
>
	import OrigamCheckboxBtn from '../Checkbox/OrigamCheckboxBtn.vue'
	import OrigamDataTableColumnCell from './OrigamDataTableColumnCell.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useCell } from '../../composables/DataTable/cell.composable'
	import { useHeadersCell } from '../../composables/DataTable/headersCell.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSelection } from '../../composables/DataTable/select.composable'
	import { useSort } from '../../composables/DataTable/sort.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type { IDataTableHeaderCellEmits, IDataTableHeaderCellProps, IDataTableHeaderCellSlots } from '../../interfaces/DataTable/data-table-header-cell.interface'
	import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'
	import type { IInternalDataTableHeader } from '../../interfaces/DataTable/data-table-header.interface'

	import { convertToUnit } from '../../utils/Commons/commons.util'

	import { computed, CSSProperties, mergeProps, toRef } from 'vue'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IDataTableHeaderCellProps>(), {})

	defineEmits<IDataTableHeaderCellEmits>()

	defineSlots<IDataTableHeaderCellSlots>()

	const {filterProps} = useProps<IDataTableHeaderCellProps>(props)

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {toggleSort, sortBy, isSorted} = useSort()
	const {someSelected, allSelected, selectAll} = useSelection()
	const {getSortIcon} = useHeadersCell(props)
	const {getPadding} = useCell()
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	/*********************************************************
	 * ADR-005 — computed, not a plain const (#371)
	 *
	 * @description
	 * `mergeProps(props.headerProps ?? {})` evaluated directly in the
	 * `setup()` body is a snapshot taken BEFORE the theme-props-resolver's
	 * `beforeCreate` hook patches `instance.props` — a theme targeting
	 * `theme.components['origam-data-table-header-cell'].headerProps`
	 * never lands, and nothing warns. Wrapping it in a `computed` defers
	 * the read to render time, after the resolver has run.
	 ********************************************************/
	const headerProps = computed(() => mergeProps(props.headerProps ?? {}))

	const sortedItems = (column: IInternalDataTableHeader) => {
		return sortBy.value.findIndex((x: IDataTableSortItem) => {
			return x.key === column.key
		}) + 1
	}

	/*********************************************************
	 * getFixedStyles — #840
	 *
	 * @description
	 * `top` used to read `var(--origam-table-header-height)` — a name NO
	 * stylesheet ever declared (grep confirmed a single repo-wide hit: this
	 * line, in read position) and with NO fallback. A `var()` reference
	 * that cannot resolve does not fail at parse time, it fails at
	 * COMPUTED-VALUE time: the `top` declaration had already won the
	 * cascade, so it became `unset` — `auto` for `top` — instead of
	 * yielding to nothing. Measured in Chromium: after 400px of scroll,
	 * the header sat at `-399px` (scrolled out) instead of sticking.
	 *
	 * @description
	 * `--origam-table__header-cell---height` (triple-tiret BEM child, the
	 * grammar this family already uses for `padding-block` /
	 * `border-bottom-width` two lines below) replaces it, WITH a fallback.
	 * It is declared as `calc()` over the EXISTING density-aware
	 * `padding-block` token rather than 3 hardcoded density rungs, so it
	 * can never drift out of sync with the padding that actually produces
	 * the row's height — see `light.css` / `dark.css` for the formula and
	 * its provenance.
	 ********************************************************/
	const getFixedStyles = (column: IInternalDataTableHeader, y: number): CSSProperties | undefined => {
		if (!props.sticky && !column.fixed) return undefined

		return {
			position: 'sticky',
			left: column.fixed ? convertToUnit(column.fixedOffset) : undefined,
			top: props.sticky ? `calc(var(--origam-table__header-cell---height, 44px) * ${y})` : undefined
		}
	}
	const hasColumn = (name: string) => {
		return props.column.key === name
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClick = () => {
		if (props.column.sortable) {
			toggleSort(props.column)
		}
	}

	const slotProps = computed(() => {
		return {
			column: props.column,
			selectAll,
			isSorted,
			toggleSort,
			sortBy: sortBy.value,
			someSelected: someSelected.value,
			allSelected: allSelected.value,
			getSortIcon
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const dataTableHeaderCellClasses = computed(() => {
		return [
			'origam-data-table-header-cell',
			{
				'origam-data-table-header-cell--sortable': props.column.sortable && !props.disableSort,
				'origam-data-table-header-cell--sorted': isSorted(props.column),
				'origam-data-table-header-cell--fixed': props.column.fixed
			},
			colorClasses.value,
			props.class
		]
	})
	const dataTableHeaderCellStyles = computed(() => {
		return [
			// `colorStyles` from `useBothColor` was only applied to the
			// sort badge pre-fix — meaning consumers passing `color` /
			// `bgColor` on the DataTable saw NO effect on the header
			// row itself (the visual surface they actually want to
			// theme). Apply at the cell level so `bg-color="primary"`
			// paints the title row, and `color="primary"` tints the
			// title text + sort indicator.
			colorStyles.value,
			{
				width: convertToUnit(props.column.width),
				minWidth: convertToUnit(props.column.minWidth),
				maxWidth: convertToUnit(props.column.maxWidth),
				...getFixedStyles(props.column, props.y)
			},
			props.style
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(dataTableHeaderCellStyles, () => props.id)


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
	.origam-data-table-header-cell {
		$this: &;

		@at-root :global(#{&}) {
			align-items: center;
			color: var(--origam-data-table-header-cell---color, var(--origam-data-table__header---color, var(--origam-color__text---primary)));
		}

		&__sort-icon {
			opacity: var(--origam-data-table-header-cell__sort-icon---opacity, var(--origam-data-table__header---sort-icon-opacity, 0));
			color: var(--origam-data-table-header-cell__sort-icon---color, var(--origam-data-table__header---sort-icon-color, var(--origam-data-table__sortable---icon-color, var(--origam-color__text---primary))));

			&--active {
				color: var(--origam-data-table-header-cell__sort-icon--active---color, var(--origam-data-table__header---sort-icon-color-active, var(--origam-data-table__sortable---icon-color-active, var(--origam-color__text---primary))));
			}
		}

		&__content {
			display: flex;
			align-items: center;
			gap: var(--origam-data-table-header-cell__content---gap, 4px);

			/* Native <button> reset: the sort control keeps the former <div> look. */
			&:is(button) {
				appearance: none;
				background: none;
				border: 0;
				padding: 0;
				margin: 0;
				width: 100%;
				font: inherit;
				color: inherit;
				text-align: inherit;
				cursor: inherit;
			}
		}

		&__sort-badge {
			@at-root :global(#{&}) {
				display: inline-flex;
				justify-content: center;
				align-items: center;
				font-size: var(--origam-data-table-header-cell__sort-badge---font-size, var(--origam-data-table__header---sort-badge-font-size, 0.875rem));
				padding: var(--origam-data-table-header-cell__sort-badge---padding, var(--origam-data-table__header---sort-badge-padding, var(--origam-space---1, 4px)));
				border-radius: var(--origam-data-table-header-cell__sort-badge---border-radius, var(--origam-data-table__header---sort-badge-border-radius, var(--origam-radius---full, 9999px)));
				background: var(--origam-data-table-header-cell__sort-badge---background, var(--origam-data-table__header---sort-badge-background-color, var(--origam-color__border---default)));
				color: var(--origam-data-table-header-cell__sort-badge---color, var(--origam-data-table__header---sort-badge-color, var(--origam-color__text---primary)));
				min-width: var(--origam-data-table-header-cell__sort-badge---min-width, var(--origam-data-table__header---sort-badge-min-width, 20px));
				min-height: var(--origam-data-table-header-cell__sort-badge---min-height, var(--origam-data-table__header---sort-badge-min-height, 20px));
				width: var(--origam-data-table-header-cell__sort-badge---width, var(--origam-data-table__header---sort-badge-width, 20px));
				height: var(--origam-data-table-header-cell__sort-badge---height, var(--origam-data-table__header---sort-badge-height, 20px))
		
			}}

		&#{$this}--sortable {
			cursor: var(--origam-data-table-header-cell--sortable---cursor, pointer);

			&:hover {
				#{$this}__sort-icon {
					opacity: var(--origam-data-table-header-cell__sort-icon---opacity-hover, var(--origam-data-table__header---sort-icon-opacity-hover, 0.5));
				}
			}
		}

		&#{$this}--sorted {
			#{$this}__sort-icon {
				opacity: var(--origam-data-table-header-cell__sort-icon---opacity-active, var(--origam-data-table__header---sort-icon-opacity-active, 1));
			}
		}

		&:deep(.origam-data-table-cell--fixed) {
			z-index: 2;
		}

		&:deep(.origam-data-table-cell) {
			background: var(--origam-data-table-header-cell---background, var(--origam-data-table__header---background-color, var(--origam-color__surface---raised)));
			color: var(--origam-data-table-header-cell---color, var(--origam-data-table__header---color, var(--origam-color__text---primary)));
		}
	}
</style>

