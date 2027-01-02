<template>
	<tr
			:id="id"
			:aria-selected="showSelect ? isSelected([item]) : undefined"
			:class="dataTableRowClasses"
			:style="dataTableRowStyles"
			v-bind="$attrs"
	>
		<template v-if="item">
			<template
					v-for="(column, i) in columns"
					:key="i"
			>
				<origam-data-table-column-cell
						:align="column.align"
						:class="dataTableColumnCellClasses(column.key)"
						:fixed="column.fixed"
						:fixed-offset="column.fixedOffset"
						:last-fixed="column.lastFixed"
						:max-width="!mobile ? column.maxWidth : undefined"
						:nowrap="column.nowrap"
						:padding="getPadding(column)"
						:width="!mobile ? column.width : undefined"
						v-bind="{ ...cellProps , ...columnCellProps }"
				>
					<template #default>
						<template v-if="column.key === 'data-table-select'">
							<slot
									name="item.data-table-select"
									v-bind="slotProps(i, column)"
							>
								<origam-checkbox-btn
										:disabled="!item.selectable"
										:model-value="isSelected([item])"
										@click="handleCheckBoxClick"
								/>
							</slot>
						</template>

						<template v-else-if="column.key === 'data-table-expand'">
							<slot
									name="item.data-table-expand"
									v-bind="slotProps(i, column)"
							>
								<origam-btn
										:aria-expanded="isExpanded(item)"
										:aria-label="isExpanded(item) ? t('origam.data_table_row.collapse_row') : t('origam.data_table_row.expand_row')"
										:icon="isExpanded(item) ? DATA_TABLE_CHEVRON_UP_ICON : DATA_TABLE_CHEVRON_DOWN_ICON"
										:size="SIZES.SMALL"
										@click="handleBtnClick"
								/>
							</slot>
						</template>

						<template v-else>
							<template v-if="mobile">
								<div class="origam-data-table-row__column-title">
									<slot
											:name="`header.${column.key}`"
											v-bind="columnSlotProps(column)"
									>
										{{ column.title }}
									</slot>
								</div>
							</template>

							<div class="origam-data-table-row__column-value">
								<slot
										:name="`item.${column.key}`"
										v-bind="slotProps(i, column)"
								>
									{{ displayValue(i, column) }}
								</slot>
							</div>
						</template>

					</template>
				</origam-data-table-column-cell>
			</template>
		</template>
	</tr>
</template>

<script
		lang="ts"
		setup
>

	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamCheckboxBtn from '../Checkbox/OrigamCheckboxBtn.vue'
	import OrigamDataTableColumnCell from './OrigamDataTableColumnCell.vue'

	import { useCell } from '../../composables/DataTable/cell.composable'
	import { useDisplay } from '../../composables/Commons/display.composable'
	import { useExpanded } from '../../composables/DataTable/expand.composable'
	import { useHeaders } from '../../composables/DataTable/headers.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSelection } from '../../composables/DataTable/select.composable'
	import { useSort } from '../../composables/DataTable/sort.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { SIZES } from '../../enums/Commons/size.enum'

	import type { IDataTableHeaderCellColumnSlot, IDataTableItemKey } from '../../interfaces/DataTable/items.interface'
	import type { IDataTableRowProps, IDataTableRowEmits, IDataTableRowSlots } from '../../interfaces/DataTable/data-table-row.interface'


	import { getCurrentInstance } from '../../utils/Commons/getCurrentInstance.util'
	import { getObjectValueByPath } from '../../utils/Commons/commons.util'

	import { DATA_TABLE_CHEVRON_DOWN_ICON, ORIGAM_DATA_TABLE_SHOW_SELECT_KEY } from '../../consts/DataTable/data-table.const'
	import { DATA_TABLE_CHEVRON_UP_ICON } from '../../consts/DataTable/data-table-row.const'

	import { computed, inject, ref, Ref, StyleValue, toDisplayString } from 'vue'

	const vm = getCurrentInstance('dataTableRow')

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = defineProps<IDataTableRowProps>()

	/*********************************************************
	 * Labels — localised through the DS i18n provider (`useLocale`).
	 * Keys live under `origam.dataTableRow.*` in the shipped locale messages.
	 ********************************************************/
	const { t } = useLocale()

	const emits = defineEmits<IDataTableRowEmits>()

	defineSlots<IDataTableRowSlots>()

	const {filterProps} = useProps<IDataTableRowProps>(props)

	/*********************************************************
	 * Composables
	 ********************************************************/

	const showSelect = inject<Ref<boolean>>(ORIGAM_DATA_TABLE_SHOW_SELECT_KEY, ref(false))

	const {displayClasses, mobile} = useDisplay(props, 'origam-data-table-row')
	const {isSelected, toggleSelect, someSelected, allSelected, selectAll} = useSelection()
	const {isExpanded, toggleExpand} = useExpanded()
	const {toggleSort, sortBy, isSorted} = useSort()
	const {columns} = useHeaders()
	const {getPadding} = useCell()

	const slotProps = (index: number, column: any): IDataTableItemKey => {
		return {
			index: index,
			item: props.item?.raw,
			internalItem: props.item,
			value: getObjectValueByPath(props.item?.columns, column.key),
			column,
			isSelected,
			toggleSelect,
			isExpanded,
			toggleExpand
		}
	}
	const columnSlotProps = (column: any): IDataTableHeaderCellColumnSlot => {
		return {
			column,
			selectAll,
			isSorted,
			toggleSort,
			sortBy: sortBy.value,
			someSelected: someSelected.value,
			allSelected: allSelected.value,
			getSortIcon: () => ''
		}
	}
	const cellProps = (index: number, column: any) => {
		const localSlotProp = slotProps(index, column)

		return typeof props.cellProps === 'function'
				? props.cellProps({
					index: localSlotProp.index,
					item: localSlotProp.item,
					internalItem: localSlotProp.internalItem,
					value: localSlotProp.value,
					column
				})
				: props.cellProps
	}
	const columnCellProps = (index: number, column: any) => {
		const localSlotProp = slotProps(index, column)

		return typeof column.cellProps === 'function'
				? column.cellProps({
					index: localSlotProp.index,
					item: localSlotProp.item,
					internalItem: localSlotProp.internalItem,
					value: localSlotProp.value
				})
				: column.cellProps
	}

	const displayValue = (index: number, column: any) => {
		return toDisplayString(slotProps(index, column).value)
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	/*********************************************************
	 * handleCheckBoxClick / handleBtnClick (#439)
	 *
	 * @description
	 * `withModifiers(fn, ['stop'])` is a FACTORY: it returns a new wrapped
	 * handler, it does not call `fn` nor stop anything on its own. Calling
	 * it as a bare statement (pre-fix) built a throwaway function and
	 * discarded it — `toggleSelect` / `toggleExpand` were never invoked,
	 * while `emits('select')` / `emits('expand')` fired right after
	 * regardless, so the row reported a selection/expansion that never
	 * happened.
	 * @description
	 * `stopPropagation()` is what `.stop` compiles down to — called
	 * directly here since these handlers already receive the real native
	 * event (bare `@click="handleCheckBoxClick"` / `@click=
	 * "handleBtnClick"` bindings, Vue's auto-invoked "blessed form").
	 ********************************************************/
	/*********************************************************
	 * Charge utile de `select` / `expand` (#550, critere C7)
	 *
	 * @description
	 * `IDataTableRowEmits` annonce depuis toujours un objet
	 * `{ item, value }` optionnel ; le code emettait sans rien. Un
	 * consommateur qui ecoutait `@expand` recevait `undefined` et ne
	 * pouvait pas savoir QUELLE ligne avait bascule — la seule
	 * information que l'evenement porte au-dela de `update:expanded`.
	 *
	 * @description
	 * L'etat est lu APRES la bascule : `value` est donc l'etat resultant,
	 * pas l'ancien.
	 ********************************************************/
	const handleCheckBoxClick = (e: MouseEvent) => {
		e.stopPropagation()
		toggleSelect(props.item)
		emits('select', {item: props.item, value: isSelected([props.item])})
	}
	const handleBtnClick = (e: MouseEvent) => {
		e.stopPropagation()
		toggleExpand(props.item)
		emits('expand', {item: props.item, value: isExpanded(props.item)})
	}

	const dataTableColumnCellClasses = (key: string | null) => {
		return [
			'origam-data-table-row__column',
			{
				'origam-data-table-row__column--expanded-row': key === 'data-table-expand',
				'origam-data-table-row__column--select-row': key === 'data-table-select'
			}
		]
	}

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const dataTableRowClasses = computed(() => {
		return [
			'origam-data-table-row',
			{
				'origam-data-table-row--clickable': !!(Object.hasOwn(vm.vnode.props as object, 'onClick') || Object.hasOwn(vm.vnode.props as object, 'onContextmenu') || Object.hasOwn(vm.vnode.props as object, 'onDblclick'))
			},
			displayClasses.value,
			props.class
		]
	})
	const dataTableRowStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(dataTableRowStyles, () => props.id)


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
	.origam-data-table-row {
		$this: &;

		@at-root :global(#{&}) {
			background-color: var(--origam-data-table-row---background-color, var(--origam-data-table__row---background-color, var(--origam-color__surface---default)));
			color: var(--origam-data-table-row---color, var(--origam-data-table__row---color, var(--origam-color__text---primary)));
			transition-property: background-color;
			transition-duration: var(--origam-data-table-row---transition-duration, var(--origam-data-table__row---transition-duration, 100ms));
			transition-timing-function: var(--origam-data-table-row---transition-easing, var(--origam-data-table__row---transition-easing, cubic-bezier(0.4, 0, 0.2, 1)));
		}

		&:hover {
			background-color: var(--origam-data-table-row--hover---background-color, var(--origam-data-table__row---hover-background-color, var(--origam-color__surface---overlay)));
		}

		&__column-title {
			@at-root :global(#{&}) {
				font-weight: var(--origam-data-table-row__column-title---font-weight, var(--origam-data-table__row---column-title-font-weight, 500));
			}
		}

		&--clickable {
			cursor: pointer
		}

		&--mobile {
			#{$this}__column-title {
				text-align: left;
			}

			#{$this}__column-value {
				text-align: right;
			}

			#{$this}__column {
				height: fit-content;

				&--expanded-row {
					grid-template-columns: 0;
					justify-content: center;
				}

				&--select-row {
					grid-template-columns: 0;
					justify-content: end;
				}
			}

			> .origam-data-table-column-cell {
				align-items: center;
				column-gap: 4px;
				display: grid;
				grid-template-columns: repeat(2, 1fr);
				// C2 (#597) — l'echelon intermediaire
				// `var(--origam-data-table-row--mobile__column, …)` a ete RETIRE :
				// le premier echelon est declare dans les feuilles (52px), donc il
				// resout toujours et l'intermediaire etait inatteignable. Mesure
				// avant/apres : `min-height` = 52px de part et d'autre.
				min-height: var(--origam-data-table-row--mobile__column-min-height, var(--origam-data-table__row---mobile-column-min-height, 52px));

				&:not(:last-child) {
					border-bottom: 0;
				}
			}
		}
	}
</style>

