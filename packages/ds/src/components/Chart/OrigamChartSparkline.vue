<template>
	<figure
			:id="id"
			class="origam-chart-sparkline"
			:class="rootClasses"
			:style="[rootStyles, marginStyles, paddingStyles, backgroundColorStyles, elevationStyles, roundedStyles, borderStyles]"
			:aria-label="ariaLabel"
			data-cy="origam-chart-sparkline"
	>
		<svg
				ref="svgRef"
				class="origam-chart-sparkline__svg"
				:viewBox="`0 0 ${ svgWidth } ${ svgHeight }`"
				:role="CHART_SVG_ROLE"
				:aria-label="svgAriaLabel"
				data-cy="origam-chart-sparkline-svg"
				@keydown="onChartKeydown"
				@mousemove="onSvgMouseMove"
				@mouseleave="onSvgMouseLeave"
				@click="onSvgClick"
		>
			<title>{{ svgTitle }}</title>
			<desc>{{ svgDesc }}</desc>

			<g
					v-if="type === 'column'"
					class="origam-chart-sparkline__bars"
					data-cy="origam-chart-sparkline-bars"
			>
				<rect
						v-for="bar in columnBars"
						:key="`bar-${ bar.index }`"
						class="origam-chart-sparkline__bar"
						:x="bar.x"
						:y="bar.y"
						:width="bar.width"
						:height="bar.height"
						:style="{ fill: resolvedColor }"
						tabindex="-1"
						data-chart-point
						role="button"
						:aria-label="pointAriaLabel(bar.index)"
						:data-cy="`origam-chart-sparkline-bar-${ bar.index }`"
						@click.stop="onPointClick(bar.index, $event)"
						@keydown.enter.prevent="onPointClick(bar.index, $event)"
						@keydown.space.prevent="onPointClick(bar.index, $event)"
				/>
			</g>

			<g
					v-else-if="type === 'bar'"
					class="origam-chart-sparkline__bars origam-chart-sparkline__bars--horizontal"
					data-cy="origam-chart-sparkline-hbars"
			>
				<rect
						v-for="bar in horizontalBars"
						:key="`hbar-${ bar.index }`"
						class="origam-chart-sparkline__bar origam-chart-sparkline__bar--horizontal"
						:x="bar.x"
						:y="bar.y"
						:width="bar.width"
						:height="bar.height"
						:style="{ fill: resolvedColor }"
						tabindex="-1"
						data-chart-point
						role="button"
						:aria-label="pointAriaLabel(bar.index)"
						:data-cy="`origam-chart-sparkline-hbar-${ bar.index }`"
						@click.stop="onPointClick(bar.index, $event)"
						@keydown.enter.prevent="onPointClick(bar.index, $event)"
						@keydown.space.prevent="onPointClick(bar.index, $event)"
				/>
			</g>

			<g
					v-else
					class="origam-chart-sparkline__lines"
					data-cy="origam-chart-sparkline-lines"
			>
				<path
						v-if="type === 'area' && areaPath"
						class="origam-chart-sparkline__area"
						:d="areaPath"
						:style="{ fill: resolvedColor, fillOpacity: '0.2', stroke: 'none' }"
						data-cy="origam-chart-sparkline-area"
				/>

				<path
						v-if="linePath"
						class="origam-chart-sparkline__line"
						:d="linePath"
						:style="{ fill: 'none', stroke: resolvedColor, strokeWidth: lineWidth, strokeLinecap: 'round', strokeLinejoin: 'round' }"
						data-cy="origam-chart-sparkline-line"
				/>

				<circle
						v-for="pt in markerPoints"
						:key="`marker-${ pt.index }`"
						class="origam-chart-sparkline__marker"
						:cx="pt.cx"
						:cy="pt.cy"
						:r="markerSize"
						:style="{ fill: resolvedColor }"
						tabindex="-1"
						data-chart-point
						role="button"
						:aria-label="pointAriaLabel(pt.index)"
						:data-cy="`origam-chart-sparkline-marker-${ pt.index }`"
						@click.stop="onPointClick(pt.index, $event)"
						@keydown.enter.prevent="onPointClick(pt.index, $event)"
						@keydown.space.prevent="onPointClick(pt.index, $event)"
				/>
			</g>

			<circle
					v-for="m in specialMarkers"
					:key="`special-${ m.role }-${ m.dataIndex }`"
					class="origam-chart-sparkline__special-marker"
					:class="`origam-chart-sparkline__special-marker--${ m.role }`"
					:cx="m.cx"
					:cy="m.cy"
					:r="m.r"
					:style="{ fill: m.fill }"
					tabindex="-1"
					data-chart-point
					role="button"
					:aria-label="pointAriaLabel(m.dataIndex)"
					:data-cy="`origam-chart-sparkline-special-${ m.role }`"
					@click.stop="onPointClick(m.dataIndex, $event)"
					@keydown.enter.prevent="onPointClick(m.dataIndex, $event)"
					@keydown.space.prevent="onPointClick(m.dataIndex, $event)"
			/>
		</svg>

		<div
				v-if="showTooltip && hoveredIndex !== null && tooltipPoint"
				class="origam-chart-sparkline__tooltip origam-chart__tooltip"
				role="tooltip"
				:style="tooltipStyle"
				data-cy="origam-chart-sparkline-tooltip"
		>
			<slot
					name="tooltip"
					:point="tooltipPoint"
					:series="activeSeries"
					:index="hoveredIndex"
			>
				<span class="origam-chart-sparkline__tooltip-value">{{ tooltipPoint.y }}</span>
			</slot>
		</div>

		<div
				v-if="showEmpty"
				class="origam-chart-sparkline__empty origam-chart__empty"
				data-cy="origam-chart-sparkline-empty"
		>
			<slot name="empty">
				<span>—</span>
			</slot>
		</div>
	</figure>
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * OrigamChartSparkline
	 *
	 * @description
	 * Compact chart without axes, made to sit inside text, a table cell
	 * or a card.
	 ********************************************************/

	import { CHART_SIZE_FALLBACK, CHART_SVG_ROLE } from '../../consts/Chart/chart.const'
	import {
		computed,
		ref,
		type StyleValue
	} from 'vue'

	import { useChartRoving } from '../../composables/Chart/chart-roving.composable'
	import { useChartSize } from '../../composables/Chart/chart-size.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useUnsupportedProp } from '../../composables/Commons/unsupportedProp.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'

	import type { IChartPoint } from '../../interfaces/Chart/chart-point.interface'
	import type { IChartSparklineEmits, IChartSparklineKind, IChartSparklineProps, IChartSparklineSlots } from '../../interfaces/Chart/chart-sparkline.interface'

	import { intentIndicatorExpr, isIntent } from '../../utils/Commons/color.util'

	import type { TIntent } from '../../types/Commons/intent.type'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Sparkline — tiny inline chart for table cells, KPI cards,
	 * and dashboards. No axes, no legend, no grid.
	 *
	 * Supports `line`, `area`, `column`, and `bar` rendering.
	 * A single `color` prop drives the entire paint; no palette
	 * cycling. Marker circles can be shown for all points
	 * (`showMarkers`) or exclusively for the min / max / last
	 * special points.
	 *
	 * `withDefaults` literals only, per CLAUDE.md.
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartSparkline'
	})

	const props = withDefaults(defineProps<IChartSparklineProps>(), {
		type: 'line',
		color: 'primary',
		lineWidth: 1.5,
		showMarkers: false,
		showMin: false,
		showMax: false,
		showLast: true,
		markerSize: 2.5,
		width: 120,
		height: 30,
		showTooltip: false,
		animated: false,
		animationDuration: 600,
		title: undefined,
		subtitle: undefined,
		aspectRatio: undefined
	})

	const emit = defineEmits<IChartSparklineEmits>()

	const { t } = useLocale()

	defineSlots<IChartSparklineSlots>()

	const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(props, 'bgColor')
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { borderClasses, borderStyles } = useBorder(props)

	/*********************************************************
	 * Measured SVG coordinate space — viewBox follows the rendered box
	 * (useChartSize), 1 unit = 1 px, so strokes and markers are not
	 * stretched. 120x30 is the pre-measure fallback.
	 ********************************************************/
	const { resizeRef: svgRef, width: svgWidth, height: svgHeight } = useChartSize(CHART_SIZE_FALLBACK.sparkline)
	const { onKeydown: onChartKeydown } = useChartRoving(svgRef)
	const PADDING_X = 2
	const PADDING_Y = 2

	/*********************************************************
	 * Data extraction — first series, numeric values only.
	 ********************************************************/
	const activeSeries = computed(() => props.series?.[0] ?? null)

	const values = computed<Array<number>>(() => {
		const s = activeSeries.value
		if (!s?.data?.length) return []
		return (s.data as Array<number | { y: number }>).map((d) =>
			typeof d === 'number' ? d : d.y
		).filter((v) => Number.isFinite(v))
	})

	const showEmpty = computed(() => values.value.length === 0)

	/*********************************************************
	 * Colour resolution — intent token or raw CSS.
	 ********************************************************/
	const resolveColor = (raw: TIntent | string): string => {
		if (isIntent(raw)) return intentIndicatorExpr(raw as TIntent)
		if (/^(#|rgb|hsl|var|currentColor|transparent)/i.test(raw)) return raw
		return 'currentColor'
	}

	const resolvedColor = computed(() => resolveColor(props.color))

	const MIN_COLOR = 'var(--origam-color__feedback--danger---bg, #ef4444)'
	const MAX_COLOR = 'var(--origam-color__feedback--success---bg, #22c55e)'

	/*********************************************************
	 * Scale helpers — map data values to SVG coordinates.
	 ********************************************************/
	const plotX0 = PADDING_X
	const plotX1 = computed(() => svgWidth.value - PADDING_X)
	const plotY0 = PADDING_Y
	const plotY1 = computed(() => svgHeight.value - PADDING_Y)

	const dataMin = computed(() => {
		if (!values.value.length) return 0
		return Math.min(...values.value)
	})

	const dataMax = computed(() => {
		if (!values.value.length) return 1
		return Math.max(...values.value)
	})

	const scaleX = computed(() => {
		const n = values.value.length
		if (n < 2) return (_i: number) => (plotX0 + plotX1.value) / 2
		return (i: number) => plotX0 + (i / (n - 1)) * (plotX1.value - plotX0)
	})

	const scaleY = computed(() => {
		const min = dataMin.value
		const max = dataMax.value
		const range = max - min || 1
		return (v: number) => plotY1.value - ((v - min) / range) * (plotY1.value - plotY0)
	})

	/*********************************************************
	 * Point coordinates — array of {cx, cy, index}.
	 ********************************************************/
	const points = computed(() =>
		values.value.map((v, i) => ({
			cx: scaleX.value(i),
			cy: scaleY.value(v),
			index: i,
			value: v
		}))
	)

	/*********************************************************
	 * Line / area paths — built from the point list.
	 ********************************************************/
	const linePath = computed<string | null>(() => {
		const pts = points.value
		if (pts.length < 2) return null
		const d = pts.map((p, i) => `${ i === 0 ? 'M' : 'L' } ${ p.cx } ${ p.cy }`).join(' ')
		return d
	})

	const areaPath = computed<string | null>(() => {
		const pts = points.value
		if (pts.length < 2) return null
		const line = pts.map((p, i) => `${ i === 0 ? 'M' : 'L' } ${ p.cx } ${ p.cy }`).join(' ')
		const close = `L ${ pts[pts.length - 1].cx } ${ plotY1.value } L ${ pts[0].cx } ${ plotY1.value } Z`
		return `${ line } ${ close }`
	})

	/*********************************************************
	 * Regular markers — shown when showMarkers is true.
	 ********************************************************/
	const markerPoints = computed(() => {
		if (!props.showMarkers) return []
		return points.value
	})

	/*********************************************************
	 * Column bars — vertical rectangles for `type === 'column'`.
	 ********************************************************/
	const columnBars = computed(() => {
		const pts = points.value
		if (!pts.length) return []
		const n = pts.length
		const totalW = plotX1.value - plotX0
		const barW = Math.max(1, (totalW / n) * 0.7)
		const gap = totalW / n
		const min = dataMin.value
		const max = dataMax.value
		const range = max - min || 1

		return pts.map((p, i) => {
			const barH = Math.max(1, ((p.value - min) / range) * (plotY1.value - plotY0))
			const x = plotX0 + i * gap + (gap - barW) / 2
			const y = plotY1.value - barH
			return { index: i, x, y, width: barW, height: barH }
		})
	})

	/*********************************************************
	 * Horizontal bars — for `type === 'bar'`.
	 ********************************************************/
	const horizontalBars = computed(() => {
		const n = values.value.length
		if (!n) return []
		const totalH = plotY1.value - plotY0
		const barH = Math.max(1, (totalH / n) * 0.7)
		const gap = totalH / n
		const min = dataMin.value
		const max = dataMax.value
		const range = max - min || 1

		return values.value.map((v, i) => {
			const barW = Math.max(1, ((v - min) / range) * (plotX1.value - plotX0))
			const y = plotY0 + i * gap + (gap - barH) / 2
			return { index: i, x: plotX0, y, width: barW, height: barH }
		})
	})

	/*********************************************************
	 * Special markers — min, max, last.
	 ********************************************************/
	const minIndex = computed(() => {
		const vs = values.value
		if (!vs.length) return -1
		let idx = 0
		for (let i = 1; i < vs.length; i++) {
			if (vs[i] < vs[idx]) idx = i
		}
		return idx
	})

	const maxIndex = computed(() => {
		const vs = values.value
		if (!vs.length) return -1
		let idx = 0
		for (let i = 1; i < vs.length; i++) {
			if (vs[i] > vs[idx]) idx = i
		}
		return idx
	})

	const specialMarkers = computed<Array<IChartSparklineKind>>(() => {
		const pts = points.value
		if (!pts.length) return []
		const result: Array<IChartSparklineKind> = []
		const r = props.markerSize

		if (props.showMin && minIndex.value >= 0) {
			const p = pts[minIndex.value]
			result.push({ cx: p.cx, cy: p.cy, r, fill: MIN_COLOR, role: 'min', dataIndex: minIndex.value })
		}

		if (props.showMax && maxIndex.value >= 0) {
			const p = pts[maxIndex.value]
			result.push({ cx: p.cx, cy: p.cy, r, fill: MAX_COLOR, role: 'max', dataIndex: maxIndex.value })
		}

		if (props.showLast && pts.length > 0) {
			const last = pts[pts.length - 1]
			const lastIdx = pts.length - 1
			const alreadyMarked = result.some((m) => m.dataIndex === lastIdx)
			if (!alreadyMarked) {
				result.push({ cx: last.cx, cy: last.cy, r, fill: resolvedColor.value, role: 'last', dataIndex: lastIdx })
			}
		}

		return result
	})

	/*********************************************************
	 * Tooltip hover state.
	 ********************************************************/
	const mousePos = ref<{ x: number, y: number }>({ x: 0, y: 0 })
	const hoveredIndex = ref<number | null>(null)

	const pointAt = (index: number): IChartPoint | null => {
		if (!activeSeries.value) return null
		const v = values.value[index]
		if (v === undefined) return null
		return {
			seriesIndex: 0,
			seriesName: activeSeries.value.name,
			dataIndex: index,
			x: index,
			y: v,
			color: resolvedColor.value
		}
	}

	const tooltipPoint = computed<IChartPoint | null>(() => {
		if (hoveredIndex.value === null) return null
		return pointAt(hoveredIndex.value)
	})

	const tooltipStyle = computed<StyleValue>(() => ({
		left: `${ mousePos.value.x + 8 }px`,
		top: `${ mousePos.value.y - 28 }px`
	}))

	/*********************************************************
	 * nearestIndexFromEvent
	 *
	 * @description
	 * Nearest data-point index for a mouse position on the SVG — shared
	 * by hover (tooltip) and click (`point-click`) so both agree on
	 * which point the pointer is over.
	 ********************************************************/
	const nearestIndexFromEvent = (event: MouseEvent): number | null => {
		const target = svgRef.value
		if (!target) return null
		const n = values.value.length
		if (!n) return null
		const rect = target.getBoundingClientRect()
		const relX = event.clientX - rect.left
		const ratio = relX / rect.width
		return Math.min(n - 1, Math.max(0, Math.round(ratio * (n - 1))))
	}

	const onSvgMouseMove = (event: MouseEvent) => {
		if (!props.showTooltip) return
		const target = svgRef.value
		if (!target) return
		const rect = target.getBoundingClientRect()
		mousePos.value = { x: event.clientX - rect.left, y: event.clientY - rect.top }
		hoveredIndex.value = nearestIndexFromEvent(event)
	}

	const onSvgMouseLeave = () => {
		hoveredIndex.value = null
	}

	/*********************************************************
	 * `point-click` — mouse / keyboard activation on a data point.
	 * Individually-rendered marks (markers, special min/max/last,
	 * bars) carry their own click/keydown handlers (see template);
	 * clicking anywhere else on the SVG falls back to the nearest
	 * point, so `line`/`area` sparklines without visible markers stay
	 * clickable too.
	 ********************************************************/
	const onPointClick = (index: number, event: MouseEvent | KeyboardEvent) => {
		const point = pointAt(index)
		if (!point) return
		emit('point-click', point, event)
	}

	const onSvgClick = (event: MouseEvent) => {
		const idx = nearestIndexFromEvent(event)
		if (idx === null) return
		onPointClick(idx, event)
	}

	/*********************************************************
	 * pointAriaLabel
	 *
	 * @description
	 * ⛔ issue #781 — the accessible name of each `role="button"` mark.
	 * `IChartSeries.name` is typed `string`, but nothing enforces it at
	 * RUNTIME: a JavaScript consumer omitting it, or passing `''`, produced
	 * a label starting on a dangling separator — measured on `develop`,
	 * `aria-label=", 0: 1"`, read aloud as "comma zero colon one, button".
	 * The mark stayed focusable and operable, so this is a name-quality
	 * defect, not the unnameable-role defect of #747 / #660 / #653: index
	 * and value are ALWAYS available here, so the DS can always name these
	 * marks. It just has to stop emitting the separator of an absent part.
	 ********************************************************/
	const pointAriaLabel = (index: number): string => {
		const point = pointAt(index)
		if (!point) return ''

		const seriesName = point.seriesName?.trim()
		const value = `${ index }: ${ point.y }`

		return seriesName ? `${ seriesName }, ${ value }` : value
	}

	/*********************************************************
	 * Root classes / styles.
	 ********************************************************/
	const rootClasses = computed(() => [
		{
			[`origam-chart-sparkline--${ props.type }`]: true,
			'origam-chart-sparkline--empty': showEmpty.value
		},
		backgroundColorClasses.value,
		elevationClasses.value,
		marginClasses.value,
		paddingClasses.value,
		roundedClasses.value,
		borderClasses.value,
		props.class
	])

	const {dimensionStyles} = useDimension(props)

	/*********************************************************
	 * Props heritees sans effet ici (#426)
	 *
	 * @description
	 * ⛔ Ces props sont declarees par `IChartBaseProps` et n'ont aucun
	 * effet sur ce composant. Elles ne sont ni retirees ni cablees a un
	 * comportement fictif : elles avertissent une fois, en dev, avec la
	 * raison exacte. Meme traitement que `OrigamChartGauge`.
	 ********************************************************/
	useUnsupportedProp(
		'OrigamChartSparkline',
		'categories',
		'a sparkline is a bare trend line: it draws no axis and no labels.',
		() => props.categories !== undefined
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'animated',
		'no animation is ever emitted — neither a CSS class nor an inline `animation` declaration.',
		() => props.animated === true
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'animationDuration',
		'nothing is animated, so there is no duration to apply.',
		() => props.animationDuration !== undefined && props.animationDuration !== 600
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'aspectRatio',
		'the root sizes itself from `width` / `height`; no `aspect-ratio` declaration is emitted.',
		() => props.aspectRatio !== undefined
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'fontSize',
		'a sparkline renders no text at all.',
		() => props.fontSize !== undefined
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'fontWeight',
		'a sparkline renders no text at all.',
		() => props.fontWeight !== undefined
	)
	useUnsupportedProp(
		'OrigamChartSparkline',
		'subtitle',
		'a sparkline renders no header — neither title nor subtitle.',
		() => props.subtitle !== undefined
	)

	/*********************************************************
	 * rootStyles
	 *
	 * @description
	 * ⛔ Ce bloc convertissait `width` / `height` a la main — et ignorait les
	 * cinq autres props de dimension qu'`IDimensionProps` declare. Un
	 * consommateur passant `maxHeight` ne voyait rien se produire, sans
	 * avertissement : la « half-implemented surface » que le CLAUDE.md du
	 * projet decrit nommement.
	 *
	 * @description
	 * `useDimension` couvre les sept, et son `convertToUnit` gere des cas
	 * qu'un convertisseur maison finit toujours par manquer : nombres,
	 * longueurs CSS, references a une propriete personnalisee, raccourcis
	 * d'`aspect-ratio`.
	 ********************************************************/
	const rootStyles = computed<StyleValue>(() => [
		dimensionStyles.value,
		{ display: 'inline-block' },
		props.style as StyleValue
	])

	/*********************************************************
	 * ARIA.
	 ********************************************************/
	const defaultAriaLabel = computed(() => t(`origam.chart.sparkline.aria_label_${ props.type }`))
	const ariaLabel = computed(() => props.title ?? defaultAriaLabel.value)
	const svgAriaLabel = computed(() => props.title ?? defaultAriaLabel.value)
	const svgTitle = computed(() => props.title ?? defaultAriaLabel.value)
	const svgDesc = computed(() =>
		t('origam.chart.sparkline.desc', values.value.length, {chart: defaultAriaLabel.value})
	)
</script>

<style
		lang="scss"
		scoped
>
	.origam-chart-sparkline {
		@at-root :global(#{&}) {
			position: relative;
			display: inline-block;
			box-sizing: border-box;
			vertical-align: middle;
		}

		// ⛔ #C2 — zero-specificity default so a scale-driven utility class
		// (`.origam--m-4` / `.origam--p-4` from `margin="4"` / `padding="4"`)
		// wins the cascade. Without `:where()`, this scoped rule's
		// [data-v-hash] pushes it to (0,2,0), beating the utility's (0,1,0),
		// and the `margin` / `padding` props' scale form go silently inert.
		// See CLAUDE.md "CSS-first" table — `:where(…)` is the documented
		// zero-specificity default.
		:where(&) {
			margin: 0;
			padding: 0;
		}

		&__svg {
			@at-root :global(#{&}) {
				display: block;
				width: 100%;
				height: 100%;
				overflow: visible;
			}
		}

		&__bar {
			@at-root :global(#{&}) {
				rx: var(--origam-chart-sparkline__bar---border-radius, 1);
			}
		}

		&__special-marker {
			@at-root :global(#{&}) {
				pointer-events: none;
			}

			&--min {
				stroke: var(--origam-chart-sparkline__marker-min---stroke, transparent);
				stroke-width: 0;
			}

			&--max {
				stroke: var(--origam-chart-sparkline__marker-max---stroke, transparent);
				stroke-width: 0;
			}

			&--last {
				stroke: var(--origam-chart-sparkline__marker-last---stroke, white);
				stroke-width: var(--origam-chart-sparkline__marker-last---stroke-width, 1);
			}
		}

		&__tooltip {
			@at-root :global(#{&}) {
				position: absolute;
				pointer-events: none;
				background-color: var(--origam-chart__tooltip---background-color, var(--origam-color__surface---overlay, #1f2937));
				color: var(--origam-chart__tooltip---color, #ffffff);
				padding: var(--origam-chart-sparkline__tooltip---padding, 2px 6px);
				border-radius: var(--origam-chart-sparkline__tooltip---border-radius, 4px);
				font-size: var(--origam-chart-sparkline__tooltip---font-size, 0.6875rem);
				white-space: nowrap;
				z-index: 10;
			}
		}

		&__tooltip-value {
			@at-root :global(#{&}) {
				font-weight: 600;
			}
		}

		&__empty {
			@at-root :global(#{&}) {
				position: absolute;
				inset: 0;
				display: flex;
				align-items: center;
				justify-content: center;
				color: var(--origam-chart__empty---color, var(--origam-color__text---secondary, #6b7280));
				font-size: var(--origam-chart-sparkline__empty---font-size, 0.75rem);
			}
		}
	}
</style>
