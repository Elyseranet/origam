<template>
	<div
			:id="styleId"
			v-contrast
			:class="fieldClasses"
			:style="fieldStyles"
			v-bind="attrs"
			@click="handleClick"
	>
		<div class="origam-field__overlay"/>

		<template v-if="hasLoader">
			<slot name="loader">
				<div class="origam-field__loader">
					<origam-progress
							:active="true"
							:color="color"
							:indeterminate="loaderConfig.indeterminate"
							:label="loadingText"
							:model-value="loaderConfig.modelValue"
							:type="loaderConfig.kind === 'circular' ? PROGRESS_TYPE.CIRCULAR : PROGRESS_TYPE.LINEAR"
							:class="fieldProgressClasses"
							thickness="4"
							v-bind="loaderConfig.overrides"
					/>
				</div>
			</slot>
		</template>

		<div
				v-if="hasPrependInner"
				key="prependInner"
				class="origam-field__prepend-inner"
				v-bind="prependInnerCommandAttrs"
				@click="handleClickPrependInner"
				@keydown="handleKeydownPrependInner"
		>
			<slot name="prependInner">
				<origam-avatar
						v-if="prependInnerAvatar"
						key="prepend-avatar"
						:density="density"
						:image="prependInnerAvatar"
				/>
				<origam-icon
						v-if="prependInnerIcon"
						key="prepend-icon"
						:density="density"
						:icon="prependInnerIcon"
				/>
			</slot>
		</div>

		<div
				class="origam-field__field"
				data-no-activator=""
		>
			<template v-if="hasLabel">
				<slot
						name="label"
						v-bind="labelProps"
				>
					<origam-label
							v-bind="labelProps"
							ref="origamLabelRef"
					/>
				</slot>
			</template>

			<span
					v-if="hasPrefix"
					class="origam-field__prefix"
			>
         <slot name="prefix">
          <span>
            {{ prefix }}
          </span>
         </slot>
      </span>

			<slot
					name="default"
					v-bind="slotProps"
			/>

			<span
					v-if="hasSuffix"
					class="origam-field__suffix"
			>
        <slot name="suffix">
          <span>
            {{ suffix }}
          </span>
        </slot>
      </span>
		</div>

		<origam-expand-x
				v-if="hasClear"
				key="clear"
		>
			<button
					v-show="dirty"
					type="button"
					class="origam-field__clearable"
					:aria-label="clearLabel"
					@blur="handleBlur"
					@focus="handleFocus"
					@mousedown="handleMousedownClear"
					@keydown="handleKeydownClear"
			>
				<slot name="clear">
					<origam-icon :icon="clearIcon"/>
				</slot>
			</button>
		</origam-expand-x>

		<div
				v-if="hasAppendInner"
				key="appendInner"
				class="origam-field__append-inner"
				v-bind="appendInnerCommandAttrs"
				@click="handleClickAppendInner"
				@keydown="handleKeydownAppendInner"
		>
			<slot name="appendInner">
				<origam-avatar
						v-if="appendInnerAvatar"
						key="append-avatar"
						:density="density"
						:image="appendInnerAvatar"
				/>
				<origam-icon
						v-if="appendInnerIcon"
						key="append-icon"
						:density="density"
						:icon="appendInnerIcon"
				/>
			</slot>
		</div>

		<div class="origam-field__outlines">
			<div class="origam-field__outline origam-field__outline--start"/>
			<div class="origam-field__outline origam-field__outline--notch">
				<template v-if="hasFloatingLabel">
					<slot
							name="floatingLabel"
							v-bind="floatingLabelProps"
					>
						<origam-label
								key="floating-label"
								v-bind="floatingLabelProps"
								ref="origamFloatingLabelRef"
						/>
					</slot>
				</template>
			</div>
			<div class="origam-field__outline origam-field__outline--end"/>
		</div>

	</div>
</template><script
		lang="ts"
		setup
>
	import { computed, onBeforeUnmount, onMounted, ref, StyleValue, useAttrs, useSlots, watch } from 'vue'
	import OrigamAvatar from '../Avatar/OrigamAvatar.vue'
	import OrigamExpandX from '../Transition/OrigamExpandX.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamLabel from '../Label/OrigamLabel.vue'
	import OrigamProgress from '../Progress/OrigamProgress.vue'

	import { useAdjacentInner } from '../../composables/Commons/adjacentInner.composable'
	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useLoader } from '../../composables/Commons/loader.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useRtl } from '../../composables/Commons/rtl.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import { useVariant } from '../../composables/Commons/variant.composable'
	import { useVariantPreset } from '../../composables/Commons/variantPreset.composable'

	import { IN_BROWSER } from '../../consts/Commons/commons.const'
	import { FIELD_CLOSE_CIRCLE_OUTLINE_ICON } from '../../consts/Field/field.const'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { EASING } from '../../enums/Transition/transition.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LOADER_KIND } from '../../enums/Commons/loader.enum'
	import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'
	import { VARIANT_INPUT } from '../../enums/Commons/variant.enum'

	import type { IFieldProps, IFieldSlots, IFieldEmits } from '../../interfaces/Field/field.interface'


	import type { TOrigamLabel } from '../../types/Label/label.type'

	import { animate, nullifyTransforms } from '../../utils/Commons/animation.util'
	import { convertToUnit } from '../../utils/Commons/commons.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IFieldProps>(), {
		variant: VARIANT_INPUT.OUTLINED,
		density: DENSITY.DEFAULT,
		centerAffix: true,
		clearIcon: FIELD_CLOSE_CIRCLE_OUTLINE_ICON
	})
	defineEmits<IFieldEmits>()

	defineSlots<IFieldSlots>()
	const slots = useSlots()

	const attrs = useAttrs()

	const {t} = useLocale()

	/*********************************************************
	 * Adjacent
	 *
	 * @description
	 *
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {
		prependInnerCommandAttrs,
		appendInnerCommandAttrs,
		hasAppendInner,
		onClickAppendInner: handleClickAppendInner,
		onClickPrependInner: handleClickPrependInner,
		onKeydownAppendInner: handleKeydownAppendInner,
		onKeydownPrependInner: handleKeydownPrependInner,
		clickClear: handleClickClear,
		hasPrependInner,
		hasClear
	} = useAdjacentInner(props)

	/*********************************************************
	 * Clear button — accessible name (issue #443)
	 *
	 * @description
	 * Reuses the pre-existing, previously-unwired `origam.input.clear`
	 * locale key ("Clear {0}").
	 ********************************************************/
	const clearLabel = computed(() => t('origam.input.clear', props.label ?? ''))

	/*********************************************************
	 * Input
	 *
	 * @description
	 *
	 ********************************************************/
	const uid = getUid()
	const id = computed(() => props.id || `input-${uid}`)
	const messagesId = computed(() => `${id.value}-messages`)

	/*********************************************************
	 * Events
	 *
	 * @description
	 *
	 ********************************************************/

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClick = (e: MouseEvent) => {
		if (e.target !== document.activeElement) {
			e.preventDefault()
		}
	}

	/*********************************************************
	 * Clear button (issue #443)
	 *
	 * @description
	 * Was a bare `<div @mousedown>` wrapping an `aria-hidden` icon whose
	 * own `@keydown`/`@focus`/`@blur` listeners could never fire —
	 * `OrigamIcon` never sets `tabindex`, so the icon was never reachable
	 * by Tab in the first place. Now a real `<button type="button">`
	 * (Tab-reachable, has an accessible name), but the trigger stays
	 * `@mousedown` — NOT `@click` — to preserve the exact pre-existing
	 * mouse behaviour: `handleMousedownClear` calls `preventDefault()` +
	 * `stopPropagation()` so clearing never blurs the input nor bubbles
	 * into the field root's own `@click`. A manual `@keydown` handler
	 * (Enter/Space) gives keyboard users the same action WITHOUT also
	 * binding `@click` — the button's native keyboard activation
	 * synthesizes a `click` DOM event nothing listens for, so there is no
	 * double-fire risk between the two paths.
	 ********************************************************/
	const handleKeydownClear = (e: KeyboardEvent) => {
		if (e.key !== KEYBOARD_VALUES.ENTER && e.key !== KEYBOARD_VALUES.EMPTY) return

		e.preventDefault()
		e.stopPropagation()

		handleClickClear(new MouseEvent('click'))
	}
	const handleMousedownClear = (e: MouseEvent) => {
		e.preventDefault()
		e.stopPropagation()

		handleClickClear(e)
	}

	/*********************************************************
	 * Slot Props
	 *
	 * @description
	 *
	 ********************************************************/
	const controlRef = ref<HTMLElement>()

	/*********************************************************
	 * slotProps — default-slot channel to every consumer's real <input>
	 *
	 * @description
	 * #422 — `required` was declared on IFieldProps and read nowhere: no
	 * asterisk (the label side already worked via the template-ref
	 * forwarding to OrigamLabel, one render tick later — verified with
	 * nextTick before assuming otherwise), but NO aria-required at all on
	 * any of the field-family inputs.
	 *
	 * @description
	 * `slotProps` is the one channel every `<origam-field>` consumer
	 * (TextField, NumberField, PasswordField, FileField) already
	 * destructures via `#default="{class, ref, ...fieldSlotProps}"` and
	 * spreads onto its real `<input>` — wiring `aria-required` here fixes
	 * all of them at once instead of duplicating it in each consumer.
	 *
	 * @description
	 * #1867 — `aria-invalid` follows the same channel, but the key is only
	 * present in error: an absent key lets a consumer's own `:aria-invalid`
	 * (TextField mask) stand instead of being overridden by `undefined`.
	 ********************************************************/
	const slotProps = computed(() => {
		return {
			class: 'origam-field__input',
			id: id.value,
			'aria-describedby': messagesId.value,
			'aria-required': props.required || undefined,
			...(props.error ? { 'aria-invalid': true } : {}),
			isActive: isActive.value,
			isFocused: isFocused.value,
			ref: controlRef.value,
			onBlur: handleBlur,
			onFocus: handleFocus
		}
	})

	/*********************************************************
	 * Typography — BEM child surface
	 *
	 * @description
	 * Emits --origam-field__label---font-size on the __label child element.
	 * The SCSS reads this var on &__label--floating (the animated floating
	 * label). The var is also consumed by the JS animation scale calculation
	 * (line: `getPropertyValue('--origam-field__label---font-size')`).
	 *
	 * ⛔ fontWeight / lineHeight / letterSpacing are NOT read via THIS
	 * `field__label` prefix — but they are NOT inert either (issue #501
	 * correction). `labelProps` / `floatingLabelProps` below forward the
	 * full prop set to the nested `<OrigamLabel>` via
	 * `origamLabelRef.value.filterProps(props, …)`, and `OrigamLabel` has
	 * its OWN `useTypography(props, 'label')` call that DOES read those
	 * three (`--origam-label---font-weight` / `---line-height` /
	 * `---letter-spacing`) — confirmed via `@vue/test-utils` + `nextTick`
	 * (the ref is `undefined` on the first render; the forward lands on
	 * the second, invisible-to-paint render per `useProps`'s own doc
	 * comment). Only `fontFamily` is genuinely dead on both prefixes.
	 ********************************************************/
	const {typographyStyles} = useTypography(props, 'field__label')

	/*********************************************************
	 * Label
	 *
	 * @description
	 *
	 ********************************************************/
	const origamLabelRef = ref<TOrigamLabel>()

	const hasLabel = computed(() => {
		return !props.singleLine && !!(props.label || slots.label)
	})

	const {isPreset, toPresetStyles, wasPropPassed} = useVariantPreset(props)

	/*********************************************************
	 * Label excludes (#1011)
	 *
	 * @description
	 * The variant preset's background belongs to the field surface: relayed to
	 * the label, `filled` would paint its tint a second time behind the text.
	 ********************************************************/
	const labelExcludes = computed(() => ['text', 'class', 'style', 'id', ...(isPreset('bgColor') ? ['bgColor'] : [])])

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const labelProps = computed(() => {
		const defaultLabelProps = pickPassed(filterPropsOf(OrigamLabel, props, labelExcludes.value), wasPropPassed, OrigamLabel)

		return {
			class: ['origam-field__label'],
			for: id.value,
			text: props.label,
			...defaultLabelProps,
			// BEM-child typography — emits --origam-field__label---font-size on the
			// label element so the SCSS floating rule and JS animation scale read it.
			style: typographyStyles.value,
			// The field's `border` / `rounded` visual props belong to
			// the FIELD outline (the input box). Forwarding them onto
			// the `<origam-label>` would draw a chip-like border + 8px
			// radius around the label text — which is what user
			// reported on OrigamFileField (the default `border: true,
			// rounded: true` defaults of FileField were bleeding into
			// the "Document" label). Reset them to `false` here so the
			// label always renders as plain text regardless of what the
			// surrounding field declares.
			border: false,
			rounded: false,
		}
	})

	/*********************************************************
	 * Floating Label
	 *
	 * @description
	 *
	 ********************************************************/
	const origamFloatingLabelRef = ref<TOrigamLabel>()

	const hasFloatingLabel = computed(() => {
		return !props.singleLine && !!(props.label || slots.floatingLabel)
	})
	const floatingLabelProps = computed(() => {
		const defaultFloatingLabelProps = pickPassed(filterPropsOf(OrigamLabel, props, labelExcludes.value), wasPropPassed, OrigamLabel)

		return {
			class: ['origam-field__label', 'origam-field__label--floating'],
			for: id.value,
			text: props.label,
			floating: true,
			ref: 'origamFloatingLabelRef',
			...defaultFloatingLabelProps,
			// BEM-child typography — same var as labelProps so the floating
			// label's font-size SCSS rule and the JS scale animation both read it.
			style: typographyStyles.value,
			// Same reason as `labelProps` above — the field's `border` /
			// `rounded` defaults belong to the field outline, NOT to the
			// floating label that animates above/inside the input on focus.
			// Without this override the floating "Document" label inherits
			// `--border-thin` + `--rounded-md` from the field's defaults
			// and renders as a chip-bordered pill, which the user reported
			// as still wrong after fixing the static label.
			border: false,
			rounded: false,
		}
	})

	/*********************************************************
	 * Loader
	 *
	 * @description
	 *
	 ********************************************************/
	const {loaderClasses, loaderConfig} = useLoader(props, LOADER_KIND.LINE)

	const hasLoader = computed(() => {
		return slots.loader || loaderConfig.value.isActive
	})

	/*********************************************************
	 * Prefix & suffix
	 *
	 * @description
	 *
	 ********************************************************/
	const hasPrefix = computed(() => {
		return !!props.prefix || !!slots.prefix
	})
	const hasSuffix = computed(() => {
		return !!props.suffix || !!slots.suffix
	})

	/*********************************************************
	 * Effect
	 *
	 * @description
	 * isActive is a ref that holds a boolean value indicating whether the field is active.
	 ********************************************************/
	const {classes: focusClasses, isOn: isFocused, set: handleFocus, unset: handleBlur} = useStateFlag(props, {state: 'focus', source: 'focused'})
	const {isOn: active, config: activeState, toggle: handleActive} = useStateFlag(props, {state: 'active'})

	const isActive = computed(() => {
		return props.dirty || active.value || hasPrefix.value || hasSuffix.value
	})

	/*********************************************************
	 *  WATCHERS DEFERRED TO onMounted — NOT AN OPTIMISATION
	 *
	 *  @description
	 *  `watch(source, cb)` reads `source` synchronously the instant it is
	 *  created, to seed `oldValue` — regardless of `immediate`. `isFocused`
	 *  and `isActive` are `computed()`s that read `props.focused` /
	 *  `props.dirty` / `active.value` / `hasPrefix.value` / `hasSuffix.value`.
	 *  Creating these watchers at the top level of `setup()` forced that
	 *  seeding read before Vue's `beforeCreate` hook runs, which is where the
	 *  ADR-005 theme resolver patches `instance.props`. A `computed` caches
	 *  whatever its first evaluation saw and only invalidates on a tracked
	 *  dependency change; the resolver's `Object.defineProperty` patch is not
	 *  one on a static mount with no parent re-render, so `isFocused` /
	 *  `isActive` stayed cached at their pre-theme value forever — a theme
	 *  naming `focused`, `active`, `dirty`, `prefix` or `suffix` never
	 *  flipped `--origam-field--active` / `--origam-field--focused`.
	 *  Deferring both watchers to `onMounted` delays their first read to
	 *  after the component's first render, which is already past
	 *  `beforeCreate` — the template's own `fieldClasses` read gets there
	 *  first and seeds the correct, themed value.
	 ********************************************************/
	/*********************************************************
	 * scheduleLabelFrame — rAF bound to the component's lifetime (#719)
	 *
	 * @description
	 * The floating-label animation is deferred by one frame so the label
	 * and its target have been laid out before their rects are read.
	 * Nothing cancelled that frame at unmount. The body is NOT benign:
	 * it calls `getComputedStyle` twice — a bare global. Landing after
	 * the jsdom environment is destroyed throws
	 * `ReferenceError: getComputedStyle is not defined`, which fails the
	 * whole Vitest run with zero red tests (the #706 family).
	 *
	 * @description
	 * `onBeforeUnmount` cancels the armed frames and flips `disposed`, so
	 * a schedule attempt that somehow arrives later is a no-op too.
	 *
	 * @description
	 * Every armed id is tracked, NOT just the latest. Collapsing them into
	 * a single handle would make a later call supersede an earlier one —
	 * a coalescing semantic this component never had, and one no failing
	 * test asks for. The fix adds cancellation at unmount and nothing else.
	 ********************************************************/
	const labelFrames = new Set<number>()
	let disposed = false

	const scheduleLabelFrame = (cb: () => void) => {
		if (disposed || !IN_BROWSER) return

		const id = requestAnimationFrame(() => {
			labelFrames.delete(id)
			cb()
		})

		labelFrames.add(id)
	}

	onBeforeUnmount(() => {
		disposed = true

		for (const id of labelFrames) cancelAnimationFrame(id)

		labelFrames.clear()
	})

	onMounted(() => {
		watch(isFocused, (newVal, oldVal) => {
			if (newVal !== oldVal) {
				handleActive()
			}
		})
		watch(isActive, (newVal, oldVal) => {
			if (hasLabel.value && newVal !== oldVal) {
				const el: HTMLElement = origamLabelRef.value!.$el
				const targetEl: HTMLElement = origamFloatingLabelRef.value!.$el

				scheduleLabelFrame(() => {
					const rect = nullifyTransforms(el)
					const targetRect = targetEl.getBoundingClientRect()

					const x = targetRect.x - rect.x
					const y = targetRect.y - rect.y - (rect.height / 2 - targetRect.height / 2)

					const targetWidth = targetRect.width / 0.75
					const width = Math.abs(targetWidth - rect.width) > 1
							? {maxWidth: convertToUnit(targetWidth)}
							: undefined

					const style = getComputedStyle(el)
					const targetStyle = getComputedStyle(targetEl)
					const duration = parseFloat(style.transitionDuration) * 1000 || 150
					const scale = parseFloat(targetStyle.getPropertyValue('--origam-field__label---font-size'))
					const color = targetStyle.getPropertyValue('color')

					el.style.clipPath = 'none'
					targetEl.style.visibility = 'hidden'

					animate(el, {
						transform: `translate(${x}px, ${y}px) scale(${scale})`,
						color,
						...width
					}, {
						duration,
						easing: EASING.STANDARD,
						direction: newVal ? 'normal' : 'reverse'
					}).finished.then(() => {
						el.style.removeProperty('clip-path')
						targetEl.style.removeProperty('visibility')
					})
				})
			}
		}, {flush: 'post'})
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * fieldClasses is a computed property that returns an array of classes for the field element.
	 * fieldStyles is a computed property that returns an array of styles for the field element.
	 ********************************************************/
	// `activeColor` / `activeBgColor` (flat props) were removed — the
	// override now reads from the `active` object prop (`activeState`,
	// already resolved above by `useStateFlag` for the rounded/elevation
	// axes at line ~541). Gate stays `isActive.value && isFocused.value`
	// exactly as before: `isActive` alone also turns true on dirty/prefix/
	// suffix WITHOUT focus, and the accent colour is deliberately a
	// focus-only affordance (unlike rounded/elevation, which persist once
	// the field carries content).
	const color = computed(() => {
		return isActive.value && isFocused.value && activeState.value?.color ? activeState.value.color : props.color
	})
	const bgColor = computed(() => {
		return isActive.value && isFocused.value && activeState.value?.bgColor ? activeState.value.bgColor : props.bgColor
	})

	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(bgColor, color)
	/*********************************************************
	 * Border — #726
	 *
	 * @description
	 * `borderStyles` ONLY. `borderClasses` is deliberately NOT bound on the
	 * field root: `.origam--border-*` is a real `border-width` utility, so it
	 * would paint a rectangle around `.origam-field` whose top edge sits
	 * exactly where the floating label floats — re-creating the very defect
	 * this fixes, one element further in.
	 *
	 * @description
	 * The resolved declarations are re-routed into the outline's own token
	 * channel by `fieldBorderVarStyles` below.
	 ********************************************************/
	const {borderStyles} = useBorder(props)
	const {densityClasses} = useDensity(props)
	// Field re-defines its own `isActive` computed above (line 405) combining
	// `active` from useActive + `dirty` + `hasPrefix` + `hasSuffix` — pass
	// the computed one so the state-aware rounded / elevation cycle through
	// any `:active="{ rounded: 'lg', elevation: 'md' }"` override.
	const {
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
	} = useStateEffect(props, undefined, isActive, undefined, activeState)
	const {rtlClasses} = useRtl()
	const {variantClasses} = useVariant(props)
	const {sizeClasses} = useSize(props, 'origam-field', false)

	/*********************************************************
	 * fieldRadiusVarStyles
	 *
	 * @description
	 * The `rounded` prop rounds the OUTER box (inline `border-radius` via
	 * useStyle), but the field's inner chrome (outline legs, per-corner radii)
	 * reads `--origam-field---border-radius`. Mirror the resolved radius into
	 * that var so both stay in sync. (`shaped` / `shaped-invert` emit nothing
	 * here and stay SCSS-owned.)
	 *
	 * @description
	 * A preset radius (`filled`) is built FROM that var: `toPresetStyles`
	 * renames it, so it is never mirrored back into its own input.
	 ********************************************************/
	const fieldRadiusVarStyles = computed(() => {
		const radius = toPresetStyles(roundedStyles.value).find(declaration => declaration.startsWith('border-radius:'))
		if (!radius) return []
		return [`--origam-field---border-radius: ${radius.slice('border-radius:'.length).trim()}`]
	})

	/*********************************************************
	 * fieldBorderVarStyles — #726
	 *
	 * @description
	 * `border` used to live ONLY on the outer `OrigamInput` wrapper, which has
	 * no notch: `useBorder` painted a real CSS border on that box and its top
	 * edge ran straight THROUGH the floating label (measured on the live
	 * story: label box `[-7, 11]`, input border band `[0, 2]`, 61.41 px² of
	 * label crossed).
	 *
	 * @description
	 * The field already owns a notched outline — three legs (`--start` /
	 * `--notch` / `--end`) whose width, style and colour are driven entirely
	 * by `--origam-field---border-width`,
	 * `--origam-field__outline---border-style` and
	 * `--origam-field---border-color`, and whose `--notch` leg drops its top
	 * border to 0 under `--active` / `--focused`. That IS the notch.
	 *
	 * @description
	 * So the fix is not to draw a second border anywhere: it is to feed the
	 * channel the mechanism already reads, exactly as `fieldRadiusVarStyles`
	 * above mirrors `rounded` into `--origam-field---border-radius`.
	 *
	 * @description
	 * Only the three GLOBAL declarations are mapped. A directional value
	 * (`border="top"`) emits per-side widths, which have no meaning on a
	 * three-leg outline — those are deliberately left unmapped (the leg keeps
	 * the variant's own width; style and colour, which `useBorder` still emits
	 * globally, do land).
	 *
	 * @description
	 * When no border prop is passed `useBorder` returns an empty array, so
	 * this emits nothing and the field renders exactly as it did before.
	 ********************************************************/
	const fieldBorderVarStyles = computed(() => {
		const declarations = borderStyles.value as string[]
		if (!Array.isArray(declarations)) return []

		const vars: string[] = []
		const lastValueOf = (property: string) => {
			const prefix = `${property}:`
			const match = declarations.filter(declaration => declaration.startsWith(prefix)).pop()
			return match ? match.slice(prefix.length).trim() : null
		}

		const width = lastValueOf('border-width')
		const style = lastValueOf('border-style')
		const color = lastValueOf('border-color')

		if (width) vars.push(`--origam-field---border-width: ${width}`)
		if (style) vars.push(`--origam-field__outline---border-style: ${style}`)
		/*********************************************************
		 * Colour — forced opaque
		 *
		 * @description
		 * The outline legs read the colour through
		 * `--origam-field---border-color` and paint at
		 * `--origam-field---border-opacity` (.38 by default). An explicit
		 * border colour is an explicit request, so force it opaque —
		 * otherwise `border="2px solid red"` renders a washed-out pink.
		 ********************************************************/
		if (color) {
			vars.push(`--origam-field---border-color: ${color}`)
			vars.push('--origam-field---border-opacity: 1')
		}

		return vars
	})

	/*********************************************************
	 * Variant preset (#1011)
	 *
	 * @description
	 * What `FIELD_VARIANT_PRESETS` sets is written in
	 * `--origam-field---preset-*` and painted by the base rule, at the weight
	 * of a stylesheet. `color` stays inline: the base rule declares none.
	 ********************************************************/
	const surfaceStyles = computed(() => {
		return colorStyles.value.flatMap(declaration => declaration.startsWith('color:') ? declaration : toPresetStyles(declaration))
	})

	const fieldStyles = computed(() => {
		return [
			surfaceStyles.value,
			toPresetStyles(roundedStyles.value),
			fieldRadiusVarStyles.value,
			fieldBorderVarStyles.value,
			toPresetStyles(elevationStyles.value),
			props.style
		] as StyleValue
	})
	const fieldProgressClasses = computed(() => {
		return [
			'origam-field__progress',
			`origam-field__progress--${loaderConfig.value.kind === 'line' ? 'linear' : loaderConfig.value.kind}`
		]
	})
	const fieldClasses = computed(() => {
		return [
			'origam-field',
			{
				'origam-field--active': isActive.value,
				'origam-field--appended': hasAppendInner.value,
				'origam-field--center-affix': props.centerAffix,
				'origam-field--disabled': props.disabled,
				'origam-field--dirty': props.dirty,
				'origam-field--error': props.error,
				'origam-field--has-background': !!props.bgColor && !isPreset('bgColor'),
				'origam-field--inline': props.inline,
				'origam-field--persistent-clear': props.persistentClear,
				'origam-field--prepended': hasPrependInner.value,
				'origam-field--single-line': props.singleLine,
				'origam-field--no-label': !hasLabel.value,
				'origam-text-field--prefixed': props.prefix,
				'origam-text-field--suffixed': props.suffix
			},
			loaderClasses.value,
			colorClasses.value,
			rtlClasses.value,
			densityClasses.value,
			focusClasses.value,
			variantClasses.value,
			roundedClasses.value,
			elevationClasses.value,
			sizeClasses.value,
			props.class
		]
	})

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards filterProps to parent components.
	 ********************************************************/
	const {filterProps} = useProps<IFieldProps>(props)

	/*********************************************************
	 * styleId — l'id de la RACINE, derive de celui du consommateur
	 *
	 * @description
	 * #421/#422 — `useStyle(fieldStyles)` etait appele sans son second
	 * argument : la racine rendait `origam-field-<uid>` et l'id du
	 * consommateur n'atteignait jamais le wrapper.
	 *
	 * @description
	 * ⛔ La correction evidente — lier `:id="id"` sur la racine — est
	 * FAUSSE. `props.id` est deja porte par le vrai controle (via
	 * `slotProps.id`) et sert de cible aux `for=` des deux labels : le
	 * poser aussi sur la racine fabriquerait DEUX elements de meme id et
	 * casserait le pairage `label[for]`. Le meme piege a ete mesure sur
	 * `OrigamInput` (#421), ou six consommateurs de la famille auraient
	 * pris un id duplique.
	 *
	 * @description
	 * D'ou un id DERIVE : adressable et deterministe pour qui veut cibler
	 * le wrapper, jamais egal a celui du controle. Le getter garde la
	 * lecture PARESSEUSE (ADR-005) : le resolveur de theme ecrit dans
	 * `beforeCreate`, donc APRES `setup()`.
	 ********************************************************/
	const {id: styleId, css, load, isLoaded, unload} = useStyle(
			fieldStyles,
			() => props.id ? `${props.id}-field` : undefined
	)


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
	.origam-field {
		$this: &;

		@at-root :global(#{&}) {
			display: grid;
			grid-template-areas: "prepend-inner field clear append-inner";
			grid-template-columns: min-content minmax(0, 1fr) min-content min-content;
			/*
			 * ⛔ #595 — NEUF tokens `--origam-field*` (plus un `--origam-input*`)
			 * que les feuilles declarent et que ce SCSS ne lit pas. Ils restent en
			 * baseline `token-var-channels-dormant.json` :
			 *
			 *   · les quatre `__overlay---{background-color,opacity,
			 *     pointer-events,position}` — l element `.origam-field__overlay`
			 *     EXISTE dans le template (ligne 10) mais AUCUNE regle ne le style :
			 *     il est aujourd hui sans position, sans fond, sans opacite. Les
			 *     cabler ajouterait quatre proprietes absentes du rendu. C est le
			 *     raisonnement « visuellement inerte » qu un lot de #550 a tenu
			 *     avant de devoir tout reverter (hypothese de containment non
			 *     verifiee en navigateur) : on ne le rejoue pas ;
			 *   · `---color` (text---primary) — la racine ne declare aucun `color`,
			 *     la couleur du champ est heritee ;
			 *   · `---transition-duration`, `---transition-easing` — la racine ne
			 *     declare aucune `transition` ; celles qui existent sont portees par
			 *     `__label` / `__clearable` / `__outline`, chacune avec son propre
			 *     couple de tokens deja cable ;
			 *   · `---prepend-inner-icon-opacity-focused`,
			 *     `---append-inner-icon-opacity-focused` (opacity---100) — au focus,
			 *     `opacity: 1` est pose sur les CONTENEURS `__prepend-inner` /
			 *     `__append-inner`, pas sur l icone : l icone garde son 0.7. Cabler
			 *     par le nom la ferait passer a 1 (changement de rendu) ; cabler le
			 *     conteneur graverait un nom faux ;
			 *   · `--origam-input---icon-opacity-active` (opacity---100) — le seul
			 *     `opacity: 1` d icone vit dans `OrigamInput` sous
			 *     `&--disabled, &--error`. La valeur coinciderait, le nom
			 *     « active » non.
			 *
			 * `---letter-spacing`, lui, vient d etre cable : la valeur livree en dur
			 * est identique aux deux sites, et la feuille a ete realignee sur elle.
			 */
			font-size: var(--origam-field---font-size, 16px);
			letter-spacing: var(--origam-field---letter-spacing, 0.009375em);
			max-width: 100%;
			// #1011 — what the `variant` preset paints (`useVariantPreset`). `initial`: a nested field must not inherit its parent's.
			--origam-field---preset-background-color: initial;
			--origam-field---preset-border-radius: initial;
			--origam-field---preset-box-shadow: initial;
			background-color: var(--origam-field---preset-background-color, transparent);
			border-radius: var(--origam-field---preset-border-radius, var(--origam-field---border-radius, 8px));
			box-shadow: var(--origam-field---preset-box-shadow, none);
			contain: layout;
			flex: 1 0;
			grid-area: control;
			position: relative;
			// Corner-clearing: when the corner radius is larger than the inline
			// padding, the text / floating label collide with the rounded outline.
			// Floor the inline padding at the effective radius (capped at the control
			// height for pills). Prepended fields opt out below — their prepend icon
			// already fills the corner.
			//
			// ⛔ LE PLANCHER EST UN CANAL, PAS UNE EXPRESSION FIGEE (#800).
			// Un champ dont le contenu est CENTRE et sans etiquette (OtpInputField)
			// n'a aucun risque de collision avec le coin : le plancher n'y a pas
			// lieu d'etre, et l'appliquer decentre le chiffre. Ce cas s'exprimait
			// jusqu'ici par un `--origam-field---padding-start: 0` SANS UNITE, qui
			// melange `<number>` et `<length>` dans le `max()` et fait JETER la
			// declaration entiere au computed-value time. Le rendu voulu etait donc
			// obtenu par une erreur CSS — mesure Chromium : mettre l'unite donne
			// `padding-inline-start: 4px` avec `padding-inline-end: 0px`, soit un
			// chiffre decentre de 2px. Un consommateur qui veut vraiment zero met
			// desormais `--origam-field---corner-clearance: 0px` : c'est explicite,
			// ca survit a un refactor du `max()`, et ca ne repose sur rien d'invalide.
			// #1254 — le jeton est LU, jamais pose ici (declare `initial` dans les feuilles :
			// le repli par instance s'applique, et un theme peut le surcharger).
			--field-corner-default:
				min(var(--origam-field---border-radius, 8px), var(--origam-input__control---height, 36px));
			padding-inline:
				max(var(--origam-field---padding-start), var(--origam-field---corner-clearance, var(--field-corner-default)))
				var(--origam-field---padding-end);
			backdrop-filter: var(--origam-field---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-field---backdrop-filter, none);
		}

		&__loader {
			@at-root :global(#{&}) {
				position: absolute;
				bottom: 0;
				left: 0;
				right: 0;
				height: var(--origam-field__loader---height, 4px);
				z-index: 1;
				pointer-events: none;
				grid-column: 1 / -1;
			}
		}

		.origam-chip {
			--origam-chip---height: 24px;
		}

		:deep(.origam-field__input) {
			align-items: center;
			color: inherit;
			column-gap: 2px;
			display: flex;
			flex-wrap: wrap;
			letter-spacing: var(--origam-field---letter-spacing, 0.009375em);
			opacity: var(--origam-field__input---opacity, 0.7);
			box-sizing: border-box;
			/*
			 * ⛔ #595 — FAUX POSITIF de `token-var-channels`, a laisser en
			 * baseline (5 lectures ici, 1 dans OrigamSwitch, 1 dans
			 * OrigamCheckbox). `--origam-input---density` est ECRIT PAR
			 * INSTANCE par les trois modificateurs de densite d `OrigamInput`
			 * (~l.424-432 : `default`=0px, `compact`=-8px,
			 * `comfortable`=+8px) — ce sont eux, et non une feuille, qui
			 * portent la valeur. Ce que les feuilles declarent, c est l ECHELLE
			 * (`--origam-input---density-{default,compact,comfortable}-density`),
			 * qui est bien atteignable par un theme ; le token agrege ne doit
			 * pas l etre. La declarer a `:root` figerait la densite racine pour
			 * tout champ dont le modificateur ne serait pas un ancetre du
			 * lecteur — et le lot ne peut pas le verifier sur les trois
			 * composants sans changer de perimetre.
			 */
			min-height: max(calc(var(--origam-input__control---height, 36px) + var(--origam-input---density, 0px)), calc(1rem * var(--origam-input---line-height, 1.5)) + var(--origam-field__input---padding-top) + var(--origam-field__input---padding-bottom));
			min-width: 0;
			padding-inline: var(--origam-field__input---padding-start) var(--origam-field__input---padding-end);
			padding-top: var(--origam-field__input---padding-top);
			padding-bottom: var(--origam-field__input---padding-bottom);
			position: relative;
			width: 100%;
			row-gap: calc(8px - var(--origam-input---density, 0px));
			border: none;
			background: transparent;

			&::placeholder {
				color: currentColor;
				opacity: 0;
			}

			&:focus,
			&:active {
				outline: none;

				&::placeholder {
					opacity: var(--origam-field---placeholder-opacity, 0.5);
				}
			}

			&:invalid {
				box-shadow: none;
			}

			input,
			textarea {
				letter-spacing: inherit;
				border: none;
				// #1280 — remet a zero le padding UA (1px 2px) : le texte demarre au retrait du champ.
				padding: 0;

				&::placeholder {
					color: var(--origam-field---placeholder-color, currentColor);
					opacity: var(--origam-field---placeholder-opacity, 0.5);
				}

				&:focus,
				&:active {
					outline: none;
				}

				&:invalid {
					box-shadow: none;
				}
			}
		}

		&__prefix,
		&__suffix {
			align-items: center;
			color: currentColor;
			cursor: default;
			display: flex;
			opacity: 0;
			transition: inherit;
			white-space: nowrap;
			min-height: max(var(--origam-input__control---height, 36px), calc(1rem * var(--origam-input---line-height, 1.5)) + var(--origam-field__input---padding-top, 0px) + var(--origam-field__input---padding-bottom, 0px));
			padding-top: calc(var(--origam-field---padding-top, 4px) + calc(var(--origam-input---padding-top, 16px) + var(--origam-input---density, 0px)));
			padding-bottom: var(--origam-field---padding-bottom, 6px);
		}

		&__prefix {
			@at-root :global(#{&}) {
				padding-inline-start: var(--origam-field---padding-start, 16px);
				opacity: var(--origam-field__prefix---opacity, 0);
			}
		}

		&__suffix {
			@at-root :global(#{&}) {
				padding-inline-end: var(--origam-field---padding-end, 16px);
				opacity: var(--origam-field__suffix---opacity, 0);
			}
		}

		&__field {
			@at-root :global(#{&}) {
				flex: 1 0;
				grid-area: field;
				position: relative;
				align-items: flex-start;
				display: flex;
			}
		}

		&__prepend-inner {
			@at-root :global(#{&}) {
				grid-area: prepend-inner;
			}
		}

		&__append-inner {
			@at-root :global(#{&}) {
				grid-area: append-inner;
			}
		}

		&__append-inner,
		&__clearable,
		&__prepend-inner {
			display: flex;
			align-items: flex-start;
			padding-top: var(--origam-input---padding-top, 8px);
			padding-inline: var(--origam-field---padding-start) var(--origam-field---padding-end);

			> .origam-icon {
				// An SVG icon is 1em tall: keep the line box a font icon has (#2098).
				min-height: 1lh;
				opacity: 0.7;
			}
		}

		&__prepend-inner > .origam-icon {
			opacity: var(--origam-field---prepend-inner-icon-opacity, 0.7);
		}

		&__append-inner > .origam-icon {
			opacity: var(--origam-field---append-inner-icon-opacity, 0.7);
		}

		&__clearable {
			@at-root :global(#{&}) {
				grid-area: clear;
				cursor: pointer;
				opacity: var(--origam-field__clearable---opacity, 0);
				overflow: hidden;
				margin-inline: var(--origam-field__clearable---margin-inline, 4px);
				transition: var(--origam-field__clearable---transition-duration, 150ms) var(--origam-field__clearable---transition-easing, cubic-bezier(0.4, 0, 0.2, 1));
				transition-property: opacity, transform, width;

				// issue #443 — now a real <button> (was a bare <div>): reset the
				// UA button chrome the shared prepend/append/clear rule above
				// doesn't cover (it only sets padding-top + padding-inline).
				// `padding-bottom` alone, never the `padding` shorthand — that
				// would clobber the token-driven padding-top/padding-inline set
				// two rules up.
				border: none;
				background: none;
				padding-bottom: 0;
				font: inherit;
				color: inherit;
			}
		}

		&__label {
			/*
			 * #2021 — la surcharge parente sur un composant enfant doit gagner,
			 * quel que soit l'ordre d'injection des feuilles. En mode lite, la
			 * règle d'OrigamLabel (`.origam-label`, 0,1,0) peut arriver après
			 * celle-ci avec la même spécificité : le label flottant perdait sa
			 * transition `opacity` / `transform`. Le descendant
			 * `.origam-field .origam-field__label` (0,2,0) tranche le conflit
			 * sans dépendre de l'ordre.
			 */
			@at-root :global(#{$this} #{&}) {
				contain: layout paint;
				display: block;
				margin-inline-start: var(--origam-field__input---padding-start, 0px);
				margin-inline-end: var(--origam-field__input---padding-end, 0px);
				max-width: calc(100% - var(--origam-field__input---padding-start, 0px) - var(--origam-field__input---padding-end, 0px));
				pointer-events: none;
				position: absolute;
				top: calc(var(--origam-input---padding-top, 16px) + var(--origam-input---density, 0px) - 8px);
				transform-origin: left center;
				transition: var(--origam-field__label---transition-duration, 150ms) var(--origam-field__label---transition-easing, cubic-bezier(0.4, 0, 0.2, 1));
				transition-property: opacity, transform;
				z-index: 1;
			}

			@at-root :global(#{$this} #{&}--floating) {
				font-size: var(--origam-field__label---font-size);
				visibility: hidden;
				max-width: 100%;
				position: static;
			}
		}

		&__outlines {
			@at-root :global(#{&}) {
				align-items: stretch;
				contain: layout;
				display: flex;
				height: 100%;
				left: 0;
				pointer-events: none;
				position: absolute;
				right: 0;
				width: 100%;
			}

			#{$this}__outline {
				&--start {
					// Meme plancher que le padding, meme canal — cf. #800.
					flex: 0 0 max(var(--origam-field---padding-start), var(--origam-field---corner-clearance, var(--field-corner-default)));
				}

				&--end {
					flex: 1;
				}

				&--notch {
					flex-basis: auto;
					flex-shrink: 0;
					flex-grow: 0;
					position: relative;
					max-width: calc(100% - 24px);
				}
			}
		}

    &--is-rtl {
      direction: rtl;
    }

    &--is-ltr {
      direction: ltr;
    }

		&--prefixed {
			--origam-field---padding-start: 6px;
		}

		&--suffixed {
			--origam-field---padding-end: 6px;
		}

		&--center-affix {
			#{$this}__append-inner,
			#{$this}__clearable,
			#{$this}__prepend-inner {
				align-items: center;
				padding-top: 0;
			}

			#{$this}__label {
				top: 50%;
				transform: translateY(-50%);

				&--floating {
					transform: none;
					top: calc(var(--origam-input---padding-top, 16px) / 2 + var(--origam-input---density, 0px));
				}
			}
		}

		&--active {
			/*
			 * Le label d'origine reste visible pour les technologies d'assistance
			 * (axe ne lit que le PREMIER label[for] : `visibility: hidden` y vidait
			 * le nom accessible, #1149) ; il est seulement rogne visuellement.
			 */
			#{$this}__label {
				clip-path: inset(50%);

				&--floating {
					visibility: unset;
					clip-path: none;
				}
			}

			#{$this}__prefix {
				opacity: var(--origam-field__prefix---opacity-active, 1);
			}

			#{$this}__suffix {
				opacity: var(--origam-field__suffix---opacity-active, 1);
			}
		}

		&--disabled {
			opacity: var(--origam-field---opacity-disabled, 0.5);
			pointer-events: none;

			#{$this}__prefix,
			#{$this}__suffix {
				color: currentColor;
			}
		}

		&--prepended {
			--origam-field---padding-start: 6px;

			// Le CONTENU se rapproche du bord (l'icone/swatch remplit le coin),
			// donc on retire le plancher de degagement sur le padding.
			padding-inline: var(--origam-field---padding-start) var(--origam-field---padding-end);

			// MAIS on ne touche PAS a la largeur de la patte d'outline : ce
			// segment PORTE le rayon du coin gauche, et CSS reduit proportionnellement
			// un `border-radius` qui depasse la boite qui le declare (une patte de
			// 6px ne peut pas rendre un rayon de 12px+ : le coin sort plat). Le
			// couplage n'avait pas lieu d'etre : `__outlines` est `position: absolute`
			// + `pointer-events: none`, une couche decorative qui ne deplace aucun
			// contenu — l'elargir ne dessine rien par-dessus le prepend.
		}

		&--appended {
			--origam-field---padding-end: 6px;
		}

		&--focused {
			#{$this}__append-inner,
			#{$this}__prepend-inner {
				opacity: 1;
			}

			#{$this}__label {
				opacity: 1;
			}

			&:not(#{$this}--disabled) {
				outline: var(--origam-field---focus-ring-width, 0px) solid var(--origam-field---focus-ring-color, transparent);
				outline-offset: var(--origam-field---focus-ring-offset, 0px);
			}
		}

		&--disabled,
		&--error {
			#{$this}__append-inner,
			#{$this}__clearable,
			#{$this}__prepend-inner {
				> .origam-icon {
					opacity: 1;
				}
			}
		}

		&--error {
			&:not(#{$this}--disabled) {
				--origam-field---border-color: var(--origam-field--error---border-color, var(--origam-color__feedback--danger---border));

				#{$this}__append-inner,
				#{$this}__clearable,
				#{$this}__prepend-inner {
					> .origam-icon {
						color: var(--origam-field--error---color, var(--origam-color__feedback--danger---fgSubtle));
					}
				}

				#{$this}__label {
					color: var(--origam-field--error---color, var(--origam-color__feedback--danger---fgSubtle));
				}
			}
		}

		&--focused,
		&--persistent-clear {
			#{$this}__clearable {
				opacity: var(--origam-field__clearable---opacity-visible, 1);
			}
		}

		&--no-label,
		&--active {
			input {
				opacity: 1;
			}
		}

		&--single-line {
			input {
				transition: none;
			}
		}

		&--inline {
			background-color: var(--origam-field---preset-background-color, transparent);
			padding-inline: var(--origam-field--inline---padding-inline, 4px);
			border-radius: var(--origam-field---preset-border-radius, 0);

			#{$this}__outlines {
				display: none;
			}

			#{$this}__label {
				opacity: 0;
				pointer-events: none;
			}

			:deep(.origam-field__input) {
				padding-top: 0;
				padding-bottom: 0;
				padding-inline: 0;
				min-height: unset;
			}

			box-shadow: var(--origam-field---preset-box-shadow, none);

			@media (hover: hover) {
				&:hover:not(#{$this}--focused):not(#{$this}--disabled) {
					box-shadow: 0 1px 0 0 var(--origam-color__border---subtle, currentColor);
				}
			}

			&#{$this}--focused {
				box-shadow: 0 1px 0 0 var(--origam-color__border---focus, var(--origam-color__action--primary---bg, currentColor));
			}
		}

		&--variant {
			&-solo {
				border-color: transparent;
				--origam-field__input---padding-top: var(--origam-field__input---padding-block-solo);
			}

			&-filled {
				--origam-field__input---padding-top: var(--origam-field__input---padding-block-filled);

				// #818 — meme correctif que les variantes `outlined` /
				// `underlined` : l'alpha du trait passe sur `border-color`,
				// sans quoi le groupe de composition delave le label flottant
				// monte dans `__outline--notch`.
				#{$this}__outlines {
					#{$this}__outline {
						border-bottom: 1px solid color-mix(
							in srgb,
							var(--origam-field---border-color, currentColor)
							calc(var(--origam-field--variant-filled---border-opacity, .42) * 100%),
							transparent
						);
					}
				}

				&:hover,
				&#{$this}--focused {
					#{$this}__outlines {
						#{$this}__outline {
							border-bottom-color: var(--origam-field---border-color, currentColor);
						}
					}
				}

				&#{$this}--error:not(#{$this}--disabled) {
					#{$this}__outlines {
						#{$this}__outline {
							border-bottom-color: var(--origam-field---border-color, var(--origam-color__feedback--danger---border));
						}
					}
				}
			}

			&-plain {
				--origam-field---border-width: 0px;

				#{$this}__outlines {
					display: none;
				}

				:deep(.origam-field__input) {
					padding-inline: 0;
				}
			}

			&-outlined {
				--origam-field---border-width: var(--origam-field---border-width-outlined, 1px);
				--origam-field---border-opacity: var(--origam-field---border-opacity-outlined, .38);

				#{$this}__outline {
					/*********************************************************
					 * #818 — l'alpha du trait vit sur la COULEUR, pas sur la boite
					 *
					 * @description
					 * `opacity` sur `__outline` cree un groupe de composition
					 * qui delave TOUT le sous-arbre. Or `__outline--notch`
					 * n'est pas vide : le label flottant y est monte (voir le
					 * template). Le label heritait donc du .38 destine au seul
					 * trait de bordure — mesure axe-core, Chromium :
					 * #6d28d9 a .38 sur blanc = #c8adf1, soit 1.96:1, tres
					 * sous les 4.5:1 de l'AA.
					 *
					 * @description
					 * Porter l'alpha sur `border-color` rend EXACTEMENT le meme
					 * trait (la boite n'a ni fond ni autre contenu peint :
					 * `__outlines` est en `position: absolute` /
					 * `pointer-events: none`, les pattes ne portent que des
					 * bordures) et laisse le label a son opacite pleine.
					 ********************************************************/
					border-color: color-mix(
						in srgb,
						var(--origam-field---border-color, var(--origam-field__outline---border-color, currentColor))
						calc(var(--origam-field---border-opacity, var(--origam-field__outline---border-opacity, .38)) * 100%),
						transparent
					);
					border-style: var(--origam-field__outline---border-style, solid);

					&--start {
						border-top-width: var(--origam-field---border-width);
						border-bottom-width: var(--origam-field---border-width);
						border-inline-start-width: var(--origam-field---border-width);
						border-inline-end-width: 0;
						border-start-start-radius: var(--origam-field---border-radius, 8px);
						border-start-end-radius: 0;
						border-end-end-radius: 0;
						border-end-start-radius: var(--origam-field---border-radius, 8px);
					}

					&--end {
						border-top-width: var(--origam-field---border-width);
						border-bottom-width: var(--origam-field---border-width);
						border-inline-end-width: var(--origam-field---border-width);
						border-inline-start-width: 0;
						border-start-start-radius: 0;
						border-start-end-radius: var(--origam-field---border-radius, 8px);
						border-end-end-radius: var(--origam-field---border-radius, 8px);
						border-end-start-radius: 0;
					}

					&--notch {
						border-bottom-width: var(--origam-field---border-width);
						border-top-width: var(--origam-field---border-width);
						border-inline-width: 0;
						border-radius: 0;
					}
				}

				#{$this}__label {
					&#{$this}__label--floating {
						transform: translateY(-50%);
						transform-origin: center;
						// Align the floating label's inline-start with the input
						// text (and the resting label), both of which sit at
						// `--origam-field__input---padding-start`. The old hard
						// `margin: 0 4px` pinned the floating label to the notch
						// corner instead, leaving it inset by (input-padding − 4)
						// px LESS than the value — a visible label/value
						// misalignment that grows with the corner radius (most
						// obvious on large-radius themes, e.g. cartoon `rounded-lg`,
						// where it read as "the input is more indented than the
						// label"). Keep the 4px on the inline-end for notch
						// breathing room.
						margin-block: 0;
						margin-inline: var(--origam-field__input---padding-start, 0px) 4px;
					}
				}

				&#{$this}--active,
				&#{$this}--focused {
					#{$this}__outline--notch {
						border-top-width: 0;
					}
				}
			}

			&-underlined {
				--origam-field---border-width: 1px;
				--origam-field---border-opacity: .38;

				// #818 — meme raison que la variante `outlined` ci-dessus :
				// l'alpha passe sur `border-color` pour ne plus delaver le
				// label flottant, enfant de `__outline--notch`. La transition
				// suit la couleur puisque c'est elle qui porte desormais l'alpha.
				#{$this}__outline {
					border-color: color-mix(
						in srgb,
						var(--origam-field---border-color, var(--origam-field__outline---border-color, currentColor))
						calc(var(--origam-field---border-opacity, var(--origam-field__outline---border-opacity, .38)) * 100%),
						transparent
					);
					border-style: var(--origam-field__outline---border-style, solid);
					transition: border-color var(--origam-field__outline---transition-duration, .25s) var(--origam-field__outline---transition-easing, cubic-bezier(.4, 0, .2, 1));
					border-width: 0;

					&--start {
						border-bottom-width: var(--origam-field---border-width);
					}

					&--end {
						border-bottom-width: var(--origam-field---border-width);
					}

					&--notch {
						border-bottom-width: var(--origam-field---border-width);
					}
				}

				&:hover,
				&#{$this}--focused {
					--origam-field---border-opacity: var(--origam-field__outline---border-opacity-hover, 1);
				}
			}
		}

		&--size-small {
			--origam-input__control---height: var(--origam-input__control---height-sm, 28px);
			--origam-field__input---padding-top:    var(--origam-field__input---padding-block-sm, 2px);
			--origam-field__input---padding-bottom: var(--origam-field__input---padding-block-sm, 2px);
		}

		&--size-default {
			--origam-input__control---height: var(--origam-input__control---height-md, 36px);
			--origam-field__input---padding-top:    var(--origam-field__input---padding-block-md, 6px);
			--origam-field__input---padding-bottom: var(--origam-field__input---padding-block-md, 6px);
		}

		&--size-large {
			--origam-input__control---height: var(--origam-input__control---height-lg, 44px);
			--origam-field__input---padding-top:    var(--origam-field__input---padding-block-lg, 10px);
			--origam-field__input---padding-bottom: var(--origam-field__input---padding-block-lg, 10px);
		}

		&--size-x-large {
			--origam-input__control---height: var(--origam-input__control---height-xl, 52px);
			--origam-field__input---padding-top:    var(--origam-field__input---padding-block-xl, 14px);
			--origam-field__input---padding-bottom: var(--origam-field__input---padding-block-xl, 14px);
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-field---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-field---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-field---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-field---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		@media (hover: hover) {
			&:hover {
				#{$this}__clearable {
					opacity: 1;
				}
			}
		}

		@media (hover: none) {
			#{$this}__clearable {
				opacity: 1;
			}
		}

		@media(prefers-reduced-motion: no-preference) {
			#{$this}__label {
				transition: .15s cubic-bezier(.4, 0, .2, 1);
				transition-property: opacity, transform
			}
		}
	}
</style>

