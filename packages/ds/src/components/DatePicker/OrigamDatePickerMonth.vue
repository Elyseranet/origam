<template>
	<div
			:id="id"
			:class="datePickerMonthClasses"
			:style="datePickerMonthStyles"
	>
		<template v-if="showWeek">
			<div
					key="weeks"
					class="origam-date-picker-month__weeks"
			>

				<template v-if="!hideWeekdays">
					<div
							key="hide-week-days"
							class="origam-date-picker-month__day"
					>&nbsp;
					</div>
				</template>

				<template
						v-for="(week, indexWeek) in weekNumbers"
						:key="`week-days-${indexWeek}`"
				>
					<div
							:id="`week-days-${indexWeek}`"
							class="origam-date-picker-month__day origam-date-picker-month__day--adjacent"
					>
						<span>{{ week }}</span>
					</div>
				</template>

			</div>
		</template>

		<origam-transition :transition="transition">
			<div
					:key="daysInMonth?.[0]?.date?.toString()"
					ref="daysRef"
					class="origam-date-picker-month__days"
					role="grid"
					:aria-label="gridLabel"
					:aria-multiselectable="isMultiselectable"
					@focusin="handleFocusin"
					@keydown="handleKeydown"
			>

				<div
						v-if="!hideWeekdays"
						class="origam-date-picker-month__row"
						role="row"
				>
					<div
							v-for="(weekDay, indexWeekDay) in adapter.getWeekdays(firstDayOfWeek)"
							:id="`${indexWeekDay}-weekday`"
							:key="indexWeekDay"
							class="origam-date-picker-month__day origam-date-picker-month__weekday"
							role="columnheader"
					>
						<span>{{ weekDay }}</span>
					</div>
				</div>

				<div
						v-for="(week, indexRow) in weeks"
						:key="indexRow"
						class="origam-date-picker-month__row"
						role="row"
				>
					<div
							v-for="(item, index) in week"
							:key="item.isoDate"
							:aria-selected="item.isSelected"
							:class="datePickerMonthDayClasses(item)"
							:data-date="item.isoDate"
							:data-v-date="!isDisabled(item) ? item.isoDate : undefined"
							role="gridcell"
					>

						<template v-if="showAdjacentMonths || !item.isAdjacent">
							<slot
									name="days"
									v-bind="{props: { onClick: (e: MouseEvent) => handleClick(e, item.date), tabindex: dayTabindex(item)}, item, index: indexRow * week.length + index}"
							>
								<origam-btn
										ref="origamBtnRef"
										:active="item.isSelected"
										:border="item.isToday"
										:density="DENSITY.COMFORTABLE"
										:disabled="item.isDisabled"
										:icon="true"
										rounded="var(--origam-btn---border-radius-icon, 50%)"
										:ripple="false"
										:tabindex="dayTabindex(item)"
										:text="item.localized"
										class="origam-date-picker-month__day-btn"
										@click="handleClick($event, item.date)"
								/>
							</slot>
						</template>

					</div>
				</div>

			</div>
		</origam-transition>
	</div>
</template>

<script
		lang="ts"
		setup
>
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamReverseTranslatePicker from '../Transition/OrigamReverseTranslatePicker.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'
	import OrigamTranslatePicker from '../Transition/OrigamTranslatePicker.vue'

	import { useDatePickerCalendar } from '../../composables/Commons/date-picker-calendar.composable'
	import { useDate } from '../../composables/Commons/date.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRtl } from '../../composables/Commons/rtl.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { CALENDAR_STRATEGY } from '../../enums/Commons/calendar.enum'
	import { DENSITY } from '../../enums/Commons/density.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

	import type { IDatePickerMonthEmits, IDatePickerMonthProps, IDatePickerMonthSlots } from '../../interfaces/DatePicker/date-picker-month.interface'
	import type { IDay } from '../../interfaces/DatePicker/date-picker-calendar.interface'

	import type { TOrigamBtn } from '../../types/Btn/btn.type'
	import type { TTransitionProps } from '../../types/Transition/transition.type'

	import type { TIntent } from '../../types/Commons/intent.type'

	import { isCssColor, isIntent, tokenForegroundForIntent } from '../../utils/Commons/color.util'
	import { wrapInArray } from '../../utils/Commons/commons.util'
	import { addDays, addMonthsKeepDay } from '../../utils/Commons/date.util'

	import { computed, ref, shallowRef, StyleValue, watch } from "vue"

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, composables and calendar data.
	 ********************************************************/

	const props = withDefaults(defineProps<IDatePickerMonthProps>(), {
		weekdays: () => [0, 1, 2, 3, 4, 5, 6],
		weeksInMonth: CALENDAR_STRATEGY.DYNAMIC,
		transition: () => ({component: OrigamTranslatePicker}) as unknown as TTransitionProps,
		reverseTransition: () => ({component: OrigamReverseTranslatePicker}) as unknown as TTransitionProps
	})

	defineEmits<IDatePickerMonthEmits>()

	defineSlots<IDatePickerMonthSlots>()

	const {filterProps} = useProps<IDatePickerMonthProps>(props)

	const daysRef = ref()

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {daysInMonth, isDateDisabled, model, month, weekDays, weekNumbers, year} = useDatePickerCalendar(props)
	const adapter = useDate()
	const {isRtl} = useRtl()

	/*********************************************************
	 * Range selection
	 *
	 * @description
	 * Range start/stop refs and transition direction tracking.
	 ********************************************************/

	const rangeStart = shallowRef()
	const rangeStop = shallowRef()
	const isReverse = shallowRef(false)

	const transition = computed(() => {
		return !isReverse.value ? props.transition : props.reverseTransition
	})

	watch([() => props.range, model], () => {
		if (props.range && model.value.length > 0) {
			rangeStart.value = model.value[0]

			if (model.value.length > 1) {
				rangeStop.value = model.value[model.value.length - 1]
			}
		}
	}, {
		immediate: true,
		deep: true
	})

	const atMax = computed(() => {
		const max = ['number', 'string'].includes(typeof props.multiple) ? Number(props.multiple) : Infinity

		return model.value.length >= max
	})

	watch(daysInMonth, (val, oldVal) => {
		if (!val?.[0]?.date || !oldVal?.[0]?.date) return

		isReverse.value = adapter.isBefore(val[0].date, oldVal[0].date)
	}, {
		immediate: true,
		deep: true
	})

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * Click handlers for range, multiple and single selection.
	 ********************************************************/

	const handleRangeClick = (value: unknown) => {
		const startDay = adapter.startOfDay(value)

		if (model.value.length === 0) {
			rangeStart.value = undefined
		} else if (model.value.length === 1) {
			rangeStart.value = model.value[0]
			rangeStop.value = undefined
		} else {
			model.value.forEach((date) => {
				// We get the last date before value
				if (adapter.isBefore(date, startDay)) {
					rangeStart.value = date
				}

				rangeStop.value = undefined
			})
		}

		if (!rangeStart.value) {
			rangeStart.value = startDay
			model.value = wrapInArray(rangeStart.value)

		} else if (!rangeStop.value) {
			if (adapter.isSameDay(startDay, rangeStart.value)) {
				rangeStart.value = undefined
				model.value = []

				return

			} else if (adapter.isBefore(startDay, rangeStart.value)) {
				rangeStop.value = adapter.endOfDay(rangeStart.value)
				rangeStart.value = startDay

			} else {
				rangeStop.value = adapter.endOfDay(startDay)
			}

			const diff = adapter.getDiff(rangeStop.value, rangeStart.value, 'days')
			const datesInRange = wrapInArray(rangeStart.value)

			for (let i = 1; i < diff; i++) {
				const nextDate = adapter.addDays(rangeStart.value, i)
				datesInRange.push(nextDate)
			}

			datesInRange.push(rangeStop.value)

			model.value = datesInRange

		} else {
			rangeStart.value = value
			rangeStop.value = undefined
			model.value = wrapInArray(rangeStart.value)
		}
	}
	const handleMultipleClick = (value: unknown) => {
		const index = model.value.findIndex((selection) => {
			return adapter.isSameDay(selection, value)
		})

		if (index === -1) {
			model.value = [...model.value, value]
		} else {
			const value = [...model.value]
			value.splice(index, 1)
			model.value = value
		}
	}
	const handleMultipleRangeClick = (value: unknown) => {
		const end = adapter.startOfDay(value)
		const anchor = model.value.length ? adapter.startOfDay(model.value[model.value.length - 1]) : end
		const [from, to] = adapter.isBefore(end, anchor) ? [end, anchor] : [anchor, end]
		const days = adapter.getDiff(to, from, 'days') as number
		const added = []

		for (let i = 0; i <= days; i++) {
			const day = adapter.addDays(from, i)

			if (!model.value.some((selection) => adapter.isSameDay(selection, day))) added.push(day)
		}

		model.value = [...model.value, ...added]
	}
	const handleClick = (event: MouseEvent, value: unknown) => {
		if (event.shiftKey && props.multiple && (event.ctrlKey || event.metaKey)) {
			handleMultipleRangeClick(value)
		} else if (event.shiftKey && (props.multiple || props.range)) {
			handleRangeClick(value)
		} else if (props.multiple && (event.ctrlKey || event.metaKey)) {
			handleMultipleClick(value)
		} else {
			model.value = [value]
		}
	}

	/*********************************************************
	 * Grid keyboard — APG « Date Picker Dialog » (#2058)
	 *
	 * @description
	 * One tab stop: the last focused day, else the selection, else today, else
	 * the first enabled day. Arrows move by day and week, Home / End inside the
	 * week, PageUp / PageDown by month (by year with Shift), skipping disabled
	 * days in the direction of travel. Same key map as `OrigamCalendar`, whose
	 * grid is built on `Date` events rather than on these cells.
	 *
	 * @description
	 * The month transition may keep the new grid hidden for its first frames.
	 *
	 * @description
	 * `[target, direction in which to look for an enabled day]`
	 ********************************************************/
	const focusedIso = shallowRef<string>()
	const pendingIso = shallowRef<string>()

	const weeks = computed(() => {
		const size = props.weekdays?.length || 7

		return Array.from(
				{length: Math.ceil(daysInMonth.value.length / size)},
				(_, i) => daysInMonth.value.slice(i * size, (i + 1) * size)
		)
	})
	const tabbableIso = computed(() => {
		const days = daysInMonth.value.filter((day) => !day.isDisabled && !day.isAdjacent)

		return (days.find((day) => day.isoDate === focusedIso.value)
				?? days.find((day) => day.isSelected)
				?? days.find((day) => day.isToday)
				?? days[0])?.isoDate
	})
	const dayTabindex = (item: IDay) => item.isoDate === tabbableIso.value ? 0 : -1
	const gridLabel = computed(() => adapter.format(month.value, 'monthAndYear'))
	const isMultiselectable = computed(() => props.multiple || props.range ? true : undefined)

	const isReachable = (date: Date) => !isDateDisabled(date) && !!weekDays.value?.includes(date.getDay())

	const focusPending = () => {
		const day = daysRef.value?.querySelector(`[data-date="${pendingIso.value}"] button`) as HTMLElement | null
		if (!day) return

		day.focus()

		if (document.activeElement === day) pendingIso.value = undefined
		else requestAnimationFrame(focusPending)
	}
	watch([daysRef, pendingIso], focusPending, {flush: 'post'})

	const handleFocusin = (e: FocusEvent) => {
		focusedIso.value = (e.target as HTMLElement).closest<HTMLElement>('[data-date]')?.dataset.date
	}
	const handleKeydown = (e: KeyboardEvent) => {
		const iso = (e.target as HTMLElement).closest<HTMLElement>('[data-date]')?.dataset.date
		const week = weeks.value.find((days) => days.some((day) => day.isoDate === iso))
		if (!week) return

		const current = adapter.toJsDate(week.find((day) => day.isoDate === iso)!.date) as Date
		const inWeek = week.filter((day) => !day.isDisabled && (props.showAdjacentMonths || !day.isAdjacent))
		const inline = isRtl.value ? -1 : 1
		const months = e.shiftKey ? 12 : 1

		const moves: Record<string, () => [Date, number]> = {
			[KEYBOARD_VALUES.LEFT]: () => [addDays(current, -inline), -inline],
			[KEYBOARD_VALUES.RIGHT]: () => [addDays(current, inline), inline],
			[KEYBOARD_VALUES.UP]: () => [addDays(current, -7), -7],
			[KEYBOARD_VALUES.DOWN]: () => [addDays(current, 7), 7],
			[KEYBOARD_VALUES.HOME]: () => [adapter.toJsDate(inWeek[0].date) as Date, 1],
			[KEYBOARD_VALUES.END]: () => [adapter.toJsDate(inWeek[inWeek.length - 1].date) as Date, -1],
			[KEYBOARD_VALUES.PAGEUP]: () => [addMonthsKeepDay(current, -months), 1],
			[KEYBOARD_VALUES.PAGEDOWN]: () => [addMonthsKeepDay(current, months), -1]
		}
		if (!moves[e.key]) return

		e.preventDefault()

		const [target, step] = moves[e.key]()
		let next = target
		for (let i = 0; i < 31 && !isReachable(next); i++) next = addDays(next, step)
		if (!isReachable(next)) return

		focusedIso.value = pendingIso.value = adapter.toISO(next)

		if (!adapter.isSameMonth(next, month.value)) {
			year.value = next
			month.value = next
		}
	}

	/*********************************************************
	 * Item
	 *
	 * @description
	 * Per-day class computation and disabled state.
	 ********************************************************/

	const origamBtnRef = ref<TOrigamBtn>()

	const isDisabled = (item: IDay) => {
		return atMax.value && !item.isSelected
	}
	const datePickerMonthDayClasses = (item: IDay) => {
		return [
			'origam-date-picker-month__day',
			{
				'origam-date-picker-month__day--adjacent': item.isAdjacent,
				'origam-date-picker-month__day--hide-adjacent': item.isHidden,
				'origam-date-picker-month__day--selected': item.isSelected,
				'origam-date-picker-month__day--today': item.isToday,
				'origam-date-picker-month__day--week-end': item.isWeekEnd,
				'origam-date-picker-month__day--week-start': item.isWeekStart
			}
		]
	}

	/*********************************************************
	 * Color
	 *
	 * @description
	 * ⛔ #550 (critere C1) — `color` etait declaree (`IColorProps`) et
	 * exposee dans la story, mais lue nulle part : la prop ne peignait
	 * rien.
	 * @description
	 * Le canal transversal habituel (`useTextColor` sur la racine) ne
	 * pouvait PAS la servir ici, et c'est mesurable : la regle scopee
	 * `&__day` declare `color: var(--origam-date-picker__day---color, …)`
	 * sur CHAQUE cellule, et `--origam-date-picker__day---color` est
	 * declaree globalement dans `light.css` / `dark.css` — donc le
	 * fallback ne sert jamais et une couleur posee sur la racine, qui
	 * n'agit que par heritage, perd contre cette declaration directe.
	 * @description
	 * On alimente donc le TOKEN plutot que la propriete `color` : une
	 * custom property posee sur la racine est heritee par les cellules et
	 * l'emporte sur celle de `:root` (ancetre le plus proche), sans aucun
	 * conflit de specificite. Meme geste que `OrigamCalendar`
	 * (`--origam-calendar__day-cell---color` / `__weekday---color`), qui
	 * est l'analogue direct de cette grille.
	 * @description
	 * `--origam-btn---color` est pose en meme temps parce que le libelle
	 * d'un jour est rendu par un `<origam-btn>` : `.origam-btn` declare
	 * `color: var(--origam-btn---color, …)` sur lui-meme, donc il ignore
	 * le token du jour. Les deux variables ne sont emises QUE si `color`
	 * est fournie — sans la prop, le rendu est strictement celui d'avant
	 * (les deux tokens ont des defauts differents : `text---primary` vs
	 * `action--secondary---fg`).
	 * @description
	 * Les degrades (`TColor` accepte `isGradient`) ne sont pas couverts :
	 * un `linear-gradient()` n'est pas une valeur de `color` et demande
	 * le triptyque `background-clip: text`, hors sujet pour une grille de
	 * jours. Meme perimetre que `OrigamCalendar`.
	 ********************************************************/

	const dayColorVars = computed<Record<string, string>>(() => {
		const vars: Record<string, string> = {}
		const fg = props.color

		let resolved: string | undefined

		if (isIntent(fg)) {
			resolved = tokenForegroundForIntent(fg as TIntent)
		} else if (typeof fg === 'string' && isCssColor(fg)) {
			resolved = fg
		}

		if (resolved) {
			vars['--origam-date-picker__day---color'] = resolved
			vars['--origam-btn---color'] = resolved
		}

		return vars
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and inline styles.
	 ********************************************************/

	const datePickerMonthStyles = computed(() => {
		return [
			dayColorVars.value,
			props.style
		] as StyleValue
	})
	const datePickerMonthClasses = computed(() => {
		return [
			'origam-date-picker-month',
			props.class
		]
	})
	/*********************************************************
	 * useStyle
	 *
	 * @description
	 * #372 — `id` must be seeded with `() => props.id`: without it, the id
	 * returned here is a purely GENERATED one for the scoped stylesheet
	 * selector, and the template's `:id="id"` on the root would render
	 * that generated id instead of the consumer's.
	 ********************************************************/
	const {id, css, load, isLoaded, unload} = useStyle(datePickerMonthStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent components.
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
	.origam-date-picker-month {
		$this: &;

		@at-root :global(#{&}) {
			display: flex;
			justify-content: center;
			padding: 0 12px 8px;
			--origam-date-picker-month-day-diff: 4px;
		}

		&__weeks {
			@at-root :global(#{&}) {
				display: grid;
				grid-template-rows: repeat(7, 1fr);
				column-gap: 4px;
				// `rem` resolves against the document root, not this component's
				// ancestor — a plain literal here would be immune to the typography
				// bridge `OrigamDatePickerField` republishes on the teleported
				// surface (see `useTeleportTypography`). Generic-first read, same
				// convention as `useTypography`'s rollout.
				font-size: var(--origam-date-picker-month__weeks---font-size, .85rem);
			}

			+ #{$this}__days {
				grid-row-gap: 0;
			}
		}

		&__weekday {
			@at-root :global(#{&}) {
				font-size: var(--origam-date-picker-month__weekday---font-size, .85rem);
			}
		}

		// Semantic rows of the grid; the cells stay items of the `__days` grid.
		&__row {
			@at-root :global(#{&}) {
				display: contents;
			}
		}

		&__days {
			@at-root :global(#{&}) {
				display: grid;
				grid-template-columns: repeat(7, 1fr);
				column-gap: 4px;
				flex: 1 1;
				justify-content: space-around;
			}
		}

		&__day {
			@at-root :global(#{&}) {
				align-items: center;
				display: flex;
				justify-content: center;
				position: relative;
				height: var(--origam-date-picker__day---size, 40px);
				background-color: var(--origam-date-picker__day---background-color, transparent);
				color: var(--origam-date-picker__day---color, var(--origam-color__text---primary));
			}

			:deep(.origam-btn) {
				--origam-btn---height: 24px;
				--origam-btn---size: .85rem;
				// `OrigamBtn`'s own `--size-*` modifier sets `--origam-btn---font-size`
				// directly on this same element (its size prop is unset here, so it's
				// the default rung) — an inherited custom property from an ancestor
				// loses to that local declaration. A plain `font-size` read here, at
				// equal locality, is what actually wins; same rem-trap as `&__weeks` /
				// `&__weekday` above, bridged token first, historical size as fallback.
				font-size: var(--origam-date-picker-month__day---font-size, .85rem);
				z-index: 1;
			}

			&--selected {
				:deep(.origam-btn) {
					background-color: var(--origam-date-picker__day---background-color-selected, var(--origam-color__action--primary---bg));
					color: var(--origam-date-picker__day---color-selected, var(--origam-color__action--primary---fg));
				}

				// The second selector links a range across two rows.
				+ #{$this}__day--selected,
				#{$this}__row:has(> &:last-child) + #{$this}__row > &:first-child {
					&:after {
						content: '';
						display: block;
						height: calc(100% - 4px);
						position: absolute;
						z-index: 0;
						width: 100%;
						top: 50%;
						left: -2px;
						transform: translate(-50%, -50%);
						background-color: var(--origam-date-picker__day---background-color-in-range, var(--origam-color__surface---overlay));
					}

					&#{$this}__day--week-end {
						&:before {
							content: '';
							display: block;
							height: calc(100% - 4px);
							position: absolute;
							z-index: 0;
							width: 100%;
							top: 50%;
							left: 2px;
							transform: translate(50%, -50%);
							background-color: var(--origam-date-picker__day---background-color-in-range, var(--origam-color__surface---overlay));
						}
					}
				}

			}

			&--week {
				font-size: var(--origam-btn---size);
			}

			&--adjacent {
				opacity: .5;
			}

			&--hide-adjacent {
				opacity: 0;
			}
		}
	}
</style>
