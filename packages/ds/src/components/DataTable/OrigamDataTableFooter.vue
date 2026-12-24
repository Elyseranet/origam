<template>
	<div
			:id="id"
			:class="dataTableFooterClasses"
			:style="dataTableFooterStyles"
	>
		<!-- #1162 : gutter nul — la marge negative du Row rognait le libelle a gauche -->
		<origam-row
				:gutters="ROW_GUTTER.NONE"
				v-bind="rowProps"
		>
			<slot name="prepend"/>

			<div class="origam-data-table-footer__items-per-page">
				<span :id="itemsPerPageLabelId">{{ t(itemsPerPageText) }}</span>

				<origam-select
						:aria-labelledby="itemsPerPageLabelId"
						:density="DENSITY.COMPACT"
						:items="itemsPerPageOptions"
						:model-value="itemsPerPage"
						hide-details
						@update:model-value="handleUpdateItemsPerPage"
				/>
			</div>

			<div class="origam-data-table-footer__info">
				<span>{{ t(pageText, !itemsLength ? 0 : startIndex + 1, stopIndex, itemsLength) }}</span>
			</div>

			<div class="origam-data-table-footer__pagination">
				<origam-pagination
						v-model:model-value="currentPage"
						:density="DENSITY.COMPACT"
						:length="length"
						:total-visible="showCurrentPage ? 0 : 1"
						rounded
						show-first-last-page
						v-bind="paginationProps"
				/>
			</div>

			<slot name="append"/>
		</origam-row>
	</div>
</template>

<script
		lang="ts"
		setup
>
	import OrigamPagination from '../Pagination/OrigamPagination.vue'
	import OrigamRow from '../Grids/OrigamRow.vue'
	import OrigamSelect from '../Select/OrigamSelect.vue'

	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePagination } from '../../composables/DataTable/pagination.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { ROW_GUTTER } from '../../enums/Grids/row.enum'

	import type { IDataTableFooterEmits, IDataTableFooterProps, IDataTableFooterSlots } from '../../interfaces/DataTable/footer.interface'

	import { computed, StyleValue } from "vue"
	import { pick } from '../../utils/Commons/commons.util'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IDataTableFooterProps>(), {
		itemsPerPageOptions: () => [
			{value: 10, title: '10'},
			{value: 25, title: '25'},
			{value: 50, title: '50'},
			{value: 100, title: '100'},
			{value: -1, title: 'origam.data_footer.items_per_page_all'}
		],
		itemsPerPageText: 'origam.data_footer.items_per_page_text',
		pageText: 'origam.data_footer.page_text',
		firstPageLabel: 'origam.data_footer.first_page',
		prevPageLabel: 'origam.data_footer.prev_page',
		nextPageLabel: 'origam.data_footer.next_page',
		lastPageLabel: 'origam.data_footer.last_page',
		showCurrentPage: true
	})

	defineEmits<IDataTableFooterEmits>()

	defineSlots<IDataTableFooterSlots>()

	const {filterProps} = useProps<IDataTableFooterProps>(props)
	const {t} = useLocale()

	
	/*********************************************************
	 * Composables
	 ********************************************************/

	const {page, pageCount, startIndex, stopIndex, itemsLength, itemsPerPage, setItemsPerPage} = usePagination()

	const itemsPerPageOptions = computed(() => (
			props.itemsPerPageOptions.map((option) => {
				if (typeof option === 'number') {
					return {
						value: option,
						title: option === -1
								? t('origam.data_footer.items_per_page_all')
								: String(option)
					}
				}

				return {
					...option,
					title: !isNaN(Number(option.title)) ? option.title : t(option.title)
				}
			})
	))
	const length = computed(() => {
		return pageCount.value
	})
	const currentPage = computed({
		get: () => {
			return page.value
		},
		set: (value) => {
			page.value = value
		}
	})

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleUpdateItemsPerPage = (v: number) => {
		setItemsPerPage(Number(v))
	}

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	/*********************************************************
	 * Libelles de navigation (#550, critere C7)
	 *
	 * @description
	 * `firstPageLabel` / `prevPageLabel` / `nextPageLabel` /
	 * `lastPageLabel` etaient declarees, defaultees sur de vraies cles
	 * i18n, exposees par la story — et mortes. `filterProps` interroge le
	 * schema de `<origam-pagination>`, dont les props homologues
	 * s'appellent `firstAriaLabel` / `previousAriaLabel` /
	 * `nextAriaLabel` / `lastAriaLabel` : `pick()` ne retenait donc jamais
	 * ces quatre cles, qui n'atterrissaient meme pas en attribut HTML.
	 *
	 * @description
	 * Le renommage se fait ici plutot que sur l'interface : retirer les
	 * quatre props casserait le type d'un consommateur pour une prop qui,
	 * elle, a manifestement un sens.
	 ********************************************************/
	const wasPropPassed = usePassedProps(props)
	const rowProps = computed(() => {
		return pickPassed(pick(props, ['align', 'alignSm', 'alignMd', 'alignLg', 'alignXl', 'alignXxl']), wasPropPassed)
	})

	const paginationProps = computed(() => {
		return {
			...filterPropsOf(OrigamPagination, props, ['class', 'style', 'id', 'totalVisible', 'modelValue', 'length', 'rounded', 'showFirstLastPage', 'density']),
			firstAriaLabel: t(props.firstPageLabel),
			previousAriaLabel: t(props.prevPageLabel),
			nextAriaLabel: t(props.nextPageLabel),
			lastAriaLabel: t(props.lastPageLabel)
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const dataTableFooterClasses = computed(() => {
		return [
			'origam-data-table-footer',
			props.class
		]
	})
	const dataTableFooterStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(dataTableFooterStyles, () => props.id)

	/*********************************************************
	 * itemsPerPageLabelId — nom accessible du selecteur (#371, C6)
	 *
	 * @description
	 * Le <span> « Items per page » est le libelle VISIBLE du selecteur,
	 * mais rien ne les associait : le champ ressortait annonce « Open ».
	 * On lui donne un id derive de celui du pied de table, et le select
	 * le reference par `aria-labelledby` — qui prime sur `aria-label`
	 * dans le calcul du nom accessible.
	 *
	 * @description
	 * ⛔ `<label for>` n'est pas jouable : l'id du <input> est genere a
	 * l'interieur d'<OrigamSelect> et n'est pas expose ici. Et passer
	 * `:label="…"` ne l'est pas davantage — un `const label` de setup
	 * masque la prop homonyme dans le template d'OrigamSelect, si bien
	 * que son `aria-label` vaut toujours « Open » / « Close ». Defaut
	 * amont, famille Select, remonte a part.
	 ********************************************************/
	const itemsPerPageLabelId = computed(() => {
		return `${id.value}-items-per-page-label`
	})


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
	.origam-data-table-footer {
		@at-root :global(#{&}) {
			align-items: var(--origam-data-table-footer---align-items, var(--origam-data-table__footer---align-items, center));
			background-color: var(--origam-data-table-footer---background-color, var(--origam-data-table__footer---background-color, var(--origam-color__surface---default)));
			color: var(--origam-data-table-footer---color, var(--origam-data-table__footer---color, var(--origam-color__text---primary)));
			display: var(--origam-data-table-footer---display, var(--origam-data-table__footer---display, flex));
			flex-wrap: var(--origam-data-table-footer---flex-wrap, var(--origam-data-table__footer---flex-wrap, wrap));
			justify-content: var(--origam-data-table-footer---justify-content, var(--origam-data-table__footer---justify-content, flex-end));
			padding-block: var(--origam-data-table-footer---padding-block, var(--origam-data-table__footer---padding-block, var(--origam-space---2, 8px)));
			padding-inline: var(--origam-data-table-footer---padding-inline, var(--origam-data-table__footer---padding-inline, var(--origam-space---1, 4px)));
		}

		&__items-per-page {
			@at-root :global(#{&}) {
				align-items: center;
				display: flex;
				justify-content: center;
				gap: var(--origam-data-table-footer__items-per-page---gap, var(--origam-data-table__footer---items-per-page-gap, var(--origam-space---2, 8px)));
			}

			> span {
				padding-inline-end: var(--origam-data-table-footer__items-per-page---padding-inline-end, var(--origam-data-table__footer---items-per-page-padding-inline-end, var(--origam-space---2, 8px)));
			}
		}

		&__info {
			@at-root :global(#{&}) {
				display: flex;
				justify-content: var(--origam-data-table-footer__info---justify-content, var(--origam-data-table__footer--info---justify-content, flex-end));
				min-width: var(--origam-data-table-footer__info---min-width, var(--origam-data-table__footer--info---min-width, 116px));
				padding-inline: var(--origam-data-table-footer__info---padding-inline, var(--origam-data-table__footer--info---padding-inline, var(--origam-space---4, 16px)));
			}
		}

		&__pagination {
			@at-root :global(#{&}) {
				align-items: center;
				display: flex;
				margin-inline-start: var(--origam-data-table-footer__pagination---margin-inline-start, var(--origam-data-table__footer---pagination-margin-inline-start, var(--origam-space---4, 16px)));
			}
		}
	}
</style>
