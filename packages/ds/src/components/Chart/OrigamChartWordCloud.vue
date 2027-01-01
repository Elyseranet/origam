<template>
	<figure
			:id="id"
			class="origam-chart-word-cloud"
			:class="rootClasses"
			:style="[rootStyles, dimensionStyles, marginStyles, paddingStyles, backgroundColorStyles, elevationStyles, roundedStyles, borderStyles, headerTypographyStyles]"
			:aria-label="ariaLabel"
			data-cy="origam-chart-word-cloud"
	>
		<div
				v-if="hasTitleBlock"
				class="origam-chart-word-cloud__header"
				data-cy="origam-chart-word-cloud-header"
		>
			<slot name="title">
				<div
						v-if="title"
						class="origam-chart-word-cloud__title"
				>
					{{ title }}
				</div>
				<div
						v-if="subtitle"
						class="origam-chart-word-cloud__subtitle"
				>
					{{ subtitle }}
				</div>
			</slot>
		</div>

		<div
				class="origam-chart-word-cloud__body"
				:class="bodyClasses"
				data-cy="origam-chart-word-cloud-body"
		>
			<svg
					ref="svgRef"
					class="origam-chart-word-cloud__svg origam-chart__svg"
					:class="svgClasses"
					:viewBox="`0 0 ${ svgWidth } ${ svgHeight }`"
					:role="CHART_SVG_ROLE"
					:aria-label="svgAriaLabel"
					preserveAspectRatio="xMidYMid meet"
					data-cy="origam-chart-word-cloud-svg"
					@keydown="onChartKeydown"
					@mousemove="onSvgMouseMove"
					@mouseleave="onSvgMouseLeave"
			>
				<title>{{ svgTitle }}</title>
				<desc>{{ svgDesc }}</desc>

				<g
						class="origam-chart__series"
						data-cy="origam-chart-word-cloud-series"
				>
					<text
							v-for="word in placedWords"
							:key="`word-${ word.index }`"
							class="origam-chart__word-cloud-word"
							:class="{ 'origam-chart__word-cloud-word--active': hoveredIndex === word.index }"
							:style="{
								fill: word.color,
								fontSize: word.fontSize + 'px',
								fontFamily: fontFamily,
								fontWeight: String(fontWeight)
							}"
							text-anchor="middle"
							dominant-baseline="central"
							:transform="`translate(${ word.x }, ${ word.y }) rotate(${ word.angle })`"
							:data-cy="`origam-chart-word-cloud-word-${ word.index }`"
							tabindex="-1"
							data-chart-point
							role="button"
							:aria-label="`${ word.text }: ${ formatValue(word.value) }`"
							@click="onWordActivate(word, $event)"
							@keydown.enter.prevent="onWordActivate(word, $event)"
							@keydown.space.prevent="onWordActivate(word, $event)"
							@mouseenter="onWordEnter(word)"
							@mouseleave="onWordLeave"
					>{{ word.text }}</text>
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
						v-if="$slots.tooltip"
						#default="bindings"
				>
					<slot
							name="tooltip"
							v-bind="bindings"
					/>
				</template>
			</origam-chart-tooltip>

			<div
					v-if="showEmpty"
					class="origam-chart-word-cloud__empty origam-chart__empty"
					data-cy="origam-chart-word-cloud-empty"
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
	/*********************************************************
	 * OrigamChartWordCloud
	 *
	 * @description
	 * Word cloud where each word is sized by its value and placed along
	 * a spiral.
	 ********************************************************/

	import { INTENT } from '../../enums/Commons/intent.enum'
	import { CHART_SIZE_FALLBACK, CHART_SVG_ROLE } from '../../consts/Chart/chart.const'
	import {
		computed,
		ref,
		type StyleValue
	} from 'vue'

	import OrigamChartLegend from './OrigamChartLegend.vue'
	import OrigamChartTooltip from './OrigamChartTooltip.vue'

	import type { IChartLegendItem } from '../../interfaces/Chart/chart.interface'
	import type { IChartPoint } from '../../interfaces/Chart/chart-point.interface'
	import type { IChartSeries } from '../../interfaces/Chart/chart-series.interface'

	import type {
		IChartWordCloudEmits,
		IChartWordCloudProps,
		IChartWordCloudSlots,
		IChartWordCloudWord
	} from '../../interfaces/Chart/chart-word-cloud.interface'

	import { useUnsupportedProp } from '../../composables/Commons/unsupportedProp.composable'
	import { useChartSize } from '../../composables/Chart/chart-size.composable'
	import { useChartAnimationStyle } from '../../composables/Chart/chart-animation.composable'
	import { useChartRoving } from '../../composables/Chart/chart-roving.composable'
	import { useChartHeaderTypography } from '../../composables/Chart/chart-header-typography.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'

	import { intentIndicatorExpr, isChartRawColor, isIntent, tokenForegroundForIntent } from '../../utils/Commons/color.util'

	import type { TChartWordCloudRawDatum } from '../../types/Chart/chart-word-cloud.type'
	import type { TIntent } from '../../types/Commons/intent.type'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Word cloud chart family. Renders a single series of N
	 * text/value pairs as SVG `<text>` elements, sized by
	 * value and arranged using an Archimedean spiral placement
	 * algorithm to minimise overlap.
	 *
	 * `withDefaults` literals only, per CLAUDE.md.
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartWordCloud'
	})

	const props = withDefaults(defineProps<IChartWordCloudProps>(), {
		categories: () => [],
		height: 400,
		title: undefined,
		subtitle: undefined,
		showLegend: false,
		legendPosition: 'bottom',
		showTooltip: true,
		animated: true,
		animationDuration: 600,
		colorScheme: () => [],
		aspectRatio: undefined,
		minFontSize: 12,
		maxFontSize: 64,
		rotation: 'none',
		fontFamily: 'inherit',
		fontWeight: 600,
		xAxisFormat: undefined,
		yAxisFormat: undefined
	})

	const emit = defineEmits<IChartWordCloudEmits>()

	defineSlots<IChartWordCloudSlots>()

	const { t } = useLocale()
	const { dimensionStyles } = useDimension(props)
	const { backgroundColorClasses, backgroundColorStyles } = useBackgroundColor(props, 'bgColor')
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { borderClasses, borderStyles } = useBorder(props)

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
		'OrigamChartWordCloud',
		'categories',
		'a word cloud places words by weight — there is no category axis.',
		() => (props.categories?.length ?? 0) > 0
	)
	/*********************************************************
	 * Header typography — projection, NOT `props` wholesale (#546)
	 *
	 * @description
	 * ⛔ `IChartWordCloudProps` redeclares `fontFamily` and `fontWeight` with a
	 * DOMAIN meaning: the typeface and weight of the words INSIDE the cloud,
	 * as free-form strings/numbers. `ITypographyProps` means something else by
	 * those names — design tokens for the chart HEADER
	 * (`sans|mono|serif`, `regular|medium|…`).
	 *
	 * @description
	 * Passing `props` wholesale was not merely a type error, it was a rendering
	 * bug waiting to happen: `useTypography` interpolates the value straight
	 * into a token reference, so a domain `fontFamily: 'Inter, sans-serif'`
	 * would have emitted `var(--origam-font__family---Inter, sans-serif)` — a
	 * name that does not exist, silently falling back to the second argument.
	 *
	 * @description
	 * Only `fontSize` is inherited from `IChartBaseProps` with the token
	 * meaning intact, so it is the only key forwarded. It is exposed through a
	 * GETTER, never a snapshot: the ADR-005 theme resolver patches
	 * `instance.props` AFTER `setup()` runs, so an eager read here would freeze
	 * the pre-theme value and no warning would ever fire.
	 ********************************************************/
	const { headerTypographyStyles } = useChartHeaderTypography({
		get fontSize () { return props.fontSize }
	})

	/*********************************************************
	 * Static SVG box — fixed 800 × 500 coordinate space;
	 * CSS scales it.
	 ********************************************************/
	const { resizeRef: svgRef, width: svgWidth, height: svgHeight } = useChartSize(CHART_SIZE_FALLBACK.wordCloud)
	const { onKeydown: onChartKeydown } = useChartRoving(svgRef)
	/*********************************************************
	 * Echelle des polices — `minFontSize` / `maxFontSize` sont
	 * exprimees pour le canevas de reference (800 x 500) : on les ramene
	 * a la boite mesuree, sans quoi un nuage dans une boite plus petite
	 * perdrait des mots faute de place.
	 ********************************************************/
	const fontScale = computed(() => Math.min(
		svgWidth.value / CHART_SIZE_FALLBACK.wordCloud.width,
		svgHeight.value / CHART_SIZE_FALLBACK.wordCloud.height
	))
	const centerX = computed(() => svgWidth.value / 2)
	const centerY = computed(() => svgHeight.value / 2)

	const SPIRAL_STEP = 0.15
	const SPIRAL_A = 4
	const MAX_SPIRAL_ITERATIONS = 1000
	const WORD_WIDTH_FACTOR = 0.6

	/*********************************************************
	 * Default colour palette — mirrors useChart DEFAULT_PALETTE
	 ********************************************************/
	const DEFAULT_PALETTE: Array<TIntent> = [
		'primary',
		'success',
		'warning',
		'danger',
		'info',
		'secondary',
		'ghost',
		'neutral'
	]

	const resolveColor = (raw: TIntent | string | undefined): string => {
		if (!raw) return 'currentColor'
		if (isChartRawColor(raw)) {
			return raw
		}
		if (isIntent(raw)) {
			return raw === INTENT.ACCENT ? tokenForegroundForIntent(raw as TIntent) : intentIndicatorExpr(raw as TIntent)
		}
		return 'currentColor'
	}

	const colorFor = (dataIndex: number): string => {
		const series = props.series?.[0]
		const datum = series?.data?.[dataIndex]
		if (datum && typeof datum === 'object' && 'text' in datum && 'color' in datum && (datum as any).color) {
			return resolveColor((datum as any).color)
		}
		if (series?.color) return resolveColor(series.color)
		const scheme = props.colorScheme?.length ? props.colorScheme : DEFAULT_PALETTE
		return resolveColor(scheme[dataIndex % scheme.length])
	}

	const formatValue = (v: number): string => {
		if (props.yAxisFormat) return props.yAxisFormat(v)
		if (props.xAxisFormat) return String(props.xAxisFormat(v))
		return String(v)
	}

	/*********************************************************
	 * Rotation angle computation
	 ********************************************************/
	const angleFor = (index: number): number => {
		if (props.rotation === 'random') {
			const seed = (index * 9301 + 49297) % 233280
			return Math.round(((seed / 233280) * 60) - 30)
		}
		if (props.rotation === 'orthogonal') {
			return index % 2 === 0 ? 0 : 90
		}
		return 0
	}

	/*********************************************************
	 * AABB overlap test
	 ********************************************************/
	const overlaps = (
		a: Pick<IChartWordCloudWord, 'x' | 'y' | 'width' | 'height'>,
		b: Pick<IChartWordCloudWord, 'x' | 'y' | 'width' | 'height'>
	): boolean => {
		return Math.abs(a.x - b.x) < (a.width + b.width) / 2 + 2
			&& Math.abs(a.y - b.y) < (a.height + b.height) / 2 + 2
	}

	/*********************************************************
	 * Spiral slot search — first collision-free, in-bounds point on the
	 * Archimedean spiral for a word box; `null` when none within
	 * MAX_SPIRAL_ITERATIONS. The first word sits at the centre.
	 ********************************************************/
	const findSpiralSlot = (
		placed: Array<IChartWordCloudWord>,
		wordW: number,
		wordH: number
	): { x: number, y: number } | null => {
		if (placed.length === 0) return { x: centerX.value, y: centerY.value }

		let theta = 0
		for (let iter = 0; iter < MAX_SPIRAL_ITERATIONS; iter++) {
			const r = SPIRAL_A * theta
			const cx = centerX.value + r * Math.cos(theta)
			const cy = centerY.value + r * Math.sin(theta)

			const outOfBounds = cx < wordW / 2 || cx > svgWidth.value - wordW / 2
				|| cy < wordH / 2 || cy > svgHeight.value - wordH / 2

			if (!outOfBounds && !placed.some((p) => overlaps({ x: cx, y: cy, width: wordW, height: wordH }, p))) {
				return { x: cx, y: cy }
			}

			theta += SPIRAL_STEP
		}

		return null
	}

	/*********************************************************
	 * Word cloud placement — Archimedean spiral
	 ********************************************************/
	const placedWords = computed<Array<IChartWordCloudWord>>(() => {
		const series = props.series?.[0]
		if (!series || !series.data?.length) return []

		const raw = series.data as unknown as Array<TChartWordCloudRawDatum>

		const valid = raw.filter((d) => d && typeof d === 'object' && 'text' in d && typeof d.value === 'number')
		if (!valid.length) return []

		const sorted = [...valid].sort((a, b) => b.value - a.value)
		const maxVal = Math.max(...sorted.map((d) => d.value), 1e-9)

		const result: Array<IChartWordCloudWord> = []
		const placed: Array<IChartWordCloudWord> = []

		sorted.forEach((datum, idx) => {
			const fontSize = (props.minFontSize + (datum.value / maxVal) * (props.maxFontSize - props.minFontSize)) * fontScale.value
			const angle = angleFor(idx)
			const isVertical = angle !== 0 && Math.abs(angle) === 90

			const estimatedW = datum.text.length * fontSize * WORD_WIDTH_FACTOR
			const estimatedH = fontSize * 1.2
			const wordW = isVertical ? estimatedH : estimatedW
			const wordH = isVertical ? estimatedW : estimatedH

			const color = colorFor(idx)

			const slot = findSpiralSlot(placed, wordW, wordH)

			if (!slot) {
				console.warn(`[OrigamChartWordCloud] Could not place word "${datum.text}" within ${MAX_SPIRAL_ITERATIONS} iterations — skipped.`)
				return
			}

			const word: IChartWordCloudWord = {
				text: datum.text,
				value: datum.value,
				color,
				fontSize,
				x: slot.x,
				y: slot.y,
				angle,
				index: idx,
				width: wordW,
				height: wordH
			}

			result.push(word)
			placed.push(word)
		})

		return result
	})

	/*********************************************************
	 * Legend — one entry per word
	 ********************************************************/
	const legendItems = computed<Array<IChartLegendItem>>(() => {
		const series = props.series?.[0]
		if (!series) return []
		return placedWords.value.map((word) => ({
			series: {
				...series,
				name: word.text,
				data: [word.value],
				visible: true
			} as IChartSeries,
			index: word.index,
			color: word.color,
			visible: true
		}))
	})

	/*********************************************************
	 * Hover / tooltip
	 ********************************************************/
	const mousePos = ref<{ x: number, y: number }>({ x: 0, y: 0 })
	const hoveredIndex = ref<number | null>(null)

	const hoveredWord = computed<IChartWordCloudWord | null>(() => {
		if (hoveredIndex.value === null) return null
		return placedWords.value.find((w) => w.index === hoveredIndex.value) ?? null
	})

	const hoveredPoint = computed<IChartPoint | null>(() => {
		const w = hoveredWord.value
		if (!w || !props.series?.[0]) return null
		return {
			seriesIndex: 0,
			seriesName: props.series[0].name,
			dataIndex: w.index,
			x: w.text,
			y: w.value,
			color: w.color
		}
	})

	const hoveredSeries = computed<IChartSeries | null>(() => {
		if (!hoveredWord.value || !props.series?.[0]) return null
		return props.series[0]
	})

	const hoveredCategory = computed<string | number>(() =>
		hoveredWord.value?.text ?? ''
	)

	const showEmpty = computed(() => {
		if (!props.series?.length) return true
		const first = props.series[0]
		if (!first?.data?.length) return true
		return placedWords.value.length === 0
	})

	/*********************************************************
	 * Root classes / styles
	 ********************************************************/
	const chartAnimationStyle = useChartAnimationStyle(props)

	const rootClasses = computed(() => [
		{
			[`origam-chart-word-cloud--legend-${ props.legendPosition }`]: true,
			'origam-chart-word-cloud--no-animation': !props.animated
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
		'origam-chart-word-cloud__body--with-side-legend': props.showLegend
			&& (props.legendPosition === 'left' || props.legendPosition === 'right')
	}))

	const svgClasses = computed(() => ({
		'origam-chart__svg--animated': props.animated
	}))

	const hasTitleBlock = computed(() => Boolean(props.title || props.subtitle))

	/*********************************************************
	 * ARIA
	 ********************************************************/
	const defaultAriaLabel = computed(() => t('origam.chart.word_cloud.aria_label'))
	const ariaLabel = computed(() => props.title ?? defaultAriaLabel.value)
	const svgAriaLabel = computed(() => props.title ?? defaultAriaLabel.value)
	const svgTitle = computed(() => props.title ?? defaultAriaLabel.value)
	const svgDesc = computed(() =>
		t('origam.chart.word_cloud.desc', placedWords.value.length, {chart: defaultAriaLabel.value})
	)

	/*********************************************************
	 * Interaction
	 ********************************************************/
	const onWordEnter = (word: IChartWordCloudWord) => {
		hoveredIndex.value = word.index
	}

	const onWordLeave = () => {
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
		onWordLeave()
	}

	const onWordActivate = (word: IChartWordCloudWord, event: MouseEvent | KeyboardEvent) => {
		hoveredIndex.value = word.index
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
</script>

<style
		lang="scss"
		scoped
>
	.origam-chart-word-cloud {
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

		.origam-chart__word-cloud-word {
			cursor: pointer;
			transition: opacity 150ms ease, filter 150ms ease;
			user-select: none;

			&:hover,
			&:focus-visible,
			&--active {
				outline: none;
				filter: brightness(1.1);
				opacity: 0.85;
			}
		}

		.origam-chart__svg--animated .origam-chart__word-cloud-word {
			animation: origam-chart-word-cloud-fade var(--origam-chart---animation-duration, 600ms) ease-out both;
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

		&--no-animation .origam-chart__word-cloud-word {
			animation: none;
		}
	}

	@keyframes origam-chart-word-cloud-fade {
		from {
			opacity: 0;
		}
		to {
			opacity: 1;
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.origam-chart-word-cloud .origam-chart__svg--animated .origam-chart__word-cloud-word {
			animation: none;
		}
	}
</style>
