<template>
	<component
			:is="tag"
			:id="id"
			v-contrast
			:class="barClasses"
	>
		<slot name="default">
			<div class="origam-toolbar__wrapper">
				<div
						v-if="hasPrepend"
						class="origam-toolbar__prepend"
				>
					<slot name="prepend"/>
				</div>
				<div
						v-if="hasTitle"
						:style="typographyStyles"
						class="origam-toolbar__title"
				>
					<slot name="title">
						<origam-title :text="title"/>
					</slot>
				</div>
				<div class="origam-toolbar__content">
					<slot name="content"/>
				</div>
				<div
						v-if="hasAppend"
						class="origam-toolbar__append"
				>
					<slot name="append"/>
				</div>
			</div>
		</slot>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, toRef, useSlots } from 'vue'
	import OrigamTitle from '../Title/OrigamTitle.vue'
	import { useUnsupportedProp } from '../../composables/Commons/unsupportedProp.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { usePosition } from '../../composables/Commons/position.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRtl } from '../../composables/Commons/rtl.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { IToolbarEmits, IToolbarProps, IToolbarSlots } from '../../interfaces/Toolbar/toolbar.interface'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults, filterProps utility, and slot ref.
	 ********************************************************/
	const props = withDefaults(defineProps<IToolbarProps>(), {
		tag: 'header',
		density: DENSITY.DEFAULT,
		modelValue: true
	})

	defineEmits<IToolbarEmits>()

	defineSlots<IToolbarSlots>()

	const {filterProps} = useProps<IToolbarProps>(props)

	const slots = useSlots()

	/*********************************************************
	 * Slot helpers
	 *
	 * @description
	 * Computed flags for conditional prepend / title / append
	 * rendering in the default wrapper slot.
	 ********************************************************/
	const hasPrepend = computed(() => {
		return slots.prepend
	})
	const hasTitle = computed(() => {
		return !!(props.title || slots.title)
	})
	const hasAppend = computed(() => {
		return slots.append
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and styles, plus useStyle for
	 * injected CSS custom property sheet.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {rtlClasses} = useRtl()


	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})

	/*********************************************************
	 * Props declarees sans effet (#550, critere C1)
	 *
	 * @description
	 * ⛔ Exposees dans la story, parfois documentees, et pourtant lues
	 * nulle part. Elles ne sont ni retirees — ca casserait la story et le
	 * type d'un consommateur pour une prop qui ne faisait deja rien — ni
	 * cablees a un comportement invente. Elles avertissent une fois, en
	 * dev, avec la raison exacte. Meme traitement que la famille Chart.
	 ********************************************************/
	useUnsupportedProp(
		'OrigamToolbar',
		'modelValue',
		'the toolbar has no open/closed state to bind — nothing reads this value.',
		() => props.modelValue !== true
	)
	const {isOn: isActive, config: activeState} = useStateFlag(props, {state: 'active'})
	// `colorClasses` / `colorStyles` MUST come from `useStateEffect` so the
	// surface follows `hover` / `active` — e.g. a transparent sticky AppBar
	// that paints a background once `active` engages on scroll. A plain
	// `useBothColor` here would resolve only the RESTING bgColor/color and
	// silently ignore the state overrides (the bug this replaced).
	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, isActive, hoverState, activeState, undefined, {flat: toRef(props, 'flat')})
	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	const {positionStyles, positionClasses} = usePosition(props)

	// fontSize, fontWeight, letterSpacing, lineHeight are read by .origam-title
	// inside __title via --origam-toolbar__title---* vars. Binding typographyStyles
	// on the __title div makes the vars available to the descendant .origam-title.
	const {typographyStyles} = useTypography(props, 'toolbar__title')

	const barStyles = computed(() => {
		return [
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			positionStyles.value,
			dimensionStyles.value,
			elevationStyles.value,
			props.style
		]
	})
	const barClasses = computed(() => {
		return [
			'origam-toolbar',
			{
				'origam-toolbar--collapse': props.collapse,
				'origam-toolbar--flat': props.flat,
				'origam-toolbar--floating': props.floating
			},
			borderClasses.value,
			colorClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			rtlClasses.value,
			positionClasses.value,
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
	const {id, css, load, isLoaded, unload} = useStyle(barStyles, () => props.id)

	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-toolbar---btn-background-color-{hover,active}`: derived
	 * (`color-mix`) from `--btn-bg-base`, set on the instance.
	 * `--origam-layout---position-{left,right}`: written by the layout
	 * (#596).
	 ********************************************************/

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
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
	.origam-toolbar {
		$this: &;

		// ── Top-level declarations FIRST (before any nested rule) ────
		// Modern Sass (and the future CSS spec) hoist nested rules
		// above bare declarations; keeping the order
		// "declarations → nested rules" prevents the `mixed-decls`
		// deprecation warnings that were spamming `npm run story:dev`.

		@at-root :global(#{&}) {
			// #2064 — private channels, filled by OrigamAppBar on its own element
			// from `--origam-app-bar---*`. Reset here so a toolbar nested in an
			// app bar does not inherit them; `initial` makes the fallback apply.
			--_bar-background: initial;
			--_bar-border-color: initial;
			--_bar-box-shadow: initial;
			--_bar-color: initial;
			--_bar-height: initial;
			--_bar-transition-duration: initial;
			--_bar-transition-easing: initial;
			--_bar-z-index: initial;

			max-width: var(--origam-toolbar---max-width);
			width: var(--origam-toolbar---width);
			height: var(--_bar-height, var(--origam-toolbar---height));
			box-sizing: var(--origam-toolbar---box-sizing);

			// Default inline gutter so content (prepend / title / append)
			// never sits flush against the bar's edges — applies to every
			// Toolbar usage (AppBar, standalone, footer, etc.). 16 px matches
			// Material / iOS bar spec; consumer can override per-instance
			// via the public CSS var.
			//
			// The toolbar ALSO respects the layout's reserved-space
			// (`--origam-layout---position-{left,right}`) so when a permanent
			// drawer is present, the toolbar's content area is pushed past
			// the drawer instead of being painted over it. \`calc()\` composes
			// the toolbar's own gutter (16 px) with whatever the layout
			// reserved on each side (defaults to 0 when no layout item is
			// present, so the standalone case still gets the 16 px gutter).
			//
			// ⛔ #596 — `--origam-layout---position-{left,right}` STAY UNDECLARED
			// in the token sheets, deliberately. They are not theme tokens: they
			// are runtime MEASUREMENTS, written as INLINE STYLES on the layout
			// root by `useCreateLayout`'s `layoutStyles` (and on main by
			// `mainStyles`) from `mainRect`, via `LAYOUT_POSITION_VARS` — see
			// `composables/Commons/createLayout.composable.ts`. Descendants
			// inherit them from that element, which is how this toolbar receives
			// them. Declaring them at `:root` would publish a themeable channel
			// that the layout's inline style overrides on every real instance —
			// dead by construction — and `LAYOUT_DEFAULT_OFFSET` already is the
			// `0px` written below. The guard flags them only because it compares
			// names against the SHEETS; `OrigamMain` reads the same four vars and
			// is absent from the baseline solely because it declares its own
			// `0px` block locally. They stay in
			// `baseline/token-var-channels.json` as known false positives.
			padding-inline-start: calc(
				var(--origam-toolbar---padding-inline, 16px) +
				var(--origam-layout---position-left, 0px)
			);
			padding-inline-end: calc(
				var(--origam-toolbar---padding-inline, 16px) +
				var(--origam-layout---position-right, 0px)
			);

			// ── Btn surface / fg base (consumed by nested btn rules below) ─
			// Dedicated CSS vars (NOT the bar's own bg / fg) so the nested
			// btn defaults to a transparent fill on top of the bar's
			// surface, then derives hover / active via color-mix.
			--btn-bg-base: var(--origam-toolbar---btn-background-color, transparent);
			--btn-fg-base: var(--origam-toolbar---btn-color, currentColor);

			overflow: var(--origam-toolbar---overflow);

			position: var(--origam-toolbar---position);
			z-index: var(--_bar-z-index, var(--origam-toolbar---z-index));

			transform: var(--origam-toolbar---transform);
			transition-duration: var(--_bar-transition-duration, var(--origam-toolbar---transition-duration));
			transition-property: var(--origam-toolbar---transition-property);
			transition-timing-function: var(--_bar-transition-easing, var(--origam-toolbar---transition-timing-function));

			border-color: var(--_bar-border-color, var(--origam-toolbar---border-color));
			border-style: var(--origam-toolbar---border-style);
			border-top-width: var(--origam-toolbar---border-top-width, 0);
			border-right-width: var(--origam-toolbar---border-right-width, 0);
			border-bottom-width: var(--origam-toolbar---border-bottom-width, 0);
			border-left-width: var(--origam-toolbar---border-left-width, 0);
			border-start-start-radius: var(--origam-toolbar---border-start-start-radius, 0);
			border-start-end-radius: var(--origam-toolbar---border-start-end-radius, 0);
			border-end-end-radius: var(--origam-toolbar---border-end-end-radius, 0);
			border-end-start-radius: var(--origam-toolbar---border-end-start-radius, 0);

			background: var(--_bar-background, var(--origam-toolbar---background));
			// #598 — the glass effect is read from the component that paints it:
			// `--origam-toolbar---backdrop-filter`, declared `none` in the token sheets.
			// It used to be read as `--origam-appbar---backdrop-filter`, a name only
			// `packages/marketing` declared, so any other consumer got `none` with no
			// way to theme it. The `--origam-app-bar---*` family goes through the `--_bar-*` channels.
			backdrop-filter: var(--origam-toolbar---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-toolbar---backdrop-filter, none);
			box-shadow: var(--_bar-box-shadow, var(--origam-toolbar---box-shadow));
			color: var(--_bar-color, var(--origam-toolbar---color));
		}

    &--is-rtl {
      direction: rtl;
    }

    &--is-ltr {
      direction: ltr;
    }

		&--border {
			--origam-toolbar---border-top-width: thin;
			--origam-toolbar---border-right-width: thin;
			--origam-toolbar---border-bottom-width: thin;
			--origam-toolbar---border-left-width: thin;
		}

		&--border-top {
			--origam-toolbar---border-top-width: thin;
			--origam-toolbar---border-right-width: 0;
			--origam-toolbar---border-bottom-width: 0;
			--origam-toolbar---border-left-width: 0;
		}

		&--border-right {
			--origam-toolbar---border-top-width: 0;
			--origam-toolbar---border-right-width: thin;
			--origam-toolbar---border-bottom-width: 0;
			--origam-toolbar---border-left-width: 0;
		}

		&--border-bottom {
			--origam-toolbar---border-top-width: 0;
			--origam-toolbar---border-right-width: 0;
			--origam-toolbar---border-bottom-width: thin;
			--origam-toolbar---border-left-width: 0;
		}

		&--border-left {
			--origam-toolbar---border-top-width: 0;
			--origam-toolbar---border-right-width: 0;
			--origam-toolbar---border-bottom-width: 0;
			--origam-toolbar---border-left-width: thin;
		}

		&--rounded {
			--origam-toolbar---border-start-start-radius: var(--origam-toolbar__rounded---border-radius, 4px);
			--origam-toolbar---border-start-end-radius: var(--origam-toolbar__rounded---border-radius, 4px);
			--origam-toolbar---border-end-end-radius: var(--origam-toolbar__rounded---border-radius, 4px);
			--origam-toolbar---border-end-start-radius: var(--origam-toolbar__rounded---border-radius, 4px);
		}

		&--absolute {
			--origam-toolbar---position: absolute;
		}

		&--fixed {
			--origam-toolbar---position: fixed;
		}

		&--sticky {
			--origam-toolbar---position: sticky;
		}

		&--collapse {
			--origam-toolbar---max-width: var(--origam-toolbar__collapse---max-width, 112px);
			--origam-toolbar---overflow: var(--origam-toolbar__collapse---overflow, hidden);
			--origam-toolbar---border-end-end-radius: var(--origam-toolbar__collapse---border-end-end-radius, 24px);

			#{$this}__title {
				--origam-toolbar__title---display: none;
			}
		}

		&--density-compact {
			--origam-toolbar---height: var(--origam-toolbar---height-compact);
		}


		&--flat {
			--origam-toolbar---box-shadow: var(--origam-toolbar__flat---box-shadow, none);
		}

		&--floating {
			--origam-toolbar---display: var(--origam-toolbar__floating---display, inline-flex);
		}

		&__wrapper {
			@at-root :global(#{&}) {
				align-items: var(--origam-toolbar__wrapper---align-items);
				display: var(--origam-toolbar__wrapper---display);
				flex: var(--origam-toolbar__wrapper---flex);
				flex-direction: var(--origam-toolbar__wrapper---flex-direction);
				justify-content: var(--origam-toolbar__wrapper---justify-content);
				height: var(--origam-toolbar__wrapper---height);
				flex-wrap: var(--origam-toolbar__wrapper---flex-wrap);
				// Gap between prepend / title / content / append flex children.
				// User reported the prepend btn was glued to the title — the
				// previous margin-based attempt on `__prepend` / `__append`
				// didn't compose with the `__title { margin-inline: auto }`
				// flex trick. `gap` on the flex wrapper is the canonical fix.
				gap: var(--origam-toolbar__wrapper---gap, 12px);
			}
		}

		&__content,
		&__extension {
			align-items: var(--origam-toolbar__content---align-items);
			display: var(--origam-toolbar__content---display);
			position: var(--origam-toolbar__content---position);
			transition: var(--origam-toolbar__content---transition);
			flex-grow: var(--origam-toolbar__content---flex-grow);
			flex-basis: var(--origam-toolbar__content---flex-basis);
			max-width: var(--origam-toolbar__content---max-width);
		}

		&__content {
			@at-root :global(#{&}) {
				height: var(--origam-toolbar__content---height);
			}

			> .origam-btn:first-child {
				margin-inline-start: 10px;
			}

			> .origam-btn:last-child {
				margin-inline-end: 10px;
			}

			// NOTE: the shorthand --origam-toolbar__{title,prepend,append}---margin-inline
			// / ---padding-block / ---padding-inline vars used to be read directly by
			// __title / __prepend / __append below. The pipeline only ever emits the
			// split -start / -end variants (never the shorthand), so those reads were
			// unresolvable custom properties with no fallback — the declaration was
			// silently dropped, not applied. Removed as dead code (#440-2): spacing
			// is provided by `gap` on __wrapper (see above) plus the -start/-end
			// vars consumed elsewhere. Confirmed zero visual change before removal.
		}

		&__prepend {
			@at-root :global(#{&}) {
				align-items: var(--origam-toolbar__prepend---align-items);
				align-self: var(--origam-toolbar__prepend---align-self);
				display: var(--origam-toolbar__prepend---display);
				height: var(--origam-toolbar__prepend---height);
				flex-grow: var(--origam-toolbar__prepend---flex-grow);
				flex-shrink: var(--origam-toolbar__prepend---flex-shrink);
				flex-basis: var(--origam-toolbar__prepend---flex-basis);
			}
		}

		&__append {
			@at-root :global(#{&}) {
				align-items: var(--origam-toolbar__append---align-items);
				align-self: var(--origam-toolbar__append---align-self);
				display: var(--origam-toolbar__append---display);
				height: var(--origam-toolbar__append---height);
				flex-grow: var(--origam-toolbar__append---flex-grow);
				flex-shrink: var(--origam-toolbar__append---flex-shrink);
				flex-basis: var(--origam-toolbar__append---flex-basis);
			}
		}

		&__title {
			@at-root :global(#{&}) {
				align-items: var(--origam-toolbar__title---align-items);
				height: var(--origam-toolbar__title---height);
				flex-grow: var(--origam-toolbar__title---flex-grow);
				flex-shrink: var(--origam-toolbar__title---flex-shrink);
				flex-basis: var(--origam-toolbar__title---flex-basis);
				align-self: var(--origam-toolbar__title---align-self);
				min-width: var(--origam-toolbar__title---min-width);
				display: var(--origam-toolbar__title---display);
			}

			.origam-title {
				font-size: var(--origam-toolbar__title---font-size);
				font-weight: var(--origam-toolbar__title---font-weight);
				letter-spacing: var(--origam-toolbar__title---letter-spacing);
				line-height: var(--origam-toolbar__title---line-height);
				text-transform: var(--origam-toolbar__title---text-transform);
				margin-block: 0;
			}
		}

		&__items {
			@at-root :global(#{&}) {
				display: flex;
				height: inherit;
				align-self: stretch;
			}

			> .origam-btn {
				border-radius: 0;
			}
		}

		// ── Nested-btn chrome contract (applies to every Toolbar usage) ─
		//
		// User reported AppBar btns rendering as gray circles when the
		// chrome should read as a uniform bar. Every toolbar consumer
		// (AppBar, Drawer top bar, footer, standalone, …) gets the same
		// chrome treatment via the `--btn-bg-base` / `--btn-fg-base`
		// declarations hoisted to the top of this block (cf. above):
		//
		//   normal  →  --btn-bg-base (transparent by default)
		//   hover   →  color-mix(--btn-bg-base, black 20 %)
		//   active  →  color-mix(--btn-bg-base, black 30 %)
		//
		// Shape: rounded SQUARE (8 px), overrides Btn's default
		// `&--icon { border-radius: 50% }`.
		//
		// ⛔ #596 — the two DERIVED channels,
		// `--origam-toolbar---btn-background-color-{hover,active}`, STAY
		// UNDECLARED in the token sheets. Their fallbacks are
		// `color-mix(in srgb, var(--btn-bg-base), black {20,30}%)`, and
		// `--btn-bg-base` is synthesised PER INSTANCE at the top of this block
		// from `--origam-toolbar---btn-background-color` (which #596 DID
		// declare, its fallback being the plain literal `transparent`). A
		// custom property's computed value is its specified value with `var()`
		// already substituted ON THE DECLARING ELEMENT, so a `:root`
		// declaration of that `color-mix()` would be substituted where
		// `--btn-bg-base` does not exist → guaranteed-invalid → every read
		// falls back to the inline fallback anyway. Identical rendering, green
		// guard, dead channel: a lie, not a fix. Freezing them to a static
		// colour instead would be worse — it would sever the derivation from
		// whatever base colour the consumer sets, which is the whole point of
		// the block above. They stay in `baseline/token-var-channels.json` as
		// known false positives; the guard compares NAMES, not fallback
		// chains. A theme overriding them on the toolbar element itself (or
		// deeper) still works, because `--btn-bg-base` resolves there.
		:deep(.origam-btn:not(:hover):not(.origam-btn--active)) {
			--origam-btn---background-color: var(--btn-bg-base);
			--origam-btn---color: var(--btn-fg-base);
		}
		:deep(.origam-btn:hover:not(.origam-btn--active)) {
			--origam-btn---background-color: var(
				--origam-toolbar---btn-background-color-hover,
				color-mix(in srgb, var(--btn-bg-base), black 20%)
			);
		}
		:deep(.origam-btn.origam-btn--active) {
			--origam-btn---background-color: var(
				--origam-toolbar---btn-background-color-active,
				color-mix(in srgb, var(--btn-bg-base), black 30%)
			);
		}
		:deep(.origam-btn) {
			--origam-btn---border-radius: var(--origam-toolbar---btn-border-radius, 8px);
			--origam-btn---border-radius-icon: var(--origam-toolbar---btn-border-radius, 8px);
			border-radius: var(--origam-toolbar---btn-border-radius, 8px);
		}

		// Title color inheritance. OrigamTitle's text uses a fixed
		// `--origam-title---color` token that does NOT inherit
		// currentColor — so when the Toolbar is given an intent color
		// the title stayed neutral. Repoint to currentColor so it picks
		// up whatever the toolbar root resolved to.
		:deep(#{$this}__title .origam-title) {
			--origam-title---color: var(--origam-toolbar__title---color, currentColor);
		}
	}
</style>

