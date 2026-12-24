<template>
	<component
			:is="link.tag.value"
			:id="id"
			v-ripple="isRipple"
			v-contrast="!isDisabled"
			:data-origam-color-locked="colorLocked"
			:class="btnClasses"
			:disabled="isDisabled || undefined"
			:aria-disabled="ariaDisabled"
			:aria-busy="ariaBusy"
			:href="hrefAttr"
			:type="typeAttr"
			:value="valueAttr"
			@click.capture="handleClickCapture"
			@click="handleClick"
			@mouseenter="handleMouseenter"
			@mouseleave="handleMouseleave"
	>
    <span
		    key="overlay"
		    class="origam-btn__overlay"
    />
		<span
				key="underlay"
				class="origam-btn__underlay"
		/>

		<slot
				v-if="isOverlayLoading && spinnerHost === 'root'"
				name="loader"
				v-bind="progressProps"
		>
			<origam-progress
					class="origam-btn__progress"
					v-bind="progressProps"
					tag="span"
					:aria-hidden="loadingText ? undefined : 'true'"
					:thickness="loaderKind === 'line' ? 3 : undefined"
					:color="color"
					:active="true"
			/>
		</slot>

		<slot name="wrapper">
			<span class="origam-btn__loader">
				<span
						v-if="hasPrepend"
						key="prepend"
						class="origam-btn__prepend"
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
				<slot
						v-if="isOverlayLoading && spinnerHost === 'prepend'"
						name="loader"
						v-bind="progressProps"
				>
					<origam-progress
							class="origam-btn__progress"
							v-bind="progressProps"
							tag="span"
							:aria-hidden="loadingText ? undefined : 'true'"
							:thickness="loaderKind === 'line' ? 3 : undefined"
							:color="color"
							:active="true"
					/>
				</slot>
				</span>

				<span
						class="origam-btn__content"
						data-no-activator=""
				>
					<slot name="default">
						<template v-if="hasIcon">
							<origam-icon
									key="content-icon"
									:icon="icon"
							/>
						</template>
						<template v-else>
							{{ text }}
						</template>
					</slot>
				<slot
						v-if="isOverlayLoading && spinnerHost === 'content'"
						name="loader"
						v-bind="progressProps"
				>
					<origam-progress
							class="origam-btn__progress"
							v-bind="progressProps"
							tag="span"
							:aria-hidden="loadingText ? undefined : 'true'"
							:thickness="loaderKind === 'line' ? 3 : undefined"
							:color="color"
							:active="true"
					/>
				</slot>
				</span>

				<span
						v-if="hasAppend"
						key="append"
						class="origam-btn__append"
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
			</span>
		</slot>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, StyleValue, toRef, useAttrs, useSlots, watchEffect, defineAsyncComponent } from 'vue'
	import type { ComputedRef, ExtractPropTypes } from 'vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamProgress from '../Progress/OrigamProgress.vue'

	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useGroupItem } from '../../composables/Commons/groupItem.composable'
	import { useLink } from '../../composables/Commons/link.composable'
	import { useLoader } from '../../composables/Commons/loader.composable'
	import { useLocation } from '../../composables/Commons/location.composable'
	import { usePosition } from '../../composables/Commons/position.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useSelectLink } from '../../composables/Commons/selectLink.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStatus } from '../../composables/Commons/status.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import { useVariant } from '../../composables/Commons/variant.composable'

	import { warnMissingNativeControlName } from '../../utils/Commons/a11y.util'

	import { ORIGAM_BTN_TOGGLE_KEY } from '../../consts/Btn/btn-toggle.const'

	import vContrast from '../../directives/Contrast/contrast.directive'
	import vRipple from '../../directives/Ripple/ripple.directive'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { LOADER_KIND } from '../../enums/Commons/loader.enum'
	import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'
	import { SIZES } from '../../enums/Commons/size.enum'

	import type { IAdjacentProps } from '../../interfaces/Commons/adjacent.interface'
	import type { IBtnProps, IBtnEmits, IBtnSlots } from '../../interfaces/Btn/btn.interface'
	import type { IProgressProps } from '../../interfaces/Progress/progress.interface'
	import type { IStatusProps } from '../../interfaces/Commons/status.interface'

	const OrigamAvatar = defineAsyncComponent(() => import('../Avatar/OrigamAvatar.vue'))



	/*********************************************************
	 * Global
	 ********************************************************/
	const attrs = useAttrs()

	const props = withDefaults(defineProps<IBtnProps>(), {
		tag: 'button',
		ripple: true,
		overlay: true,
		active: undefined,
		size: SIZES.DEFAULT,
		density: DENSITY.DEFAULT
	})

	// When the consumer explicitly picks a foreground `color`, mark the element
	// so `v-contrast` doesn't override that intentional colour for legibility.
	const colorLocked = computed(() => (props.color ? 'true' : undefined))

	defineEmits<IBtnEmits>()

	defineSlots<IBtnSlots>()

	const {filterProps} = useProps<IBtnProps>(props)

	
	const group = useGroupItem(props, ORIGAM_BTN_TOGGLE_KEY, false)
	const link = useLink(props, attrs)
	const slots = useSlots()

	useSelectLink(link, group?.select)

	/*********************************************************
	 * Effect
	 ********************************************************/
	const {isOn: isHover, config: hoverState, set: handleMouseenter, unset: handleMouseleave} = useStateFlag(props, {state: 'hover'})
	const {isOn: active, config: activeState} = useStateFlag(props, {state: 'active'})

	const isActive = computed(() => {
		// An explicitly FORCED active (`active=true` or `{ enabled: true }`)
		// wins everywhere — incl. inside a group (e.g. OrigamBottomNav
		// diffuses a forced active to every button).
		const a = props.active
		const forcedActive = a === true || (!!a && typeof a === 'object' && (a as { enabled?: boolean }).enabled === true)

		if (forcedActive) {
			return true
		}

		// Otherwise, inside a toggle group the SELECTION owns the active
		// state — only the selected item is active. A styling-only `active`
		// config still customises that item's surface (via `activeState`),
		// but it must not activate every button. (Previously this read
		// `active.value`, which `useActive` always resolves to a boolean —
		// never `undefined` — so the `group.isSelected` fallback was dead
		// code and toggle selection never highlighted the chosen item.)
		if (group) {
			return group.isSelected.value
		}

		if (link.isLink.value) {
			/*********************************************************
			 * Link active (#1125)
			 *
			 * @description
			 * Exact match only: a parent route in the matched chain is not "the current page". An explicit `active` still wins: `true` forces it on (above), an explicit `false` forces it off (#1921). The default is `undefined`, so `false` here was passed by the caller (or a theme).
			 ********************************************************/
			return a === false ? false : link.isExactActive?.value
		}

		return active.value
	})
	/*********************************************************
	 * Disabled
	 ********************************************************/
	const isDisabled = computed(() => group?.disabled.value || props.disabled)

	/*********************************************************
	 *  ANCHOR-ONLY ATTRIBUTES
	 *
	 *  @description
	 *  A button rendered as `<a>` cannot carry `disabled`, so it announces the
	 *  disabled state through `aria-disabled` and drops its `href` instead.
	 *  Rendered as anything else it takes an explicit `type="button"`, which
	 *  stops a button inside a form from defaulting to submit.
	 *  Kept out of the template so the markup stays as readable as a wireframe.
	 ********************************************************/
	const isAnchor = computed(() => link.tag.value === 'a')
	const ariaDisabled = computed(() => ((isAnchor.value && isDisabled.value) || isLoading.value ? 'true' : undefined))
	const hrefAttr = computed(() => (isAnchor.value && isDisabled.value ? undefined : link.href.value))
	const typeAttr = computed(() => (isAnchor.value ? undefined : 'button'))

	/*********************************************************
	 * Value
	 ********************************************************/
	const valueAttr = computed(() => {
		if (props.value === undefined || typeof props.value === 'symbol') return undefined

		return Object(props.value) === props.value
				? JSON.stringify(props.value, null, 0)
				: props.value
	})
	/*********************************************************
	 * Ripple
	 ********************************************************/
	const isRipple = computed(() => {
		return !isDisabled.value && props.ripple && (props.icon ? {center: true} : true)
	})

	/*********************************************************
	 * Composables — visual chrome (size, density, color, …)
	 ********************************************************/
	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	const {loaderClasses, isLoading, loaderConfig} = useLoader(props, LOADER_KIND.CIRCULAR)
	const {locationStyles} = useLocation(props)
	const {positionClasses} = usePosition(props)
	const {sizeClasses, sizeStyles} = useSize(props, 'origam-btn', false)
	const {typographyStyles} = useTypography(props, 'btn')

	/*********************************************************
	 * Icon
	 ********************************************************/

	const {icon, prependIcon, appendIcon, statusClasses} = useStatus(props as unknown as IStatusProps & IAdjacentProps)
	// Phase 3 (Vague A) — strategy (a): we destructure BOTH `colorClasses`
	// and `colorStyles`. The classes hit the `.origam--bg-{intent}` /
	// `.origam--color-{intent}` global utilities for the resting state;
	// the inline styles still own hover/active/disabled (no utility class
	// for those slots) and any non-tokenisable raw color (legacy). Keeping
	// both in parallel guarantees zero visual regression while shrinking
	// the inline declaration count for tokenised intents.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, isActive as ComputedRef<boolean>, hoverState, activeState, isDisabled, {flat: toRef(props, 'flat')})
	const {variantClasses} = useVariant(props)
	const {
		hasAppend,
		hasPrepend
	} = useAdjacent(props, prependIcon, appendIcon)

	/*********************************************************
	 * Click handler
	 ********************************************************/
	/*********************************************************
	 * Click capture while loading
	 *
	 * @description
	 * `aria-disabled` is not `disabled`: the keyboard (Enter / Space) still activates a busy button, an anchor would still follow its `href`, and a consumer's `@click` would still run - a double submit while the first one is in flight, which is what `loading` exists to prevent.
	 *
	 * @description
	 * The capture listener runs first on the target, so it swallows all three.
	 ********************************************************/
	const handleClickCapture = (e: MouseEvent) => {
		/*********************************************************
		 * Disabled anchor (#1097)
		 *
		 * @description
		 * A disabled anchor is no longer shielded by `pointer-events: none`; a native disabled <button> never reaches here.
		 ********************************************************/
		if (!isLoading.value && !isDisabled.value) return

		e.preventDefault()
		e.stopImmediatePropagation()
	}

	const handleClick = (e: MouseEvent) => {
		if (
				isDisabled.value ||
				(link.isLink.value && (
						e.metaKey ||
						e.ctrlKey ||
						e.shiftKey ||
						(e.button !== 0) ||
						attrs.target === '_blank'
				))
		) return

		link.navigate?.(e)
		group?.toggle()

		// Note: Vue 3.5 automatically merges parent-passed `onClick`
		// (from `v-bind`) with the template `@click` listener — the
		// vnode receives a 2-element listener array, both fire. Don't
		// manually invoke `attrs.onClick` here, otherwise the parent's
		// handler runs twice and `isActive` toggles back to its
		// previous state.
	}

	/*********************************************************
	 * Icon & Loader
	 ********************************************************/
	const hasIcon = computed(() => {
		return !!(icon.value && props.icon !== true)
	})

	/*********************************************************
	 * Icon-only accessible name — ⛔ issue #653
	 *
	 * @description
	 * #427 was closed as "corrigé et mergé" while its own closing commit
	 * (`20123d8a`) said in writing that this exact finding was NOT fixed.
	 * An icon-only `<origam-btn icon="…"/>` renders a real `<button>` whose
	 * only child is an `aria-hidden` glyph: axe reports `button-name`,
	 * impact **critical**, and a screen reader announces "button" and
	 * nothing else (WCAG 2.1 4.1.2).
	 *
	 * @description
	 * Unlike the adjacent zones (#747), the role here CANNOT be withdrawn —
	 * the element IS a `<button>`, and that is the correct semantic. And no
	 * label is fabricated: a guessed string would silence axe while telling
	 * the user nothing (#622). All the DS can legitimately do is say so, in
	 * development, once per component. `title` counts as a name source
	 * because the accname algorithm accepts it as the last fallback.
	 ********************************************************/
	const isUnnamedIconOnly = computed(() => {
		if (!hasIcon.value) return false
		if (slots.default || props.text) return false

		return !(attrs['aria-label'] || attrs['aria-labelledby'] || attrs.title)
	})

	if (import.meta.env?.DEV) {
		watchEffect(() => {
			if (isUnnamedIconOnly.value) {
				warnMissingNativeControlName(
					'OrigamBtn',
					'icon-only mode renders a <button> whose only content is an aria-hidden glyph'
				)
			}
		})
	}

	/*********************************************************
	 * Loader overlay
	 *
	 * @description
	 * An action in flight NEVER replaces the btn content: the label, prepend and append stay rendered (accessible name intact, width stable), and an indicator is laid over them - a thin strip for `line`, a centred spinner for everything else.
	 *
	 * @description
	 * `skeleton` is refused at compile time (`TControlLoadingValue`); a value that slips past the types at runtime degrades to the spinner rather than to a placeholder.
	 ********************************************************/
	const isOverlayLoading = computed(() => loaderConfig.value.isActive)

	const spinnerHost = computed(() => {
		if (loaderKind.value !== 'circular') return 'root'
		if (hasPrepend.value) return 'prepend'
		return hasIcon.value ? 'content' : 'root'
	})

	const loaderKind = computed(() => (loaderConfig.value.kind === 'line' ? 'line' : 'circular'))

	/*********************************************************
	 * aria-busy
	 *
	 * @description
	 * `aria-busy` + `aria-disabled`, never the native `disabled`: the button keeps focus (and its place in the tab order) while the action runs.
	 ********************************************************/
	const ariaBusy = computed(() => (isLoading.value ? 'true' : undefined))

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const progressProps = computed<Record<string, unknown>>(() => {
		// Exclude `size`, `type` and (critically) `tag` from filterProps.
		// The Btn's own `tag` prop is `'button'` or `'a'` (from useLink),
		// and without this exclusion `Object.assign` propagates it onto
		// the spinner — which then renders as a NATIVE <button> with the
		// user-agent default chrome (light-gray bg, 2px outset border,
		// rounded corners). That's the "gros carré blanc" Arnaud was
		// seeing INSIDE the loading button. Verified via Playwright DOM
		// dump: depth 2 was a <button> with bg rgb(239,239,239) and
		// border "2px outset rgb(0,0,0)" — straight UA defaults.
		const cfg = loaderConfig.value
		return {
					size: '23',
					indeterminate: cfg.indeterminate,
					modelValue: cfg.modelValue,
					...(props.loadingText ? {label: props.loadingText} : {}),
					type: loaderKind.value === 'line' ? PROGRESS_TYPE.LINEAR : PROGRESS_TYPE.CIRCULAR,
				...pickPassed(filterPropsOf(OrigamProgress, props as Partial<ExtractPropTypes<IProgressProps>>, ['class', 'style', 'id', 'tag', 'size', 'type']), wasPropPassed, OrigamProgress),
				...cfg.overrides
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const btnStyles = computed(() => {
		return [
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			/*********************************************************
			 * Disabled tokens (#1097)
			 *
			 * @description
			 * Disabled reads the disabled tokens, not the brand colour; the fill goes through the base var so `text` / `outlined` / `plain` / `ghost` keep their own.
			 ********************************************************/
			isDisabled.value
				? ['--origam-btn---background-color: var(--origam-btn---background-color-disabled)', 'color: var(--origam-btn---color-disabled)']
				: colorStyles.value,
			dimensionStyles.value,
			locationStyles.value,
			roundedStyles.value,
			sizeStyles.value,
			elevationStyles.value,
			typographyStyles.value,
			props.style
		] as StyleValue
	})
	const btnClasses = computed(() => {
		return [
			'origam-btn',
			group?.selectedClass.value,
			{
				'origam-btn--active': isActive.value,
				'origam-btn--block': props.block,
				'origam-btn--disabled': isDisabled.value,
				// Legacy boolean shortcut — kept in v2.x. `variantClasses`
				// emits `origam-btn--variant-flat` when `variant="flat"`,
				// so consumers can pick either spelling.
				'origam-btn--flat': props.flat,
				'origam-btn--icon': !!props.icon,
				'origam-btn--no-overlay': !props.overlay,
				[`origam-btn--spinner-${spinnerHost.value}`]: isLoading.value,
				// `origam-btn--loading` comes from `loaderClasses` below: one
				// source, emitted once.
				// Loader-kind discriminator so SCSS can branch per kind:
				//   - `--loader-line`     -> linear progress strip overlay,
				//      keeps the label visible (like OrigamCard's loader).
				//   - `--loader-circular` -> centred spinner over the label,
				//      which stays in the DOM (width and name preserved).
				[`origam-btn--loader-${loaderKind.value}`]: isLoading.value,
				'origam-btn--slim': props.slim,
				'origam-btn--stacked': props.stacked,
				'origam-btn--wrap': props.wrap
			},
			variantClasses.value,
			borderClasses.value,
			colorClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			elevationClasses.value,
			loaderClasses.value,
			positionClasses.value,
			roundedClasses.value,
			sizeClasses.value,
			statusClasses.value,
			/*********************************************************
			 * activeClass
			 *
			 * @description
			 * Mirrors the main `origam-btn--active` class above: gated on
			 * the SAME `isActive` (forced / group-selection / link-active
			 * aware), not on useStateFlag's own narrower `isOn` — a plain
			 * `activeClasses.value` from useStateFlag would miss the
			 * group/link-driven cases entirely (it only reflects the raw
			 * `props.active` v-model, never `group.isSelected` /
			 * `link.isActive`).
			 ********************************************************/
			isActive.value && props.activeClass,
			props.class
		]
	})

	// `useStyle` returns the id the root element must carry — it is the
	// selector of the generated `#<id> { … }` rule, and Btn has no inline
	// `:style` fallback, so root id and rule selector cannot drift apart.
	// Passing `() => props.id` makes a CONSUMER-supplied `id` win and the
	// rule follow it; without it the generated id silently overwrote the
	// consumer's, breaking every `<label for>` / `aria-labelledby` /
	// `aria-controls` / `aria-describedby` association targeting a button.
	const {id, css, load, isLoaded, unload} = useStyle(btnStyles, () => props.id)

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		group,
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
	.origam-btn {
		$this: &;

		// ⛔ #933 — `display` was never declared here. The root then fell back
		// to the UA default, which for the `<a>` / `<span>` tags `useLink`
		// renders is `inline`. An inline box ignores `height`, `min-width` and
		// vertical `padding`, and it stretches to the full line box — so a Btn
		// dropped into a plain block parent (`<p>`, `<div>`) rendered as a
		// full-width, 15px-tall strip. Every Btn in this DS *looked* correct
		// only because its parent happened to be a flex/grid container, which
		// blockifies the child: measured on the marketing site, all 9 visible
		// Btn roots computed `display: block` with a `display: flex` parent,
		// and the single Btn inside a `<p>` computed `inline` at 984px wide.
		//
		// The root must stay INLINE-LEVEL (#933) — `vertical-align: middle` right
		// below only has meaning on an inline-level box, and a Btn in a `<p>`
		// must shrink to its content. Inside a flex/grid parent it blockifies to
		// `flex`; `&--block` declares `flex` explicitly.
		//
		// ⛔ #1168 — it is `inline-flex`, not `inline-block`. Since #1094 the
		// height is `auto` + `min-height`, and `__loader`'s `height: 100%` no
		// longer resolves against an auto height: on an `<a>` (`href` / `to`) the
		// label sat at the TOP of the box — 12 px of content glued under the top
		// edge of a 28 px button (published 2.29.1 → 2.32.1). A `<button>` hid
		// it, because the UA centres a button's content on its own. A flex root
		// centres `__loader` with `align-items: center` below, on every tag.
		//
		// `inline-flex` rather than `inline-grid`, measured: the ripple directive
		// appends an in-flow `origam-ripple__container` to this root while the
		// pointer is down. A grid root gives it an implicit row that takes half
		// the free height, and the label jumps 4 px on every press; a flex row
		// leaves the label where it is.
		@at-root :global(#{&}) {
			display: inline-flex;
			align-items: center;

			position: var(--origam-btn---position, relative);
			vertical-align: middle;
			flex-shrink: 0;

			font-size: var(--origam-btn---font-size);
			font-weight: var(--origam-btn---font-weight);
			letter-spacing: var(--origam-btn---letter-spacing);
			line-height: var(--origam-btn---line-height);
			text-decoration: var(--origam-btn---text-decoration);
			text-indent: var(--origam-btn---letter-spacing);

			transition-property: box-shadow, transform, opacity, background;
			transition-duration: var(--origam-btn---transition-duration, 0.28s);
			transition-timing-function: var(--origam-btn---transition-easing, cubic-bezier(0.4, 0, 0.2, 1));

			// ⛔ #929 — le padding vertical est LU depuis `--origam-btn---padding-block`
			// (repli `0` : un bouton qui ne le pose pas ne bouge pas). Il n'etait
			// qu'ecrit, jamais lu. Les rubriques `&--size-*` / `&--slim` ne posent
			// plus que `padding-inline`, sans quoi leur shorthand `padding: 0 …`
			// remettrait ce bloc a zero.
			padding-block: var(--origam-btn---padding-block, 0);
			padding-inline: calc(16px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			width: var(--origam-btn---width, auto);
			min-width: calc(var(--origam-btn---min-width, 64px) + var(--origam-btn---density, 0px));
			max-width: var(--origam-btn---max-width, 100%);
			// ⛔ #1094 — la hauteur est un MINIMUM, plus une valeur fixe : `height: auto`
			// laisse un contenu a deux lignes (`wrap`) agrandir le bouton, et le
			// `min-height` ci-dessous garde la taille du token pour un contenu d'une
			// ligne. La prop `height` reste prioritaire (declaration inline).
			height: auto;
			// ⛔ C2 (#597) — `--origam-btn---min-height` reste NON DECLARE, a dessein.
			// Son repli est `calc(height + density)`, deux vars reglees PAR INSTANCE
			// (`&--size-*` / `&--density-*` plus bas dans ce bloc). Une custom property
			// est substituee SUR L'ELEMENT QUI LA DECLARE : une declaration `:root`
			// figerait la hauteur minimale a la taille/densite racine et les props
			// `size` / `density` cesseraient d'agir sur elle. Faux positif de la garde,
			// qui compare des noms et non des chaines de repli.
			//
			// ⛔ #1094 — ce `min-height` est desormais le SEUL garant de la hauteur au repos
			// (la hauteur est `auto`). `--origam-btn---min-height` peut le RELEVER (le site
			// marketing le fait : 34 / 38 / 44 px) ; le poser a `0` SUPPRIME le plancher et le
			// bouton retombe a la hauteur de son contenu. Avec une hauteur fixe, ce `0` etait
			// sans effet : c'est pourquoi Chip / Code / graphes l'ecrivaient en pure perte, et
			// pourquoi ces ecritures ont ete retirees dans le meme lot.
			min-height: var(--origam-btn---min-height, calc(var(--origam-btn---height, 36px) + var(--origam-btn---density, 0px)));
			max-height: var(--origam-btn---max-height, 100%);

			background-color: var(--origam-btn---background-color, rgb(230, 230, 230));
			color: var(--origam-btn---color, rgba(30, 30, 30, 0.87));

			outline: none;
			cursor: pointer;

			user-select: none;
			opacity: var(--origam-btn---opacity, 1);

			// #391 — the base rule used to read `--origam-btn-group---border-*`
			// EXCLUSIVELY, but `&--border` (below) only ever wrote
			// `--origam-btn---border-width` — two different custom properties,
			// so the `border` prop painted nothing. A naive
			// `var(--origam-btn-group---border-width, var(--origam-btn---border-width))`
			// fallback does NOT fix this: the group token is registered
			// GLOBALLY at `:root`/`[data-theme]` (`tokens/component/btn-group.json`
			// → `light.css`/`dark.css`), always defined (`0` at rest), so the
			// `var()` fallback never falls through to the btn's own value —
			// measured, see the #391/#530 root-vs-token audit
			// (supprimé du dépôt, #1346 — historique git): on every conflict of this shape checked in a
			// real browser, the globally-registered token wins, never the
			// component-local declaration. So the STANDALONE default below
			// reads the BTN's OWN var directly (no group fallback) — this is
			// what actually makes `&--border`'s write visible.
			//
			// Width is split per physical side so the `border="top|right|
			// bottom|left"` sub-values (useBorder's `${name}--border-{side}`
			// classes below) can zero the other three sides — mirrors
			// OrigamCard's identical `border-{side}-width` pattern.
			border-color: var(--origam-btn---border-color, currentColor);
			border-style: var(--origam-btn---border-style, solid);
			border-top-width: var(--origam-btn---border-top-width, var(--origam-btn---border-width, 0));
			border-right-width: var(--origam-btn---border-right-width, var(--origam-btn---border-width, 0));
			border-bottom-width: var(--origam-btn---border-bottom-width, var(--origam-btn---border-width, 0));
			border-left-width: var(--origam-btn---border-left-width, var(--origam-btn---border-width, 0));
			border-radius: var(
				--origam-btn---border-radius,
				var(--origam-btn-group---border-radius, 4px)
			);
		}

		@media (prefers-reduced-motion: reduce) {
			transition: none;
		}

		&:focus-visible {
			outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
			outline-offset: var(--origam-space---1, 2px);
		}

		#{$this}__loader {
			align-items: center;
			justify-content: center;
			display: inline-grid;
			grid-template-areas: "prepend content append";
			grid-template-columns: max-content auto max-content;
			height: 100%;
			width: 100%;

			:deep(.origam-progress--circular) {
				width: 1.5em;
				height: 1.5em;
			}
		}

		&--size-x-small {
			--origam-btn---height: var(--origam-btn---height-xs, 20px);
			--origam-btn---font-size: 0.625rem;
			--origam-btn---min-width: 36px;
			padding-inline: calc(var(--origam-btn---padding-xs, 8px) + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			:deep(.origam-icon) {
				--origam-btn---font-size: 16px;
			}
		}

		&--size-small {
			--origam-btn---height: var(--origam-btn---height-sm, 28px);
			--origam-btn---font-size: 0.75rem;
			--origam-btn---min-width: 50px;
			padding-inline: calc(var(--origam-btn---padding-sm, 12px) + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			:deep(.origam-icon) {
				--origam-btn---font-size: 20px;
			}
		}

		&--size-default {
			padding-inline: calc(var(--origam-btn---padding-md, 16px) + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			:deep(.origam-icon) {
				--origam-btn---font-size: 24px;
			}
		}

		&--size-large {
			--origam-btn---height: var(--origam-btn---height-lg, 44px);
			--origam-btn---font-size: 1rem;
			--origam-btn---min-width: 78px;
			padding-inline: calc(var(--origam-btn---padding-lg, 20px) + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			:deep(.origam-icon) {
				--origam-btn---font-size: 28px;
			}
		}

		&--size-x-large {
			--origam-btn---height: var(--origam-btn---height-xl, 52px);
			--origam-btn---font-size: 1.125rem;
			--origam-btn---min-width: 92px;
			padding-inline: calc(var(--origam-btn---padding-xl, 24px) + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));

			:deep(.origam-icon) {
				--origam-btn---font-size: 32px;
			}
		}

		&--density-comfortable {
			--origam-btn---density: 8px;
			--origam-btn---density-padding-x: 4px;
		}

		&--density-default {
			--origam-btn---density-padding-x: 0px;
		}

		&--density-compact {
			--origam-btn---density: -8px;
			--origam-btn---density-padding-x: -4px;
		}

		&--border {
			--origam-btn---border-width: var(--origam-border__width---thin);
		}

		// #391 — sub-defaults for `border="top|right|bottom|left"`
		// (useBorder's `${name}--border-{side}` classes). No SCSS rule
		// existed for these at all — the class was emitted but never
		// consumed. Mirrors OrigamCard's identical `&--border-{side}`
		// pattern one-for-one (thin on the target side, zero on the
		// other three, so a direction genuinely isolates one edge
		// instead of leaving the others at whatever `border-width`
		// last resolved to).
		&--border-top {
			--origam-btn---border-top-width: var(--origam-border__width---thin);
			--origam-btn---border-right-width: 0;
			--origam-btn---border-bottom-width: 0;
			--origam-btn---border-left-width: 0;
		}

		&--border-right {
			--origam-btn---border-top-width: 0;
			--origam-btn---border-right-width: var(--origam-border__width---thin);
			--origam-btn---border-bottom-width: 0;
			--origam-btn---border-left-width: 0;
		}

		&--border-bottom {
			--origam-btn---border-top-width: 0;
			--origam-btn---border-right-width: 0;
			--origam-btn---border-bottom-width: var(--origam-border__width---thin);
			--origam-btn---border-left-width: 0;
		}

		&--border-left {
			--origam-btn---border-top-width: 0;
			--origam-btn---border-right-width: 0;
			--origam-btn---border-bottom-width: 0;
			--origam-btn---border-left-width: var(--origam-border__width---thin);
		}

		// #391 — there is DELIBERATELY no `.origam-btn-group &` border rule
		// here, and it must not be reintroduced without reading this first.
		//
		// A group-aware rule was written and removed. It could not work,
		// for two independent reasons:
		//
		// 1. `OrigamBtnGroup.vue` already paints the group's border and
		//    zeroes its children with `border-width: 0 !important` — so a
		//    non-important rule here loses, always. That override is
		//    intentional and documented there ("reads as ONE button with
		//    internal separators").
		// 2. Its body would have been
		//    `var(--origam-btn-group---border-width, var(--origam-btn---border-width))`,
		//    which is the very dead-fallback this ticket exists to fix.
		//    `--origam-btn-group---border-width` is declared GLOBALLY on
		//    `:root` / `[data-theme]` (`assets/css/tokens/light.css`), so it
		//    is inherited by every element and ALWAYS defined — at `0`. The
		//    second branch is unreachable. Such a rule would therefore not
		//    be merely inert: the day someone relaxes the `!important` above
		//    as a cleanup, it would silently force the border back to `0`
		//    and reopen this exact bug somewhere new.
		//
		// The base rule above reads the BUTTON's own variables and nothing
		// else. That is what makes `&--border` visible, and it is enough.
		// Should group-over-button precedence ever be genuinely wanted, the
		// lever is `@property { inherits: false }` on the group variable —
		// which restores the difference between "no ancestor set this" and
		// "an ancestor set it to 0" — plus removing the `!important`. That
		// changes the rendering of every button group and needs its own
		// decision.

		&--absolute {
			--origam-btn---position: absolute;
		}

		&--fixed {
			--origam-btn---position: fixed;
		}

		&:hover,
		&:focus-visible {
			> #{$this}__overlay {
				--origam-btn__overlay---opacity: var(--origam-btn---overlay-opacity-hover, 0.12);
			}
		}

		&--active,
		[aria-haspopup=menu][aria-expanded=true] {
			> #{$this}__overlay {
				--origam-btn__overlay---opacity: var(--origam-btn---overlay-opacity-active, 0.2);
			}

			&:hover,
			&:focus-visible {
				> #{$this}__overlay {
					--origam-btn__overlay---opacity: var(--origam-btn---overlay-opacity-active-hover, 0.28);
				}
			}
		}

		// `overlay: false` — state veil off (hover / focus / active). Doubled class so it outranks the
		// `--active:hover` rule above without `!important`.
		&--no-overlay#{&}--no-overlay > #{$this}__overlay {
			--origam-btn__overlay---opacity: 0;
		}

		&--icon {
			--origam-btn---border-radius: var(--origam-btn---border-radius-icon, 50%);

			--origam-btn---min-width: 0px;
			--origam-btn---width: calc(var(--origam-btn---height, 36px) + var(--origam-btn---density, 0px));

			padding: 0;
			// #1094 — un bouton icone est CARRE : sa largeur derive du meme token que sa
			// hauteur (`--origam-btn---width` ci-dessus). Aucun libelle ne peut deborder,
			// donc la hauteur reste fixe — sans quoi un contenu plus haut que le carre
			// (icone de Chip, `min-height: 0` des consommateurs) le deformerait.
			height: calc(var(--origam-btn---height, 36px) + var(--origam-btn---density, 0px));

			#{$this}__loader {
				display: flex;
				align-items: center;
				justify-content: center;
				grid-template-areas: none;
				grid-template-columns: none;
			}

			#{$this}__content :deep(.origam-icon) {
				width: 1em;
				height: 1em;
				line-height: 1;
				text-align: center;
				font-size: inherit;
			}
		}

		&--flat,
		&--variant-flat {
			box-shadow: none;
		}

		&--variant-text {
			background-color: transparent;
			box-shadow: none;

			// #1222 — active fill is opt-in: `-background-color-text-active` is
			// NOT declared in the sheets (like `-background-color-active` on
			// outlined), so the default render stays transparent.
			&#{$this}--active {
				background-color: var(--origam-btn---background-color-text-active, transparent);
			}
		}

		&--variant-elevated {
			box-shadow: var(--origam-btn---box-shadow-elevated, var(--origam-shadow---md));
		}

		&--variant-tonal {
			background-color: var(
				--origam-btn---background-color-tonal,
				var(--origam-color__surface---overlay)
			) !important;
			box-shadow: none;

			// Active / selected state (e.g. inside an OrigamBtnToggle):
			// lift the surface to the "raised" rung so the selected
			// button is clearly distinct from the resting siblings.
			// Three axes change on selection:
			//   1. background → raised surface (white in light / elevated in dark)
			//   2. box-shadow → xs shadow (segmented-control "pill" lift)
			//   3. font-weight → semibold (label emphasis)
			// All three are driven by theme-overridable tokens.
			&#{$this}--active {
				background-color: var(
					--origam-btn---background-color-tonal-active,
					var(--origam-color__surface---raised, var(--origam-color__surface---overlay))
				) !important;
				box-shadow: var(
					--origam-btn---box-shadow-tonal-active,
					var(--origam-shadow---xs)
				);
				font-weight: 600;
			}
		}

		&--variant-outlined {
			--origam-btn---border-compensation: var(--origam-btn---border-width-outlined, var(--origam-border__width---thin));
			background-color: transparent !important;
			border-width: var(--origam-btn---border-width-outlined, var(--origam-border__width---thin));
			border-style: solid;
			border-color: var(--origam-btn---border-color, currentColor);
			box-shadow: none;

			// Selected state inside an OrigamBtnToggle: the active option
			// FILLS like a real default button (using the btn's own bg/fg
			// tokens, so it follows color/intent and theme), while the resting
			// siblings stay outlined. This is what makes a btn-toggle read as
			// a row of real buttons rather than a flat segmented strip.
			//
			// `-background-color-active` is a DEDICATED token, separate from
			// the plain `-background-color` one: a theme is free to keep
			// outlined buttons unfilled at rest (background-color:
			// transparent, e.g. a print/minimalist identity) without also
			// erasing the active/selected indicator — the two states are
			// no longer forced to share one token. Themes that don't
			// declare it fall straight through to the existing behaviour
			// (their own `-background-color`), so this is additive only.
			//
			// ⛔ C2 (#597) — `--origam-btn---background-color-active` reste NON
			// DECLARE, a dessein. Son repli est le bouton general
			// `--origam-btn---background-color`, lui DECLARE dans les feuilles et
			// surcharge par intention / variante sur l'element. Le declarer a
			// `:root` y substituerait la couleur RACINE une fois pour toutes :
			// l'etat actif d'un bouton `primary` repeindrait le gris secondaire.
			// Non declare, le repli est evalue sur l'element et suit la couleur
			// reelle du bouton — c'est une cascade voulue, pas un oubli.
			&#{$this}--active {
				background-color: var(--origam-btn---background-color-active, var(--origam-btn---background-color)) !important;
				color: var(--origam-btn---color);
				border-color: var(--origam-btn---background-color-active, var(--origam-btn---background-color));
			}
		}

		&--variant-plain {
			background-color: transparent !important;
			box-shadow: none;
			opacity: var(--origam-btn---opacity-plain, var(--origam-opacity---70));

			&:hover:not(#{$this}--disabled),
			&:focus-visible {
				opacity: 1;
			}
		}

		// ⛔ C2 (#597) — les 5 tokens `ghost` lus ici restent NON DECLARES, a
		// dessein, pour DEUX raisons independantes :
		//
		//  1. chaque repli est un `color-mix()` relatif a `currentColor` (ou a
		//     `white`) : il doit etre evalue SUR LE BOUTON, dont la couleur
		//     depend de l'intention. Une declaration `:root` le figerait a la
		//     teinte racine et le verre prendrait la meme nuance partout.
		//  2. `--origam-btn---background-color-ghost` est lu DEUX FOIS avec DEUX
		//     replis differents (12 % ici, 18 % dans la branche
		//     `@supports not (backdrop-filter)` plus bas). Le declarer
		//     imposerait une seule valeur aux deux branches : c'est un choix de
		//     design a arbitrer, pas une correction mecanique.
		//
		// Les jumeaux `--origam-btn--ghost---{background-color,
		// background-color-hover}` existent bien dans les feuilles, mais ils ne
		// portent PAS un voile relatif : `--origam-color__action--ghost---bg` vaut
		// `rgba(0, 0, 0, 0)` (mesure, light.css:108) et `---bgHover` un neutre
		// OPAQUE (`neutral---100`, light.css:109). Les cabler ici supprimerait donc
		// le voile a 12 % au repos et le remplacerait par un aplat neutre au
		// survol : changement de rendu, pas correction. Ils restent dormants —
		// meme arbitrage.
		// #1758 — voile au repos 12 -> 10 % : a 12 %, le texte `primary` (primary---700) retombait a 4.48:1 sur son
		// propre voile (< 4.5:1) ; a 10 %, 4.61:1. Le survol (18 %) reste a 4.11:1, hors du perimetre du ticket.
		&--variant-ghost {
			// #1098 — canal de theme du texte ghost seul. NON declare (meme raison que les 5 jetons
			// ci-dessus : le repli suit la couleur reelle du bouton, intention comprise) ; sans theme,
			// le rendu est celui de la regle de base.
			color: var(--origam-btn--ghost---color, var(--origam-btn---color, rgba(30, 30, 30, 0.87)));
			--origam-btn---border-compensation: var(--origam-btn---border-width-ghost, var(--origam-border__width---thin));
			background-color: var(
				--origam-btn---background-color-ghost,
				color-mix(in srgb, currentColor 10%, transparent)
			) !important;
			border-width: var(--origam-btn---border-width-ghost, var(--origam-border__width---thin));
			border-style: solid;
			border-color: var(
				--origam-btn---border-color-ghost,
				color-mix(in srgb, currentColor 24%, transparent)
			);

			box-shadow: var(
				--origam-btn---box-shadow-ghost,
				0 0 0 1px color-mix(in srgb, currentColor 18%, transparent),
				0 4px 18px 0 color-mix(in srgb, currentColor 28%, transparent),
				0 1px 0 0 color-mix(in srgb, white 35%, transparent) inset
			);

			@supports (backdrop-filter: blur(8px)) or (-webkit-backdrop-filter: blur(8px)) {
				backdrop-filter: var(--origam-btn---backdrop-filter-ghost, blur(8px));
				-webkit-backdrop-filter: var(--origam-btn---backdrop-filter-ghost, blur(8px));
			}

			@supports not ((backdrop-filter: blur(8px)) or (-webkit-backdrop-filter: blur(8px))) {
				background-color: var(
					--origam-btn---background-color-ghost,
					color-mix(in srgb, currentColor 18%, transparent)
				) !important;
			}

			&:hover:not(#{$this}--disabled),
			&:focus-visible {
				background-color: var(
					--origam-btn---background-color-ghost-hover,
					color-mix(in srgb, currentColor 18%, transparent)
				) !important;
				box-shadow: var(
					--origam-btn---box-shadow-ghost-hover,
					0 0 0 1px color-mix(in srgb, currentColor 26%, transparent),
					0 6px 24px 0 color-mix(in srgb, currentColor 40%, transparent),
					0 1px 0 0 color-mix(in srgb, white 45%, transparent) inset
				);
			}
		}

		&--block {
			display: flex;
			// #1095 — `flex: 1 0 auto` faisait GRANDIR le bouton sur l'axe principal
			// d'un parent flex en colonne (80 px au lieu de 44 px dans une carte a
			// hauteur egale). La pleine largeur est portee par `width`, pas par `grow`.
			flex: 0 0 auto;
			width: 100%;

			--origam-btn---min-width: 100%;
		}

		/*********************************************************
		 * Disabled (#1097)
		 *
		 * @description
		 * The root keeps its pointer events so `cursor: not-allowed` can show (`pointer-events: none` hands the cursor to the parent). A native `disabled` <button> fires no click, an anchor is stopped by `handleClickCapture`, and the hover surfaces are switched off here and on the `plain` / `ghost` hover rules (`:not(--disabled)`).
		 *
		 * @description
		 * No opacity veil: the grey tokens carry the state (owner decision). `opacity: 1` is written directly because `plain` sets its own `opacity` (70 %). `--origam-btn---opacity-disabled` is therefore no longer read.
		 ********************************************************/
		&--disabled {
			cursor: not-allowed;
			opacity: 1;

			> #{$this}__overlay {
				--origam-btn__overlay---opacity: 0;
			}
		}

		&--loading {
			pointer-events: none;
			position: relative;
			overflow: hidden;
		}

		// Linear progress — strip overlay at the BOTTOM edge of the btn
		// (configurable to the top via the `--linear-position-top: 0`
		// token). Label / prepend / append stay visible — same pattern
		// as OrigamCard's linear loader.
		//
		// Two non-obvious bits:
		//  1. `:deep()` is required around `.origam-btn__progress`
		//     because Vue 3 scoped CSS does NOT match the ROOT of a
		//     child component (`<origam-progress>`), even when the
		//     class is propagated through. Without `:deep()` the
		//     selector silently no-ops.
		//  2. `!important` is required to win against the inline
		//     `width: 23px; height: 23px` that OrigamProgress's
		//     `useSize(props)` injects (the btn's progressProps sets
		//     `size: '23'` for the circular case — it leaks onto the
		//     linear branch and would render the strip as a 23×23
		//     square otherwise).
		&--loader-line {
			:deep(#{$this}__progress) {
				position: absolute !important;
				inset-inline: 0 !important;
				inset-block-end: var(--origam-btn__progress---linear-position, 0) !important;
				inset-block-start: var(--origam-btn__progress---linear-position-top, auto) !important;
				width: 100% !important;
				height: var(--origam-btn__progress---linear-height, 3px) !important;
				margin: 0 !important;
				z-index: 1;
				pointer-events: none;
			}
		}

		// Circular spinner (#1086, decision n°2 of #1073): the label stays visible and keeps its accessible name.
		// Default host (no prepend, no icon): in flow before the label, the button grows by spinner + gap.
		&--loader-circular {
			:deep(#{$this}__progress) {
				flex: none;
				margin-inline-end: 0.5em;
				pointer-events: none;
			}
		}

		// With a prepend (or an icon-only button) the spinner REPLACES it: same box, so the width is unchanged.
		&--spinner-prepend #{$this}__prepend,
		&--spinner-content #{$this}__content {
			position: relative;

			> :not(#{$this}__progress) {
				opacity: 0;
			}

			:deep(#{$this}__progress) {
				position: absolute !important;
				inset: 0 !important;
				width: 100% !important;
				height: 100% !important;
				margin: 0 !important;
			}
		}

		&--stacked {
			#{$this}__loader {
				grid-template-areas: "prepend" "content" "append";
				grid-template-columns: auto;
				grid-template-rows: max-content max-content max-content;
				justify-items: center;
				align-content: center;
			}

			#{$this}__content {
				flex-direction: column;
				line-height: 1.25;
				white-space: normal;
			}

			#{$this}__prepend,
			#{$this}__append,
			#{$this}__content > :deep(.origam-icon--start),
			#{$this}__content > :deep(.origam-icon--end) {
				margin-inline: 0;
			}

			#{$this}__prepend,
			#{$this}__content > :deep(.origam-icon--start) {
				margin-bottom: 4px;
			}

			#{$this}__append,
			#{$this}__content > :deep(.origam-icon--end) {
				margin-top: 4px;
			}

			&#{$this}--size-x-small {
				--origam-btn---height: 56px;
				font-size: 0.625rem;
				min-width: 56px;
				padding-inline: calc(12px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));
			}

			&#{$this}--size-small {
				--origam-btn---height: 64px;
				font-size: 0.75rem;
				min-width: 64px;
				padding-inline: calc(14px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));
			}

			&#{$this}--size-default {
				--origam-btn---height: 72px;
				font-size: 0.875rem;
				min-width: 72px;
				padding-inline: calc(16px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));
			}

			&#{$this}--size-large {
				--origam-btn---height: 80px;
				font-size: 1rem;
				min-width: 80px;
				padding-inline: calc(18px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));
			}

			&#{$this}--size-x-large {
				--origam-btn---height: 88px;
				font-size: 1.125rem;
				min-width: 88px;
				padding-inline: calc(20px + var(--origam-btn---density-padding-x, 0px) - var(--origam-btn---border-compensation, 0px));
			}

			&#{$this}--density-comfortable {
				--origam-btn---density: 16px;
			}

			&#{$this}--density-compact {
				--origam-btn---density: -24px;
			}
		}

		&--slim {
			padding-inline: 8px;
		}

		// #1093 — le libelle reste sur UNE ligne (`__content { white-space: nowrap }`)
		// sauf demande : `wrap` le laisse passer a la ligne. Le bouton grandit alors
		// (sa hauteur est un minimum, #1094) au lieu de laisser le texte deborder.
		// `text-align: center` : un `<a>` / `<span>` ne centre pas ses lignes seul.
		&--wrap {
			#{$this}__content {
				white-space: normal;
				text-align: var(--origam-btn__content---text-align, center);
			}
		}

		&--rounded {
			--origam-btn---border-radius: var(--origam-btn---border-radius-rounded, var(--origam-radius---2xl, 24px));

			&#{$this}--icon {
				--origam-btn---border-radius: var(--origam-btn---border-radius, 4px);
			}
		}

		&--rounded-x-small {
			--origam-btn---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-btn---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-btn---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-btn---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-btn---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-btn---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-btn---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-btn---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-btn---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-btn---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		&__content,
		&__prepend,
		&__append {
			align-items: center;
			display: flex;

			transition: transform, opacity 0.2s cubic-bezier(0.4, 0, 0.2, 1);
		}

		&__prepend {
			@at-root :global(#{&}) {
				grid-area: prepend;

				margin-inline-start: var(--origam-btn__prepend---margin-inline-start);
				margin-inline-end: var(--origam-btn__prepend---margin-inline-end);
			}
		}

		&__append {
			@at-root :global(#{&}) {
				grid-area: append;

				margin-inline-start: var(--origam-btn__append---margin-inline-start);
				margin-inline-end: var(--origam-btn__append---margin-inline-end);
			}
		}

		&__content {
			@at-root :global(#{&}) {
				grid-area: content;
				justify-content: var(--origam-btn__content---justify-content, center);
				white-space: nowrap;

				margin-inline-start: var(--origam-btn__content---margin-inline-start);
				margin-inline-end: var(--origam-btn__content---margin-inline-end);
			}

			> :deep(.origam-icon--start) {
				--origam-btn__content---margin-inline-start: calc(var(--origam-btn---height) / -9);
				--origam-btn__content---margin-inline-end: calc(var(--origam-btn---height) / 4.5);
			}

			> :deep(.origam-icon--end) {
				--origam-btn__content---margin-inline-start: calc(var(--origam-btn---height) / 4.5);
				--origam-btn__content---margin-inline-end: calc(var(--origam-btn---height) / -9);
			}
		}

		&__overlay {
			@at-root :global(#{&}) {
				background-color: var(--origam-color__overlay---scrim);
				border-radius: inherit;
				opacity: var(--origam-btn__overlay---opacity, 0);
				transition: opacity 0.2s ease-in-out;
			}
		}

		&__overlay,
		&__underlay {
			position: absolute;
			top: 0;
			left: 0;
			width: 100%;
			height: 100%;
			pointer-events: none;
		}
	}
</style>

<style
		lang="scss"
		scoped
>
	.origam-btn {
		@at-root :global(#{&}) {
			--origam-btn__content---margin-inline-start: 0;
			--origam-btn__content---margin-inline-end: 0;

			--origam-btn__append---margin-inline-end: calc(var(--origam-btn---height) / -9);
			--origam-btn__append---margin-inline-start: calc(var(--origam-btn---height) / 4.5);

			--origam-btn__prepend---margin-inline-start: calc(var(--origam-btn---height) / -9);
			--origam-btn__prepend---margin-inline-end: calc(var(--origam-btn---height) / 4.5);
		}
	}
</style>
