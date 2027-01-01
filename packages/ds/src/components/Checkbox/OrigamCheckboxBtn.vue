<template>
	<origam-selection-control
			:id="id"
			ref="origamSelectionControlRef"
			v-bind="controlProps"
			v-model="model"
			:aria-checked="indeterminate ? 'mixed' : undefined"
			:class="checkboxBtnClasses"
			:false-icon="falseIcon"
			:style="checkboxBtnStyles"
			:true-icon="trueIcon"
			:value="value"
			type="checkbox"
			@update:model-value="handleChange"
			@click:label="handleClickLabel"
	>
		<template
				v-if="slots.default"
				#default
		>
			<slot name="default"/>
		</template>

		<template
				v-if="slots.input"
				#input="{props, icon, textColorStyles, backgroundColorStyles, model}"
		>
			<slot
					name="input"
					v-bind="{props, icon, textColorStyles, backgroundColorStyles, model}"
			/>
		</template>

		<template
				v-if="slots.label"
				#label
		>
			<slot name="label"/>
		</template>
	</origam-selection-control>
</template>

<script
		lang="ts"
		setup
>
	import {
		CHECKBOX_BTN_CHECKBOX_BLANK_OUTLINE_ICON,
		CHECKBOX_BTN_CHECKBOX_MARKED_OUTLINE_ICON,
		CHECKBOX_BTN_MINUS_BOX_ICON
	} from '../../consts/Checkbox/checkbox-btn.const'
	import OrigamSelectionControl from '../SelectionControl/OrigamSelectionControl.vue'

	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { ICheckboxBtnProps, ICheckboxBtnSlots, ICheckboxBtnEmits } from '../../interfaces/Checkbox/checkbox-btn.interface'


	import type { TOrigamSelectionControl } from '../../types/SelectionControl/selection-control.type'

	import { computed, ref, StyleValue, useSlots } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, slots, indeterminate and model binding.
	 ********************************************************/

	const props = withDefaults(defineProps<ICheckboxBtnProps>(), {
		density: DENSITY.DEFAULT,
		trueIcon: CHECKBOX_BTN_CHECKBOX_MARKED_OUTLINE_ICON,
		falseIcon: CHECKBOX_BTN_CHECKBOX_BLANK_OUTLINE_ICON,
		indeterminateIcon: CHECKBOX_BTN_MINUS_BOX_ICON
	})

	const emits = defineEmits<ICheckboxBtnEmits>()

	defineSlots<ICheckboxBtnSlots>()

	const {filterProps} = useProps<ICheckboxBtnProps>(props)

	/*********************************************************
	 * wasPropPassed — multiple forwarding guard (#396)
	 *
	 * @description
	 * `multiple` is typed `boolean` (via `ISelectionControlProps`) — Vue's
	 * own boolean-cast rule resolves an ABSENT `multiple` to the concrete
	 * value `false` (never `undefined`), same defect as #263. Forwarding
	 * that `false` unconditionally onto `<origam-selection-control>`
	 * overrode the child's own array-based auto-detect AND the enclosing
	 * group's cascade, so a `<origam-checkbox-btn>` pair sharing a group's
	 * array `v-model` could never accumulate: every click landed in
	 * "single" mode instead of "multiple".
	 * @description
	 * Only forward `multiple` when the consumer of THIS component
	 * actually set it — otherwise let `OrigamSelectionControl` (and its
	 * group, if any) auto-detect from the shape of the model, as
	 * documented.
	 ********************************************************/
	const wasPropPassed = usePassedProps(props)

	const origamSelectionControlRef = ref<TOrigamSelectionControl>()

	/*********************************************************
	 * Value
	 ********************************************************/

	const indeterminate = useVModel(props, 'indeterminate')
	const model = useVModel(props, 'modelValue')

	const slots = useSlots()

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleChange = () => {
		if (indeterminate.value) {
			indeterminate.value = false
		}
	}
	const handleClickLabel = (e: MouseEvent) => {
		emits('click:label', e)
	}

	const falseIcon = computed(() => {
		return indeterminate.value
				? props.indeterminateIcon
				: props.falseIcon
	})
	const trueIcon = computed(() => {
		return indeterminate.value
				? props.indeterminateIcon
				: props.trueIcon
	})

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const controlProps = computed(() => {
		const excludes = ['modelValue', 'falseIcon', 'trueIcon', 'type', 'class', 'style']

		if (!wasPropPassed('multiple')) excludes.push('multiple')

		return pickPassed(filterPropsOf(OrigamSelectionControl, props, excludes), wasPropPassed)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes BEM classes and passes through host styles.
	 ********************************************************/

	const checkboxBtnStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const checkboxBtnClasses = computed(() => {
		return [
			'origam-checkbox-btn',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(checkboxBtnStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface: filterProps.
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
