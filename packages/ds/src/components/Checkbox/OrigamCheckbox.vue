<template>
	<origam-input
			:id="id"
			ref="origamInputRef"
			v-model="model"
			:class="checkboxClasses"
			:focused="isFocused"
			:style="checkboxStyles"
			v-bind="{...rootAttrs, ...inputProps}"
	>
		<template #default="{id,messagesId,isDisabled,isReadonly,isValid}">
			<slot
					name="default"
					v-bind="{id,messagesId,isDisabled,isReadonly,isValid}"
			>
				<origam-checkbox-btn
						:id="id"
						ref="origamCheckboxBtnRef"
						v-bind="{ ...checkboxBtnProps, ...controlAttrs }"
						v-model="model"
						:aria-describedby="messagesId"
						:disabled="isDisabled"
						:error="!isValid"
						:readonly="isReadonly"
						:value="value"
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
				</origam-checkbox-btn>
			</slot>
		</template>
	</origam-input>
</template>

<script
		lang="ts"
		setup
>
	import OrigamCheckboxBtn from './OrigamCheckboxBtn.vue'
	import OrigamInput from '../Input/OrigamInput.vue'

	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { ICheckboxProps, ICheckboxSlots, ICheckboxEmits } from '../../interfaces/Checkbox/checkbox.interface'


	import type { TOrigamCheckboxBtn } from '../../types/Checkbox/checkbox-btn.type'
	import type { TOrigamInput } from '../../types/Input/input.type'

	import { filterInputAttrs } from '../../utils/Input/input.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	import { computed, ref, StyleValue, useAttrs, useSlots } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, slots, model binding and focus tracking.
	 ********************************************************/

	const props = withDefaults(defineProps<ICheckboxProps>(), {
		density: DENSITY.DEFAULT
	})

	const emits = defineEmits<ICheckboxEmits>()

	defineSlots<ICheckboxSlots>()

	const {filterProps} = useProps<ICheckboxProps>(props)

	const origamInputRef = ref<TOrigamInput>()
	const origamCheckboxBtnRef = ref<TOrigamCheckboxBtn>()

	/*********************************************************
	 * Value
	 ********************************************************/

	const wasPropPassed = usePassedProps(props)
	const model = useVModel(props, 'modelValue')
	const {isOn: isFocused, set: handleFocus, unset: handleBlur} = useStateFlag(props, {state: 'focus', source: 'focused'})
	const attrs = useAttrs()
	const slots = useSlots()

	const uid = getUid()
	const id = computed(() => {
		return props.id || `checkbox-${uid}`
	})

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClickLabel = (e: MouseEvent) => {
		emits('click:label', e)
	}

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

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const inputProps = computed(() => {
		return filterPropsOf(OrigamInput, props, ['modelValue', 'class', 'style', 'id', 'focused'])
	})
	/*********************************************************
	 * checkboxBtnProps
	 *
	 * @description
	 * ⛔ `multiple` est exclue quand le consommateur ne l'a PAS passee, et
	 * c'est ce qui repare la perte de donnees de #396. La coercition des
	 * props booleennes de Vue resout une prop non passee a la valeur
	 * CONCRETE `false`, jamais a `null` ni `undefined`. Or
	 * `OrigamSelectionControl` auto-detecte le mode multiple par
	 * `props.multiple == null && Array.isArray(currentModel())` : transmise
	 * a `false`, la prop coupait l'auto-detection, `isMultiple` devenait
	 * faux, et chaque clic ECRASAIT le tableau au lieu d'y ajouter — sans
	 * erreur ni avertissement.
	 *
	 * @description
	 * `OrigamCheckboxBtn` portait deja exactement cette garde (l.147) ;
	 * elle manquait ici, donc `multiple: false` repartait du niveau
	 * au-dessus et annulait la garde du niveau en dessous.
	 ********************************************************/
	const checkboxBtnProps = computed(() => {
		const excludes = ['class', 'style', 'modelValue', 'id', 'disabled', 'readonly', 'error']

		if (!wasPropPassed('multiple')) excludes.push('multiple')

		return pickPassed(filterPropsOf(OrigamCheckboxBtn, props, excludes), wasPropPassed)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes BEM classes and passes through host styles.
	 ********************************************************/

	// Spacing (padding / margin) is consumed HERE on the checkbox root —
	// the SelectionControl chain below only owns color / density / dimension,
	// so without this the `padding*` / `margin*` props are declared on the
	// interface but silently ignored.
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	const checkboxStyles = computed(() => {
		return [
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const checkboxClasses = computed(() => {
		return [
			'origam-checkbox',
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(checkboxStyles)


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
	 * Public API surface: filterProps.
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
	.origam-checkbox {
		&.origam-input {
			flex: 0 1 auto;
		}

		.origam-selection-control {
			min-height: calc(56px + 2 * var(--origam-input---density, 0px));
		}
	}
</style>

