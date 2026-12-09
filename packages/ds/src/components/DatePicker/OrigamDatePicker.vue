<template>
	<origam-picker
			:id="id"
			ref="origamPickerRef"
			:class="datePickerClasses"
			:style="datePickerStyles"
			:title="t(title)"
			v-bind="{...pickerProps}"
	>
		<template
				v-if="slots.title"
				#title
		>
			<slot name="title"/>
		</template>

		<template #header>
			<slot
					name="header"
					v-bind="headerProps"
			>
				<origam-date-picker-header
						key="header"
						ref="origamDatePickerHeaderRef"
						v-bind="{ ...datePickerHeaderProps, ...headerProps }"
						@click="handleHeaderClick"
				/>
			</slot>
		</template>

		<slot name="default">
			<origam-date-picker-controls
					ref="origamDatePickerControlsRef"
					:text="controlsText"
					:year-text="controlsYearText"
					v-bind="{...datePickerControlsProps, ...disabledControlers}"
					:view-mode="viewMode"
					@click:next="handleClickNext"
					@click:prev="handleClickPrev"
					@click:month="handleClickMonth"
					@click:year="handleClickYear"
			/>

			<origam-fade>
				<template v-if="viewModeIsMonths">
					<origam-date-picker-months
							key="date-picker-months"
							ref="origamDatePickerMonthsRef"
							v-model:month="month"
							:max="maxDate"
							:min="minDate"
							:year="year"
							v-bind="{ ...datePickerMonthsProps }"
							@update:month="handleUpdateMonth"
					/>
				</template>

				<template v-else-if="viewModeIsYears">
					<origam-date-picker-years
							key="date-picker-years"
							ref="origamDatePickerYearsRef"
							v-model:year="year"
							:max="maxDate"
							:min="minDate"
							v-bind="{ ...datePickerYearsProps }"
							@update:year="handleUpdateYear"
					/>
				</template>

				<template v-else>
					<origam-date-picker-month
							key="date-picker-month"
							ref="origamDatePickerMonthRef"
							v-model:date="model"
							v-model:month="month"
							v-model:year="year"
							:max="maxDate"
							:min="minDate"
							v-bind="{ ...datePickerMonthProps }"
							@update:month="handleUpdateMonth"
							@update:year="handleUpdateYear"
					/>
				</template>
			</origam-fade>
		</slot>

		<template
				v-if="slots.actions"
				#actions
		>
			<slot name="actions"/>
		</template>
	</origam-picker>
</template>

<script
		lang="ts"
		setup
>
	import OrigamDatePickerControls from './OrigamDatePickerControls.vue'
	import OrigamDatePickerHeader from './OrigamDatePickerHeader.vue'
	import OrigamDatePickerMonth from './OrigamDatePickerMonth.vue'
	import OrigamDatePickerMonths from './OrigamDatePickerMonths.vue'
	import OrigamDatePickerYears from './OrigamDatePickerYears.vue'
	import OrigamFade from '../Transition/OrigamFade.vue'
	import OrigamPicker from '../Picker/OrigamPicker.vue'
	import OrigamReverseTranslatePicker from '../Transition/OrigamReverseTranslatePicker.vue'
	import OrigamTranslatePicker from '../Transition/OrigamTranslatePicker.vue'

	import { useDate } from '../../composables/Commons/date.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { UNSEEDED } from '../../consts/Commons/vmodel.const'

	import { CALENDAR_STRATEGY } from '../../enums/Commons/calendar.enum'
	import { DATE_MODE } from '../../enums/DatePicker/date-picker.enum'

	import type { IDatePickerControlsProps } from '../../interfaces/DatePicker/date-picker-controls.interface'
	import type { IDatePickerProps, IDatePickerEmits, IDatePickerSlots } from '../../interfaces/DatePicker/date-picker.interface'


	import type { TOrigamDatePickerControls } from '../../types/DatePicker/date-picker-controls.type'
	import type { TOrigamDatePickerHeader } from '../../types/DatePicker/date-picker-header.type'
	import type { TOrigamDatePickerMonth } from '../../types/DatePicker/date-picker-month.type'
	import type { TOrigamDatePickerMonths } from '../../types/DatePicker/date-picker-months.type'
	import type { TOrigamDatePickerYears } from '../../types/DatePicker/date-picker-years.type'
	import type { TOrigamPicker } from '../../types/Picker/picker.type'

	import { wrapInArray } from '../../utils/Commons/commons.util'

	import { computed, ref, shallowRef, StyleValue, useSlots, watch } from "vue"

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, composables and top-level refs.
	 ********************************************************/

	const props = withDefaults(defineProps<IDatePickerProps>(), {
		weeksInMonth: CALENDAR_STRATEGY.STATIC,
		title: 'origam.date_picker.title',
		header: 'origam.date_picker.header'
	})

	const emits = defineEmits<IDatePickerEmits>()

	defineSlots<IDatePickerSlots>()

	const slots = useSlots()
	const {filterProps} = useProps<IDatePickerProps>(props)

	const {t} = useLocale()

	const adapter = useDate()

	/*********************************************************
	 * Value
	 *
	 * @description
	 * Model binding, view-mode state and date internals.
	 ********************************************************/

	const model = useVModel(
			props,
			'modelValue',
			undefined,
			(v) => wrapInArray(v),
			(v) => props.multiple || props.range ? v : v[0]
	)

	const viewMode = useVModel(props, 'viewMode', DATE_MODE.MONTH)

	const viewModeIsMonth = computed(() => {
		return viewMode.value === DATE_MODE.MONTH
	})
	const viewModeIsMonths = computed(() => {
		return viewMode.value === DATE_MODE.MONTHS
	})
	const viewModeIsYears = computed(() => {
		return viewMode.value === DATE_MODE.YEARS
	})

	const internal = computed(() => {
		const value = adapter.date(model.value?.[0])

		return value && adapter.isValid(value) ? value : adapter.date()
	})

	/*********************************************************
	 * month / year — displayed month/year, ADR-005 lazy seed
	 *
	 * @description
	 * `month`/`year` (from `ICalendarProps`) carry no `withDefaults`
	 * default, so `props.month`/`props.year` are `undefined` unless the
	 * consumer passes them explicitly OR a theme sets one on
	 * `origam-date-picker`. They used to be seeded via a plain
	 * `ref(Number(props.month ?? ...))` — an EAGER read in the body of
	 * `setup()`. Vue runs `setup()` BEFORE the `beforeCreate` hook where
	 * the ADR-005 theme-props resolver patches `instance.props` (root
	 * CLAUDE.md), so a theme default for `month`/`year` was captured too
	 * late and silently lost. Same family as #429/#448 — fixed the same
	 * way: the internal ref starts `UNSEEDED`, and the fallback
	 * expression is only evaluated on first read, through the writable
	 * `month`/`year` computed below (evaluated at render, comfortably
	 * after `beforeCreate`). Every existing call site (`month.value++`,
	 * `v-model:month="month"`, …) keeps working unchanged since a
	 * writable `computed` implements the same `.value` interface as a
	 * `ref`.
	 ********************************************************/
	const internalMonth = ref<number | typeof UNSEEDED>(UNSEEDED)
	const month = computed<number>({
		get: () => internalMonth.value === UNSEEDED
				? Number(props.month ?? adapter.getMonth(adapter.startOfMonth(internal.value)))
				: internalMonth.value,
		set: (value) => { internalMonth.value = value }
	})

	const internalYear = ref<number | typeof UNSEEDED>(UNSEEDED)
	const year = computed<number>({
		get: () => internalYear.value === UNSEEDED
				? Number(props.year ?? adapter.getYear(adapter.startOfYear(adapter.setMonth(internal.value, month.value))))
				: internalYear.value,
		set: (value) => { internalYear.value = value }
	})

	const isReversing = shallowRef(false)

	const header = computed(() => {
		if ((props.multiple || props.range) && model.value?.length > 1) {
			return t('origam.date_picker.items_selected', model.value?.length)
		}

		return (model.value?.[0] && adapter.isValid(model.value?.[0]))
				? adapter.format(adapter.date(model.value?.[0]), 'normalDateWithWeekday')
				: t(props.header)
	})

	/*********************************************************
	 * monthText / controlsText / controlsYearText (#700, #1365)
	 *
	 * @description
	 * The derived month label used to be called `text`, which MASKED the
	 * `text` prop. `IDatePickerProps` reaches `text?: string` through
	 * `Omit<IDatePickerControlsProps, 'active'>` — the `Omit` drops
	 * `active`, NOT `text` — so the prop is genuinely declared and a
	 * consumer can pass it. But in `<script setup>` the template reads a
	 * prop by its BARE NAME, so a module-scope binding of the same name
	 * wins: `:text="text"` forwarded the derived label, never the prop.
	 * `props.text` was read nowhere else, and `text` sits in the
	 * `filterProps` exclusion list of `datePickerControlsProps` below —
	 * which is the opposite of a read — so no second path existed:
	 * `<origam-date-picker text="…">` was silently ignored.
	 * Same family as #622 / #665 / #666 / #693 / #696.
	 *
	 * @description
	 * `controlsText` is what `<origam-date-picker-controls>` receives,
	 * and `text` there is the visible LABEL of the month button — the
	 * ONLY place the user reads which month is on screen. `text` carries
	 * no `withDefaults` default, so `props.text` is `undefined` unless
	 * the consumer (or a theme, cf. ADR-005 — the read sits inside a
	 * `computed`, therefore lazy, therefore late enough for the
	 * resolver) sets it: the unset case resolves to `monthAndYearText`,
	 * byte for byte what the component rendered before this fix.
	 *
	 * @description
	 * The fallback is `||`, not `??` — same operator as the `label` fix
	 * of #665 / #666 (PR #692), for the same reason: an EMPTY string
	 * would leave the toolbar with no month indication at all, which is
	 * a hole rather than a feature. `''` therefore falls back too.
	 *
	 * @description
	 * ⛔ `text` MUST stay in the `filterProps` exclusion list. The
	 * template binds `:text="controlsText"` BEFORE `v-bind="{...
	 * datePickerControlsProps}"`; a later `v-bind` wins, so letting
	 * `text` through the passthrough would bypass this computed entirely
	 * and reinstate a different variant of the same defect (the derived
	 * month/year label would never be rendered again).
	 ********************************************************/
	const displayedDate = computed(() => {
		let date = adapter.date()

		date = adapter.setDate(date, 1)
		date = adapter.setMonth(date, month.value)

		return adapter.setYear(date, year.value)
	})

	const monthText = computed(() => adapter.format(displayedDate.value, 'month'))
	const displayedYearText = computed(() => adapter.format(displayedDate.value, 'year'))

	const controlsText = computed(() => {
		return props.text || monthText.value
	})
	const controlsYearText = computed(() => {
		return props.yearText || displayedYearText.value
	})

	const headerTransition = computed(() => {
		return {
			component: isReversing.value ? OrigamReverseTranslatePicker : OrigamTranslatePicker
		}
	})

	const minDate = computed(() => {
		const date = adapter.date(props.min)

		return props.min && adapter.isValid(date) ? date : null
	})
	const maxDate = computed(() => {
		const date = adapter.date(props.max)

		return props.max && adapter.isValid(date) ? date : null
	})

	/*********************************************************
	 * Disabled controls
	 *
	 * @description
	 * Computes which navigation controls should be disabled based on min/max constraints.
	 * prev/next shift the day grid, so they are disabled on the months/years grids.
	 ********************************************************/

	const disabledControlers = computed(() => {
		if (props.disabled) return {disabled: props.disabled}

		const targets = {
			disabledMonth: props.disabledMonth,
			disabledYear: props.disabledYear,
			disabledNext: props.disabledNext,
			disabledPrev: props.disabledPrev
		}

		if (!viewModeIsMonth.value) {
			targets.disabledNext = true
			targets.disabledPrev = true
		} else {
			let _date = adapter.date()

			_date = adapter.setYear(_date, year.value)
			_date = adapter.setMonth(_date, month.value)

			if (minDate.value) {
				const date = adapter.addDays(adapter.startOfMonth(_date), -1)

				if (adapter.isAfter(minDate.value, date)) {
					targets.disabledPrev = true
				}
			}

			if (maxDate.value) {
				const date = adapter.addDays(adapter.endOfMonth(_date), 1)

				if (adapter.isAfter(date, maxDate.value)) {
					targets.disabledNext = true
				}
			}
		}

		return targets
	})

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * Navigation and view-mode click handlers.
	 ********************************************************/

	const handleClickNext = () => {
		if (month.value < 11) {
			month.value++
		} else {
			year.value++
			month.value = 0
			handleUpdateYear(year.value)
		}
		handleUpdateMonth(month.value)
	}
	const handleClickPrev = () => {
		if (month.value > 0) {
			month.value--
		} else {
			year.value--
			month.value = 11
			handleUpdateYear(year.value)
		}
		handleUpdateMonth(month.value)
	}
	const handleClickDate = () => {
		viewMode.value = DATE_MODE.MONTH
	}
	/*********************************************************
	 * handleHeaderClick (#410)
	 *
	 * @description
	 * The header's `@click` used to bind a ternary expression
	 * (`!viewModeIsMonth ? handleClickDate : undefined`) directly — a
	 * non-trivial expression on an event binding is evaluated once and
	 * its RESULT (a function reference, or `undefined`) becomes the
	 * handler; `handleClickDate` itself was therefore returned, never
	 * invoked. A dedicated named handler keeps the branch out of the
	 * template (repo convention) and actually calls it.
	 ********************************************************/
	const handleHeaderClick = () => {
		if (!viewModeIsMonth.value) handleClickDate()
	}
	const handleClickMonth = () => {
		viewMode.value = viewModeIsMonths.value ? DATE_MODE.MONTH : DATE_MODE.MONTHS
	}
	const handleClickYear = () => {
		viewMode.value = viewModeIsYears.value ? DATE_MODE.MONTH : DATE_MODE.YEARS
	}
	const handleUpdateMonth = (value: number) => {
		if (viewModeIsMonths.value) handleClickMonth()

		emits('update:month', value)
	}
	const handleUpdateYear = (value: number) => {
		if (viewModeIsYears.value) viewMode.value = DATE_MODE.MONTHS

		emits('update:year', value)
	}

	watch(model, (val, oldVal) => {
		const arrBefore = wrapInArray(oldVal)
		const arrAfter = wrapInArray(val)

		if (!arrAfter.length) return

		const before = adapter.date(arrBefore[arrBefore.length - 1])
		const after = adapter.date(arrAfter[arrAfter.length - 1])
		const newMonth = adapter.getMonth(after)
		const newYear = adapter.getYear(after)

		if (newMonth !== month.value) {
			month.value = newMonth
			handleUpdateMonth(month.value)
		}

		if (newYear !== year.value) {
			year.value = newYear
			handleUpdateYear(year.value)
		}

		isReversing.value = adapter.isBefore(before, after)
	})

	/*********************************************************
	 * Props forwarding
	 *
	 * @description
	 * Filtered props passed down to child picker sub-components.
	 ********************************************************/

	const origamPickerRef = ref<TOrigamPicker>()
	const origamDatePickerControlsRef = ref<TOrigamDatePickerControls>()
	const origamDatePickerHeaderRef = ref<TOrigamDatePickerHeader>()
	const origamDatePickerMonthRef = ref<TOrigamDatePickerMonth>()
	const origamDatePickerMonthsRef = ref<TOrigamDatePickerMonths>()
	const origamDatePickerYearsRef = ref<TOrigamDatePickerYears>()

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const pickerProps = computed(() => {
		return pickPassed(origamPickerRef.value?.filterProps(props, ['class', 'style', 'title', 'id']) ?? {}, wasPropPassed, OrigamPicker)
	})
	const datePickerControlsProps = computed(() => {
		// Cast: `props` is IDatePickerProps ⊃ IDatePickerControlsProps.
		// filterProps is typed against the child's T=IDatePickerControlsProps and
		// its <U extends Partial<ExtractPropTypes<T>>> constraint rejects the wider
		// type. The cast is safe — every key of IDatePickerControlsProps is present
		// in IDatePickerProps.
		return pickPassed(origamDatePickerControlsRef.value?.filterProps(
			props as unknown as IDatePickerControlsProps,
			['class', 'style', 'id', 'text', 'yearText', 'viewMode', 'disabled']
		) ?? {}, wasPropPassed, OrigamDatePickerControls)
	})
	const datePickerHeaderProps = computed(() => {
		return pickPassed(origamDatePickerHeaderRef.value?.filterProps(props, ['class', 'style', 'header', 'id']) ?? {}, wasPropPassed, OrigamDatePickerHeader)
	})
	const datePickerMonthProps = computed(() => {
		return pickPassed(origamDatePickerMonthRef.value?.filterProps(props, ['class', 'style', 'id', 'date', 'min', 'max', 'year', 'month']) ?? {}, wasPropPassed, OrigamDatePickerMonth)
	})
	const datePickerMonthsProps = computed(() => {
		return pickPassed(origamDatePickerMonthsRef.value?.filterProps(props, ['class', 'style', 'id', 'month', 'min', 'max', 'year']) ?? {}, wasPropPassed, OrigamDatePickerMonths)
	})
	const datePickerYearsProps = computed(() => {
		return pickPassed(origamDatePickerYearsRef.value?.filterProps(props, ['class', 'style', 'id', 'year', 'min', 'max']) ?? {}, wasPropPassed, OrigamDatePickerYears)
	})

	const headerProps = computed(() => {
		return {
			header: header.value,
			transition: headerTransition.value
		}
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and inline styles.
	 ********************************************************/

	const datePickerStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const datePickerClasses = computed(() => {
		return [
			'origam-date-picker',
			`origam-date-picker--${viewMode.value}`,
			{
				'origam-date-picker--show-week': props.showWeek
			},
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(datePickerStyles, () => props.id)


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
	.origam-date-picker {
		$this: &;

		overflow: hidden;
		width: var(--origam-date-picker---width);

		&--show-week {
			width: var(--origam-date-picker--show-week---width);
		}

		&__title {
			display: inline-block
		}
	}
</style>

