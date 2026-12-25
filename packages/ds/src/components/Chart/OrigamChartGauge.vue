<template>
	<figure
			:id="id"
			class="origam-chart-gauge"
			:class="rootClasses"
			:style="[rootStyles, dimensionStyles, marginStyles, paddingStyles, backgroundColorStyles, elevationStyles, roundedStyles, borderStyles, headerTypographyStyles]"
			:aria-label="ariaLabel"
			data-cy="origam-chart-gauge"
	>
		<div
				v-if="hasTitleBlock"
				class="origam-chart-gauge__header"
				data-cy="origam-chart-gauge-header"
		>
			<slot name="title">
				<div
						v-if="title"
						class="origam-chart-gauge__title"
				>
					{{ title }}
				</div>
				<div
						v-if="subtitle"
						class="origam-chart-gauge__subtitle"
				>
					{{ subtitle }}
				</div>
			</slot>
		</div>

		<div
				class="origam-chart-gauge__body"
				data-cy="origam-chart-gauge-body"
		>
			<svg
					ref="svgRef"
					class="origam-chart-gauge__svg origam-chart__svg"
					:class="svgClasses"
					:viewBox="`0 0 ${ svgWidth } ${ svgHeight }`"
					role="img"
					:aria-label="svgAriaLabel"
					:aria-valuemin="gaugeMin"
					:aria-valuemax="gaugeMax"
					:aria-valuenow="value"
					preserveAspectRatio="xMidYMid meet"
					data-cy="origam-chart-gauge-svg"
			>
				<title>{{ svgTitle }}</title>
				<desc>{{ svgDesc }}</desc>

				<g
						class="origam-chart__gauge"
						data-cy="origam-chart-gauge-series"
				>
					<path
							class="origam-chart__gauge-track"
							:d="geometry.trackPath"
							data-cy="origam-chart-gauge-track"
					/>
					<path
							v-if="geometry.valuePath"
							class="origam-chart__gauge-value"
							:d="geometry.valuePath"
							:fill="valueColor"
							data-cy="origam-chart-gauge-value"
					/>

					<text
							v-if="gaugeShowEndpoints"
							class="origam-chart__gauge-endpoint origam-chart__gauge-endpoint--min"
							:x="minLabelPos.x"
							:y="minLabelPos.y"
							text-anchor="middle"
							dominant-baseline="middle"
							data-cy="origam-chart-gauge-min"
					>
						<slot
								name="gauge-min"
								v-bind="{ value: gaugeMin }"
						>
							{{ gaugeMin }}
						</slot>
					</text>
					<text
							v-if="gaugeShowEndpoints"
							class="origam-chart__gauge-endpoint origam-chart__gauge-endpoint--max"
							:x="maxLabelPos.x"
							:y="maxLabelPos.y"
							text-anchor="middle"
							dominant-baseline="middle"
							data-cy="origam-chart-gauge-max"
					>
						<slot
								name="gauge-max"
								v-bind="{ value: gaugeMax }"
						>
							{{ gaugeMax }}
						</slot>
					</text>

					<text
							v-if="gaugeShowValue"
							class="origam-chart__gauge-label"
							:x="geometry.centerX"
							:y="geometry.centerY"
							text-anchor="middle"
							dominant-baseline="middle"
							data-cy="origam-chart-gauge-label"
					>
						<slot
								name="gauge-value"
								v-bind="{ value: geometry.clampedValue, ratio: geometry.ratio, formatted: formattedValue, unit: gaugeUnit ?? '' }"
						>
							{{ formattedValue }}{{ gaugeUnit }}
						</slot>
					</text>
				</g>
			</svg>

			<div
					v-if="!hasData"
					class="origam-chart-gauge__empty origam-chart__empty"
					data-cy="origam-chart-gauge-empty"
			>
				<slot name="empty">
					<span>{{ t('origam.chart.no_data_text') }}</span>
				</slot>
			</div>
		</div>
	</figure>
</template>

<script
		lang="ts"
		setup
>
	import {
		computed,
		type StyleValue
	} from 'vue'

	import { INTENT } from '../../enums/Commons/intent.enum'
	import { ACCENT_INDICATOR } from '../../consts/Commons/color.const'
	import { useChartGauge } from '../../composables/Chart/chart-gauge.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useChartHeaderTypography } from '../../composables/Chart/chart-header-typography.composable'
	import { CHART_ASPECT_RATIO, CHART_SIZE_FALLBACK } from '../../consts/Chart/chart.const'
	import { useChartSize } from '../../composables/Chart/chart-size.composable'
	import { useChartAnimationStyle } from '../../composables/Chart/chart-animation.composable'
	import { useUnsupportedProp } from '../../composables/Commons/unsupportedProp.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'

	import type { IChartGaugeEmits, IChartGaugeProps, IChartGaugeSlots } from '../../interfaces/Chart/chart-gauge.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Solid-gauge radial indicator. Renders a 270deg arc track
	 * with a filled value arc, an optional centre value label,
	 * and optional `min` / `max` endpoint labels. Mirrors the
	 * Highcharts "Solid Gauge" demo visually.
	 *
	 * Single-value visualisation: the gauge reads the first
	 * datum of the first series as the displayed value. Extra
	 * series are silently ignored.
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartGauge'
	})

	const props = withDefaults(defineProps<IChartGaugeProps>(), {
		categories: () => [],
		title: undefined,
		subtitle: undefined,
		showLegend: false,
		legendPosition: 'bottom',
		showTooltip: false,
		animated: true,
		animationDuration: 600,
		colorScheme: () => [],
		aspectRatio: undefined,
		gaugeMin: 0,
		gaugeMax: 100,
		gaugeUnit: '',
		gaugeThickness: 18,
		gaugeStartAngle: -2.3561944901923448,
		gaugeEndAngle: 2.3561944901923448,
		gaugeShowEndpoints: true,
		gaugeShowValue: true
	})

	defineEmits<IChartGaugeEmits>()

	defineSlots<IChartGaugeSlots>()

	const { t } = useLocale()
	const { dimensionStyles } = useDimension(props)
	const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(props, 'bgColor')
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { borderClasses, borderStyles } = useBorder(props)
	const { headerTypographyStyles } = useChartHeaderTypography(props)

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
		'OrigamChartGauge',
		'categories',
		'a gauge reads a single value from the first series and draws no category axis.',
		() => (props.categories?.length ?? 0) > 0
	)
	const chartAnimationStyle = useChartAnimationStyle(props)

	/*********************************************************
	 * Unsupported base props (#545)
	 *
	 * @description
	 * `showLegend` / `legendPosition` / `showTooltip` are inherited from
	 * `IChartBaseProps` but have no effect here: a gauge reads a single
	 * value (`series[0].data[0]`, extra series ignored) and renders
	 * neither a legend nor a tooltip.
	 * @description
	 * Same treatment as `colorScheme` on Bullet/Candlestick/Heatmap/Map
	 * (#426): neither wiring a fake behaviour nor removing the prop —
	 * warn instead.
	 ********************************************************/
	useUnsupportedProp(
		'OrigamChartGauge',
		'showLegend',
		'a gauge reads a single value from the first series and renders no legend markup at all.',
		() => props.showLegend === true
	)
	useUnsupportedProp(
		'OrigamChartGauge',
		'legendPosition',
		'no legend is ever rendered on a gauge, so there is nothing to anchor.',
		() => props.legendPosition !== undefined && props.legendPosition !== 'bottom'
	)
	useUnsupportedProp(
		'OrigamChartGauge',
		'showTooltip',
		'a gauge renders no per-point tooltip — the centre label already shows the current value.',
		() => props.showTooltip === true
	)

	/*********************************************************
	 * Static SVG box
	 ********************************************************/
	const { resizeRef: svgRef, width: svgWidth, height: svgHeight } = useChartSize(CHART_SIZE_FALLBACK.gauge, { aspectRatio: CHART_ASPECT_RATIO.gauge })
	const PADDING_GAUGE = { top: 28, right: 28, bottom: 28, left: 28 }

	/*********************************************************
	 * Value resolution — first datum of the first series.
	 * Defaults to 0 when no series is provided.
	 ********************************************************/
	const hasData = computed(() => {
		const first = props.series?.[0]
		if (!first || !first.data?.length) return false
		return true
	})

	const value = computed<number>(() => {
		const first = props.series?.[0]
		if (!first || !first.data?.length) return 0
		const entry = first.data[0]
		return typeof entry === 'number' ? entry : entry.y
	})

	/*********************************************************
	 * valueColor
	 *
	 * @description
	 * Falls back to the action-primary intent token when the series
	 * doesn't pin its own colour.
	 *
	 * @description
	 * ⛔ #529 — the two `var(--origam-color__action--…---bg, …)` fallback
	 * chains below used to nest a SECOND rung, `var(--origam-color--${c})`
	 * — a single-tiret name the token pipeline has never emitted. It was
	 * dead the moment `c`/`first.color` is a valid `TIntent` (the only
	 * case either branch is reached for): the primary rung always resolves
	 * first. Removed rather than "fixed" into a real token — it never
	 * carried a distinct semantic, `currentColor` was already the intended
	 * final fallback.
	 ********************************************************/
	const valueColor = computed<string>(() => {
		const first = props.series?.[0]
		if (first?.color) {
			if (/^(#|rgb|rgba|hsl|hsla|var|currentColor)/i.test(first.color)) {
				return first.color
			}
			return first.color === INTENT.ACCENT ? ACCENT_INDICATOR : `var(--origam-color__action--${ first.color }---bg, currentColor)`
		}
		const scheme = props.colorScheme
		if (scheme.length) {
			const c = scheme[0] as string
			if (/^(#|rgb|rgba|hsl|hsla|var|currentColor)/i.test(c)) return c
			return c === INTENT.ACCENT ? ACCENT_INDICATOR : `var(--origam-color__action--${ c }---bg, currentColor)`
		}
		return 'var(--origam-color__action--primary---bg, currentColor)'
	})

	/*********************************************************
	 * Geometry — `useChartGauge` returns the arc descriptors.
	 ********************************************************/
	const { geometry } = useChartGauge({
		value: () => value.value,
		min: () => props.gaugeMin,
		max: () => props.gaugeMax,
		width: () => svgWidth.value,
		height: () => svgHeight.value,
		padding: () => PADDING_GAUGE,
		thickness: () => props.gaugeThickness,
		startAngle: () => props.gaugeStartAngle,
		endAngle: () => props.gaugeEndAngle
	})

	/*********************************************************
	 * Endpoint label positions — placed slightly outside the
	 * outer arc at the start / end angles, projected from the
	 * centre. Math angle (radian) -> SVG angle (zero at noon,
	 * clockwise) -> Cartesian pixel.
	 ********************************************************/
	const labelOffset = computed(() => geometry.value.outerRadius + 12)

	const minLabelPos = computed(() => {
		const a = geometry.value.startAngle - Math.PI / 2
		return {
			x: geometry.value.centerX + labelOffset.value * Math.cos(a),
			y: geometry.value.centerY + labelOffset.value * Math.sin(a)
		}
	})

	const maxLabelPos = computed(() => {
		const a = geometry.value.endAngle - Math.PI / 2
		return {
			x: geometry.value.centerX + labelOffset.value * Math.cos(a),
			y: geometry.value.centerY + labelOffset.value * Math.sin(a)
		}
	})

	/*********************************************************
	 * Value formatting
	 ********************************************************/
	const formattedValue = computed(() => {
		const n = geometry.value.clampedValue
		// Round to integer when within tolerance, otherwise keep
		// one decimal so 50.0 still reads "50".
		const rounded = Math.round(n * 10) / 10
		return Number.isInteger(rounded) ? String(Math.round(rounded)) : String(rounded)
	})

	/*********************************************************
	 * Root classes / styles
	 ********************************************************/
	const rootClasses = computed(() => [
		{
			'origam-chart-gauge--no-animation': !props.animated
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
		// Expose the arc fraction as a CSS variable so the entrance
		// animation can transition `stroke-dashoffset` from full to
		// the value-arc length on first paint.
		out['--origam-chart-gauge---ratio'] = String(geometry.value.ratio)
return [ out, props.style as StyleValue ]
	})

	const svgClasses = computed(() => ({
		'origam-chart__svg--animated': props.animated
	}))

	const hasTitleBlock = computed(() => Boolean(props.title || props.subtitle))

	const ariaLabel = computed(() => props.title
		?? t('origam.chart.gauge.value_aria_label', `${ formattedValue.value }${ props.gaugeUnit ?? '' }`))
	const svgAriaLabel = computed(() => ariaLabel.value)
	const svgTitle = computed(() => props.title ?? t('origam.chart.gauge.aria_label'))
	const svgDesc = computed(() =>
		t(
			'origam.chart.gauge.desc',
			`${ formattedValue.value }${ props.gaugeUnit ?? '' }`,
			props.gaugeMin,
			props.gaugeMax
		)
	)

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
	.origam-chart-gauge {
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
			grid-template-rows: auto 1fr;
			grid-template-columns: 1fr;
			grid-template-areas:
				"header"
				"body";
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

		.origam-chart__gauge-track {
			fill: var(--origam-chart__gauge-track---color, var(--origam-color__border---subtle, #e5e7eb));
			stroke: none;
		}

		.origam-chart__gauge-value {
			stroke: none;
			transition: d var(--origam-chart---animation-duration, 600ms) ease-out;
		}

		.origam-chart__gauge-endpoint {
			fill: var(--origam-chart__axis-label---color, var(--origam-color__text---secondary, #6b7280));
			font-size: var(--origam-chart__axis-label---font-size, 0.75rem);
		}

		.origam-chart__gauge-label {
			fill: var(--origam-chart__gauge-label---color, var(--origam-color__text---primary, currentColor));
			font-size: var(--origam-chart__gauge-label---font-size, 1.5rem);
			font-weight: var(--origam-chart__gauge-label---font-weight, 700);
		}

		.origam-chart__svg--animated .origam-chart__gauge-value {
			animation: origam-chart-gauge-fade var(--origam-chart---animation-duration, 600ms) ease-out both;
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

		&--no-animation .origam-chart__gauge-value {
			animation: none;
			transition: none;
		}
	}

	@keyframes origam-chart-gauge-fade {
		from { opacity: 0; }
		to { opacity: 1; }
	}

	@media (prefers-reduced-motion: reduce) {
		.origam-chart-gauge .origam-chart__svg--animated .origam-chart__gauge-value {
			animation: none;
		}
	}
</style>
