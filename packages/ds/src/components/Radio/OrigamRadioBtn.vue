<template>
	<origam-selection-control
			:id="id"
			ref="origamSelectionControlRef"
			v-model="model"
			:class="radioBtnClasses"
			:false-icon="falseIcon"
			:style="radioBtnStyles"
			:true-icon="trueIcon"
			type="radio"
			v-bind="controlProps"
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
				#input="{props, icon, model}"
		>
			<slot
					name="input"
					v-bind="{props, icon, model}"
			/>
		</template>

		<template
				v-if="slots.label"
				#label="labelSlotProps"
		>
			<slot
					name="label"
					v-bind="labelSlotProps"
			/>
		</template>
	</origam-selection-control>
</template>

<script
		lang="ts"
		setup
>
	import { RADIO_BTN_RADIOBOX_BLANK_ICON, RADIO_BTN_RADIOBOX_MARKED_ICON } from '../../consts/Radio/radio-btn.const'
	import { computed, ref, StyleValue, useSlots } from 'vue'
	import OrigamSelectionControl from '../SelectionControl/OrigamSelectionControl.vue'

	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { IRadioBtnProps, IRadioBtnEmits, IRadioBtnSlots } from '../../interfaces/Radio/radio-btn.interface'


	import type { TOrigamSelectionControl } from '../../types/SelectionControl/selection-control.type'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits and filterProps for the RadioBtn component.
	 ********************************************************/
	const props = withDefaults(defineProps<IRadioBtnProps>(), {
		density: DENSITY.DEFAULT,
		trueIcon: RADIO_BTN_RADIOBOX_MARKED_ICON,
		falseIcon: RADIO_BTN_RADIOBOX_BLANK_ICON
	})

	const emits = defineEmits<IRadioBtnEmits>()

	defineSlots<IRadioBtnSlots>()

	const {filterProps} = useProps<IRadioBtnProps>(props)

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * DOM refs
	 *
	 * @description
	 * Ref to the SelectionControl sub-component for forward-prop
	 * delegation via filterProps.
	 ********************************************************/
	const origamSelectionControlRef = ref<TOrigamSelectionControl>()

	/*********************************************************
	 * Value & slots
	 *
	 * @description
	 * v-model binding and slots for conditional template delegation.
	 ********************************************************/

	/*********************************************************
	 * Value
	 ********************************************************/

	const model = useVModel(props, 'modelValue')

	const slots = useSlots()

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * Label click forwarded up to Radio / RadioGroup.
	 ********************************************************/
	const handleClickLabel = (e: MouseEvent) => {
		emits('click:label', e)
	}

	/*********************************************************
	 * Forwarded props
	 *
	 * @description
	 * Props forwarded to SelectionControl via filterProps.
	 ********************************************************/
	const controlProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamSelectionControl, props, ['class', 'style', 'id', 'modelValue', 'falseIcon', 'trueIcon', 'type']), wasPropPassed)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * radioBtnStyles and radioBtnClasses compose the BEM block.
	 ********************************************************/
	const radioBtnStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const radioBtnClasses = computed(() => {
		return [
			'origam-radio-btn',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(radioBtnStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Exposes filterProps to parent ref consumers.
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
