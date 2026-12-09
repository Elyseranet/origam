<template>
	<origam-table
			:id="id"
			ref="origamTableRef"
			:class="dataTableClasses"
			:style="dataTableStyles"
			v-bind="tableProps"
			:aria-rowcount="itemsLength"
			:aria-busy="isSkeletonLoading || undefined"
	>
		<template
				v-if="slots.top || isSkeletonLoading"
				#top
		>
			<output
					v-if="isSkeletonLoading"
					class="origam-data-table__announcement"
			>{{ skeletonAnnouncement }}</output>
			<slot name="top"/>
		</template>

		<template #default>
			<slot
					name="default"
					v-bind="slotProps"
			>
				<slot
						name="colgroup"
						v-bind="slotProps"
				/>

				<template v-if="!hideDefaultHeader">
					<thead key="thead">
					<origam-data-table-headers
							ref="origamDataTableHeadersRef"
							v-bind="dataTableHeadersProps"
					>
						<template
								v-if="slots.header"
								#default="headerProps"
						>
							<slot
									name="header"
									v-bind="headerProps"
							/>
						</template>

						<template
								v-if="slots['header.mobile']"
								#mobile="headerProps"
						>
							<slot
									name="header.mobile"
									v-bind="headerProps"
							/>
						</template>

						<template
								v-if="slots['header.loader']"
								#loader
						>
							<slot name="header.loader"/>
						</template>

						<template
								v-for="name in headerColumnSlotNames"
								:key="name"
								#[name]="columnProps"
						>
							<slot
									:name="name"
									v-bind="columnProps"
							/>
						</template>
					</origam-data-table-headers>
					</thead>
				</template>

				<slot
						name="thead"
						v-bind="slotProps"
				/>

				<template v-if="!hideDefaultBody">
					<tbody>
					<slot
							name="prepend"
							v-bind="slotProps"
					/>
					<slot
							name="body"
							v-bind="slotProps"
					>
						<origam-data-table-rows
								ref="origamDataTableRowsRef"
								:items="paginatedItems"
								v-bind="dataTableRowsBindProps"
								@expand="emit('expand', $event)"
								@select="emit('select', $event)"
						>
							<template
									v-for="name in rowsSlotNames"
									:key="name"
									#[name]="rowsProps"
							>
								<slot
										:name="name"
										v-bind="rowsProps"
								/>
							</template>
						</origam-data-table-rows>
					</slot>
					<slot
							name="append"
							v-bind="slotProps"
					/>
					</tbody>
				</template>
			</slot>
		</template>

		<template #bottom>
			<slot name="bottom">
				<template v-if="!hideDefaultFooter">
					<origam-divider/>

					<origam-data-table-footer
							ref="origamDataTableFooterRef"
							v-bind="dataTableFooterProps"
					>
					</origam-data-table-footer>
				</template>
			</slot>
		</template>
	</origam-table>
</template><script
		lang="ts"
		setup
>
	import OrigamDataTableFooter from './OrigamDataTableFooter.vue'
	import OrigamDataTableHeaders from './OrigamDataTableHeaders.vue'
	import OrigamDataTableRows from './OrigamDataTableRows.vue'
	import OrigamDivider from '../Divider/OrigamDivider.vue'
	import OrigamTable from '../Table/OrigamTable.vue'

	import { createGroupBy, provideGroupBy } from '../../composables/DataTable/group.composable'
	import { createHeaders } from '../../composables/DataTable/headers.composable'
	import { createPagination, providePagination } from '../../composables/DataTable/pagination.composable'
	import { createSort, provideSort } from '../../composables/DataTable/sort.composable'
	import { provideExpanded } from '../../composables/DataTable/expand.composable'
	import { provideSelection } from '../../composables/DataTable/select.composable'
	import { useDataTableItems } from '../../composables/DataTable/items.composable'
	import { useFilter } from '../../composables/Commons/filters.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useGroupedItems } from '../../composables/DataTable/groupedItems.composable'
	import { useOptions } from '../../composables/DataTable/options.composable'
	import { usePaginatedItems } from '../../composables/DataTable/paginatedItems.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useSortedItems } from '../../composables/DataTable/sortedItems.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { ORIGAM_DATA_TABLE_SHOW_SELECT_KEY } from '../../consts/DataTable/data-table.const'

	import {
		pickDataTableHeaderColumnSlotNames,
		pickDataTableRowsSlotNames
	} from '../../utils/DataTable/slot-name.util'

	import { splitSkeletonOverrides } from '../../utils/Skeleton/skeleton.util'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { LOADER_KIND } from '../../enums/Commons/loader.enum'

	import type { IDataTableGroup, IDataTableGroupableItem } from '../../interfaces/DataTable/group.interface'
	import type { IDataTableProps, IDataTableEmits, IDataTableSlots } from '../../interfaces/DataTable/data-table.interface'
	import type { IDataTableSelectableItem } from '../../interfaces/DataTable/select.interface'
	import type { IDataTableSortItem } from '../../interfaces/DataTable/sort.interface'


	import type { TOrigamDataTableFooter } from '../../types/DataTable/data-table-footer.type'
	import type { TOrigamDataTableHeaders } from '../../types/DataTable/data-table-headers.type'
	import type { TOrigamDataTableRows } from '../../types/DataTable/data-table-rows.type'
	import type { TOrigamTable } from '../../types/Table/table.type'

	import { computed, provide, Ref, ref, StyleValue, toRef, useAttrs, useSlots } from 'vue'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IDataTableProps>(), {
		page: 1,
		itemsPerPage: 10,
		tag: 'div',
		density: DENSITY.DEFAULT,
		hideDefaultFooter: false,
		// `useDisplay` falls back to the global `mobileBreakpoint: 'lg'`
		// (1280px) when the DataTable doesn't pin its own. That's far
		// too aggressive — every viewport under 1280px ended up
		// rendering each row as a stack of `[label, value]` cells (the
		// "mobile" fallback), which the user reports as "completely
		// bugged". Pin to `'xs'` (= 0px threshold) so the table only
		// ever switches to mobile when the consumer explicitly opts in
		// by passing a higher breakpoint. Aligns with Vuetify v3's
		// `<v-data-table>` whose `mobile` is opt-in.
		mobileBreakpoint: 'xs',
		// Sort indicators — without defaults, `getSortIcon()` returns
		// undefined and the `<origam-icon>` renders nothing, so users
		// got NO visual feedback when clicking a sortable header. Match
		// Vuetify's `v-data-table` defaults: a unicode-sort triangle
		// (`mdi-arrow-up`) that flips to `mdi-arrow-down` for DESC.
		sortAscIcon: 'mdi:mdi-arrow-up',
		sortDescIcon: 'mdi:mdi-arrow-down'
	})

	const emit = defineEmits<IDataTableEmits>()

	defineSlots<IDataTableSlots>()

	const {filterProps} = useProps<IDataTableProps>(props)

	const attrs = useAttrs()

	const origamTableRef = ref<TOrigamTable>()
	const origamDataTableHeadersRef = ref<TOrigamDataTableHeaders>()
	const origamDataTableRowsRef = ref<TOrigamDataTableRows>()
	const origamDataTableFooterRef = ref<TOrigamDataTableFooter>()

	const {groupBy} = createGroupBy(props)
	const {sortBy, multiSort, mustSort} = createSort(props)
	const {page, itemsPerPage} = createPagination(props)

	const {
		columns,
		headers,
		sortFunctions,
		sortRawFunctions,
		filterFunctions
	} = createHeaders(props, {
		groupBy: groupBy as unknown as Ref<Array<IDataTableSortItem>>,
		showSelect: toRef(props, 'showSelect'),
		showExpand: toRef(props, 'showExpand')
	})

	const slots = useSlots()

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {items} = useDataTableItems(props, columns)

	const search = toRef(props, 'search')
	const {filteredItems} = useFilter(props, items, search, {
		transform: item => item.columns,
		customKeyFilter: filterFunctions
	})

	const {toggleSort} = provideSort({sortBy, multiSort, mustSort, page} as unknown as {
		sortBy: Ref<Array<IDataTableSortItem>>,
		multiSort: Ref<boolean>,
		mustSort: Ref<boolean>,
		page: Ref | undefined
	})
	const {sortByWithGroups, opened, extractRows, isGroupOpen, toggleGroup} = provideGroupBy({
		groupBy,
		sortBy
	} as unknown as { groupBy: Ref<Array<IDataTableSortItem>>, sortBy: Ref<Array<IDataTableSortItem>> })

	const {sortedItems} = useSortedItems(props, filteredItems, sortByWithGroups, {
		transform: item => item.columns,
		sortFunctions,
		sortRawFunctions
	})
	const {flatItems} = useGroupedItems(sortedItems, groupBy as unknown as Ref<Array<IDataTableSortItem>>, opened)
	const itemsLength = computed(() => flatItems.value.length)

	const {startIndex, stopIndex, pageCount, setItemsPerPage} = providePagination({page, itemsPerPage, itemsLength})
	const {paginatedItems} = usePaginatedItems({items: flatItems, startIndex, stopIndex, itemsPerPage})

	const paginatedItemsWithoutGroups = computed(() => {
		return extractRows(paginatedItems.value as unknown as Array<IDataTableGroup<IDataTableGroupableItem<any>> | IDataTableGroupableItem<any>>)
	})

	const {
		isSelected,
		select,
		selectAll,
		toggleSelect,
		someSelected,
		allSelected
	} = provideSelection(props, {
		allItems: items,
		currentPage: paginatedItemsWithoutGroups as unknown as Ref<Array<IDataTableSelectableItem>>
	})

	const {isExpanded, toggleExpand} = provideExpanded(props)

	provide(ORIGAM_DATA_TABLE_SHOW_SELECT_KEY, toRef(props, 'showSelect') as unknown as Ref<boolean>)

	useOptions({
		page,
		itemsPerPage,
		sortBy: sortBy as unknown as Ref<Array<IDataTableSortItem>>,
		groupBy: groupBy as unknown as Ref<Array<IDataTableSortItem>>,
		search
	})

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const tableProps = computed(() => {
		return pickPassed(origamTableRef.value?.filterProps(props) ?? {}, wasPropPassed, OrigamTable)
	})

	const slotProps = computed(() => {
		return {
			page: page.value,
			itemsPerPage: itemsPerPage.value,
			sortBy: sortBy.value,
			pageCount: pageCount.value,
			toggleSort,
			setItemsPerPage,
			someSelected: someSelected.value,
			allSelected: allSelected.value,
			isSelected,
			select,
			selectAll,
			toggleSelect,
			isExpanded,
			toggleExpand,
			isGroupOpen,
			toggleGroup,
			items: paginatedItemsWithoutGroups.value.map((item) => item.raw),
			internalItems: paginatedItemsWithoutGroups.value,
			groupedItems: paginatedItems.value,
			columns: columns.value,
			headers: headers.value
		}
	})

	const dataTableHeadersProps = computed(() => {
		return pickPassed(origamDataTableHeadersRef.value?.filterProps(props) ?? {}, wasPropPassed, OrigamDataTableHeaders)
	})

	/*********************************************************
	 * Skeleton announcement
	 *
	 * @description
	 * While the rows are placeholders the table makes ONE announcement: a single visually hidden `<output>` (implicit `role="status"`) in the `top` slot of `<OrigamTable>`.
	 * @description
	 * That slot sits NEXT TO the `<table>`, where an `<output>` is valid HTML: inside the `<table>` only `<caption>` / `<tbody>`… are allowed and a `<tr>` cannot hold a live region.
	 * @description
	 * `<caption>` belongs to the consumer (`caption` prop), so it is not borrowed.
	 * @description
	 * The rows and cells are `aria-hidden` (`<OrigamDataTableRows>`) and the table root carries `aria-busy`.
	 ********************************************************/
	const {t} = useLocale()

	/*********************************************************
	 * Skeleton state
	 *
	 * @description
	 * Only the explicit `{ type: 'skeleton', ... }` form selects the skeleton, so the bag is read straight from `loading`.
	 * @description
	 * Handing `props` to `useLoader` made vue-tsc (marketing ratchet) reject the props object against `ILoaderProps`.
	 ********************************************************/
	const skeletonConfig = computed(() => {
		const loading = props.loading

		return typeof loading === 'object' && loading !== null && loading.type === LOADER_KIND.SKELETON ? loading : null
	})

	const isSkeletonLoading = computed(() => skeletonConfig.value !== null)

	const skeletonAnnouncement = computed(() => {
		const {group} = splitSkeletonOverrides(skeletonConfig.value, props.loadingText ?? 'origam.data_iterator.loading_text')

		return t(group.label ?? '')
	})

	const dataTableRowsProps = computed(() => {
		return origamDataTableRowsRef.value?.filterProps(props, ['class', 'style', 'id', 'items'])
	})

	// Merges fallthrough attrs with the filtered rows props.
	// Typed as `Record<string, unknown>` to prevent TS from widening
	// `class`/`style` to include `null | false` (from `useAttrs()`)
	// which `OrigamDataTableRows` does not accept.
	const dataTableRowsBindProps = computed((): Record<string, unknown> => {
		return { ...attrs, ...dataTableRowsProps.value } as Record<string, unknown>
	})

	const dataTableFooterProps = computed(() => {
		return pickPassed(origamDataTableFooterRef.value?.filterProps(props, ['class', 'style', 'id']) ?? {}, wasPropPassed, OrigamDataTableFooter)
	})

	/*********************************************************
	 * Forwarded slots (#550, critere C7)
	 *
	 * @description
	 * `<origam-data-table-rows>` et `<origam-data-table-headers>` etaient
	 * montes SANS enfant : les slots `loading` / `no-data` / `item` /
	 * `group-header` / `expanded-row`, ceux du GroupHeaderRow et toute la
	 * famille colonne (`item.{cle}` / `header.{cle}`) etaient declares plus
	 * bas dans l'arbre et inatteignables depuis `<origam-data-table>`.
	 *
	 * @description
	 * Le relais est une INTERSECTION : seuls les noms que le consommateur a
	 * reellement passes sont renvoyes, et uniquement vers l'enfant qui les
	 * rend. `header.mobile` et `header.loader` sont deja forwardes
	 * explicitement plus haut, d'ou leur exclusion des noms de colonne.
	 ********************************************************/
	const rowsSlotNames = computed(() => {
		return pickDataTableRowsSlotNames(Object.keys(slots))
	})
	const headerColumnSlotNames = computed(() => {
		return pickDataTableHeaderColumnSlotNames(Object.keys(slots))
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const dataTableStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const dataTableClasses = computed(() => {
		return [
			'origam-data-table',
			{
				'origam-data-table--show-select': props.showSelect,
				'origam-data-table--loading': props.loading
			},
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(dataTableStyles, () => props.id)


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
	@use '../../assets/scss/helpers' as ds;

	.origam-data-table__announcement {
		@include ds.ds-visually-hidden;
	}

	.origam-data-table {
		width: var(--origam-data-table---width, 100%);
		background-color: var(--origam-data-table---background-color, var(--origam-color__surface---default));
		color: var(--origam-data-table---color, var(--origam-color__text---primary));

		&__table {
			width: 100%;
			border-collapse: var(--origam-data-table---border-collapse, separate);
			border-spacing: var(--origam-data-table---border-spacing, 0)
		}

		&--loading {
			/*********************************************************
			 * #818 — le voile de chargement epargne les EN-TETES
			 *
			 * @description
			 * Un libelle de colonne n'est pas la donnee en cours de
			 * rafraichissement : c'est la structure du tableau, elle
			 * reste lisible pendant le chargement. Le voile s'applique
			 * donc au corps, pas a l'en-tete.
			 *
			 * @description
			 * Mesure axe-core (Chromium, theme origam clair) : l'en-tete
			 * peint `--origam-color__action--primary---fgSubtle`
			 * (#6d28d9) ; a 0.5 sur blanc il composite en #b694ec, soit
			 * 2.38:1 — tres sous les 4.5:1 de l'AA. Remonter l'opacite ne
			 * sauve pas la regle : il faudrait >= 0.82 pour repasser AA,
			 * et un voile a 0.82 n'est plus un voile.
			 ********************************************************/
			&:deep(.origam-data-table-cell:not(.origam-data-table-header-cell)) {
				opacity: var(--origam-data-table--loading---opacity, 0.5);
			}
		}
	}
</style>

