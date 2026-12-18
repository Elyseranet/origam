<template>
	<ul
			class="origam-chart__legend"
			:class="legendClasses"
			data-cy="origam-chart-legend"
	>
		<li
				v-for="entry in safeItems"
				:key="entry.series?.name ?? entry.index"
				class="origam-chart__legend-item"
				:class="{ 'origam-chart__legend-item--hidden': isHidden(entry) }"
				:data-cy="`origam-chart-legend-${ entry.index }`"
		>
			<button
					type="button"
					class="origam-chart__legend-button"
					:aria-label="itemAriaLabel(entry)"
					:aria-pressed="!isHidden(entry)"
					:data-cy="`origam-chart-legend-button-${ entry.index }`"
					@click="handleItemClick(entry)"
			>
				<slot
						name="legend-item"
						v-bind="{ series: entry.series, index: entry.index, visible: entry.visible }"
				>
					<span
							class="origam-chart__legend-swatch"
							:style="{ backgroundColor: entry.color }"
							aria-hidden="true"
					/>
					<span class="origam-chart__legend-label">{{ entry.series?.name ?? '' }}</span>
				</slot>
			</button>
		</li>
	</ul>
</template>

<script
		lang="ts"
		setup
>
	import { computed } from 'vue'

	import { useLocale } from '../../composables/Commons/locale.composable'
	import type { IChartLegendEmits, IChartLegendProps, IChartLegendSlots } from '../../interfaces/Chart/chart-legend.interface'
	import type { IChartLegendItem } from '../../interfaces/Chart/chart.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Renders the chart's series legend. Extracted from the legacy
	 * `<OrigamChart>` so every family (cartesian / polar / radar /
	 * gauge) can share the same markup + slot API.
	 *
	 * Each entry carries the series-resolved colour swatch and
	 * toggles visibility via two emits: `legend-click` (raw click)
	 * and `series-toggle` (after the visibility flip).
	 *
	 * @description
	 * ⛔ #777 — the toggle is a NATIVE `<button>` inside the `<li>`,
	 * never `role="button"` on the `<li>` itself. Measured with
	 * axe-core in Chromium, the previous markup produced
	 * `aria-allowed-role` on both entries: an `<li>` whose parent is
	 * a `<ul>` may not claim `button`, so the entry was announced
	 * neither as a list item nor reliably as a command.
	 *
	 * @description
	 * Same principle as #747 / #660 / #653 — the DS does not paint an
	 * ARIA role where a native element already carries the semantics.
	 * The `<button>` brings Enter / Space activation, the focus ring
	 * and the disabled semantics for free, which is why the two
	 * hand-rolled `@keydown` handlers and the manual `tabindex` are
	 * gone rather than ported.
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartLegend'
	})

	/*********************************************************
	 * Props / Emits — defaults inlined per CLAUDE.md.
	 ********************************************************/
	const props = withDefaults(defineProps<IChartLegendProps>(), {
		position: 'bottom'
	})

	const emit = defineEmits<IChartLegendEmits>()

	defineSlots<IChartLegendSlots>()

	/*********************************************************
	 * Computed
	 *
	 * @description
	 * The position modifier doubles as a flex-direction toggle
	 * (row on top/bottom, column on left/right) — the CSS lives
	 * in the parent chart shell so visual parity is automatic.
	 ********************************************************/
	const legendClasses = computed(() => ({
		[`origam-chart__legend--${ props.position }`]: true
	}))

	/*
	 * Defensive guard — when the legend is mounted with an undefined
	 * or partially-populated `items` prop (e.g. by VitePress's SSR
	 * pass which sometimes instantiates components without runtime
	 * data), filter out entries that are missing the `series` ref.
	 * The runtime data path always supplies a series, so this guard
	 * only affects the SSR + empty-prop edge case.
	 */
	const safeItems = computed(() =>
		(props.items ?? []).filter((e) => e && e.series)
	)

	const { t } = useLocale()

	/*********************************************************
	 * Interaction
	 *
	 * @description
	 * Surface both `legend-click` (raw click) and `series-toggle`
	 * (with the intended next visibility). The actual mutation of
	 * `entry.series.visible` MUST happen in the parent — `series`
	 * arrives through props as a readonly reactive proxy in the
	 * child scope, so a write here is silently dropped in dev
	 * and never propagates to the upstream `useChart` engine.
	 *
	 * This is the canonical Vue 3 "child emits, parent mutates"
	 * pattern. Originally the legend extract inlined the mutation
	 * here, which worked at compile-time but broke at runtime
	 * because Vue marks every nested prop value as readonly when
	 * the child receives it.
	 ********************************************************/
	/*
	 * Each legend entry carries its own `visible` flag (resolved from
	 * the parent's series state by `useChart`). Clicking emits the
	 * inverted visibility upward — the parent owns the actual state
	 * and re-derives `items` with the new `visible` value, which
	 * flows back through props and updates the `--hidden` modifier.
	 *
	 * The item REMAINS clickable while hidden so the user can
	 * re-enable a previously hidden series.
	 */
	const isHidden = (entry: IChartLegendItem): boolean => entry.visible === false

	/*********************************************************
	 * itemAriaLabel — #567
	 *
	 * @description
	 * The two states are FULL SENTENCES read out to a screen-reader
	 * user, not decorative labels: they carry the only cue that the
	 * entry is actionable and what activating it will do. They were
	 * written in English directly inside the template's `aria-label`
	 * binding, behind a ternary inside a template literal — which is
	 * exactly the shape the C8 detector cannot see, so they never
	 * appeared in any hardcoded-string count.
	 *
	 * @description
	 * Built here rather than in the template: the repo forbids logic
	 * in the markup, and the previous one-liner concatenated a name, a
	 * separator and a branch in a single unreadable binding.
	 ********************************************************/
	const itemAriaLabel = (entry: IChartLegendItem): string => {
		const state = isHidden(entry)
			? t('origam.chart.legend.item_hidden')
			: t('origam.chart.legend.item_visible')

		return `${ entry.series?.name ?? '' }: ${ state }`
	}

	const handleItemClick = (entry: IChartLegendItem): void => {
		emit('legend-click', entry.series, entry.index)
		const nextVisible = entry.visible === false
		emit('series-toggle', entry.series, nextVisible)
	}
</script>

<style
		lang="scss"
		scoped
>
	.origam-chart__legend-button {
		@at-root :global(#{&}) {
			display: flex;
			align-items: center;
			gap: inherit;

			margin: 0;
			padding: 0;
			border: 0;
			background: none;

			font: inherit;
			color: inherit;
			text-align: inherit;
			text-decoration: inherit;
			cursor: inherit;
		}
	}
</style>
