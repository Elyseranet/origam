<template>
	<component
			:is="tag"
			:id="id"
			:class="avatarClasses"
			@click="handleClick()"
			@mouseenter="handleMouseenter"
			@mouseleave="handleMouseleave"
	>
		<span class="origam-avatar__wrapper">
			<slot name="default">
				<template v-if="hasImage">
					<span class="origam-avatar__image">
						<slot name="avatar">
							<origam-img
									key="image"
									cover
									eager
									tag="span"
									v-bind="imageProps"
							/>
						</slot>
					</span>
				</template>

				<template v-else-if="hasIcon">
					<span class="origam-avatar__icon">
						<slot name="icon">
							<origam-icon
									key="icon"
									:icon="icon"
							/>
						</slot>
					</span>
				</template>

				<template v-else-if="hasText">
					<span class="origam-avatar__text">
						<slot name="text">
							<span>{{ text }}</span>
						</slot>
					</span>
				</template>
			</slot>
		</span>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import OrigamIcon from '../Icon/OrigamIcon.vue'

	import { useDensity } from '../../composables/Commons/density.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import type { IAvatarProps, IAvatarEmits, IAvatarSlots } from '../../interfaces/Avatar/avatar.interface'
	import type { ISrcObject } from '../../interfaces/Img/img.interface'

	import { isEmpty } from '../../utils/Commons/commons.util'
	import { isIntent, tokenStylesForIntent } from '../../utils/Commons/color.util'

	import type { ComputedRef, StyleValue } from 'vue'
	import { computed, useSlots, defineAsyncComponent } from 'vue'

	const OrigamImg = defineAsyncComponent(() => import('../Img/OrigamImg.vue'))

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props resolution with defaults inheritance from parent
	 * groups (e.g. OrigamAvatarGroup via provideDefaults).
	 ********************************************************/
	const props = withDefaults(defineProps<IAvatarProps>(), {tag: 'span', size: 'default'})

	defineEmits<IAvatarEmits>()

	defineSlots<IAvatarSlots>()

	const {filterProps} = useProps<IAvatarProps>(props)

	/*********************************************************
	 * Effect
	 *
	 * @description
	 * Hover, active state and color resolution for the avatar.
	 ********************************************************/
	const {classes: hoverClasses, isOn: isHover, config: hoverState, unset: handleMouseleave, set: handleMouseenter} = useStateFlag(props, {state: 'hover'})
	const {classes: activeClasses, isOn: isActive, config: activeState, toggle: handleClick} = useStateFlag(props, {state: 'active'})
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const { color: effectiveColor, bgColor: effectiveBgColor, colorClasses, colorStyles, borderClasses, borderStyles, roundedClasses, roundedStyles, elevationClasses, elevationStyles, paddingClasses, paddingStyles, marginClasses, marginStyles } = useStateEffect(props, isHover, isActive as unknown as ComputedRef<boolean>, hoverState, activeState)

	/*********************************************************
	 * Contrast — #819
	 *
	 * @description
	 * `useStateEffect` trusts an explicit/legacy `color` (hex, `var(--…)`,
	 * a brand theme default) verbatim, regardless of `bgColor`. That is
	 * correct when the background is itself custom (no audited pairing
	 * exists to fall back on), but wrong the moment `bgColor` resolves to
	 * one of the 7 SATURATED intents (`primary`/`secondary`/`success`/
	 * `warning`/`danger`/`info`/`neutral`): that intent's own bg/fg pair is
	 * already WCAG-AA audited (#789), and Avatar is the one component whose
	 * `bgColor` routinely varies PER INSTANCE (initials generated per user/
	 * team member) while `color` is typically a single theme-wide default —
	 * so a brand theme pinning `color` to one token (e.g. `fgSubtle`, paired
	 * with `bgSubtle`) breaks the instant an instance's `bgColor` swaps to a
	 * full-strength intent it was never paired against. Measured on
	 * `material`/dark and `ecom` light+dark: ratios as low as 1.25:1
	 * (invisible text), see #819.
	 *
	 * @description
	 * `ghost` is EXCLUDED on purpose: its bg role is always `transparent`
	 * (every brand theme, not a per-theme choice) — it carries no themed
	 * FILL the other 7 intents do, so it never exhibited this mismatch
	 * pattern, and its own native `fg` is tuned as a link/icon accent
	 * against an ARBITRARY neutral surface (#789's own separately-audited
	 * "ghost" pairing), not against a background pill. Measured: swapping
	 * it in anyway REGRESSES a currently-passing case (`ecom`/light
	 * `ghost`: fixed literal 5.93:1 → native `fg` 4.43:1, now failing) —
	 * exactly the "12 passing must keep passing" the ticket forbids.
	 *
	 * @description
	 * Only the FOREGROUND channel is touched, and only when `color` is NOT
	 * itself a recognised intent — an explicit two-intent combo (e.g.
	 * `bgColor="secondary" color="primary"`) is a deliberate design choice
	 * `useStateEffect` already resolves correctly and is left alone. When
	 * `color` is unset, `useStateEffect` already falls back to this exact
	 * same token (`bgIntentFg`) internally, so the passing combinations
	 * recompute to the identical value here — verified byte-for-byte equal
	 * across all 7 marketing themes × 2 modes × 8 intents (112 combinations)
	 * except the 3 marque/mode combos #819 reported failing (see the PR
	 * description for the full before/after table).
	 *
	 * @description
	 * #1744 — `tonal` is excluded too: it paints the intent's own `fgSubtle` on
	 * its `bgSubtle`, and the saturated pairing would undo it.
	 ********************************************************/
	const avatarColorStyles = computed<string[]>(() => {
		const bg = effectiveBgColor.value
		const fg = effectiveColor.value

		if (props.tonal || !bg || bg === 'ghost' || !isIntent(bg) || (fg != null && isIntent(fg))) {
			return colorStyles.value
		}

		const intentFg = tokenStylesForIntent(bg, 'default').color

		return [
			...colorStyles.value.filter((decl) => !decl.startsWith('color:')),
			`color: ${intentFg}`
		]
	})

	/*********************************************************
	 * Composables
	 ********************************************************/
	/*********************************************************
	 * Typography
	 ********************************************************/
	const {typographyStyles} = useTypography(props, 'avatar')

	/*********************************************************
	 * Slots
	 *
	 * @description
	 * Slot presence flags and image props builder.
	 ********************************************************/
	const slots = useSlots()

	const hasImage = computed(() => {
		return !isEmpty(props.image) || slots.image
	})
	const hasIcon = computed(() => {
		return !isEmpty(props.icon) || slots.icon
	})
	const hasText = computed(() => {
		return !isEmpty(props.text) || slots.text
	})

	const imageProps = computed(() => {
		const imgSrc: ISrcObject = {
			alt: typeof props.image === 'object' && props.image && 'alt' in props.image ? (props.image as ISrcObject).alt ?? '' : '',
			aspectRatio: 1
		}

		if (typeof props.image === 'string') {
			imgSrc.src = props.image
		} else {
			Object.assign(imgSrc, props.image)
		}

		return imgSrc
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes all spacing, color, size, elevation and
	 * variant classes/styles onto the root element.
	 ********************************************************/
	const {densityClasses} = useDensity(props)
	const {sizeClasses, sizeStyles} = useSize(props, 'origam-avatar', false)

	const avatarStyles = computed(() => {
		return [
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			sizeStyles.value,
			avatarColorStyles.value,
			elevationStyles.value,
			typographyStyles.value,
			props.style
		] as StyleValue
	})
	const avatarClasses = computed(() => {
		return [
			'origam-avatar',
			colorClasses.value,
			densityClasses.value,
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			sizeClasses.value,
			elevationClasses.value,
			hoverClasses.value,
			activeClasses.value,
			props.class
		]
	})

	/*********************************************************
	 * useStyle
	 *
	 * @description
	 * #381 — the `id` returned by useStyle is a GENERATED identifier,
	 * only meant for the scoped stylesheet selector. Without
	 * `() => props.id` here, it shadowed the `id` PROP of the same
	 * name: the template's `:id="id"` on the root rendered the
	 * generated id, never the consumer's.
	 ********************************************************/
	const {id, css, load, isLoaded, unload} = useStyle(avatarStyles, () => props.id)

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface: filterProps, style utilities.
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
	.origam-avatar {
		$this: &;

		// Declared on the ROOT, not only on `__wrapper`. Without it the root
		// inherits the browser default — `inline` for `tag="span"` — and an
		// inline box ignores `width`/`height`, so `size` silently did nothing:
		// the avatar collapsed to its text. It only appeared to work when the
		// parent was a flex container, which blockifies its children (measured:
		// same component, 32x32 under `inline-flex`, 30x30 under `position:
		// relative`, for a requested size of 72).
		//
		// `inline-flex` and not `block`: `tag="span"` exists so an avatar can sit
		// in phrasing content — inside a `<button>`, whose content model rejects
		// block-level elements.
		@at-root :global(#{&}) {
			display: var(--origam-avatar---display, inline-flex);
			vertical-align: var(--origam-avatar---vertical-align, middle);

			line-height: var(--origam-avatar---line-height);
			text-align: var(--origam-avatar---text-align);
			font-size: var(--origam-avatar---font-size);
			font-weight: var(--origam-avatar---font-weight);
			letter-spacing: var(--origam-avatar---letter-spacing);
			text-transform: var(--origam-avatar---text-transform);

			height: calc(var(--origam-avatar---height) - var(--origam-avatar---density));
			width: calc(var(--origam-avatar---width) - var(--origam-avatar---density));

			overflow: var(--origam-avatar---overflow);
			position: var(--origam-avatar---position);

			transition: var(--origam-avatar---transition-property) var(--origam-avatar---transition-duration) var(--origam-avatar---transition-timing-function);

			border-color: var(--origam-avatar---border-color);
			border-style: var(--origam-avatar---border-style);
			border-width: var(--origam-avatar---border-width);
			border-radius: var(--origam-avatar---border-radius);

			background-color: var(--origam-avatar---background-color);
			box-shadow: var(--origam-avatar---box-shadow);
			color: var(--origam-avatar---color);
		}

		// ⛔ #C2 — zero-specificity defaults so a scale-driven utility
		// class (`.origam--p-4` from `padding="4"`, `.origam--m-4` from
		// `margin="4"`) wins the cascade. Without `:where()`, this scoped
		// rule's [data-v-hash] pushes each longhand to (0,2,0), beating
		// the utility's (0,1,0) — the utility sets the `padding`/`margin`
		// SHORTHAND, but specificity is compared per longhand, so these
		// per-edge declarations always won regardless of load order.
		:where(&) {
			padding-block-start: var(--origam-avatar---padding-block-start);
			padding-block-end: var(--origam-avatar---padding-block-end);
			padding-inline-start: var(--origam-avatar---padding-inline-start);
			padding-inline-end: var(--origam-avatar---padding-inline-end);
			margin-block-start: var(--origam-avatar---margin-block-start);
			margin-block-end: var(--origam-avatar---margin-block-end);
			margin-inline-start: var(--origam-avatar---margin-inline-start);
			margin-inline-end: var(--origam-avatar---margin-inline-end);
		}

		&__wrapper {
			@at-root :global(#{&}) {
				flex: var(--origam-avatar__wrapper---flex);
				align-items: var(--origam-avatar__wrapper---align-items);
				display: var(--origam-avatar__wrapper---display);
				justify-content: var(--origam-avatar__wrapper---justify-content);
				vertical-align: var(--origam-avatar__wrapper---vertical-align);
				width: var(--origam-avatar__wrapper---width);
				height: var(--origam-avatar__wrapper---height);
				padding-block-start: var(--origam-avatar__wrapper---padding-block-start);
				padding-block-end: var(--origam-avatar__wrapper---padding-block-end);
				padding-inline-start: var(--origam-avatar__wrapper---padding-inline-start);
				padding-inline-end: var(--origam-avatar__wrapper---padding-inline-end);
				margin-block-start: var(--origam-avatar__wrapper---margin-block-start);
				margin-block-end: var(--origam-avatar__wrapper---margin-block-end);
				margin-inline-start: var(--origam-avatar__wrapper---margin-inline-start);
				margin-inline-end: var(--origam-avatar__wrapper---margin-inline-end);
			}
		}

		&__icon,
		&__text {
			display: block;
		}

		&__image {
			@at-root :global(#{&}) {
				display: block;
				width: var(--origam-avatar__image---width);
				height: var(--origam-avatar__image---height);
				// OrigamImg paints its <img> with `z-index: -1` (so the
				// optional gradient overlay can sit on top of the picture).
				// Without a contained stacking context here, the negative
				// z-index would push the image BEHIND the Avatar's own
				// background — the user sees only the bg color, not the
				// photo.
				position: relative;
				overflow: hidden;
				border-radius: inherit;
			}

			&:deep(.origam-img) {
				--origam-img---height: 100%;
				--origam-img---width: 100%;
				--origam-img__picture---z-index: auto;
				--origam-img__content---z-index: auto;
			}
		}

		&--elevated {
			--origam-avatar---box-shadow: var(--origam-avatar---box-shadow-elevated, var(--origam-shadow---md));
		}

		&--border {
			--origam-avatar---border-width: thin;
		}

		&--rounded {
			--origam-avatar---border-radius: var(--origam-avatar---border-radius-rounded, var(--origam-radius---sm, 4px));
		}

		&--rounded-x-small {
			--origam-avatar---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-avatar---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-avatar---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-avatar---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-avatar---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-avatar---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-avatar---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-avatar---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-avatar---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-avatar---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		&--density-compact {
			--origam-avatar---density: 8px;
		}

		&--density-default {
			--origam-avatar---density: 0px;
		}

		&--density-comfortable {
			--origam-avatar---density: -8px;
		}

		&--size-x-small {
			--origam-avatar---height: var(--origam-avatar---size-xs, 24px);
			--origam-avatar---width: var(--origam-avatar---size-xs, 24px);
			--origam-avatar---font-size: 1rem;
		}

		&--size-small {
			--origam-avatar---height: var(--origam-avatar---size-sm, 32px);
			--origam-avatar---width: var(--origam-avatar---size-sm, 32px);
			--origam-avatar---font-size: 1.25rem;
		}

		&--size-default {
			--origam-avatar---height: var(--origam-avatar---size-md, 40px);
			--origam-avatar---width: var(--origam-avatar---size-md, 40px);
			--origam-avatar---font-size: 1.5rem;
		}

		&--size-large {
			--origam-avatar---height: 48px;
			--origam-avatar---width: 48px;
			--origam-avatar---font-size: 1.75rem;
		}

		&--size-x-large {
			--origam-avatar---height: 56px;
			--origam-avatar---width: 56px;
			--origam-avatar---font-size: 2rem;
		}

		&--warning {
			--origam-avatar---background-color: var(--origam-avatar--warning---background-color, var(--origam-color__feedback--warning---bg));
			--origam-avatar---color: var(--origam-avatar--warning---color, var(--origam-color__feedback--warning---fg));
		}

		&--success {
			--origam-avatar---background-color: var(--origam-avatar--success---background-color, var(--origam-color__feedback--success---bg));
			--origam-avatar---color: var(--origam-avatar--success---color, var(--origam-color__feedback--success---fg));
		}

		&--info {
			--origam-avatar---background-color: var(--origam-avatar--info---background-color, var(--origam-color__feedback--info---bg));
			--origam-avatar---color: var(--origam-avatar--info---color, var(--origam-color__feedback--info---fg));
		}

		&--error {
			--origam-avatar---background-color: var(--origam-avatar--danger---background-color, var(--origam-avatar--error---background-color, var(--origam-color__feedback--danger---bg)));
			--origam-avatar---color: var(--origam-avatar--danger---color, var(--origam-avatar--error---color, var(--origam-color__feedback--danger---fg)));
		}
	}
</style>

