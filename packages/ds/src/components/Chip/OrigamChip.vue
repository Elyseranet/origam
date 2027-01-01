<template>
	<component
			:is="rootTag"
			:id="id"
			v-ripple="rippleProps"
			v-contrast
			:class="chipClasses"
			:disabled="disabled"
			:draggable="draggable"
			:href="link.href.value"
			:style="chipStyles"
			:tabindex="isClickable ? 0 : undefined"
			:type="typeAttr"
			@click="handleClick"
			@keydown="handleKeydown"
	>
    <span
		    v-if="isClickable"
		    key="overlay"
		    class="origam-chip__overlay"
    />
		<span
				key="underlay"
				class="origam-chip__underlay"
		/>

		<template v-if="hasFilter">
			<origam-expand-x key="filter">
				<span
						v-show="isSelected"
						class="origam-chip__filter"
				>
					<slot
							name="filter"
							v-bind="{filterIcon}"
					>
						<origam-icon :icon="filterIcon"/>
					</slot>
				</span>
			</origam-expand-x>
		</template>

		<span
				v-if="hasPrepend"
				key="prepend"
				class="origam-chip__prepend"
				v-bind="prependCommandAttrs"
				@click="handleClickPrepend"
				@keydown="handleKeydownPrepend"
		>
			<slot name="prepend">
				<origam-avatar
						v-if="prependAvatar"
						key="prepend-avatar"
						:density="density"
						:image="prependAvatar"
				/>
				<origam-icon
						v-if="prependIcon"
						key="prepend-icon"
						:density="density"
						:icon="prependIcon"
				/>
			</slot>
		</span>

		<span
				class="origam-chip__content"
				data-no-activator=""
		>
			<slot
					name="default"
					v-bind="contentProps"
			>
				{{ text }}
			</slot>
		</span>

		<span
				v-if="hasAppend"
				key="append"
				class="origam-chip__append"
				v-bind="appendCommandAttrs"
				@click="handleClickAppend"
				@keydown="handleKeydownAppend"
		>
			<slot name="append">
				<origam-avatar
						v-if="appendAvatar"
						key="append-avatar"
						:density="density"
						:image="appendAvatar"
				/>
				<origam-icon
						v-if="appendIcon"
						key="append-icon"
						:density="density"
						:icon="appendIcon"
				/>
			</slot>
		</span>

		<origam-btn
				v-if="hasClose"
				key="close"
				:aria-label="t(closeLabel)"
				class="origam-chip__close"
				variant="text"
				:icon="true"
				rounded="var(--origam-btn---border-radius-icon, 50%)"
				size="x-small"
				density="compact"
				:style="{'--origam-btn---min-width': '0'}"
				@click.stop="handleClickClose"
		>
			<slot
					name="close"
					v-bind="{closeIcon}"
			>
				<origam-icon
						v-if="closeIcon"
						key="close-icon"
						:density="density"
						:icon="closeIcon"
						aria-hidden="true"
						size="x-small"
				/>
			</slot>
		</origam-btn>

	</component>
</template>

<script
		lang="ts"
		setup
>
	import OrigamAvatar from '../Avatar/OrigamAvatar.vue'
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamExpandX from '../Transition/OrigamExpandX.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'

	import { useAccessibleCommand } from '../../composables/Commons/accessibleCommand.composable'
	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useGroupItem } from '../../composables/Commons/groupItem.composable'
	import { useLink } from '../../composables/Commons/link.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import { useVariant } from '../../composables/Commons/variant.composable'
	import { useVariantPreset } from '../../composables/Commons/variantPreset.composable'

	import { ORIGAM_CHIP_GROUP_KEY } from '../../consts/Chip/chip-group.const'
	import { CHIP_CHECK_ICON, CHIP_CLOSE_CIRCLE_OUTLINE_ICON } from '../../consts/Chip/chip.const'

	import vContrast from '../../directives/Contrast/contrast.directive'
	import vRipple from '../../directives/Ripple/ripple.directive'

	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { SIZES } from '../../enums/Commons/size.enum'

	import type { IChipProps, IChipEmits, IChipSlots } from '../../interfaces/Chip/chip.interface'

	import { computed, StyleValue, toRef, useAttrs, useSlots } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, defaults propagation, group item and link
	 * bindings for the chip.
	 ********************************************************/

	const props = withDefaults(defineProps<IChipProps>(), {
		tag: 'span',
		closeIcon: CHIP_CLOSE_CIRCLE_OUTLINE_ICON,
		filterIcon: CHIP_CHECK_ICON,
		closeLabel: 'origam.close',
		modelValue: true,
		// Default size — without this `withDefaults` value, `useSize`
		// emits no `--size-*` class on the chip root, and the size
		// variants (which alone declare padding / font-size) never
		// apply. Result pre-fix: chip rendered at body's 16px font and
		// 0 padding, collapsing to ~18px tall. Mirrors `OrigamBtn`'s
		// own `size: SIZES.DEFAULT` default.
		size: SIZES.DEFAULT
	})

	const emits = defineEmits<IChipEmits>()

	defineSlots<IChipSlots>()

	const {filterProps} = useProps<IChipProps>(props)

	const {t} = useLocale()

	const attrs = useAttrs()
	const slots = useSlots()

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {densityClasses} = useDensity(props)

	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	/*********************************************************
	 * active — decorative state-effect toggle (IActiveProps)
	 *
	 * @description
	 * `active` here is the DECORATIVE state-effect toggle from
	 * `IActiveProps` (forced highlight / color-bgColor-border-rounded-
	 * elevation override via an `IActiveState` config) — unrelated to
	 * `closeChip` below, which reads `modelValue` (source override) under
	 * the SAME `state: 'active'` label to drive dismiss/close, not this
	 * decorative surface. Named `active` (not `isActive`) so neither
	 * call's destructured names collide.
	 ********************************************************/
	const {isOn: active, config: activeState, classes: activeClasses} = useStateFlag(props, {state: 'active'})
	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, active, hoverState, activeState)
	const {sizeClasses, sizeStyles} = useSize(props)
	const {dimensionStyles} = useDimension(props)
	const {typographyStyles} = useTypography(props, 'chip')
	const {variantClasses} = useVariant(props)
	const {toPresetStyles} = useVariantPreset(props)
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color — porte par useStateEffect, PAS par useBothColor.
	 *
	 * @description
	 * useStateEffect etait deja appele juste au-dessus, mais on ne lui
	 * prenait que border / rounded / elevation / padding / margin : son
	 * canal COULEUR etait jete, et la couleur repassait par useBothColor,
	 * qui est statique. Consequence : les surcharges de couleur declarees
	 * dans la config d'etat (hover / active) ne peignaient jamais — le
	 * chip lisait props.color et props.bgColor bruts quoi qu'il arrive.
	 *
	 * @description
	 * On consomme desormais colorClasses / colorStyles du meme
	 * useStateEffect que les autres axes. Un seul canal, coherent avec
	 * border / rounded / elevation qui, eux, respectaient deja l'etat.
	 ********************************************************/

	/*********************************************************
	 * Value
	 ********************************************************/

	const { unset: closeChip } = useStateFlag(props, {state: 'active', source: 'modelValue'})
	const group = useGroupItem(props, ORIGAM_CHIP_GROUP_KEY, false)
	const link = useLink(props, attrs)

	/*********************************************************
	 * Icon
	 ********************************************************/

	const {
		onClickPrepend: handleClickPrepend,
		onClickAppend: handleClickAppend,
		onKeydownPrepend: handleKeydownPrepend,
		onKeydownAppend: handleKeydownAppend,
		isPrependClickable,
		isAppendClickable,
		hasPrepend,
		hasAppend
	} = useAdjacent(props, toRef(props, 'prependIcon'), toRef(props, 'appendIcon'))

	/*********************************************************
	 * isPrependZoneFocusable / isAppendZoneFocusable
	 *
	 * @description
	 * issue #443 — root renders `<component :is="link.tag.value">`, which is
	 * `<a>` whenever `link.isLink` is true regardless of the `link` PROP
	 * (that prop only gates the chip's OWN `isLink` computed below, not the
	 * tag resolution). A <button>/<a> content model forbids any descendant
	 * with a `tabindex` attribute specified, so the prepend/append zone can
	 * only become its own tab stop when the root is NOT actually an <a>.
	 ********************************************************/
	const isPrependZoneFocusable = computed(() => isPrependClickable.value && !link.isLink.value)
	const isAppendZoneFocusable = computed(() => isAppendClickable.value && !link.isLink.value)

	/*********************************************************
	 * prependCommandAttrs / appendCommandAttrs — #747
	 *
	 * @description
	 * Built locally rather than taken from `useAdjacent`, because the gate
	 * is `isXxxZoneFocusable` (link-aware) and not raw clickability. The
	 * hook's own pair is never read here, so its lazy warning never fires
	 * twice for the same zone.
	 ********************************************************/
	const prependCommandAttrs = useAccessibleCommand({
		component: 'OrigamChip',
		zone: 'prepend',
		prop: 'prependAriaLabel',
		active: isPrependZoneFocusable,
		label: () => props.prependAriaLabel
	})
	const appendCommandAttrs = useAccessibleCommand({
		component: 'OrigamChip',
		zone: 'append',
		prop: 'appendAriaLabel',
		active: isAppendZoneFocusable,
		label: () => props.appendAriaLabel
	})

	/*********************************************************
	 * rootTag / typeAttr — issue #530 (a11y sweep)
	 *
	 * @description
	 * The root used to render whatever `useLink` resolved — `<a>` when
	 * linked, `<span>` (the `tag` default) otherwise — even when the chip
	 * was clickable. A clickable, non-link `<span>` carries no implicit
	 * role at all: nothing is announced to assistive tech beyond a bare
	 * tab stop, and any `type="button"` attribute a consumer forwarded
	 * (expecting button semantics) landed on the `<span>` as an INVALID
	 * attribute (axe: `aria-allowed-attr`, `type` is not allowed outside
	 * `<button>`/`<input>`/…).
	 *
	 * Root cause fix, not an attribute strip: when the chip is purely
	 * clickable — not a link, no close button, no focusable prepend/append
	 * zone — swap the DEFAULT `span` for a real `<button>`. `<button>` is
	 * *phrasing content that forbids interactive descendants* (no nested
	 * `<a>`/`<button>`/`tabindex` element), so the swap only happens when
	 * none of those descendants can exist: `hasClose` renders an
	 * `<origam-btn>` (a real `<button>`) inside, and a focusable
	 * prepend/append zone renders `tabindex="0"` — both would make a
	 * `<button>` root invalid content. An explicit non-default `tag` (e.g.
	 * a chip deliberately rendered as `li`) is left untouched — the
	 * upgrade only applies to the unstyled `span` default, never overrides
	 * a consumer's own semantic choice.
	 *
	 * @description
	 * `typeAttr` is hardcoded, not read off a prop — mirrors `OrigamBtn`'s
	 * own `typeAttr`: without it, a chip-as-button inside a `<form>` would
	 * default to `type="submit"` and submit the form on click.
	 ********************************************************/
	const isButtonSafe = computed(() => {
		return props.tag === 'span' &&
			isClickable.value &&
			!link.isLink.value &&
			!hasClose.value &&
			!isPrependZoneFocusable.value &&
			!isAppendZoneFocusable.value
	})
	const rootTag = computed(() => (isButtonSafe.value ? 'button' : link.tag.value))
	const typeAttr = computed(() => (rootTag.value === 'button' ? 'button' : undefined))

	const isLink = computed(() => {
		return props.link && link.isLink.value
	})
	// `props.link &&` used to gate the whole expression, which short-circuited
	// the `!!group` disjunct into dead code: a chip inside an
	// `<origam-chip-group>` was inert unless it ALSO carried `link`, so the
	// group never emitted `update:modelValue`. Same shape as the repaired
	// `OrigamListItem.isClickable` — a chip is clickable when it belongs to a
	// group, when it opts in via `link`, or when `useLink` detects an `href` /
	// `to` / a bound `click` listener.
	const isClickable = computed(() => {
		return !props.disabled && (!!group || props.link || link.isClickable.value)
	})
	const rippleProps = computed(() => {
		return isClickable.value && props.ripple
	})
	const isSelected = computed(() => {
		return !group || group.isSelected.value
	})

	const contentProps = computed(() => {
		return {
			isSelected: group?.isSelected.value,
			selectedClass: group?.selectedClass.value,
			select: group?.select,
			toggle: group?.toggle,
			value: group?.value.value,
			disabled: props.disabled
		}
	})

	const onClick = (e: MouseEvent) => {
		emits('click', e)

		if (!isClickable.value) return

		link.navigate?.(e)
		group?.toggle()
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClickClose = (e: MouseEvent) => {
		e.preventDefault()
		e.stopPropagation()

		closeChip()

		emits('click:close', e)
	}
	const handleClick = (e: MouseEvent) => {
		onClick(e)
	}
	/*********************************************************
	 * handleKeydown (#439)
	 *
	 * @description
	 * `@keydown="isClickable && !isLink && handleKeydown"` used to compile
	 * to `$event => (cond && _ctx.handleKeydown)` — Vue's inline-statement
	 * form for anything more complex than a bare member expression. The
	 * expression EVALUATES `handleKeydown` (a function reference) and
	 * stops there; it never CALLS it.
	 * @description
	 * Root cause fixed at the binding (`@keydown="handleKeydown"`, the one
	 * form Vue auto-invokes with `$event`) — the guard moves in here,
	 * where wrapping it in `&&`/`?:` again can't silently undo the fix
	 * (see issue #439 / #397).
	 *
	 * @description
	 * #530 — also bails when `rootTag` resolved to a real `<button>`: it
	 * already activates on Enter/Space natively and fires its own `click`
	 * event, so re-firing `onClick` here would double-invoke every handler
	 * downstream. Verified empirically against a real browser (Chromium):
	 * pressing Enter then Space on the button-tagged "Events - click" chip
	 * produced exactly one `click` per key, not two.
	 ********************************************************/
	const handleKeydown = (e: KeyboardEvent) => {
		if (!isClickable.value || isLink.value || rootTag.value === 'button') return

		if (e.key === KEYBOARD_VALUES.ENTER || e.key === ' ') {
			e.preventDefault()
			onClick(e as any as MouseEvent)
		}
	}

	/*********************************************************
	 * Slots
	 *
	 * @description
	 * Computed flags for conditional close / filter rendering.
	 ********************************************************/

	const hasClose = computed(() => {
		return slots.close || props.closable
	})
	const hasFilter = computed(() => {
		return (slots.filter || props.filter) && group
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes size, rounded, border, spacing and color styles.
	 ********************************************************/

	const chipStyles = computed(() => {
		const paint = [borderStyles.value, colorStyles.value, typographyStyles.value]

		return [
			sizeStyles.value,
			dimensionStyles.value,
			roundedStyles.value,
			paddingStyles.value,
			marginStyles.value,
			...(props.variant ? toPresetStyles(paint) : paint),
			props.style
		] as StyleValue
	})
	const chipClasses = computed(() => {
		return [
			'origam-chip',
			// `OrigamChipGroup` declares `selectedClass: 'origam-chip--selected'`
			// and the chip exposed it to the default slot only, so a chip that
			// WAS selected carried no class on its root and stayed visually
			// indistinguishable. Same position as `OrigamBtn`, `OrigamItem`,
			// `OrigamTab` and `OrigamWindowItem`.
			group?.selectedClass.value,
			{
				'origam-chip--disabled': props.disabled,
				'origam-chip--label': props.label,
				'origam-chip--link': isClickable.value,
				'origam-chip--filter': hasFilter.value,
				'origam-chip--pill': props.pill
			},
			variantClasses.value,
			colorClasses.value,
			borderClasses.value,
			roundedClasses.value,
			densityClasses.value,
			elevationClasses.value,
			sizeClasses.value,
			paddingClasses.value,
			marginClasses.value,
			activeClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(chipStyles, () => props.id)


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

<style
		lang="scss"
		scoped
>
	.origam-chip {
		$this: &;

		@at-root :global(#{&}) {
			align-items: center;
			display: inline-flex;
			// Every `&--size-*` height below is a CONTENT-box measurement (chip
			// only ever rendered as `<span>`/`<a>`, both `content-box` under the
			// UA stylesheet, when those were authored). #530 made a purely
			// clickable chip render as a real `<button>` — and `button` is
			// `box-sizing: border-box` by default in the UA stylesheet, which
			// would silently shrink every bordered/outlined chip by its own
			// border-width (measured: 26px → 24px with `border: true` + `thin`).
			// Pinning `content-box` here keeps the token math identical no
			// matter which tag ends up on the root.
			box-sizing: content-box;
			// #1101 — `font-family` / `letter-spacing` : lus par le var GENERIQUE
			// que `useTypography` emet en inline quand la prop est posee. Le
			// generique n'est volontairement declare dans AUCUNE feuille (meme
			// regle que `---font-size`) : un token statique porteur de ce nom
			// gagnerait toujours et figerait la valeur heritee du contexte. Sans
			// prop, le repli `inherit` laisse le chip heriter, comme avant.
			// #1116 — what the `variant` preset paints (`useVariantPreset`). `initial`: a nested chip must not inherit its parent's.
			--origam-chip---preset-background-color: initial;
			--origam-chip---preset-color: initial;
			--origam-chip---preset-border-width: initial;
			--origam-chip---preset-border-style: initial;
			--origam-chip---preset-border-color: initial;
			--origam-chip---preset-font-family: initial;
			--origam-chip---preset-font-size: initial;
			--origam-chip---preset-font-weight: initial;
			--origam-chip---preset-letter-spacing: initial;
			--origam-chip---preset-text-transform: initial;
			font-family: var(--origam-chip---preset-font-family, var(--origam-chip---font-family, inherit));
			font-weight: var(--origam-chip---preset-font-weight, var(--origam-chip---font-weight, 400));
			letter-spacing: var(--origam-chip---preset-letter-spacing, var(--origam-chip---letter-spacing, inherit));
			text-transform: var(--origam-chip---preset-text-transform, var(--origam-chip---text-transform, inherit));
			max-width: 100%;
			min-width: 0;
			overflow: hidden;
			position: relative;
			text-decoration: none;
			white-space: nowrap;
			vertical-align: middle;
			border-color: var(--origam-chip---preset-border-color, var(--origam-chip---border-color, currentColor));
			border-style: var(--origam-chip---preset-border-style, var(--origam-chip---border-style, solid));
			border-width: var(--origam-chip---preset-border-width, var(--origam-chip---border-width, 0px));
			border-radius: var(--origam-chip---border-radius, 9999px);

			background-color: var(--origam-chip---preset-background-color, var(--origam-chip---background-color));
			color: var(--origam-chip---preset-color, var(--origam-chip---color));
			backdrop-filter: var(--origam-chip---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-chip---backdrop-filter, none);
		}

		&__content {
			@at-root :global(#{&}) {
				align-items: center;
				display: inline-flex;
				overflow: hidden;
			}
		}

		&__filter,
		&__prepend,
		&__append,
		&__close {
			align-items: center;
			display: inline-flex;
		}

		// #957 — `__close` owned both of its margin channels since forever;
		// `__prepend` / `__append` owned NEITHER, so a chip with an icon
		// rendered it glued to its label (measured: 0px, `margin-inline-end:
		// 0px`, `gap: normal`, on all 8 identities) and no theme could fix it
		// — the channel had never been opened. Default 6px is not a new design
		// value: it is `--origam-chip__close---margin-inline-start`'s, i.e.
		// the component's own precedent for "gutter between an affix and the
		// label".
		//
		// ⛔ The gutter is CONDITIONAL on the label being non-empty, and that
		// is the whole difficulty. `__content` has NO `v-if`: an icon-only
		// chip (`<origam-chip prepend-icon="…"/>`, no text, no default slot)
		// still renders `<div class="origam-chip__content">` holding the
		// empty text node Vue emits for `{{ text }}`. An unconditional margin
		// would therefore hang a 6px PHANTOM gutter off the trailing edge of
		// every icon-only chip, in 217 places. Measured in Chromium, which is
		// what makes `:empty` the right discriminator here:
		//
		//   content = "text"                  → :empty false → gutter 6px
		//   content = <div></div>             → :empty true  → gutter 0px
		//   content = empty text node (Vue!)  → :empty true  → gutter 0px
		//   content = " " (one space)         → :empty false → gutter 6px
		//
		// `__prepend` needs `:has(+ …)` because the element it depends on is
		// its FOLLOWING sibling; `__append` reads its PRECEDING sibling, so a
		// plain `+` combinator suffices. Both keep the declaration on the
		// element the token NAMES, so `--origam-chip__prepend---*` stays
		// readable as "the prepend zone's own margin". Where `:has()` is
		// unsupported the prepend gutter is simply absent — today's rendering,
		// not a regression.
		&__prepend:has(+ #{$this}__content:not(:empty)) {
			margin-inline-end: var(--origam-chip__prepend---margin-inline-end, 6px);
		}

		&__content:not(:empty) + &__append {
			margin-inline-start: var(--origam-chip__append---margin-inline-start, 6px);
		}

		&__close {
			cursor: var(--origam-chip__close---cursor, pointer);
			flex: var(--origam-chip__close---flex, 0 1 auto);
			font-size: var(--origam-chip__close---font-size, 18px);
			max-height: var(--origam-chip__close---max-height, 18px);
			max-width: var(--origam-chip__close---max-width, 18px);
			user-select: var(--origam-chip__close---user-select, none);
			margin-inline-start: var(--origam-chip__close---margin-inline-start, 6px);
			margin-inline-end: var(--origam-chip__close---margin-inline-end, -4px);

			.origam-icon {
				font-size: inherit;
			}
		}

		&__filter {
			@at-root :global(#{&}) {
				transition:
					var(--origam-chip__filter---transition-property, transform, opacity)
					var(--origam-chip__filter---transition-duration, 0.15s)
					var(--origam-chip__filter---transition-timing-function, cubic-bezier(0.4, 0, 0.2, 1));
			}
		}

		&__overlay {
			@at-root :global(#{&}) {
				position: var(--origam-chip__overlay---position, absolute);
				top: var(--origam-chip__overlay---position-top, 0);
				left: var(--origam-chip__overlay---position-left, 0);
				width: var(--origam-chip__overlay---width, 100%);
				height: var(--origam-chip__overlay---height, 100%);
				background-color: var(--origam-chip__overlay---background-color, currentColor);
				border-radius: var(--origam-chip__overlay---border-radius, inherit);
				pointer-events: var(--origam-chip__overlay---pointer-events, none);
				opacity: var(--origam-chip__overlay---opacity, var(--origam-chip---overlay-opacity, 0));
				transition:
					var(--origam-chip__overlay---transition-property, opacity)
					var(--origam-chip__overlay---transition-duration, var(--origam-chip---transition-duration, 0.2s))
					var(--origam-chip__overlay---transition-timing-function, var(--origam-chip---transition-easing, ease-in-out));
			}
		}

		&--disabled {
			opacity: var(--origam-chip---opacity-disabled, 0.3);
			pointer-events: none;
			user-select: none;
		}

		&--label {
			border-radius: var(--origam-chip---border-radius-label, 4px);
		}

		// C7 — `origam-chip--pill` was emitted by the template and targeted by
		// NO rule anywhere in the DS: the prop was inert. The base class is
		// already fully round, so "pill makes the chip round" (what the doc
		// claimed) describes the DEFAULT, not this prop. What `pill` does own
		// is the explicit opt-IN, the twin of `--label`'s opt-out: it restores
		// the full radius over anything that squared it — `label`, or a
		// `rounded` utility class (weaker cascade, but a theme can raise it).
		// Declared AFTER `--label` on purpose: both selectors carry the same
		// specificity, so source order is what decides `pill label`.
		&--pill {
			border-radius: var(--origam-chip---border-radius, 9999px);
		}

		&--selected {
			background-color: var(--origam-chip--selected---background-color);
			color: var(--origam-chip--selected---color);
		}

		/*
		 * ⛔ #595 — `--origam-chip---font-size` est lu par les cinq paliers et
		 * DOIT rester non declare. C est le premier maillon d une chaine de
		 * replis dont le second est par-palier : le declarer a `:root` figerait
		 * la meme taille de police pour `x-small` comme pour `x-large` et
		 * rendrait `--origam-chip---font-size-{xs..xl}` inatteignables — la
		 * prop `size` perdrait son canal typographique. Meme piege que la
		 * cascade de replis de Card (#593).
		 *
		 * Les cinq `---height-{xs..xl}`, eux, sont un niveau unique : ils
		 * viennent d etre declares a leur valeur livree (20/24/32/38/44px).
		 */
		&--size-x-small {
			font-size: var(--origam-chip---preset-font-size, var(--origam-chip---font-size, var(--origam-chip---font-size-xs, 0.625rem)));
			line-height: 1;
			height: calc(var(--origam-chip---height-xs, 20px) + var(--origam-chip---density, 0px));
			padding: 0 var(--origam-chip---padding-xs, 8px);
		}

		&--size-small {
			font-size: var(--origam-chip---preset-font-size, var(--origam-chip---font-size, var(--origam-chip---font-size-sm, 0.75rem)));
			line-height: 1;
			height: calc(var(--origam-chip---height-sm, 24px) + var(--origam-chip---density, 0px));
			padding: 0 var(--origam-chip---padding-sm, 10px);
		}

		&--size-default {
			font-size: var(--origam-chip---preset-font-size, var(--origam-chip---font-size, var(--origam-chip---font-size-md, 0.875rem)));
			line-height: 1;
			height: calc(var(--origam-chip---height-md, 32px) + var(--origam-chip---density, 0px));
			padding: 0 var(--origam-chip---padding-md, 12px);
		}

		&--size-large {
			font-size: var(--origam-chip---preset-font-size, var(--origam-chip---font-size, var(--origam-chip---font-size-lg, 1rem)));
			line-height: 1;
			height: calc(var(--origam-chip---height-lg, 38px) + var(--origam-chip---density, 0px));
			padding: 0 var(--origam-chip---padding-lg, 14px);
		}

		&--size-x-large {
			font-size: var(--origam-chip---preset-font-size, var(--origam-chip---font-size, var(--origam-chip---font-size-xl, 1.125rem)));
			line-height: 1;
			height: calc(var(--origam-chip---height-xl, 44px) + var(--origam-chip---density, 0px));
			padding: 0 var(--origam-chip---padding-xl, 17px);
		}

		/*
		 * ⛔ #595 — QUATORZE tokens `--origam-chip--*` que les feuilles declarent
		 * et que ce SCSS ne lit PAS. Ils restent en baseline
		 * `token-var-channels-dormant.json`, voici pourquoi :
		 *
		 *   · les douze `--{success,warning,danger,info}---{background-color,
		 *     color,border-color}` et les deux `--outlined---{background-color,
		 *     border-color}` supposent des regles `&--danger` / `&--outlined`
		 *     que le composant n a pas et ne doit pas avoir : l intention est
		 *     peinte par `useColorEffect` (style INLINE) et par les classes
		 *     utilitaires `.origam--bg-*`. Une regle de variante au selecteur
		 *     perdrait de toute facon contre l inline, ou — pire, avec un
		 *     `!important` — empecherait la prop de peindre : c est exactement
		 *     l incident qui a produit l ADR-005 et le garde `no-variant-css`.
		 *     La classe emise reste un point d accroche CONSOMMATEUR ;
		 *   · `---density` est desormais LU par les cinq `height` (#1105), comme
		 *     `--origam-btn---density` : `calc(height-palier + density)`.
		 */
		&--density-comfortable {
			--origam-chip---density: 8px;
		}

		&--density-default {
			--origam-chip---density: 0px;
		}

		&--density-compact {
			--origam-chip---density: -8px;
		}

		&:hover {
			> #{$this}__overlay {
				--origam-chip__overlay---opacity: var(--origam-chip---overlay-opacity-hover, 0.24);
			}
		}

		&:focus-visible,
		&:focus {
			> #{$this}__overlay {
				--origam-chip__overlay---opacity: var(--origam-chip---overlay-opacity-focus, 0.12);
			}
		}

		&--active,
		&[aria-haspopup=menu][aria-expanded=true] {
			> #{$this}__overlay {
				--origam-chip__overlay---opacity: var(--origam-chip---overlay-opacity-active, 0.12);
			}

			&:hover {
				> #{$this}__overlay {
					--origam-chip__overlay---opacity: var(--origam-chip---overlay-opacity-hover, 0.04);
				}
			}

			&:focus-visible,
			&:focus {
				> #{$this}__overlay {
					--origam-chip__overlay---opacity: var(--origam-chip---overlay-opacity-focus, 0.12);
				}
			}
		}

		&__underlay {
			@at-root :global(#{&}) {
				position: var(--origam-chip__underlay---position, absolute);
			}
		}

		&--rounded {
			--origam-chip---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-x-small {
			--origam-chip---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-chip---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-chip---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-chip---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-chip---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-chip---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-chip---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-chip---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-chip---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-chip---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		&--border {
			border-width: var(--origam-chip---border-width-outlined, thin);
		}

		&--link {
			cursor: pointer;
		}

		&--link,
		&--filter {
			user-select: none;
		}
	}
</style>
