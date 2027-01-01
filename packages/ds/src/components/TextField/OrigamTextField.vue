<template>
	<origam-input
			ref="origamInputRef"
			v-model="model"
			:class="textFieldClasses"
			:focused="isFocused"
			:style="textFieldStyles"
			v-bind="{...rootAttrs, ...inputProps, rules: enrichedRules}"
			@click:prepend="handleClickPrepend"
			@click:append="handleClickAppend"
	>
		<template
				v-if="slots.prepend"
				#prepend
		>
			<slot name="prepend"/>
		</template>

		<template #default="{id, isDisabled, isDirty, isValid, isReadonly}">
			<slot
					name="field"
					v-bind="{id, isDisabled, isDirty, isValid, isReadonly}"
			>
				<origam-field
						:id="id"
						ref="origamFieldRef"
						:active="isActive || isDirty"
						:dirty="isDirty || dirty"
						:disabled="isDisabled"
						:error="isValid === false"
						:focused="isFocused"
						v-bind="{...fieldProps}"
						@click="handleControlClick"
						@mousedown="handleControlMousedown"
						@click:clear="handleClear"
						@click:prepend-inner="prependInnerRelay"
						@click:append-inner="appendInnerRelay"
				>
					<template
							v-if="slots.loader"
							#loader
					>
						<slot name="loader"/>
					</template>

					<template
							v-if="slots.prependInner"
							#prependInner
					>
						<slot name="prependInner"/>
					</template>

					<template
							v-if="slots.floatingLabel"
							#floatingLabel
					>
						<slot name="floatingLabel"/>
					</template>

					<template
							v-if="slots.label"
							#label
					>
						<slot name="label"/>
					</template>

					<template
							v-if="slots.prefix"
							#prefix
					>
						<slot name="prefix"/>
					</template>

					<template #default="{class: fieldSlotClass, ref, isActive: fieldIsActive, isFocused: fieldIsFocused, ...fieldSlotProps}">
						<div
								:class="fieldSlotClass"
								data-no-activator=""
						>
							<slot
									name="default"
									v-bind="{ref, isActive: fieldIsActive, isFocused: fieldIsFocused, ...fieldSlotProps}"
							/>
							<input
									ref="inputRef"
									v-intersect.once="intersect"
									:autofocus="autofocus"
									:disabled="isDisabled"
									:name="name"
									:placeholder="placeholder"
									:readonly="isReadonly"
									:required="required || undefined"
									:aria-required="required ? 'true' : undefined"
									:role="role"
									:inputmode="inputMode"
									:pattern="pattern"
									:maxlength="maxlength"
									:minlength="minlength"
									:spellcheck="spellcheck"
									:autocomplete="autocomplete"
									:autocapitalize="autocapitalize"
									:enterkeyhint="enterkeyhint"
									:min="min"
									:max="max"
									:step="step"
									:list="list"
									:multiple="multiple"
									:accept="accept"
									:size="1"
									:type="resolvedInputType"
									:value="displayValue"
									:aria-invalid="ariaInvalid"
									v-bind="{ ...fieldSlotProps, ...inputAttrs }"
									@blur="handleBlur"
									@focus="handleFocus"
									@input="handleInput"
									@paste="handlePaste"
							>
						</div>
					</template>

					<template
							v-if="slots.suffix"
							#suffix
					>
						<slot name="suffix"/>
					</template>

					<template
							v-if="slots.appendInner"
							#appendInner
					>
						<slot name="appendInner"/>
					</template>

					<template
							v-if="slots.clear"
							#clear
					>
						<slot name="clear"/>
					</template>
				</origam-field>
			</slot>
		</template>

		<template
				v-if="slots.append"
				#append
		>
			<slot name="append"/>
		</template>

		<template
				v-if="hasDetails"
				#details="detailsSlotProps"
		>
			<slot
					name="details"
					v-bind="detailsSlotProps"
			>
				<origam-counter
						:active="persistentCounter || isFocused"
						:disabled="disabled"
						:max="counterMax"
						:value="counterValue"
				>
					<template
							v-if="slots.counter"
							#default="{counter, value, max}"
					>
						<slot
								name="counter"
								v-bind="{counter, value, max}"
						/>
					</template>
				</origam-counter>
			</slot>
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
</template><script
		lang="ts"
		setup
>
	import { computed, nextTick, ref, toRef, StyleValue, useAttrs, useSlots, watch } from 'vue'
	import OrigamCounter from '../Counter/OrigamCounter.vue'
	import OrigamField from '../Field/OrigamField.vue'
	import OrigamInput from '../Input/OrigamInput.vue'

	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useAdjacentInner } from '../../composables/Commons/adjacentInner.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMask } from '../../composables/Commons/mask.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { BORDER_PROP_KEYS } from '../../consts/Commons/border.const'
	import { ACTIVE_TEXT_FIELD_TYPE, INPUT_TEXT_FIELD_TYPE } from '../../consts/TextField/text-field.const'
	import { FIELD_CLOSE_CIRCLE_OUTLINE_ICON } from '../../consts/Field/field.const'

	import vIntersect from '../../directives/Intersect/intersect.directive'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { DIRECTION } from '../../enums/Commons/direction.enum'
	import { TEXT_FIELD_TYPE } from '../../enums/TextField/text-field.enum'

	import type { ITextFieldProps, ITextFieldSlots, ITextFieldEmits } from '../../interfaces/TextField/text-field.interface'


	import type { TOrigamField } from '../../types/Field/field.type'
	import type { TOrigamInput } from '../../types/Input/input.type'

	import { applyMask } from '../../utils/Commons/apply-mask.util'
	import { filterInputAttrs } from '../../utils/Input/input.util'
	import { forwardRefs } from '../../utils/Commons/forwardRefs.util'
	import { resolveMaskConfig } from '../../utils/Commons/resolve-mask-config.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, slots and composables.
	 ********************************************************/

	/*********************************************************
	 * inheritAttrs: false — #818
	 *
	 * @description
	 * `filterInputAttrs(attrs)` below already redistributes EVERY
	 * fall-through attr explicitly: `rootAttrs` (class/style/id/data-*) onto
	 * `<origam-input>`, `inputAttrs` (everything else — including the
	 * combobox ARIA bridge `OrigamSelect.comboboxAriaAttrs` sends here:
	 * `aria-haspopup`/`aria-expanded`/`aria-controls`/`aria-autocomplete`/
	 * `aria-activedescendant`) onto the real `<input>` a few lines below.
	 * Without this flag, Vue's default attrs inheritance ALSO merges the
	 * raw, unfiltered `$attrs` onto this component's root (`<origam-input>`),
	 * which itself doesn't opt out either — so the same ARIA attrs land a
	 * SECOND time on `OrigamInput`'s wrapper `<div>`, which has no
	 * supporting role. That double application is the `aria-allowed-attr`
	 * / `aria-prohibited-attr` violation baselined for `OrigamSelect`'s
	 * consumers (`OrigamDataTable*`) and `OrigamNumberField` — verified via
	 * axe-core against a real browser, not jsdom (see root CLAUDE.md on why
	 * `getComputedStyle`/jsdom can't be trusted for this class of bug).
	 ********************************************************/
	defineOptions({ inheritAttrs: false })

	const props = withDefaults(defineProps<ITextFieldProps>(), {
		type: TEXT_FIELD_TYPE.TEXT,
		spellcheck: undefined,
		multiple: undefined,
		centerAffix: true,
		direction: DIRECTION.HORIZONTAL,
		density: DENSITY.DEFAULT,
		clearIcon: FIELD_CLOSE_CIRCLE_OUTLINE_ICON,
		rounded: true
	})
	const emits = defineEmits<ITextFieldEmits>()

	defineSlots<ITextFieldSlots>()
	const slots = useSlots()

	const attrs = useAttrs()

	const {t} = useLocale()

	/*********************************************************
	 * Value
	 ********************************************************/

	const model = useVModel(props, 'modelValue')
	const {isOn: isFocused, set: onFocus, unset: handleBlur} = useStateFlag(props, {state: 'focus', source: 'focused'})

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {
		appendInnerRelay,
		prependInnerRelay
	} = useAdjacentInner(props)

	/*********************************************************
	 * Icon
	 ********************************************************/

	const {
		onClickPrepend: handleClickPrepend,
		onClickAppend: handleClickAppend
	} = useAdjacent(props, toRef(props, 'prependIcon'), toRef(props, 'appendIcon'))

	/*********************************************************
	 * Counter
	 *
	 * @description
	 * Counter value and max calculation for character counting.
	 ********************************************************/

	const counterValue = computed(() => {
		if (typeof props.counterValue === 'function') {
			return props.counterValue(model.value)
		}

		if (props.counterValue) {
			return props.counterValue
		}

		return (model.value ?? '').toString().length
	})
	const counterMax = computed(() => {
		if (props.maxlength) return props.maxlength as unknown as undefined

		if (!props.counter || (typeof props.counter !== 'number' && typeof props.counter !== 'string')) {
			return undefined
		}

		return props.counter
	})

	/*********************************************************
	 * Intersection
	 *
	 * @description
	 * Autofocus via IntersectionObserver on first paint.
	 ********************************************************/

	const intersect = computed(() => {
		return {handler: handleIntersect}
	})
	const handleIntersect = (isIntersecting: boolean, entries: IntersectionObserverEntry[]) => {
		if (!props.autofocus || !isIntersecting) return

		(entries[0].target as HTMLInputElement)?.focus?.()
	}

	/*********************************************************
	 * Refs & active state
	 *
	 * @description
	 * Template refs for input, field and outer input container.
	 ********************************************************/

	const origamInputRef = ref<TOrigamInput>()
	const origamFieldRef = ref<TOrigamField>()
	const inputRef = ref<HTMLInputElement>()

	const isActive = computed(() => {
		return ACTIVE_TEXT_FIELD_TYPE.includes(props.type) || props.persistentPlaceholder || isFocused.value || props.active
	})

	/*********************************************************
	 * Event handlers
	 *
	 * @description
	 * Focus, control click/mousedown, clear and input handlers.
	 ********************************************************/

	const handleFocus = () => {
		nextTick(() => {
			const input: HTMLInputElement | undefined = inputRef.value

			if (input && input !== document.activeElement) {
				input.focus()
			}
		})

		if (!isFocused.value) onFocus()
	}
	const handleControlMousedown = (e: MouseEvent) => {
		emits('mousedown:control', e)

		if (e.target === inputRef.value) return

		handleFocus()
		e.preventDefault()
	}
	const handleControlClick = (e: MouseEvent) => {
		handleFocus()

		emits('click:control', e)
	}
	const handleClear = (e: MouseEvent) => {
		e.stopPropagation()

		handleFocus()

		nextTick(() => {
			model.value = null

			emits('click:clear', e)
		})
	}
	/*********************************************************
	 * Mask
	 *
	 * @description
	 * Optional autoformat + validation layer driven by the
	 * `mask` prop. When active:
	 *   - `model` (v-model) stores the UNMASKED value.
	 *   - the DOM input displays the MASKED value.
	 *   - `@valid` / `@complete` reflect the live state.
	 ********************************************************/

	const maskConfig = computed(() => resolveMaskConfig(props.mask ?? null))
	const hasMask = computed(() => maskConfig.value !== null)

	// Pipe the v-model through the mask engine. The composable
	// reformats whenever `model` mutates externally.
	const {
		masked: maskedValue,
		unmasked: unmaskedValue,
		isValid: maskIsValid,
		complete: maskComplete
	} = useMask(model, toRef(props, 'mask'))

	const displayValue = computed(() => {
		return hasMask.value ? maskedValue.value : (model.value ?? '')
	})

	const ariaInvalid = computed<boolean | undefined>(() => {
		if (!hasMask.value) return undefined
		// Only flag invalidity once the user has touched the
		// field — pristine state stays neutral.
		if (!isFocused.value && !model.value) return undefined
		return !maskIsValid.value
	})

	const resolvedInputType = computed(() => {
		if (!hasMask.value) return props.type
		const pattern = maskConfig.value?.pattern ?? ''
		// Heuristic: phone-shaped patterns benefit from
		// `tel` for mobile keyboard hints, the rest stay
		// `text` to keep punctuation reachable.
		if (typeof props.mask === 'string' && props.mask.startsWith('phone')) {
			return 'tel'
		}
		// Pure-digit patterns get `tel` too — same UX win
		// (numeric keypad on mobile).
		if (pattern && /^[#\s+()\-./]+$/.test(pattern)) {
			return 'tel'
		}
		return props.type
	})

	// External @valid / @complete emissions.
	watch(maskIsValid, (v) => {
		if (hasMask.value) emits('valid', v)
	}, {immediate: false})

	watch(maskComplete, (c) => {
		if (hasMask.value) emits('complete', {complete: c, unmasked: unmaskedValue.value})
	}, {immediate: false})

	// Monotonic token identifying the latest masked `input` event, so a
	// deferred DOM write from a superseded event can recognise itself as
	// stale and bail. Instance-local: two fields must not share a counter.
	let maskInputSeq = 0

	const handleInput = (e: Event) => {
		const el = e.target as HTMLInputElement

		if (hasMask.value) {
			// Run the raw DOM string through the engine; the
			// composable picks up the new `model` and updates
			// `masked` / `isValid` reactively.
			const cfg = maskConfig.value
			const tokens = cfg?.pattern ?? ''
			const r = applyMask(el.value, tokens)
			model.value = r.unmasked

			// The DOM write below is deferred so it lands AFTER Vue has
			// re-rendered `:value="displayValue"` — writing it synchronously
			// would be overwritten by that render. Deferring, however, opens a
			// race: `r` is captured here, so when several `input` events fire
			// within the same tick the FIRST callback would write its own
			// stale `masked` over the newest value, and move the caret back
			// with it. Every following keystroke then lands at the wrong
			// offset and the value collapses — measured: "(1" instead of
			// "(12) 345-6789".
			//
			// A monotonic token makes superseded callbacks bail out, so only
			// the last input of a burst touches the DOM. Human typing never
			// reached this (measured: broken at 0ms between keystrokes, correct
			// from 30ms up) but browser autofill and programmatic writes do
			// emit their characters within a single tick.
			const seq = ++maskInputSeq
			nextTick(() => {
				if (seq !== maskInputSeq) return

				// Keep DOM in sync with the formatted value
				// (some chars may have been silently dropped).
				if (el.value !== r.masked) el.value = r.masked
				const pos = r.masked.length
				try { el.setSelectionRange(pos, pos) } catch { /* selection range unsupported on this input type */ }
			})
			return
		}

		model.value = el.value

		if (typeof props.modelModifiers === 'string' && INPUT_TEXT_FIELD_TYPE.includes(props.type)) {
			const caretPosition = [el.selectionStart, el.selectionEnd]

			nextTick(() => {
				el.selectionStart = caretPosition[0]
				el.selectionEnd = caretPosition[1]
			})
		}
	}

	const handlePaste = (e: ClipboardEvent) => {
		if (!hasMask.value) return
		const text = e.clipboardData?.getData('text') ?? ''
		if (!text) return
		e.preventDefault()
		const cfg = maskConfig.value
		if (!cfg) return
		// Append clipboard text to current unmasked, then
		// re-run the engine for "append on paste" UX.
		const merged = (unmaskedValue.value ?? '') + text
		const r = applyMask(merged, cfg.pattern)
		model.value = r.unmasked
	}

	/*********************************************************
	 * Props forwarding
	 *
	 * @description
	 * Filtered attrs and props passed down to inner components.
	 ********************************************************/

	const hasCounter = computed(() => {
		return slots.counter || (props.counter !== false && props.counter != null)
	})
	const hasDetails = computed(() => {
		return hasCounter.value || slots.details
	})

	const enrichedRules = computed(() => {
		const base = Array.isArray(props.rules) ? [...props.rules] : []

		if (props.counter && typeof props.counter === 'number') {
			const limit = props.counter
			base.push((v: string) => !v || v.length <= limit || t('origam.validation.max_length', limit))
		}

		if (hasMask.value) {
			// Mask-driven rule: relies on the live `maskIsValid`
			// computed so OrigamField/OrigamInput surface the
			// `error` state without the consumer having to wire
			// `:error` manually.
			base.push(() => {
				if (!model.value) return true
				return maskIsValid.value || t('origam.validation.invalid_format')
			})
		}

		return base
	})

	/*********************************************************
	 * Attrs distribution — REACTIVE, not a setup snapshot — #938
	 *
	 * @description
	 * `filterInputAttrs` COPIES keys out of the `$attrs` proxy into two
	 * plain objects, so calling it once in the `setup()` body froze the
	 * distribution at mount time.
	 * Every fall-through attr that CHANGES afterwards was therefore lost:
	 * measured on `OrigamSelect`'s combobox bridge, the `<input>` kept
	 * `aria-expanded="false"` after the listbox opened, and never received
	 * the `aria-controls` / `aria-activedescendant` that are `undefined`
	 * while the menu is closed.
	 * Reading `attrs` inside a `computed` re-runs the split on every attrs
	 * change, which is what the `<input>` v-bind below needs.
	 * The template spreads these as `{ ...rootAttrs }` / `{ ...inputAttrs }`
	 * — the SFC compiler wraps a known `computed` binding in `unref()`, so
	 * the spread sees the object, not the ref.
	 * ⚠️ The same eager call exists in every other field component that
	 * uses `filterInputAttrs` (Checkbox, Radio, Switch, FileField,
	 * PasswordField, OtpInputField, TextareaField, RatingField,
	 * SelectionControl, and their group wrappers). It only bites where a
	 * fall-through attr is expected to change after mount, which is why
	 * only the combobox path is corrected here.
	 ********************************************************/
	const filteredAttrs = computed(() => filterInputAttrs(attrs))
	const rootAttrs = computed(() => filteredAttrs.value[0])
	const inputAttrs = computed(() => filteredAttrs.value[1])

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const inputProps = computed(() => {
		// `id` is deliberately NOT filtered out: OrigamInput needs it to build
		// `<id>-messages`, the target of its own `aria-describedby`. Filtering it
		// forced OrigamInput to invent an id, so a consumer passing `id` got an
		// `<input>` that could not be found by `getElementById` and a `<label for>`
		// that pointed nowhere.
		/*********************************************************
		 * Border withheld — #726
		 *
		 * @description
		 * The border surface is withheld from the INPUT and handed to the
		 * FIELD below. The input is the OUTER box and carries no notch, so a
		 * border painted here runs straight through the floating label; the
		 * field's `__outline--notch` leg opens around it instead.
		 *
		 * `elevation` is withheld for the same reason (#335): the input also
		 * spans the messages row, so a shadow painted on it is taller than
		 * the field's own and shows as a second crescent at the right cap.
		 ********************************************************/
		return pickPassed(filterPropsOf(OrigamInput, props, ['modelValue', 'class', 'style', 'focused', 'elevation', ...BORDER_PROP_KEYS]), wasPropPassed, OrigamInput)
	})
	const fieldProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamField, props, ['class', 'id', 'active', 'dirty', 'disabled', 'focused', 'error', 'style']), wasPropPassed, OrigamField)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and inline styles.
	 ********************************************************/

	const textFieldStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const textFieldClasses = computed(() => {
		return [
			'origam-text-field',
			props.class
		]
	})

	const {filterProps} = useProps<ITextFieldProps>(props)
	const {id, css, load, isLoaded, unload} = useStyle(textFieldStyles)


	/*********************************************************
	 * Expose
	 ********************************************************/

	defineExpose(forwardRefs({filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	}, origamInputRef, origamFieldRef, inputRef))
</script>

<style
		lang="scss"
		scoped
>
	.origam-text-field {
		$this: &;

		input {
			color: inherit;
			// #1614 — form controls do not inherit the font by default (UA: Arial 13.33px)
			font: inherit;
			opacity: var(--origam-text-field__input---opacity, 0);
			flex: 1;
			transition: var(--origam-text-field__input---transition-duration, 0.15s) opacity var(--origam-text-field__input---transition-easing, cubic-bezier(0.4, 0, 0.2, 1));
			min-width: 0;

			&:focus,
			&:active {
				outline: none;
			}

			&:invalid {
				box-shadow: none;
			}
		}

		&__details {
			@at-root :global(#{&}) {
				padding-inline: var(--origam-text-field__details---padding-inline, 16px);
			}
		}

		:deep(.origam-field) {
			&.origam-field--no-label,
			&.origam-field--active {
				input {
					opacity: var(--origam-text-field__input---opacity-active, 1);
				}
			}

			input {
				border: none;
				background: transparent;
			}
		}
	}
</style>

