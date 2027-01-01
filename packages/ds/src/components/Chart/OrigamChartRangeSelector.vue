<template>
	<nav
			class="origam-chart-range-selector"
			:aria-label="t(ariaLabel)"
			data-cy="origam-chart-range-selector"
	>
		<ul
				class="origam-chart-range-selector__list"
		>
			<li
					v-for="(btn, i) in buttons"
					:key="btn.label"
					class="origam-chart-range-selector__item"
			>
				<button
						class="origam-chart-range-selector__btn"
						:class="{ 'origam-chart-range-selector__btn--active': i === activeIndex }"
						type="button"
						:aria-pressed="i === activeIndex"
						:data-cy="`origam-chart-range-selector-btn-${ btn.label }`"
						@click="onButtonClick(i)"
				>{{ btn.label }}</button>
			</li>
		</ul>
	</nav>
</template>

<script
		lang="ts"
		setup
>
	/*********************************************************
	 * OrigamChartRangeSelector
	 *
	 * @description
	 * Toolbar of preset range buttons that sets the zoom window of a
	 * chart.
	 ********************************************************/

	import { useLocale } from '../../composables/Commons/locale.composable'
	import type { IChartRangeSelectorEmits, IChartRangeSelectorProps, IChartRangeSelectorSlots } from '../../interfaces/Chart/chart-range-selector.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Band-style preset range-selector toolbar rendered above the
	 * cartesian chart. Each button commits a zoom window expressed
	 * as `[start, end]` category indices and fires the `select`
	 * emit so the parent can react (e.g. emit `zoom`).
	 ********************************************************/
	defineOptions({
		name: 'OrigamChartRangeSelector'
	})

	const props = withDefaults(defineProps<IChartRangeSelectorProps>(), {
		activeIndex: -1,
		dataLength: 0,
		ariaLabel: 'origam.chart.range_selector.aria_label'
	})

	const emit = defineEmits<IChartRangeSelectorEmits>()

	defineSlots<IChartRangeSelectorSlots>()

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {t} = useLocale()

	const onButtonClick = (index: number): void => {
		const btn = props.buttons[index]
		if (!btn) return
		const len = props.dataLength
		if (len <= 0) return

		let start: number
		let end: number

		if (btn.fraction !== undefined) {
			const windowSize = Math.round(len * Math.max(0, Math.min(1, btn.fraction)))
			start = Math.max(0, len - windowSize)
			end = len - 1
		} else if (btn.count !== undefined) {
			start = Math.max(0, len - btn.count)
			end = len - 1
		} else {
			start = 0
			end = len - 1
		}

		emit('select', index, start, end)
	}
</script>

<style
		lang="scss"
		scoped
>
	.origam-chart-range-selector {
		$this: &;

		@at-root :global(#{&}) {
			display: flex;
			align-items: center;
			padding-inline: var(--origam-chart-range-selector---padding-inline, 4px);
		}

		&__list {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				gap: var(--origam-chart-range-selector__list---gap, 2px);
				list-style: none;
				margin: 0;
				padding: 0;
			}
		}

		&__item {
			@at-root :global(#{&}) {
				display: contents;
			}
		}

		&__btn {
			@at-root :global(#{&}) {
				display: inline-flex;
				align-items: center;
				justify-content: center;
				padding: var(--origam-chart-range-selector__btn---padding, 3px 8px);
				border: 1px solid var(--origam-chart-range-selector__btn---border-color, var(--origam-color__border---default, #d1d5db));
				border-radius: var(--origam-chart-range-selector__btn---border-radius, 4px);
				background-color: var(--origam-chart-range-selector__btn---background-color, transparent);
				color: var(--origam-chart-range-selector__btn---color, var(--origam-color__text---secondary, #6b7280));
				font-size: var(--origam-chart-range-selector__btn---font-size, 0.75rem);
				font-weight: 500;
				cursor: pointer;
				white-space: nowrap;
				transition: background-color 120ms ease, color 120ms ease, border-color 120ms ease;
				user-select: none;
			}

			&:hover,
			&:focus-visible {
				background-color: var(--origam-chart-range-selector__btn--hover---background-color, rgba(0, 0, 0, 0.06));
				color: var(--origam-chart-range-selector__btn--hover---color, var(--origam-color__text---primary, #111827));
				outline: none;
			}

			&:focus-visible {
				box-shadow: 0 0 0 2px var(--origam-color__border---focus, rgba(59, 130, 246, 0.5));
			}

			&--active {
				background-color: var(--origam-chart-range-selector__btn--active---background-color, var(--origam-color__action--primary---bg, #3b82f6));
				border-color: var(--origam-chart-range-selector__btn--active---border-color, transparent);
				color: var(--origam-chart-range-selector__btn--active---color, #ffffff);

				&:hover,
				&:focus-visible {
					background-color: var(--origam-chart-range-selector__btn--active--hover---background-color, var(--origam-color__action--primary---bgHover, #2563eb));
					color: var(--origam-chart-range-selector__btn--active--hover---color, #ffffff);
				}
			}
		}
	}
</style>
