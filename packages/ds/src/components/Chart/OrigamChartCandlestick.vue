<template>
	<figure
			:id="id"
			class="origam-chart-candlestick"
			:class="rootClasses"
			:style="[rootStyles, dimensionStyles, marginStyles, paddingStyles, backgroundColorStyles, elevationStyles, roundedStyles, borderStyles, headerTypographyStyles]"
			:aria-label="ariaLabel"
			data-cy="origam-chart-candlestick"
	>
		<div
				v-if="hasTitleBlock"
				class="origam-chart-candlestick__header"
				data-cy="origam-chart-candlestick-header"
		>
			<slot name="title">
				<div
						v-if="title"
						class="origam-chart-candlestick__title"
				>
					{{ title }}
				</div>
				<div
						v-if="subtitle"
						class="origam-chart-candlestick__subtitle"
				>
					{{ subtitle }}
				</div>
			</slot>
		</div>

		<div
				class="origam-chart-candlestick__body"
				:class="bodyClasses"
				data-cy="origam-chart-candlestick-body"
		>
			<svg
					ref="svgRef"
					class="origam-chart-candlestick__svg origam-chart__svg"
					:class="svgClasses"
					:viewBox="`0 0 ${ svgWidth } ${ svgHeight }`"
					:role="CHART_SVG_ROLE"
					:aria-label="svgAriaLabel"
					preserveAspectRatio="xMidYMid meet"
					data-cy="origam-chart-candlestick-svg"
					@keydown="onChartKeydown"
					@mousemove="onSvgMouseMove"
					@mouseleave="onSvgMouseLeave"
			>
				<title>{{ svgTitle }}</title>
				<desc>{{ svgDesc }}</desc>

				<g
						v-if="showGrid"
						class="origam-chart-candlestick__grid"
						data-cy="origam-chart-candlestick-grid"
				>
					<line
							v-for="tick in yTicks"
							:key="`grid-y-${ tick.value }`"
							class="origam-chart-candlestick__grid-line"
							:x1="PADDING.left"
							:y1="tick.position"
							:x2="svgWidth - PADDING.right"
							:y2="tick.position"
							data-cy="origam-chart-candlestick-grid-line"
					/>
				</g>

				<g
						v-if="showAxis"
						class="origam-chart-candlestick__axis"
						data-cy="origam-chart-candlestick-axis"
				>
					<text
							v-for="tick in yTicks"
							:key="`y-label-${ tick.value }`"
							class="origam-chart-candlestick__axis-label origam-chart-candlestick__axis-label--y"
							:x="PADDING.left - 6"
							:y="tick.position"
							text-anchor="end"
							dominant-baseline="middle"
					>{{ tick.label }}</text>

					<text
							v-for="(candle, i) in candles"
							:key="`x-label-${ i }`"
							class="origam-chart-candlestick__axis-label origam-chart-candlestick__axis-label--x"
							:x="candle.cx"
							:y="svgHeight - PADDING.bottom + 14"
							text-anchor="middle"
							dominant-baseline="auto"
					>{{ formatXLabel(candle.datum.date, i) }}</text>
				</g>

				<g
						class="origam-chart__series"
						data-cy="origam-chart-candlestick-series"
				>
					<g
							v-for="candle in candles"
							:key="`candle-${ candle.index }`"
							class="origam-chart-candlestick__candle"
							:class="{
								'origam-chart-candlestick__candle--bullish': candle.isBullish,
								'origam-chart-candlestick__candle--bearish': !candle.isBullish,
								'origam-chart-candlestick__candle--active': hoveredIndex === candle.index
							}"
							tabindex="-1"
							data-chart-point
							role="button"
							:aria-label="candleAriaLabel(candle)"
							:data-cy="`origam-chart-candlestick-candle-${ candle.index }`"
							@click="onCandleActivate(candle, $event)"
							@keydown.enter.prevent="onCandleActivate(candle, $event)"
							@keydown.space.prevent="onCandleActivate(candle, $event)"
							@mouseenter="onCandleEnter(candle)"
							@mouseleave="onCandleLeave"
					>
						<line
								class="origam-chart-candlestick__wick"
								:x1="candle.cx"
								:y1="candle.wickTop"
								:x2="candle.cx"
								:y2="candle.wickBottom"
								:stroke-width="wickWidth"
								:style="{ stroke: candle.color }"
								:data-cy="`origam-chart-candlestick-wick-${ candle.index }`"
						/>
						<rect
								class="origam-chart-candlestick__body-rect"
								:x="candle.bodyX"
								:y="candle.bodyY"
								:width="candle.bodyWidth"
								:height="Math.max(candle.bodyHeight, 1)"
								:style="{ fill: candle.color }"
								:data-cy="`origam-chart-candlestick-body-${ candle.index }`"
						/>
					</g>
				</g>
			</svg>

			<origam-chart-tooltip
					v-if="showTooltip"
					:point="hoveredPoint"
					:series="hoveredSeries"
					:category="hoveredCategory"
					:x="mousePos.x"
					:y="mousePos.y"
					:y-axis-format="yAxisFormat"
			>
				<template
						v-if="$slots.tooltip && hoveredCandle"
						#default="bindings"
				>
					<slot
							name="tooltip"
							v-bind="enrichedTooltipBindings(bindings)"
					/>
				</template>
			</origam-chart-tooltip>

			<div
					v-if="showEmpty"
					class="origam-chart-candlestick__empty origam-chart__empty"
					data-cy="origam-chart-candlestick-empty"
			>
				<slot name="empty">
					<span>{{ t('origam.chart.no_data_text') }}</span>
				</slot>
			</div>
		</div>

		<origam-chart-legend
				v-if="showLegend"
				:items="legendItems"
				:position="legendPosition"
				@legend-click="onLegendClick"
				@series-toggle="onSeriesToggle"
		>
			<template
					v-if="$slots['legend-item']"
					#legend-item="bindings"
			>
				<slot
						name="legend-item"
						v-bind="bindings"
				/>
			</template>
		</origam-chart-legend>
	</figure>
</template>

<script
		lang="ts"
		setup
>
	import { CHART_SIZE_FALLBACK, CHART_SVG_ROLE } from '../../consts/Chart/chart.const'
	import {
		computed,
		ref,
		type StyleValue
	} from 'vue'

	import OrigamChartLegend from './OrigamChartLegend.vue'
	import OrigamChartTooltip from './OrigamChartTooltip.vue'

	import { useChartHeaderTypography } from '../../composables/Chart/chart-header-typography.composable'
	import { useChartSize } from '../../composables/Chart/chart-size.composable'
	import { useChartAnimationStyle } from '../../composables/Chart/chart-animation.composable'
	import { useChartRoving } from '../../composables/Chart/chart-roving.composable'
	import { useUnsupportedProp } from '../../composables/Commons/unsupportedProp.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'

	import type { IChartCandlestickCandle, IChartCandlestickEmits, IChartCandlestickDatum, IChartCandlestickProps, IChartCandlestickSlots } from '../../interfaces/Chart/chart-candlestick.interface'
	import type { IChartLegendItem } from '../../interfaces/Chart/chart.interface'
	import type { IChartPoint } from '../../interfaces/Chart/chart-point.interface'
	import type { IChartSeries } from '../../interfaces/Chart/chart-series.interface'

	import { intentIndicatorExpr, isChartRawColor, isIntent } from '../../utils/Commons/color.util'

	import type { TIntent } from '../../types/Commons/intent.type'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Financial OHLC candlestick chart. Renders one candle per datum:
	 * a rectangular body between open and close, plus a thin wick
	 * from low to high.
	 *
	 * - Bullish (close ≥ open): body filled with `bullishColor`
	 * - Bearish (close < open): body filled with `bearishColor`
	 *
	 * Y scale: auto from min(low)/max(high) + 5% padding, or
	 * overridden via `yMin`/`yMax` props.
	 *
	 * `withDefaults` literals only, per CLAUDE.md.
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartCandlestick'
	})

	const props = withDefaults(defineProps<IChartCandlestickProps>(), {
		height: 400,
		title: undefined,
		subtitle: undefined,
		bullishColor: 'success',
		bearishColor: 'danger',
		candleWidth: 0.6,
		wickWidth: 1,
		showLegend: false,
		legendPosition: 'bottom',
		showTooltip: true,
		showGrid: true,
		showAxis: true,
		animated: true,
		animationDuration: 600,
		aspectRatio: undefined,
		colorScheme: () => [],
		xAxisFormat: undefined,
		yAxisFormat: undefined,
		yMin: undefined,
		yMax: undefined
	})

	const emit = defineEmits<IChartCandlestickEmits>()

	defineSlots<IChartCandlestickSlots>()

	const { t } = useLocale()
	const { dimensionStyles } = useDimension(props)
	const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(props, 'bgColor')
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { borderClasses, borderStyles } = useBorder(props)
	const { headerTypographyStyles } = useChartHeaderTypography(props)
	const chartAnimationStyle = useChartAnimationStyle(props)

	/*********************************************************
	 * Static SVG box — fixed coordinate space, CSS scales it.
	 ********************************************************/
	const { resizeRef: svgRef, width: svgWidth, height: svgHeight } = useChartSize(CHART_SIZE_FALLBACK.candlestick)
	const { onKeydown: onChartKeydown } = useChartRoving(svgRef)
	const PADDING = { top: 20, right: 20, bottom: 36, left: 56 }
	const Y_TICK_COUNT = 5
	const Y_PAD_FRACTION = 0.05
	const MAX_X_LABELS = 10

	/*********************************************************
	 * Color resolution
	 ********************************************************/
	const resolveColor = (raw: TIntent | string | undefined): string => {
		if (!raw) return 'currentColor'
		if (isChartRawColor(raw)) {
			return raw
		}
		if (isIntent(raw)) {
			return intentIndicatorExpr(raw as TIntent)
		}
		return 'currentColor'
	}

	const bullishColorResolved = computed(() => resolveColor(props.bullishColor))
	const bearishColorResolved = computed(() => resolveColor(props.bearishColor))

	/*********************************************************
	 * useUnsupportedProp
	 *
	 * @description
	 * ⛔ #426 — `colorScheme` is inherited from `IChartBaseProps` but has no
	 * effect here: candle colour is a BINARY choice (bullishColor / bearishColor),
	 * not a per-series identity a rotating palette could drive. See #426 decision:
	 * neither wiring a fake behaviour nor removing the prop — warn instead.
	 ********************************************************/
	useUnsupportedProp(
		'OrigamChartCandlestick',
		'colorScheme',
		'candle colour is binary (bullishColor / bearishColor) — there is no per-series identity for a rotating palette to drive.',
		() => !!props.colorScheme?.length
	)

	/*********************************************************
	 * Data access helpers
	 ********************************************************/
	const rawData = computed<Array<IChartCandlestickDatum>>(() => {
		const series = props.series?.[0]
		if (!series?.data?.length) return []
		return series.data as unknown as Array<IChartCandlestickDatum>
	})

	const validData = computed(() =>
		rawData.value.filter(
			(d) =>
				d &&
				typeof d.open === 'number' &&
				typeof d.high === 'number' &&
				typeof d.low === 'number' &&
				typeof d.close === 'number' &&
				Number.isFinite(d.open) &&
				Number.isFinite(d.high) &&
				Number.isFinite(d.low) &&
				Number.isFinite(d.close)
		)
	)

	/*********************************************************
	 * Y scale
	 ********************************************************/
	const yDomain = computed(() => {
		if (!validData.value.length) return { min: 0, max: 1 }

		const allLows = validData.value.map((d) => d.low)
		const allHighs = validData.value.map((d) => d.high)
		const rawMin = Math.min(...allLows)
		const rawMax = Math.max(...allHighs)
		const range = rawMax - rawMin || 1
		const pad = range * Y_PAD_FRACTION

		return {
			min: props.yMin !== undefined ? props.yMin : rawMin - pad,
			max: props.yMax !== undefined ? props.yMax : rawMax + pad
		}
	})

	const plotTop = PADDING.top
	const plotBottom = computed(() => svgHeight.value - PADDING.bottom)
	const plotHeight = computed(() => plotBottom.value - plotTop)

	const yToSvg = (value: number): number => {
		const { min, max } = yDomain.value
		const range = max - min || 1
		return plotBottom.value - ((value - min) / range) * plotHeight.value
	}

	/*********************************************************
	 * Y ticks
	 ********************************************************/
	const yTicks = computed(() => {
		const { min, max } = yDomain.value
		const range = max - min || 1
		const step = range / (Y_TICK_COUNT - 1)
		return Array.from({ length: Y_TICK_COUNT }, (_, i) => {
			const value = min + i * step
			return {
				value,
				position: yToSvg(value),
				label: props.yAxisFormat ? props.yAxisFormat(value) : value.toFixed(0)
			}
		})
	})

	/*********************************************************
	 * Candle geometry
	 ********************************************************/
	const candles = computed<Array<IChartCandlestickCandle>>(() => {
		const data = validData.value
		const count = data.length
		if (!count) return []

		const plotLeft = PADDING.left
		const plotRight = svgWidth.value - PADDING.right
		const plotWidth = plotRight - plotLeft
		const slotW = plotWidth / count
		const candleHalfW = (slotW * props.candleWidth) / 2

		return data.map((datum, index) => {
			const cx = plotLeft + (index + 0.5) * slotW
			const isBullish = datum.close >= datum.open

			const yOpen = yToSvg(datum.open)
			const yClose = yToSvg(datum.close)
			const yHigh = yToSvg(datum.high)
			const yLow = yToSvg(datum.low)

			const bodyY = Math.min(yOpen, yClose)
			const bodyHeight = Math.abs(yClose - yOpen)

			const change = datum.close - datum.open
			const changePct = datum.open !== 0 ? (change / datum.open) * 100 : 0

			return {
				index,
				datum,
				cx,
				bodyX: cx - candleHalfW,
				bodyY,
				bodyWidth: candleHalfW * 2,
				bodyHeight,
				wickTop: yHigh,
				wickBottom: yLow,
				color: isBullish ? bullishColorResolved.value : bearishColorResolved.value,
				isBullish,
				change,
				changePct
			}
		})
	})

	/*********************************************************
	 * X-axis label formatting (show up to MAX_X_LABELS)
	 ********************************************************/
	const formatXLabel = (date: string, index: number): string => {
		const count = candles.value.length
		if (count > MAX_X_LABELS) {
			const step = Math.ceil(count / MAX_X_LABELS)
			if (index % step !== 0 && index !== count - 1) return ''
		}
		if (props.xAxisFormat) return props.xAxisFormat(date)
		return date
	}

	/*********************************************************
	 * Legend — one entry per series (not per candle)
	 ********************************************************/
	const legendItems = computed<Array<IChartLegendItem>>(() => {
		if (!props.series?.length) return []
		return props.series.map((s, i) => ({
			series: s,
			index: i,
			color: bullishColorResolved.value,
			visible: s.visible !== false
		}))
	})

	/*********************************************************
	 * Hover / tooltip
	 ********************************************************/
	const mousePos = ref<{ x: number, y: number }>({ x: 0, y: 0 })
	const hoveredIndex = ref<number | null>(null)

	const hoveredCandle = computed<IChartCandlestickCandle | null>(() => {
		if (hoveredIndex.value === null) return null
		return candles.value.find((c) => c.index === hoveredIndex.value) ?? null
	})

	const hoveredPoint = computed<IChartPoint | null>(() => {
		const c = hoveredCandle.value
		if (!c || !props.series?.[0]) return null
		return {
			seriesIndex: 0,
			seriesName: props.series[0].name,
			dataIndex: c.index,
			x: c.datum.date,
			y: c.datum.close,
			color: c.color
		}
	})

	const hoveredSeries = computed<IChartSeries | null>(() => {
		if (!hoveredCandle.value || !props.series?.[0]) return null
		return props.series[0]
	})

	const hoveredCategory = computed<string | number>(() =>
		hoveredCandle.value?.datum.date ?? ''
	)

	/*********************************************************
	 * enrichedTooltipBindings
	 *
	 * @description
	 * Builds the `IChartCandlestickSlots['tooltip']` scope. The
	 * template only invokes this while `v-if="$slots.tooltip &&
	 * hoveredCandle"` holds, so `hoveredCandle.value` is non-null here
	 * — the `!` reflects that guard, not an unchecked assumption.
	 ********************************************************/
	const enrichedTooltipBindings = (bindings: { point: IChartPoint, series: IChartSeries, category: string | number }) => {
		const c = hoveredCandle.value!
		return {
			...bindings,
			datum: c.datum,
			change: c.change,
			changePct: c.changePct,
			isBullish: c.isBullish
		}
	}

	const showEmpty = computed(() => {
		if (!props.series?.length) return true
		const first = props.series[0]
		if (!first?.data?.length) return true
		return validData.value.length === 0
	})

	/*********************************************************
	 * Root classes / styles
	 ********************************************************/
	const rootClasses = computed(() => [
		{
			[`origam-chart-candlestick--legend-${ props.legendPosition }`]: true,
			'origam-chart-candlestick--no-animation': !props.animated
		},
		backgroundColorClasses.value,
		elevationClasses.value,
		marginClasses.value,
		paddingClasses.value,
		roundedClasses.value,
		borderClasses.value,
		props.class
	])

	const rootStyles = computed<StyleValue>(() => {
		const out: Record<string, string> = {}
		if (props.aspectRatio) {
			out.aspectRatio = props.aspectRatio
		}
		Object.assign(out, chartAnimationStyle.value)
return [ out, props.style as StyleValue ]
	})

	const bodyClasses = computed(() => ({
		'origam-chart-candlestick__body--with-side-legend': props.showLegend
			&& (props.legendPosition === 'left' || props.legendPosition === 'right')
	}))

	const svgClasses = computed(() => ({
		'origam-chart__svg--animated': props.animated
	}))

	const hasTitleBlock = computed(() => Boolean(props.title || props.subtitle))

	/*********************************************************
	 * ARIA
	 ********************************************************/
	const ariaLabel = computed(() => props.title ?? t('origam.chart.candlestick.aria_label'))
	const svgAriaLabel = computed(() => props.title ?? t('origam.chart.candlestick.aria_label'))
	const svgTitle = computed(() => props.title ?? t('origam.chart.candlestick.aria_label'))
	const svgDesc = computed(() => {
		const n = candles.value.length

		return t('origam.chart.candlestick.desc', n)
	})

	const candleAriaLabel = (candle: IChartCandlestickCandle): string => {
		const d = candle.datum
		const direction = candle.isBullish
			? t('origam.chart.candlestick.direction_bullish')
			: t('origam.chart.candlestick.direction_bearish')

		return t('origam.chart.candlestick.candle_aria_label', d.date, direction, d.open, d.high, d.low, d.close)
	}

	/*********************************************************
	 * Interaction
	 ********************************************************/
	const onCandleEnter = (candle: IChartCandlestickCandle) => {
		hoveredIndex.value = candle.index
	}

	const onCandleLeave = () => {
		hoveredIndex.value = null
	}

	const onSvgMouseMove = (event: MouseEvent) => {
		const target = svgRef.value
		if (!target) return
		const rect = target.getBoundingClientRect()
		mousePos.value = {
			x: event.clientX - rect.left,
			y: event.clientY - rect.top
		}
	}

	const onSvgMouseLeave = () => {
		onCandleLeave()
	}

	const onCandleActivate = (candle: IChartCandlestickCandle, event: MouseEvent | KeyboardEvent) => {
		hoveredIndex.value = candle.index
		if (hoveredPoint.value) {
			emit('point-click', hoveredPoint.value, event)
		}
	}

	const onLegendClick = (series: IChartSeries, index: number): void => {
		emit('legend-click', series, index)
	}

	const onSeriesToggle = (series: IChartSeries, nextVisible: boolean): void => {
		emit('series-toggle', series, nextVisible)
	}

	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-chart__axis-label---font-size`: read with two different
	 * defaults across the chart family (see OrigamChartAxis), so a
	 * single declaration would change one of them.
	 ********************************************************/
</script>

<style
		lang="scss"
		scoped
>
	.origam-chart-candlestick {
		$this: &;

		@at-root :global(#{&}) {
			display: grid;
			gap: var(--origam-chart---gap, 12px);
		}

		// ⛔ #C2 — zero-specificity default so a scale-driven utility
		// class (`.origam--p-4` from `padding="4"`) wins the cascade.
		// Without `:where()`, this scoped rule's [data-v-hash] pushes it
		// to (0,2,0), beating the utility's (0,1,0), and the `padding`
		// prop's scale form goes silently inert. See CLAUDE.md "CSS-first"
		// table — `:where(…)` is the documented zero-specificity default.
		:where(&) {
			padding: var(--origam-chart---padding, 12px);
		}

		@at-root :global(#{&}) {
			background-color: var(--origam-chart---background-color, transparent);
			color: var(--origam-chart---color, inherit);
			width: 100%;
			box-sizing: border-box;
			grid-template-rows: auto 1fr auto;
			grid-template-columns: 1fr;
			grid-template-areas:
				"header"
				"body"
				"legend";
		}

		&--legend-top {
			grid-template-areas:
				"header"
				"legend"
				"body";
			grid-template-rows: auto auto 1fr;
		}

		&--legend-bottom {
			grid-template-areas:
				"header"
				"body"
				"legend";
			grid-template-rows: auto 1fr auto;
		}

		&--legend-left {
			grid-template-columns: auto minmax(0, 1fr);
			grid-template-rows: auto minmax(0, 1fr);
			grid-template-areas:
				"header header"
				"legend body";
		}

		&--legend-right {
			grid-template-columns: minmax(0, 1fr) auto;
			grid-template-rows: auto minmax(0, 1fr);
			grid-template-areas:
				"header header"
				"body legend";
		}

		&__header {
			@at-root :global(#{&}) {
				grid-area: header;
				display: flex;
				flex-direction: column;
				gap: 4px;
			}
		}

		&__title {
			@at-root :global(#{&}) {
				font-size: var(--origam-chart__title---font-size, 1.125rem);
				font-weight: var(--origam-chart__title---font-weight, 600);
				color: var(--origam-chart__title---color, inherit);
			}
		}

		&__subtitle {
			@at-root :global(#{&}) {
				font-size: var(--origam-chart__subtitle---font-size, 0.875rem);
				color: var(--origam-chart__subtitle---color, var(--origam-color__text---secondary, #6b7280));
			}
		}

		&__body {
			@at-root :global(#{&}) {
				grid-area: body;
				position: relative;
				display: flex;
				min-height: 0;
				min-width: 0;
			}

			&--with-side-legend {
				min-width: var(--origam-chart__body---min-width, 200px);
			}
		}

		&__svg {
			@at-root :global(#{&}) {
				flex: 1 1 auto;
				width: 100%;
				height: 100%;
				min-width: 0;
				min-height: 0;
				overflow: visible;
				display: block;
			}
		}

		&__grid-line {
			@at-root :global(#{&}) {
				stroke: var(--origam-chart__grid---color, var(--origam-color__border---subtle, #e5e7eb));
				stroke-width: var(--origam-chart__grid---stroke-width, 1);
				fill: none;
			}
		}

		&__axis-label {
			@at-root :global(#{&}) {
				font-size: var(--origam-chart__axis-label---font-size, 0.6875rem);
				fill: var(--origam-chart__axis-label---color, var(--origam-color__text---secondary, #6b7280));
				user-select: none;
				pointer-events: none;
			}
		}

		&__candle {
			@at-root :global(#{&}) {
				cursor: pointer;
				outline: none;
			}

			&:focus-visible {
				outline: 2px solid var(--origam-color__action--primary---bg, #3b82f6);
				outline-offset: 2px;
			}

			&--active,
			&:hover {
				opacity: 0.85;
			}
		}

		&__wick {
			@at-root :global(#{&}) {
				fill: none;
			}
		}

		&__body-rect {
			@at-root :global(#{&}) {
				stroke: none;
			}
		}

		.origam-chart__svg--animated &__candle {
			animation: origam-chart-candlestick-fade var(--origam-chart---animation-duration, 600ms) ease-out both;
		}

		:deep(.origam-chart__tooltip) {
			position: absolute;
			pointer-events: none;
			background-color: var(--origam-chart__tooltip---background-color, var(--origam-color__surface---overlay, #1f2937));
			color: var(--origam-chart__tooltip---color, #ffffff);
			padding: var(--origam-chart__tooltip---padding, 8px 12px);
			border-radius: var(--origam-chart__tooltip---border-radius, 6px);
			font-size: 0.8125rem;
			box-shadow: var(--origam-chart__tooltip---shadow, 0 4px 16px rgba(0, 0, 0, 0.15));
			z-index: 10;
		}

		:deep(.origam-chart__tooltip-title) {
			font-weight: 600;
			margin-bottom: 4px;
		}

		:deep(.origam-chart__tooltip-row) {
			display: flex;
			align-items: center;
			gap: 8px;
		}

		:deep(.origam-chart__tooltip-swatch) {
			display: inline-block;
			width: 10px;
			height: 10px;
			border-radius: 2px;
		}

		:deep(.origam-chart__tooltip-value) {
			font-weight: 600;
			margin-left: auto;
		}

		&__empty {
			@at-root :global(#{&}) {
				position: absolute;
				inset: 0;
				display: flex;
				align-items: center;
				justify-content: center;
				color: var(--origam-chart__empty---color, var(--origam-color__text---secondary, #6b7280));
			}
		}

		:deep(.origam-chart__legend) {
			grid-area: legend;
			list-style: none;
			margin: 0;
			padding: 0;
			display: flex;
			flex-wrap: wrap;
			gap: var(--origam-chart__legend---gap, 12px);
			align-content: center;
		}

		:deep(.origam-chart__legend--top),
		:deep(.origam-chart__legend--bottom) {
			flex-direction: row;
			justify-content: center;
		}

		:deep(.origam-chart__legend--left),
		:deep(.origam-chart__legend--right) {
			flex-direction: column;
			justify-content: center;
			flex-wrap: nowrap;
			align-self: stretch;
		}

		:deep(.origam-chart__legend--left) {
			padding-right: var(--origam-chart__legend---side-gap, 8px);
		}

		:deep(.origam-chart__legend--right) {
			padding-left: var(--origam-chart__legend---side-gap, 8px);
		}

		:deep(.origam-chart__legend-item) {
			display: flex;
			align-items: center;
			gap: 6px;
			cursor: pointer;
			font-size: 0.8125rem;
			user-select: none;
		}

		:deep(.origam-chart__legend-item--hidden) {
			opacity: 0.4;
			text-decoration: line-through;
		}

		:deep(.origam-chart__legend-swatch) {
			display: inline-block;
			width: 12px;
			height: 12px;
			border-radius: var(--origam-chart__legend-swatch---border-radius, 3px);
		}

		&--no-animation .origam-chart__svg--animated &__candle {
			animation: none;
		}
	}

	@keyframes origam-chart-candlestick-fade {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.origam-chart-candlestick .origam-chart__svg--animated .origam-chart-candlestick__candle {
			animation: none;
		}
	}
</style>
