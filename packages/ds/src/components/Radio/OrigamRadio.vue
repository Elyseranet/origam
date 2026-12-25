<template>
	<origam-input
			:id="id"
			v-model="model"
			:class="radioClasses"
			:focused="isFocused"
			:style="radioStyles"
			v-bind="{...rootAttrs, ...inputProps}"
	>
		<template
				v-if="slots.prepend"
				#prepend
		>
			<slot name="prepend"/>
		</template>

		<template #default="{id,messagesId,isDisabled,isReadonly,isValid}">
			<slot
					name="default"
					v-bind="{id,messagesId,isDisabled,isReadonly,isValid}"
			>
				<origam-radio-btn
						:id="id"
						v-model="model"
						:aria-describedby="messagesId"
						:disabled="isDisabled"
						:error="!isValid"
						:readonly="isReadonly"
						v-bind="{ ...radioBtnProps, ...controlAttrs }"
						@blur="handleBlur"
						@focus="handleFocus"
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
				</origam-radio-btn>
			</slot>
		</template>

		<template
				v-if="slots.append"
				#append
		>
			<slot name="append"/>
		</template>

		<template
				v-if="slots.details"
				#details="detailsSlotProps"
		>
			<slot
					name="details"
					v-bind="detailsSlotProps"
			/>
		</template>

		<template
				v-if="slots.messages"
				#messages="{hasMessages, messages}"
		>
			<slot
					name="messages"
					v-bind="{hasMessages, messages}"
			/>
		</template>

		<template
				v-if="slots.message"
				#message="{message}"
		>
			<slot
					name="message"
					v-bind="{message}"
			/>
		</template>
	</origam-input>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, useAttrs, useSlots } from 'vue'
	import OrigamInput from '../Input/OrigamInput.vue'
	import OrigamRadioBtn from './OrigamRadioBtn.vue'

	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { IRadioProps, IRadioEmits, IRadioSlots } from '../../interfaces/Radio/radio.interface'



	import { filterInputAttrs } from '../../utils/Input/input.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits and filterProps for the Radio component.
	 ********************************************************/
	const props = withDefaults(defineProps<IRadioProps>(), {
		density: DENSITY.DEFAULT
	})

	const emits = defineEmits<IRadioEmits>()

	defineSlots<IRadioSlots>()


	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	useStateEffect(props, isHover, undefined, hoverState, undefined)
	const {filterProps} = useProps<IRadioProps>(props)

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * DOM refs
	 *
	 * @description
	 * Refs to the inner Input and RadioBtn sub-components for
	 * forward-prop delegation.
	 ********************************************************/
		
	/*********************************************************
	 * Value & focus
	 *
	 * @description
	 * v-model binding, focus state, attrs, slots, uid and id.
	 ********************************************************/

	/*********************************************************
	 * Value
	 ********************************************************/

	const model = useVModel(props, 'modelValue')
	const {isOn: isFocused, set: handleFocus, unset: handleBlur} = useStateFlag(props, {state: 'focus', source: 'focused'})
	const attrs = useAttrs()
	const slots = useSlots()

	const uid = getUid()
	const id = computed(() => props.id || `radio-${uid}`)

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * Label click forwarded through the component tree.
	 ********************************************************/
	const handleClickLabel = (e: MouseEvent) => {
		emits('click:label', e)
	}

	/*********************************************************
	 * Forwarded props
	 *
	 * @description
	 * Attrs split between root and control; props forwarded
	 * to Input and RadioBtn sub-components via filterProps.
	 ********************************************************/
	/*********************************************************
	 * Attrs distribution — REACTIVE, not a setup snapshot — #1905
	 *
	 * @description
	 * A one-shot destructure of `filterInputAttrs(attrs)` froze the
	 * distribution at mount. Same fix as OrigamTextField (#938).
	 ********************************************************/
	const filteredAttrs = computed(() => filterInputAttrs(attrs))
	const rootAttrs = computed(() => filteredAttrs.value[0])
	const controlAttrs = computed(() => filteredAttrs.value[1])

	const inputProps = computed(() => {
		return filterPropsOf(OrigamInput, props, ['modelValue', 'class', 'style', 'id', 'focused'])
	})
	const radioBtnProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamRadioBtn, props, ['modelValue', 'class', 'style', 'id', 'disabled', 'readonly', 'error']), wasPropPassed)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * radioStyles and radioClasses compose the BEM block.
	 ********************************************************/
	// Spacing (padding / margin) is consumed HERE on the radio root —
	// the SelectionControl chain below only owns color / density / dimension,
	// so without this the `padding*` / `margin*` props are declared on the
	// interface but silently ignored.
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	const radioStyles = computed(() => {
		return [
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const radioClasses = computed(() => {
		return [
			'origam-radio',
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(radioStyles)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-input---density`: written per instance by the density
	 * modifier classes (see OrigamField); it is instance data, not a
	 * theme default.
	 ********************************************************/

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
		isLoaded,
		styleId
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-radio {
		&.origam-input {
			flex: 0 1 auto;
		}

		.origam-selection-control {
			min-height: calc(56px + 2 * var(--origam-input---density, 0px));
		}
	}
</style>

