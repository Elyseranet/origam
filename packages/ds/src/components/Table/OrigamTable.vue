<template>
	<component
			:is="tag"
			:id="id"
			:class="tableClasses"
			:style="tableStyles"
			@mouseenter="onMouseenter"
			@mouseleave="onMouseleave"
	>
		<slot name="top"/>

		<div
				:ref="setWrapper"
				:aria-label="scrollAriaLabel"
				:aria-labelledby="scrollAriaLabelledby"
				:class="tableWrapperClasses"
				:role="scrollRole"
				:style="tableWrapperStyles"
				:tabindex="isOverflowing ? 0 : undefined"
		>
			<slot name="wrapper">
				<table
						:ref="setTable"
						:aria-rowcount="ariaRowcount || undefined"
				>
					<caption
							v-if="caption"
							:id="captionId"
							:class="['origam-table__caption', {'origam-table__caption--visible': captionVisible}]"
							:style="captionTypographyStyles"
					>{{ caption }}</caption>
					<slot name="default"/>
				</table>
			</slot>
		</div>

		<slot name="bottom"/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, shallowRef, StyleValue, useSlots } from 'vue'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useResizeObserver } from '../../composables/Commons/resizeObserver.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { INTENT } from '../../enums/Commons/intent.enum'
	import { intentFgExpr, surfaceBackgroundFor } from '../../utils/Commons/color.util'

	import type {
		ITableEmits,
		ITableProps,
		ITableSlots
	} from '../../interfaces/Table/table.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults, filterProps utility, and slot ref.
	 ********************************************************/

	const props = withDefaults(defineProps<ITableProps>(), {
		tag: 'div',
		density: DENSITY.DEFAULT
	})

	defineEmits<ITableEmits>()

	defineSlots<ITableSlots>()

	const {filterProps} = useProps<ITableProps>(props)

	const slots = useSlots()

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element and wrapper classes / styles.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	const {isOn: isHover, config: hoverState, classes: hoverClasses, set: onMouseenter, unset: onMouseleave} = useStateFlag(props, {state: 'hover'})
	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, undefined, hoverState)

	// Typography — 3 surfaces:
	//   'table'             → --origam-table---font-size         (root body)
	//   'table__caption'    → --origam-table__caption---font-size (caption element)
	//   'table__header-cell'→ --origam-table__header-cell---font-weight (cascades to :deep(th))
	const { typographyStyles: tableTypographyStyles } = useTypography(props, 'table')
	const { typographyStyles: captionTypographyStyles } = useTypography(props, 'table__caption')
	const { typographyStyles: headerCellTypographyStyles } = useTypography(props, 'table__header-cell')

	const headerSurfaceStyles = computed(() => {
		const bg = surfaceBackgroundFor(props.headerBgColor as string | undefined)
		if (!bg) return {}
		return {
			'--origam-table__header-cell---background-color': bg,
			...(props.headerBgColor === INTENT.ACCENT && { '--origam-table__header-cell---color': intentFgExpr(INTENT.ACCENT, 'default') })
		}
	})

	const tableStyles = computed(() => {
		return [
			colorStyles.value,
			borderStyles.value,
			roundedStyles.value,
			paddingStyles.value,
			marginStyles.value,
			tableTypographyStyles.value,
			headerCellTypographyStyles.value,
			headerSurfaceStyles.value,
			props.style
		] as StyleValue
	})
	const tableClasses = computed(() => {
		return [
			'origam-table',
			{
				'origam-table--fixed-header': props.fixedHeader,
				'origam-table--fixed-footer': props.fixedFooter,
				'origam-table--has-top': slots.top,
				'origam-table--has-bottom': slots.bottom
			},
			densityClasses.value,
			hoverClasses.value,
			colorClasses.value,
			borderClasses.value,
			roundedClasses.value,
			elevationClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const tableWrapperStyles = computed(() => {
		return [
			dimensionStyles.value,
			props.style
		] as StyleValue
	})
	const tableWrapperClasses = computed(() => {
		return [
			'origam-table__wrapper',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(tableStyles, () => props.id)

	/*********************************************************
	 * Keyboard scrolling (#1549)
	 *
	 * @description
	 * Firefox and Safari do not make a scroll container keyboard-focusable
	 * (WCAG 2.1.1). Only when the content really overflows — an idle tab stop
	 * is a defect of its own — the wrapper gets `tabindex="0"`, and a name
	 * (`scrollableLabel`, else the `caption`) with `role="region"`: a region
	 * without a name is not a valid landmark, so without one it stays a bare tab stop.
	 * Overflow is read from the layout (ResizeObserver on the wrapper AND on the
	 * table), CSS cannot express it.
	 ********************************************************/
	const isOverflowing = shallowRef(false)
	const wrapperEl = shallowRef<HTMLElement | null>(null)

	const measure = () => {
		const el = wrapperEl.value

		isOverflowing.value = !!el && (el.scrollWidth > el.clientWidth || el.scrollHeight > el.clientHeight)
	}

	const {resizeRef: wrapperRef} = useResizeObserver(measure)
	const {resizeRef: tableRef} = useResizeObserver(measure)

	const setWrapper = (el: unknown) => {
		wrapperEl.value = (el as HTMLElement | null) ?? null
		wrapperRef.value = wrapperEl.value
	}
	const setTable = (el: unknown) => {
		tableRef.value = (el as HTMLElement | null) ?? null
	}

	const captionId = computed(() => `${id.value}-caption`)
	const scrollAriaLabel = computed(() => (isOverflowing.value && props.scrollableLabel) || undefined)
	const scrollAriaLabelledby = computed(() => (isOverflowing.value && !props.scrollableLabel && props.caption ? captionId.value : undefined))
	const scrollRole = computed(() => (scrollAriaLabel.value || scrollAriaLabelledby.value ? 'region' : undefined))


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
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
	.origam-table {
		@at-root :global(#{&}) {
			background-color: var(--origam-table---background-color, var(--origam-color__surface---default));
			color: var(--origam-table---color, var(--origam-color__text---primary));
			font-size: var(--origam-table---font-size, 0.875rem);
			border-radius: var(--origam-table---border-radius, 0);
			overflow: hidden;
		}

		&__caption {
			@at-root :global(#{&}) {
				position: absolute;
				width: 1px;
				height: 1px;
				padding: 0;
				margin: -1px;
				overflow: hidden;
				clip: rect(0, 0, 0, 0);
				white-space: nowrap;
				border: 0;
			}

			&--visible {
				position: static;
				width: auto;
				height: auto;
				padding: var(--origam-table__caption---padding, 8px 16px);
				margin: 0;
				overflow: visible;
				clip: auto;
				white-space: normal;
				font-size: var(--origam-table__caption---font-size, 0.875rem);
				color: var(--origam-table__caption---color, var(--origam-color__text---secondary));
				text-align: var(--origam-table__caption---text-align, start);
				font-weight: var(--origam-table__caption---font-weight, inherit);
			}
		}

		&__wrapper {
			@at-root :global(#{&}) {
				overflow-x: auto;
			}

			&:focus-visible {
				outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
				outline-offset: calc(var(--origam-border__width---2, 2px) * -1);
			}

			table {
				border-collapse: var(--origam-table---border-collapse, collapse);
				width: 100%;
			}

			:deep(th) {
				background-color: var(--origam-table__header-cell---background-color, var(--origam-color__surface---overlay));
				color: var(--origam-table__header-cell---color, var(--origam-color__text---primary));
				font-weight: var(--origam-table__header-cell---font-weight, 600);
				letter-spacing: var(--origam-table__header-cell---letter-spacing, inherit);
				text-transform: var(--origam-table__header-cell---text-transform, inherit);
				padding-block: var(--origam-table__header-cell---padding-block, 12px);
				padding-inline: var(--origam-table__header-cell---padding-inline, 16px);
				border-bottom: var(--origam-table__header-cell---border-bottom-width, 2px) solid var(--origam-table__header-cell---border-bottom-color, var(--origam-color__border---default));
				text-align: start;
			}

			:deep(td) {
				padding-block: var(--origam-table__cell---padding-block, 12px);
				padding-inline: var(--origam-table__cell---padding-inline, 16px);
				border-color: var(--origam-table__cell---border-color, var(--origam-color__border---subtle));
				border-style: solid;
				border-width: var(--origam-table__cell---border-top-width, 0) 0 var(--origam-table__cell---border-bottom-width, var(--origam-table__cell---border-width, 1px));
			}

			:deep(tr:hover td) {
				background-color: var(--origam-table__row---hover-background-color, var(--origam-color__surface---sunken));
			}
		}

		&--density-compact {
			--origam-table__header-cell---padding-block: 6px;
			--origam-table__header-cell---padding-inline: 8px;
			--origam-table__cell---padding-block: 6px;
			--origam-table__cell---padding-inline: 8px;
		}

		&--density-comfortable {
			--origam-table__header-cell---padding-block: 18px;
			--origam-table__header-cell---padding-inline: 24px;
			--origam-table__cell---padding-block: 18px;
			--origam-table__cell---padding-inline: 24px;
		}

		&--rounded {
			--origam-table---border-radius: var(--origam-table--rounded---border-radius, 4px);
		}

		&--rounded-x-small {
			--origam-table---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-table---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-table---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-table---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-table---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-table---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--fixed-header {
			.origam-table__wrapper {
				overflow-y: auto;
			}

			:deep(thead th) {
				position: sticky;
				top: 0;
				z-index: 1;
				background-color: var(--origam-table__header-cell---background-color, var(--origam-color__surface---overlay));
			}
		}

		&--fixed-footer {
			.origam-table__wrapper {
				overflow-y: auto;
			}

			:deep(tfoot td),
			:deep(tfoot th) {
				position: sticky;
				bottom: 0;
				z-index: 1;
				background-color: var(--origam-table__header-cell---background-color, var(--origam-color__surface---overlay));
			}
		}
	}
</style>
