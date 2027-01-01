<template>
	<origam-input
			ref="origamInputRef"
			v-model:model-value="model"
			:class="passwordFieldClasses"
			:focused="isFocused"
			:style="passwordFieldStyles"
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
							<origam-menu
									v-if="!minimal"
									ref="origamMenuRef"
									:model-value="showRequirements"
									persistent
									:target="(origamInputRef as any)"
									:aria-label="t('origam.password_field.requirements')"
									role="group"
									content-class="origam-password-field__info"
									v-bind="resolvedMenuProps"
							>
								<div :id="requirementsId">
								<slot
										name="info"
										v-bind="{infos}"
								>
									<origam-row dense>
										<origam-col
												v-for="info in infos"
												:key="info.key"
										>
											<origam-sheet
													:class="{'origam-password-field__item--valid': isChecked(info.key)}"
													class="origam-password-field__item"
													:color="isChecked(info.key) ? 'success' : 'default'"
													rounded="12px"
											>
												<span class="origam-password-field__item-text">
													{{ requirementState(info) }}
												</span>
												<div
														aria-hidden="true"
														class="origam-password-field__validate"
												>
													<origam-icon
															:color="isChecked(info.key) ? 'success' : 'accent'"
															:icon="isChecked(info.key) ? PASSWORD_FIELD_CHECK_CIRCLE_OUTLINE_ICON : PASSWORD_FIELD_CLOSE_CIRCLE_OUTLINE_ICON"
													/>
												</div>
												<div
														v-if="info.icon"
														aria-hidden="true"
														class="origam-password-field__icon"
												>
													{{ info.icon }}
												</div>
											</origam-sheet>
										</origam-col>
									</origam-row>
								</slot>
								</div>
							</origam-menu>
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
									:role="role"
									:inputmode="inputMode"
									:pattern="pattern"
									:maxlength="maxlength"
									:minlength="minlength"
									:spellcheck="spellcheck"
									:autocomplete="autocomplete"
									:autocapitalize="autocapitalize"
									:enterkeyhint="enterkeyhint"
									:size="1"
									:type="currentType"
									:value="model"
									v-bind="{ ...fieldSlotProps, ...inputAttrs }"
									:aria-describedby="describedBy(inputAttrs['aria-describedby'] ?? fieldSlotProps['aria-describedby'])"
									@keydown="handleInputKeydown"
									@blur="handleInputBlur"
									@focus="handleFocus"
									@input="handleInput"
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
							v-if="!minimal"
							#appendInner
					>
						<button
								type="button"
								class="origam-password-field__toggle-icon"
								:aria-label="toggleLabel"
								:aria-pressed="show"
								@mousedown.prevent="handleToggleShow"
								@keydown="handleToggleKeydown"
						>
							<slot
									name="appendInner"
									v-bind="{icon: currentIcon}"
							>
								<origam-icon :icon="currentIcon"/>
							</slot>
						</button>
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
				v-if="hasDetails || hasInlineFooter"
				#details="detailsSlotProps"
		>
			<slot
					name="details"
					v-bind="detailsSlotProps"
			>
				<origam-counter
						v-if="hasCounter"
						:active="persistentCounter || isFocused"
						:disabled="disabled"
						:max="max"
						:value="counterValue"
				>
					<template
							v-if="slots.counter"
							#default="{counter, max, value}"
					>
						<slot
								name="counter"
								v-bind="{counter, max, value}"
						/>
					</template>
				</origam-counter>

				<div
						v-if="hasInlineFooter && !minimal"
						class="origam-password-field__inline-footer"
				>
					<div
							v-if="strengthBar"
							class="origam-password-field__strength"
							:data-strength-level="strength.level"
							:data-strength-score="strength.score"
					>
						<span
								v-for="i in 4"
								:key="i"
								class="origam-password-field__strength-segment"
								:class="[
										`origam-password-field__strength-segment--${i <= strength.score ? strength.level : 'empty'}`
									]"
						/>
					</div>

					<template v-if="hasInlineRequirements">
						<ul
								v-if="requirementsLayout !== 'tiles'"
								class="origam-password-field__requirements origam-password-field__requirements--list"
						>
							<li
									v-for="rule in inlineRequirements"
									:key="rule.id"
									:class="[
											'origam-password-field__requirement',
											isRuleSatisfied(rule) ? 'origam-password-field__requirement--satisfied' : 'origam-password-field__requirement--pending'
										]"
									:data-requirement-id="rule.id"
									:data-satisfied="isRuleSatisfied(rule) ? 'true' : 'false'"
							>
								<origam-icon
										class="origam-password-field__requirement-icon"
										:icon="isRuleSatisfied(rule) ? PASSWORD_FIELD_CHECK_CIRCLE_OUTLINE_ICON : PASSWORD_FIELD_CLOSE_CIRCLE_OUTLINE_ICON"
								/>
								<span class="origam-password-field__requirement-label">{{ ruleLabel(rule) }}</span>
							</li>
						</ul>
						<div
								v-else
								class="origam-password-field__requirements origam-password-field__requirements--tiles"
						>
							<origam-chip
									v-for="rule in inlineRequirements"
									:key="rule.id"
									class="origam-password-field__requirement-chip"
									:class="[
											isRuleSatisfied(rule) ? 'origam-password-field__requirement-chip--satisfied' : 'origam-password-field__requirement-chip--pending'
										]"
									:bg-color="isRuleSatisfied(rule) ? 'success' : undefined"
									:prepend-icon="isRuleSatisfied(rule) ? PASSWORD_FIELD_CHECK_CIRCLE_OUTLINE_ICON : PASSWORD_FIELD_CLOSE_CIRCLE_OUTLINE_ICON"
									:text="ruleLabel(rule)"
									:data-requirement-id="rule.id"
									:data-satisfied="isRuleSatisfied(rule) ? 'true' : 'false'"
							/>
						</div>
					</template>
				</div>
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
	import { computed, nextTick, ref, shallowRef, StyleValue, useAttrs, useSlots, watch } from 'vue'

	import OrigamChip from '../Chip/OrigamChip.vue'
	import OrigamCol from '../Grids/OrigamCol.vue'
	import OrigamCounter from '../Counter/OrigamCounter.vue'
	import OrigamField from '../Field/OrigamField.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamInput from '../Input/OrigamInput.vue'
	import OrigamMenu from '../Menu/OrigamMenu.vue'
	import OrigamRow from '../Grids/OrigamRow.vue'
	import OrigamSheet from '../Sheet/OrigamSheet.vue'

	import { computeStrength } from '../../composables/PasswordField/passwordStrength.composable'
	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useAdjacentInner } from '../../composables/Commons/adjacentInner.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'
	import { BORDER_PROP_KEYS } from '../../consts/Commons/border.const'
	import {
		DEFAULT_MIN_LENGTH,
		DEFAULT_PASSWORD_REQUIREMENTS,
		PASSWORD_FIELD_CHECK_CIRCLE_OUTLINE_ICON,
		PASSWORD_FIELD_CLOSE_CIRCLE_OUTLINE_ICON,
		PASSWORD_FIELD_EYE_OFF_ICON,
		PASSWORD_FIELD_EYE_OUTLINE_ICON,
		REQUIREMENT_MIN_LENGTH,
		REQUIREMENT_NUMBER,
		REQUIREMENT_SPECIAL,
		REQUIREMENT_TINY,
		REQUIREMENT_UPPERCASE
	} from '../../consts/PasswordField/password-field.const'
	import vIntersect from '../../directives/Intersect/intersect.directive'
	import { DENSITY } from '../../enums/Commons/density.enum'
	import { DIRECTION } from '../../enums/Commons/direction.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { TEXT_FIELD_TYPE } from '../../enums/TextField/text-field.enum'
	import type { IPasswordFieldProps, IPasswordFieldSlots, IPasswordFieldEmits } from '../../interfaces/PasswordField/password-field.interface'
	import type { IPasswordRequirement } from '../../interfaces/PasswordField/password-requirement.interface'

	import type { TOrigamField } from '../../types/Field/field.type'
	import type { TOrigamInput } from '../../types/Input/input.type'
	import type { TOrigamMenu } from '../../types/Menu/menu.type'
	import { filterInputAttrs } from '../../utils/Input/input.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'
	import { forwardRefs } from '../../utils/Commons/forwardRefs.util'

	/*********************************************************
	 * Global
	 *
	 * `<OrigamPasswordField>` is a TextField specialised for password
	 * entry. Beyond the parent's text affordances, it adds:
	 *   - Show/hide toggle on the appendInner icon.
	 *   - Strength-requirements popup driven by `requirements` + the
	 *     `need*` flags + `minLength`. The popup auto-opens on focus
	 *     (or stays open when `persistentRequirements`).
	 *   - Each enabled requirement is auto-injected as a validation rule
	 *     so consumers don't have to repeat the regex in their `rules`.
	 ********************************************************/
	const props = withDefaults(defineProps<IPasswordFieldProps>(), {
		eager: true,
		spellcheck: undefined,
		offIcon: PASSWORD_FIELD_EYE_OFF_ICON,
		onIcon: PASSWORD_FIELD_EYE_OUTLINE_ICON,
		menuProps: () => ({
			closeDelay: 250,
			closeOnContentClick: true,
			locationStrategy: 'connected',
			location: 'bottom left',
			openDelay: 300,
			scrim: false,
			scrollStrategy: 'reposition'
		}),
		centerAffix: true,
		direction: DIRECTION.HORIZONTAL,
		density: DENSITY.DEFAULT,
		rounded: true
	})
	const emits = defineEmits<IPasswordFieldEmits>()

	defineSlots<IPasswordFieldSlots>()
	const slots = useSlots()

	const attrs = useAttrs()

	const {t} = useLocale()

	/*********************************************************
	 * Value
	 ********************************************************/

	const model = useVModel(props, 'modelValue')

	/*********************************************************
	 * Adjacent (outer + inner)
	 ********************************************************/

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
	} = useAdjacent(props)

	/*********************************************************
	 * Intersect — focuses the input on first scroll-into-view when
	 * `autofocus` is set. Avoids stealing focus from off-screen forms.
	 ********************************************************/
	const handleIntersect = (isIntersecting: boolean, entries: IntersectionObserverEntry[]) => {
		if (!props.autofocus || !isIntersecting) { return }

		;(entries[0].target as HTMLInputElement)?.focus?.()
	}
	const intersect = computed(() => {
		return {handler: handleIntersect}
	})

	/*********************************************************
	 * Refs
	 ********************************************************/
	const origamInputRef = ref<TOrigamInput>()
	const origamFieldRef = ref<TOrigamField>()
	const origamMenuRef = ref<TOrigamMenu>()
	const inputRef = ref<HTMLInputElement>()

	/*********************************************************
	 * Focus / control events
	 ********************************************************/
	const {isOn: isFocused, set: onFocus, unset: handleBlur} = useStateFlag(props, {state: 'focus', source: 'focused'})
	const isActive = computed(() => {
		return props.persistentPlaceholder || isFocused.value || props.active
	})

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
	const handleInput = (e: Event) => {
		const el = e.target as HTMLInputElement

		model.value = el.value
	}

	/*********************************************************
	 * Counter & details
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
	const max = computed(() => {
		if (props.maxlength) return props.maxlength as unknown as undefined

		if (!props.counter || (typeof props.counter !== 'number' && typeof props.counter !== 'string')) {
			return undefined
		}

		return props.counter
	})
	const hasCounter = computed(() => {
		return slots.counter || (props.counter !== false && props.counter != null)
	})
	const hasDetails = computed(() => {
		return hasCounter.value || slots.details
	})

	/*********************************************************
	 * Requirements popup
	 *
	 * `infos` is the live map of enabled requirements (keyed by
	 * `info.key` so the menu and validation rule both see the same
	 * descriptor). `showRequirements` gates the popup visibility.
	 * `isChecked` evaluates each rule against the current value.
	 *
	 * @description
	 * Consumed here: a surrounding dialog must not close on the same key.
	 ********************************************************/
	const isDismissed = shallowRef(false)
	const infos = computed(() => {
		const localeInfos: { [key: string]: any } = {
			minLength: REQUIREMENT_MIN_LENGTH(props.minLength ?? DEFAULT_MIN_LENGTH)
		}

		if (props.needTiny) localeInfos.tiny = REQUIREMENT_TINY
		if (props.needUppercase) localeInfos.uppercase = REQUIREMENT_UPPERCASE
		if (props.needNumber) localeInfos.number = REQUIREMENT_NUMBER
		if (props.needSpecial) localeInfos.special = REQUIREMENT_SPECIAL

		return localeInfos
	})
	const showRequirements = computed(() => {
		// The legacy popup-menu mode only fires when `requirements` is the
		// boolean `true`. The new inline checklist (driven by `rules` /
		// `requirementsLayout`) lives in the `#details` slot — it is
		// orthogonal to this menu and never opens it.
		if (props.requirements !== true) return false
		if (props.minimal) return false

		return !isDismissed.value && (isFocused.value || props.persistentRequirements)
	})

	const requirementsId = `origam-password-requirements-${getUid()}`
	const describedBy = (base: unknown) => {
		return [base, showRequirements.value ? requirementsId : undefined].filter(Boolean).join(' ') || undefined
	}
	const requirementState = (info: { key: string, messageKey: string, count?: number }) => {
		return t(isChecked(info.key) ? 'origam.password_field.requirement_met' : 'origam.password_field.requirement_unmet', {
			requirement: t(info.messageKey, {count: info.count})
		})
	}

	const handleInputKeydown = (e: KeyboardEvent) => {
		if (e.key !== KEYBOARD_VALUES.ESC || props.minimal || !showRequirements.value) return

		e.preventDefault()
		e.stopPropagation()
		isDismissed.value = true
	}
	const handleInputBlur = () => {
		isDismissed.value = false
		handleBlur()
	}

	const isChecked = (key: string) => {
		return infos.value[key]?.reg.test(model.value ?? '')
	}

	/*********************************************************
	 * Strength bar (display mode 1 / 6 — also used in "Combined")
	 *
	 * `strength` recomputes on every keystroke. The 4-segment bar in
	 * the template uses `strength.score` to fill segments and
	 * `strength.level` to pick the colour token. We also emit
	 * `update:strength` so consumers can v-model it for analytics or
	 * cross-field validation (e.g. "block submit when level=weak").
	 ********************************************************/
	const strength = computed(() => computeStrength(model.value as string))

	watch(() => strength.value.level, (level) => {
		emits('update:strength', level)
	}, {immediate: false})

	/*********************************************************
	 * Inline requirements (display modes 2/3/6)
	 *
	 * `requirementRules` (preferred) drives the checklist. When the
	 * caller only passes `requirements: true` without an array, we
	 * fall back to the default rule set so the component is still
	 * usable out-of-the-box.
	 *
	 * `requirementsLayout` decides between `<ul>` (default `list`)
	 * and `<OrigamChip>` flex-wrap (`tiles`).
	 ********************************************************/
	const inlineRequirements = computed<IPasswordRequirement[]>(() => {
		if (Array.isArray(props.requirementRules) && props.requirementRules.length > 0) {
			return props.requirementRules
		}

		// Fallback: when consumer enables the checklist via `requirements: true`
		// without supplying explicit rules, ship the default 4-rule set.
		if (props.requirements === true) {
			return DEFAULT_PASSWORD_REQUIREMENTS
		}

		return []
	})

	const hasInlineRequirements = computed(() => {
		// The new checklist is opt-in: render only when the caller
		// supplied `requirementRules` (any layout) OR when they passed
		// `requirementsLayout` explicitly together with `requirements:true`
		// (signalling they want the inline UI rather than the legacy popup).
		if (props.minimal) return false
		if (Array.isArray(props.requirementRules) && props.requirementRules.length > 0) return true
		return props.requirements === true && props.requirementsLayout != null
	})

	const hasInlineFooter = computed(() => {
		if (props.minimal) return false
		return !!props.strengthBar || hasInlineRequirements.value
	})

	const ruleLabel = (rule: IPasswordRequirement): string => {
		return rule.labelKey ? t(rule.labelKey, rule.labelParams) : rule.label
	}

	const isRuleSatisfied = (rule: IPasswordRequirement): boolean => {
		const v = (model.value ?? '').toString()
		try {
			return !!rule.test(v)
		} catch {
			// A misbehaving consumer-supplied predicate must not crash
			// the field. Treat thrown predicates as "not satisfied".
			return false
		}
	}

	/*********************************************************
	 * Show / hide toggle
	 *
	 * @description
	 * issue #443 — the toggle was a bare <div @mousedown>: mouse-only, no
	 * accessible name, no tabindex (OrigamIcon never sets one either, so
	 * nothing inside it was reachable). Now a real <button type="button">;
	 * the trigger stays `@mousedown` (`.prevent` added to stop the native
	 * button from shifting focus off the input on click — the div never
	 * could) so mouse timing is unchanged. `@keydown` is a MANUAL
	 * Enter/Space handler, not `@click` — the button's native keyboard
	 * activation synthesizes a `click` DOM event nothing listens for, so
	 * there is no double-fire risk between the two paths.
	 ********************************************************/
	const show = ref(false)
	const currentIcon = computed(() => {
		return show.value ? props.offIcon : props.onIcon
	})
	const currentType = computed(() => {
		return show.value ? TEXT_FIELD_TYPE.TEXT : TEXT_FIELD_TYPE.PASSWORD
	})
	const toggleLabel = computed(() => t(show.value ? 'origam.password_field.hide' : 'origam.password_field.show'))
	const handleToggleShow = () => {
		show.value = !show.value
	}
	const handleToggleKeydown = (e: KeyboardEvent) => {
		if (e.key !== KEYBOARD_VALUES.ENTER && e.key !== KEYBOARD_VALUES.EMPTY) return

		e.preventDefault()
		handleToggleShow()
	}

	/*********************************************************
	 * Validation
	 *
	 * Auto-injects one rule per enabled requirement so `<origam-input>`'s
	 * validation pipeline picks them up. Keeps user-supplied `rules`
	 * intact and prepends the requirement rules so user errors win
	 * the priority race.
	 ********************************************************/
	const enrichedRules = computed(() => {
		const base = Array.isArray(props.rules) ? [...props.rules] : []

		/*********************************************************
		 * #1334 — the length rule is opt-in: explicit `minLength`, `requirements`
		 * or `strengthBar`. An empty value is left to the caller's `rules` / `required`.
		 ********************************************************/
		const lengthEnforced = props.minLength != null || props.requirements === true || !!props.strengthBar

		Object.keys(infos.value).forEach((key) => {
			if (key === 'minLength' && !lengthEnforced) return

			const info = infos.value[key]

			base.push((value: any) => {
				if (!value || info.reg.test(value)) return true

				if (key === 'minLength' && props.minLengthMessage) return props.minLengthMessage

				return t('origam.validation.must_contains', {value: t(info.messageKey, {count: info.count})})
			})
		})

		return base
	})

	/*********************************************************
	 * Props passed down
	 ********************************************************/
	/*********************************************************
	 * #1110 — computed, not a setup snapshot: attrs set after mount
	 * (aria-invalid…) must reach the <input>.
	 ********************************************************/
	const filteredAttrs = computed(() => filterInputAttrs(attrs))
	const rootAttrs = computed(() => filteredAttrs.value[0])
	const inputAttrs = computed(() => filteredAttrs.value[1])
	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * inputProps
	 *
	 * @description
	 * #421 — `id` is deliberately NOT filtered out: OrigamInput needs it to
	 * build `<id>-messages`, the target of its own `aria-describedby`, and
	 * to feed its default slot's `id` (consumed by OrigamField, then the
	 * real `<input>`). Filtering it forced OrigamInput to invent an id, so
	 * a consumer passing `id` got an `<input>` unreachable by
	 * `getElementById` and a `<label for>` pointing nowhere — same fix as
	 * OrigamTextField (ce365b10).
	 ********************************************************/
	const inputProps = computed(() => {
		/*********************************************************
		 * Border withheld — #726
		 *
		 * @description
		 * Withheld from the INPUT (no notch, its top edge crosses the floating
		 * label) and handed to the FIELD's notched outline instead.
		 ********************************************************/
		return pickPassed(filterPropsOf(OrigamInput, props, ['modelValue', 'class', 'style', 'focused', 'elevation', ...BORDER_PROP_KEYS]), wasPropPassed, OrigamInput)
	})
	const fieldProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamField, props, ['class', 'id', 'active', 'dirty', 'disabled', 'focused', 'error', 'style']), wasPropPassed, OrigamField)
	})
	const resolvedMenuProps = computed(() => {
		return {
			...props.menuProps,
			activatorProps: {
				...((props.menuProps as any)?.activatorProps || {}),
				'aria-haspopup': 'listbox'
			}
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const passwordFieldStyles = computed(() => {
		return [props.style] as StyleValue
	})
	const passwordFieldClasses = computed(() => {
		return [
			'origam-password-field',
			props.class
		]
	})

	/*********************************************************
	 * Expose
	 ********************************************************/
	const {filterProps} = useProps<IPasswordFieldProps>(props)
	const {id, css, load, isLoaded, unload} = useStyle(passwordFieldStyles)


	defineExpose(forwardRefs({filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	}))
</script>

<style
		lang="scss"
		scoped
>
	@use '../../assets/scss/helpers' as ds;

	.origam-password-field__item-text {
		@at-root :global(#{&}) {
			@include ds.ds-visually-hidden;
		}
	}

	.origam-password-field {
		$this: &;

		input {
			color: inherit;
			opacity: 0;
			flex: 1;
			transition: var(--origam-password-field__input---transition, 0.15s opacity cubic-bezier(0.4, 0, 0.2, 1));
			min-width: 0;

			&:focus,
			&:active {
				outline: none;
			}

			&:invalid {
				box-shadow: none;
			}
		}

		&__toggle-icon {
			@at-root :global(#{&}) {
				cursor: var(--origam-password-field__toggle-icon---cursor, pointer);
				opacity: var(--origam-password-field__toggle-icon---opacity, 1);

				// issue #443 — now a real <button> (was a bare <div>): reset the
				// UA button chrome. `padding-bottom` alone, never the `padding`
				// shorthand, to avoid clobbering any padding set elsewhere.
				border: none;
				background: none;
				padding-bottom: 0;
				font: inherit;
				color: inherit;
			}

			// An SVG icon is 1em tall: keep the line box a font icon has (#2098).
			> .origam-icon {
				min-height: 1lh;
				vertical-align: top;
			}
		}

		&__details {
			@at-root :global(#{&}) {
				padding-inline: var(--origam-password-field__details---padding-inline, 16px);
			}
		}

		&__infos {
			@at-root :global(#{&}) {
				padding-block: var(--origam-password-field__infos---padding, 0px);
				padding-inline: var(--origam-password-field__infos---padding-inline, 10px);
			}
		}

		&__item {
			overflow: var(--origam-password-field__item---overflow, visible);
			padding: var(--origam-password-field__item---padding, 8px);
			position: var(--origam-password-field__item---position, relative);
			text-align: var(--origam-password-field__item---text-align, center);

			#{$this}__icon {
				opacity: var(--origam-password-field__item-icon---opacity, 0.2);
			}

			&--valid {
				#{$this}__icon {
					opacity: var(--origam-password-field__item--valid---icon-opacity, 1);
				}
			}
		}

		&__validate {
			@at-root :global(#{&}) {
				position: var(--origam-password-field__validate---position, absolute);
				top: var(--origam-password-field__validate---top, 0px);
				right: var(--origam-password-field__validate---right, 0px);
				transform: var(--origam-password-field__validate---transform, translate(50%, -50%));
			}
		}

		&__icon {
			@at-root :global(#{&}) {
				font-size: var(--origam-password-field__icon---font-size, 45px);
				font-weight: var(--origam-password-field__icon---font-weight, bold);
			}
		}

		&__inline-footer {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				gap: var(--origam-password-field__requirements---gap, 4px);
				margin-block-start: var(--origam-password-field__strength---margin-block-start, 8px);
				width: 100%;
			}
		}

		&__strength {
			@at-root :global(#{&}) {
				display: grid;
				grid-template-columns: repeat(4, 1fr);
				gap: var(--origam-password-field__strength---gap, 4px);
				margin-block-start: var(--origam-password-field__strength---margin-block-start, 8px);
				width: 100%;
			}
		}

		&__strength-segment {
			@at-root :global(#{&}) {
				height: var(--origam-password-field__strength---height, 4px);
				border-radius: var(--origam-password-field__strength---border-radius, 9999px);
				background-color: var(--origam-password-field__strength---bg-empty, #fafafa);
				transition: background-color 0.18s ease-out;
			}

			&--empty  { background-color: var(--origam-password-field__strength---bg-empty,  #fafafa); }
			&--weak   { background-color: var(--origam-password-field__strength---bg-weak,   #ef4444); }
			&--fair   { background-color: var(--origam-password-field__strength---bg-fair,   #fb8c00); }
			&--good   { background-color: var(--origam-password-field__strength---bg-good,   #2196f3); }
			&--strong { background-color: var(--origam-password-field__strength---bg-strong, #4caf50); }
		}

		&__requirements {
			@at-root :global(#{&}) {
				margin: 0;
				padding: 0;
				font-size: var(--origam-password-field__requirements---font-size, 0.75rem);
				margin-block-start: var(--origam-password-field__requirements---margin-block-start, 8px);
			}

			&--list {
				list-style: none;
				display: flex;
				flex-direction: column;
				gap: var(--origam-password-field__requirements---gap, 4px);
			}

			&--tiles {
				display: flex;
				flex-wrap: wrap;
				gap: var(--origam-password-field__requirements---gap, 4px);
			}
		}

		&__requirement {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				gap: var(--origam-password-field__requirements---gap, 4px);
				color: var(--origam-password-field__requirements---color-pending, #525252);
				transition: color 0.18s ease-out;
			}

			&--satisfied {
				color: var(--origam-password-field__requirements---color-satisfied, #4caf50);
			}
		}

		&__requirement-icon {
			font-size: var(--origam-password-field__requirements---icon-size, 0.875rem);
			flex-shrink: 0;
		}

		&__requirement-label {
			@at-root :global(#{&}) {
				line-height: 1.2;
			}
		}

		:deep(.origam-field) {
			&.origam-field--no-label,
			&.origam-field--active {
				input {
					opacity: 1;
				}
			}

			input {
				border: none;
				background: transparent;
			}
		}
	}
</style>

