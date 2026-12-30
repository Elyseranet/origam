<template>
	<origam-input
			:id="id"
			ref="origamInputRef"
			v-model="model"
			:class="radioGroupClasses"
			:style="radioGroupStyles"
			v-bind="{ ...rootAttrs, ...inputProps }"
	>
		<template #default="{id, messagesId, isDisabled, isReadonly, isValid}">
			<slot
					name="default"
					v-bind="{id, messagesId, isDisabled, isReadonly, isValid}"
			>

				<div
						:id="groupLabelId"
						class="origam-radio-group__label"
				>
					<slot
							name="label"
							v-bind="{label, required}"
					>
						<origam-label
								:required="required"
								:text="label"
								tag="span"
						/>
					</slot>
				</div>

				<origam-defaults-provider :defaults="radioDefaults">
					<origam-selection-control-group
							:id="id"
							ref="origamSelectionControlGroupRef"
							v-model="model"
							:aria-describedby="messagesId"
							:aria-labelledby="groupLabelledBy"
							:class="trackClasses"
							:style="trackStyles"
							:disabled="isDisabled"
							:items="items"
							:multiple="false"
							:name="groupName"
							:readonly="isReadonly"
							v-bind="{ ...controlProps , ...controlAttrs}"
					>
						<template #item="{item}">
							<slot
									name="item"
									v-bind="{id, messagesId, isDisabled, isReadonly, isValid}"
							>
								<origam-radio
										v-model="model"
										:aria-describedby="messagesId"
										:disabled="isDisabled"
										:readonly="isReadonly"
										v-bind="item"
								/>
							</slot>
						</template>
					</origam-selection-control-group>
				</origam-defaults-provider>
			</slot>
		</template>
	</origam-input>
</template>

<script
		lang="ts"
		setup
>
	import { computed, ref, StyleValue, useAttrs } from 'vue'
	import OrigamDefaultsProvider from '../DefaultsProvider/OrigamDefaultsProvider.vue'
	import OrigamInput from '../Input/OrigamInput.vue'
	import OrigamLabel from '../Label/OrigamLabel.vue'
	import OrigamRadio from './OrigamRadio.vue'
	import OrigamSelectionControlGroup from '../SelectionControl/OrigamSelectionControlGroup.vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useColor } from '../../composables/Commons/color.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { RADIO_GROUP_CHECKED_TOKENS, RADIO_GROUP_TRACK_PROP_REGEX, RADIO_GROUP_TRACK_TOKENS } from '../../consts/Radio/radio-group.const'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { IRadioGroupEmits, IRadioGroupProps, IRadioGroupSlots } from '../../interfaces/Radio/radio-group.interface'
	import type { TOrigamInput } from '../../types/Input/input.type'
	import type { TOrigamSelectionControlGroup } from '../../types/SelectionControl/selection-control-group.type'

	import { filterInputAttrs } from '../../utils/Input/input.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'
	import { omitUndefined } from '../../utils/Commons/commons.util'
	import { renameDeclarations } from '../../utils/Radio/radio-group.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and filterProps for the RadioGroup component.
	 ********************************************************/
	const props = withDefaults(defineProps<IRadioGroupProps>(), {
		density: DENSITY.DEFAULT
	})

	const slots = defineSlots<IRadioGroupSlots>()

	defineEmits<IRadioGroupEmits>()

	const {filterProps} = useProps<IRadioGroupProps>(props)

	/*********************************************************
	 * DOM refs
	 *
	 * @description
	 * Refs to sub-components for forward-prop delegation.
	 ********************************************************/
	const origamSelectionControlGroupRef = ref<TOrigamSelectionControlGroup>()
	const origamInputRef = ref<TOrigamInput>()

	/*********************************************************
	 * Value & identity
	 *
	 * @description
	 * v-model binding, attrs splitting, uid and id derivation.
	 ********************************************************/
	const attrs = useAttrs()

	const uid = getUid()
	const id = computed(() => {
		return props.id || `radio-group-${uid}`
	})

	/*********************************************************
	 * Nom partage des radios (#1870)
	 *
	 * @description
	 * Sans `name` commun les radios ne forment pas UN groupe natif (Tab s'arrete sur chacune). L'id du groupe sert de defaut, un `name` explicite gagne.
	 ********************************************************/
	const groupName = computed(() => props.name || id.value)

	/*********************************************************
	 * Value
	 ********************************************************/

	const model = useVModel(props, 'modelValue')

	/*********************************************************
	 * Nommage du groupe (#814)
	 *
	 * @description
	 * ⛔ Ce composant posait `:id="id"` A LA FOIS sur l'`<origam-label>` et
	 * sur l'`<origam-selection-control-group>`, et pointait
	 * `aria-labelledby` sur cet id partage. Mesure (Chromium, Histoire
	 * construit, variante « Default ») : DEUX porteurs pour
	 * `radio-group-v-2` — `<label class="origam-label">` et
	 * `<div role="group">` — donc un id duplique, invalide en HTML.
	 *
	 * @description
	 * ⚠️ La racine, elle, ne portait PAS cet id : `<origam-input>` pose
	 * `:id="styleId"` sur sa racine et n'expose l'id du consommateur qu'a
	 * son slot `#default` (#790). Le releve d'origine en annoncait trois,
	 * il y en avait deux — mesure, pas lecture.
	 *
	 * @description
	 * ⛔ L'AUTO-REFERENCE est reelle, mais seulement quand la prop `label`
	 * est posee ET le slot `#label` surcharge : l'`<origam-label>` ne rend
	 * plus rien, le seul porteur restant de l'id est le groupe lui-meme, et
	 * `aria-labelledby` resout alors vers `<div class="origam-selection-
	 * control-group">` — mesure `AUTO-REFERENCE : true` sur les deux
	 * composants. Aucune variante de story ne couvrait ce cas. Dans le rendu
	 * par defaut l'id resolvait vers le `<label>` (premier dans l'ordre du
	 * document) et le nom calcule etait correct.
	 *
	 * @description
	 * Patron repris de #810 (`OrigamRatingField`) : la cible d'
	 * `aria-labelledby` est un WRAPPER dedie, pas l'element de libelle, pour
	 * qu'un slot `label` surcharge garde un groupe nomme. Le wrapper est en
	 * `display: contents` — il doit porter un id sans introduire de boite,
	 * sinon les enfants du slot cessent d'etre les elements flex de
	 * `.origam-input__control` et la mise en page bouge.
	 *
	 * @description
	 * ⛔ Pas de libelle -> pas d'`aria-labelledby` du tout. Viser un wrapper
	 * vide reproduirait le defaut sous une autre forme, et ce DS ne fabrique
	 * pas de nom de repli (#622).
	 ********************************************************/
	const groupLabelId = computed(() => `${id.value}-label`)
	const groupLabelledBy = computed(() => {
		return (props.label || slots.label) ? groupLabelId.value : undefined
	})

	/*********************************************************
	 * Forwarded props
	 *
	 * @description
	 * Attrs split between root and control; props forwarded to
	 * Input, SelectionControlGroup and Radio sub-components.
	 ********************************************************/
	const [rootAttrs, controlAttrs] = filterInputAttrs(attrs)
	const inputProps = computed(() => {
		const inherited = filterPropsOf(OrigamInput, props, ['modelValue', 'id', 'focused', 'style', 'class'])

		return {
			...(props.segmented ? Object.fromEntries(Object.entries(inherited).filter(([key]) => !RADIO_GROUP_TRACK_PROP_REGEX.test(key))) : inherited),
			...(wasPropPassed('focused') ? {focused: props.focused} : {})
		}
	})
	const controlProps = computed(() => {
		const excluded = ['modelValue', 'id', 'style', 'class', 'readonly', 'disabled', 'type', 'multiple', 'items']

		return pickPassed(filterPropsOf(OrigamSelectionControlGroup, props, props.segmented ? [...excluded, 'color'] : excluded), wasPropPassed)
	})
	// Radios inherit the group's visual props through the
	// `<origam-defaults-provider :defaults="radioDefaults">` wrapper. Reading
	// `origamRadioRef` (a v-for array ref, reassigned every render) inside a
	// computed to derive the radios' own props re-triggered the render
	// endlessly — "Maximum recursive updates in OrigamInput". Defaults provide
	// the same forwarding with no ref read; per-item props still win.
	//
	// Forward ONLY what the consumer actually passed — see #263 and the same
	// guard on `OrigamBtnGroup` / `OrigamAvatarGroup`. `color` / `bgColor` are
	// `TColor` (which includes `false`), so Vue's boolean-prop coercion
	// resolves each UNSET prop to the concrete value `false` — there is no
	// `undefined` left for `omitUndefined` to filter. `density` additionally
	// carries this group's OWN `withDefaults` value (`'default'`), which is
	// not the consumer's intent either; forwarded unconditionally it won the
	// `mergeDeep` against an ancestor/theme `'origam-radio'` entry and
	// silently erased it.
	const wasPropPassed = usePassedProps(props)
	const radioDefaults = computed(() => ({
		'origam-radio': omitUndefined({
			color: !props.segmented && wasPropPassed('color') ? props.color : undefined,
			bgColor: !props.segmented && wasPropPassed('bgColor') ? props.bgColor : undefined,
			density: wasPropPassed('density') ? props.density : undefined,
			size: wasPropPassed('size') ? props.size : undefined
		})
	}))

	const items = computed(() => {
		return props.items ?? []
	})

	/*********************************************************
	 * Segmented track (#1127)
	 *
	 * @description
	 * `color` tints the checked segment through tokens, so CSS alone follows the choice. `bgColor`, `border`,
	 * `rounded` and `elevation` shape the track. Without `segmented` they stay on the field, as before.
	 ********************************************************/
	const {colorStyles: checkedColorStyles} = useColor(computed(() => ({background: props.color})))
	const {colorStyles: trackColorStyles} = useColor(computed(() => ({background: props.bgColor})))
	const {borderClasses, borderStyles} = useBorder(props)
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {elevationClasses, elevationStyles} = useElevation(props)

	const trackClasses = computed(() => {
		if (!props.segmented) return undefined

		return [
			{'origam-radio-group__track--filled': props.bgColor},
			borderClasses.value,
			roundedClasses.value,
			elevationClasses.value
		]
	})
	const trackStyles = computed(() => {
		if (!props.segmented) return undefined

		return [
			...renameDeclarations(checkedColorStyles.value, RADIO_GROUP_CHECKED_TOKENS),
			...renameDeclarations(trackColorStyles.value, RADIO_GROUP_TRACK_TOKENS),
			...borderStyles.value,
			...roundedStyles.value,
			...elevationStyles.value
		] as StyleValue
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * radioGroupStyles and radioGroupClasses compose the BEM block.
	 ********************************************************/
	const radioGroupStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const radioGroupClasses = computed(() => {
		return [
			'origam-radio-group',
			{'origam-radio-group--segmented': props.segmented},
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(radioGroupStyles)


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
	/*
	 * Le wrapper n'existe que pour porter l'id cible d'`aria-labelledby`
	 * (#814). `display: contents` le retire de l'arbre des boites : les
	 * enfants du slot `label` restent les elements flex directs de
	 * `.origam-input__control`, donc la mise en page est inchangee — mesure
	 * avant/apres identique au pixel sur les variantes « Default » et
	 * « Slots - Label ».
	 */
	.origam-radio-group__label {
		@at-root :global(#{&}) {
			display: contents;
		}
	}

	/*
	 * Segmented look (#1127). CSS only, so it is right before hydration: the checked state is read from the
	 * native input (`:has`), never from a class. The input covers the whole segment and stays clickable.
	 */
	.origam-radio-group--segmented {
		// The segment is a rectangle: the control's halo and focus shape follow it.
		--origam-selection-control__input---border-radius: 0;

		// the group label sits beside the track, as for round radios
		:deep(.origam-input__control) {
			flex-wrap: wrap;
			align-items: center;
			column-gap: var(--origam-space---3);
		}

		:deep(.origam-selection-control-group) {
			display: inline-flex;
			flex-flow: row nowrap;
			gap: 0;
			max-width: 100%;
			overflow: hidden;
			border: var(--origam-border__width---thin) solid var(--origam-radio-group--segmented---border-color);
			border-radius: var(--origam-radio-group--segmented---border-radius);
		}

		&.origam-input--error :deep(.origam-selection-control-group) {
			border-color: var(--origam-color__feedback--danger---fgSubtle);
		}

		// `rounded` values that only emit a class
		:deep(.origam-selection-control-group.origam-radio-group--rounded) {
			border-radius: var(--origam-radius---md);
		}

		:deep(.origam-selection-control-group.origam-radio-group--rounded-shaped) {
			border-radius: var(--origam-radius---xl) 0;
		}

		:deep(.origam-selection-control-group.origam-radio-group--rounded-shaped-invert) {
			border-radius: 0 var(--origam-radius---xl);
		}

		:deep(.origam-radio) {
			flex: 1 1 auto;
			min-width: 0;

			// errors and messages belong to the group, a segment has no room for them
			.origam-input__details {
				display: none;
			}
		}

		:deep(.origam-radio + .origam-radio) {
			border-inline-start: var(--origam-border__width---thin) solid var(--origam-radio-group--segmented---border-color);
		}

		:deep(.origam-selection-control) {
			justify-content: center;
			min-height: calc(var(--origam-radio-group__segment---height) + var(--origam-selection-control---density, 0px));
			color: var(--origam-radio-group__segment---color);
		}

		:deep(.origam-selection-control__wrapper),
		:deep(.origam-selection-control__input) {
			width: 100%;
			height: 100%;
		}

		:deep(.origam-selection-control__wrapper) {
			position: absolute;
			inset: 0;
		}

		// the native radio's margin and round shape would cut the hit area out of the segment
		:deep(.origam-selection-control__input input) {
			appearance: none;
			margin: 0;
			border-radius: 0;
		}

		:deep(.origam-selection-control__input > .origam-icon) {
			display: none;
		}

		:deep(.origam-selection-control__label) {
			padding-inline: var(--origam-radio-group__segment---padding-inline);
			text-align: center;
		}

		// The radios' `bgColor` / `color` land on the input box and the label, partly as inline styles. Here the
		// input box covers the segment and the label sits on its fill: both are neutralised, hence `!important`.
		// The error rule of the control, (0,4,0), would also colour the label on the checked fill.
		:deep(.origam-selection-control__input) {
			background-color: transparent !important;
		}

		:deep(.origam-selection-control .origam-selection-control__label .origam-label) {
			color: inherit !important;
			background-color: transparent !important;
		}

		:deep(.origam-selection-control:has(input:checked)) {
			background-color: var(--origam-radio-group__segment---background-color-checked);
			background-image: var(--origam-radio-group__segment---background-image-checked);
			color: var(--origam-radio-group__segment---color-checked);
		}

		// The ring is drawn inside the segment: the track clips anything outside.
		:deep(.origam-selection-control:has(input:focus-visible)) {
			outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus);
			outline-offset: calc(-2 * var(--origam-border__width---2, 2px));
		}

		// on a `bgColor` track the focus token may vanish: the paired text colour does not
		:deep(.origam-radio-group__track--filled .origam-selection-control:has(input:focus-visible)),
		:deep(.origam-selection-control:has(input:checked:focus-visible)) {
			outline-color: currentColor;
		}

		:deep(.origam-selection-control--focus-visible .origam-selection-control__input) {
			outline: none;
		}

		@media (prefers-reduced-motion: no-preference) {
			:deep(.origam-selection-control) {
				transition: background-color 0.2s, color 0.2s;
			}
		}

		@media (forced-colors: active) {
			:deep(.origam-selection-control:has(input:checked)) {
				forced-color-adjust: none;
				background-color: Highlight;
				color: HighlightText;
			}

			:deep(.origam-selection-control:has(input:focus-visible)) {
				outline-color: CanvasText;
			}

			:deep(.origam-selection-control:has(input:checked:focus-visible)) {
				outline-color: HighlightText;
			}
		}
	}
</style>
