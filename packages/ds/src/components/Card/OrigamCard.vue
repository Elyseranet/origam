<template>
	<component
			:is="rootTag"
			:id="id"
			ref="root"
			v-ripple="isClickable && ripple"
			v-contrast
			:class="cardClasses"
			:href="rootHref"
			:role="cardRole"
			:style="cardStyles"
			:tabindex="cardTabindex"
			@click="handleClick"
			@keydown="handleKeydown"
			@mouseenter="mouseenterHandler"
			@mouseleave="mouseleaveHandler"
	>
    <span
		    v-if="isClickable"
		    key="overlay"
		    class="origam-card__overlay"
    />
		<span
				key="underlay"
				class="origam-card__underlay"
		/>

		<slot name="wrapper">
			<template v-if="hasLoading">
				<slot name="loader">
					<origam-skeleton-group
							v-if="isSkeleton"
							class="origam-card__skeleton"
							v-bind="skeletonOverrides.group"
					>
						<origam-skeleton
								v-if="hasAsset"
								variant="rectangular"
								class="origam-card__skeleton-media"
								v-bind="skeletonOverrides.block"
						/>
						<origam-skeleton
								variant="text"
								class="origam-card__skeleton-title"
								v-bind="skeletonOverrides.block"
						/>
						<origam-skeleton
								variant="text"
								class="origam-card__skeleton-subtitle"
								v-bind="skeletonOverrides.block"
						/>
						<origam-skeleton
								variant="text"
								class="origam-card__skeleton-line"
								v-bind="skeletonOverrides.block"
						/>
						<origam-skeleton
								variant="text"
								class="origam-card__skeleton-line origam-card__skeleton-line--last"
								v-bind="skeletonOverrides.block"
						/>
						<template v-if="hasFooter">
							<origam-skeleton
									variant="pill"
									class="origam-card__skeleton-action"
									v-bind="skeletonOverrides.block"
							/>
							<origam-skeleton
									variant="pill"
									class="origam-card__skeleton-action"
									v-bind="skeletonOverrides.block"
							/>
						</template>
					</origam-skeleton-group>
					<div
							v-else
							class="origam-card__loader"
					>
						<origam-progress
								:active="true"
								:color="color"
								:indeterminate="loaderConfig.indeterminate"
								:model-value="loaderConfig.modelValue"
								:type="loaderConfig.kind === 'circular' ? PROGRESS_TYPE.CIRCULAR : PROGRESS_TYPE.LINEAR"
								:class="cardProgressClasses"
								:label="loadingText"
								thickness="4"
								v-bind="loaderConfig.overrides"
						/>
					</div>
				</slot>
			</template>

			<template v-if="!loaderConfig.isActive || loaderConfig.kind !== 'skeleton'">
				<template v-if="hasHeader">
					<slot name="header">
						<origam-card-header
								key="item"
								:append-aria-label="appendAriaLabel"
								:append-avatar="appendAvatar"
								:append-icon="appendIcon"
								:density="density"
								:prepend-aria-label="prependAriaLabel"
								:prepend-avatar="prependAvatar"
								:prepend-icon="prependIcon"
								:subtitle="subtitle"
								:title="title"
								:title-id="titleId"
								class="origam-card__header"
								@click:prepend="handleClickPrepend"
								@click:append="handleClickAppend"
						>
							<template
									v-if="slots['header.append']"
									#append
							>
								<slot name="header.append"/>
							</template>

							<template
									v-if="slots['header.prepend']"
									#prepend
							>
								<slot name="header.prepend"/>
							</template>

							<template
									v-if="slots['header.title']"
									#title
							>
								<slot name="header.title"/>
							</template>

							<template
									v-else-if="isStretched"
									#title
							>
								<a
										class="origam-card__link"
										:href="link.href.value"
										@click="handleLinkClick"
								>{{ title }}</a>
							</template>

							<template
									v-if="slots['header.subtitle']"
									#subtitle
							>
								<slot name="header.subtitle"/>
							</template>

							<template
									v-if="slots['header.content']"
									#default
							>
								<slot name="header.content"/>
							</template>
						</origam-card-header>
					</slot>
				</template>

				<template v-if="hasAsset">
					<div
							key="image"
							class="origam-card__asset"
					>
						<slot name="asset">
							<origam-img
									key="image-img"
									:src="image"
									class="origam-card__image"
									cover
							/>
						</slot>
					</div>
				</template>

				<div
						class="origam-card__content"
						:style="contentStyles"
				>
					<template v-if="hasText">
						<slot name="text">
							<origam-card-text
									key="text"
									:density="density"
									:text="text"
									class="origam-card__text"
							/>
						</slot>
					</template>

					<slot name="default"/>
				</div>

				<template v-if="hasFooter">
					<div class="origam-card__footer">
						<slot name="footer"/>
					</div>
				</template>
			</template>
		</slot>
	</component>
</template><script
		lang="ts"
		setup
>
	import OrigamCardHeader from './OrigamCardHeader.vue'
	import OrigamCardText from './OrigamCardText.vue'
	import OrigamImg from '../Img/OrigamImg.vue'
	import OrigamProgress from '../Progress/OrigamProgress.vue'
	import OrigamSkeleton from '../Skeleton/OrigamSkeleton.vue'
	import OrigamSkeletonGroup from '../Skeleton/OrigamSkeletonGroup.vue'

	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useContent } from '../../composables/Commons/content.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useLink } from '../../composables/Commons/link.composable'
	import { useLoader } from '../../composables/Commons/loader.composable'
	import { useLocation } from '../../composables/Commons/location.composable'
	import { usePosition } from '../../composables/Commons/position.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import vContrast from '../../directives/Contrast/contrast.directive'
	import vRipple from '../../directives/Ripple/ripple.directive'

	import { CARD_INTERACTIVE_CHILD_SELECTOR } from '../../consts/Card/card.const'
	import { DENSITY } from '../../enums/Commons/density.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LOADER_KIND } from '../../enums/Commons/loader.enum'
	import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'

	import { splitSkeletonOverrides } from '../../utils/Skeleton/skeleton.util'

	import type { ICardProps, ICardEmits, ICardSlots } from '../../interfaces/Card/card.interface'


	import { computed, ref, StyleValue, toRef, useAttrs, useSlots } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits and link resolution for the Card component.
	 ********************************************************/
	const props = withDefaults(defineProps<ICardProps>(), {ripple: true, density: DENSITY.DEFAULT, tag: 'div'})

	defineEmits<ICardEmits>()

	defineSlots<ICardSlots>()

	const {filterProps} = useProps<ICardProps>(props)

	const attrs = useAttrs()

	const link = useLink(props, attrs)

	const root = ref<HTMLElement>()

	/*********************************************************
	 * Adjacent (prepend / append) & clickability
	 *
	 * @description
	 * Resolves prepend/append icons, click handlers and the
	 * clickable flag that enables ripple + overlay.
	 ********************************************************/
	// `useStateEffect` produces inline `color: …` / `background-color: …`
	// declarations from intent props (`color`, `bgColor`) and also reacts
	// to hover/active states by swapping in the `hover` / `active` object
	// prop's `color` / `bgColor` overrides (or auto-darken via color-mix
	// when no explicit override is provided).
	//
	// Pre-fix Card used `useBothColor` — the legacy composable — which
	// is stateless: passing `<origam-card :hover="{ color: 'success' }">`
	// was a silent no-op because the composable never saw `isHover.value`.
	// We now wire `useStateFlag` (hover + active) so the resting / hover /
	// pressed cycles cascade through the same intent system as Btn /
	// BottomNav / Alert.

	/*********************************************************
	 * Effect
	 ********************************************************/

	const {isOn: isHover, config: hoverState, classes: hoverClasses, set: onMouseenter, unset: onMouseleave} = useStateFlag(props, {state: 'hover'})
	const {isOn: isActive, config: activeState, classes: activeClasses, toggle: onActive} = useStateFlag(props, {state: 'active'})

	/*********************************************************
	 * Color
	 ********************************************************/

	// `useElevation` (inside `useStateEffect` below) treats `flat` as a hard
	// "no shadow, ever" override of `elevation` — by design, for the case
	// where a consumer sets BOTH props explicitly on the same instance.
	// Since the ADR-005 resolver, `flat` can also resolve
	// from `theme.components['origam-card'].flat` (the origam base theme
	// defaults every card to `flat: true`) — so a consumer who explicitly
	// passes only `elevation` (e.g. the free-form custom box-shadow escape
	// hatch) had their explicit choice silently suppressed by the THEME's
	// flat default, even though `elevation` itself correctly resolved via
	// the resolver's own explicit-prop-wins precedence. `props.elevation` is
	// non-null ONLY when a consumer explicitly sets it (the origam base
	// theme never sets `elevation` on `origam-card`) — a reliable, low-risk
	// signal to stop `flat` from suppressing that explicit choice, without
	// touching the shared `useElevation`/`useStateEffect` composables used
	// by other components. `origam-card--flat` (the visual/hover modifier
	// class) is unaffected — only the value fed to useElevation's shadow
	// suppression is adjusted.
	const flatForElevation = computed(() => props.elevation != null ? false : props.flat)

	// Single state-aware composable for ALL 8 visual axes
	// (color/bgColor/border/rounded/elevation/padding/margin/gap).
	// Hover / active object overrides (e.g. `:hover="{ border: 'thick' }"`)
	// flow through here uniformly; previously these axes were each
	// resolved by their own per-axis composable AND missed the state
	// swap entirely.
	/*********************************************************
	 * paintedHover (#1765)
	 *
	 * @description
	 * A card that is not clickable (no href/to/onClick/link) does not PAINT hover
	 * (no darkening, no hover class); the listeners stay bound, so `update:hover`
	 * is still emitted. An explicit `hover` prop (true or object) still opts in.
	 ********************************************************/
	const paintedHover = computed(() => isHover.value && (isClickable.value || !!props.hover))
	const paintedHoverClasses = computed(() => (paintedHover.value ? hoverClasses.value : []))

	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(
			props,
			paintedHover,
			isActive as unknown as import('vue').ComputedRef<boolean>,
			hoverState,
			activeState,
			computed(() => !!props.disabled),
			{flat: flatForElevation},
	)

	/*********************************************************
	 * Icon
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {
		onClickPrepend: handleClickPrepend,
		onClickAppend: handleClickAppend,
		hasAppend,
		hasPrepend
	} = useAdjacent(props, toRef(props, 'prependIcon'), toRef(props, 'appendIcon'))

	/*********************************************************
	 * isStretched (#1735)
	 *
	 * @description
	 * `stretchedLink` + `href`/`to`: the root stays a plain element (no `<a>`
	 * wrapping interactive children) and the title link covers the card with
	 * a `::after`. The card has no ripple/veil/role of its own: one focusable
	 * link only.
	 ********************************************************/
	const isStretched = computed(() => !!props.stretchedLink && link.isLink.value)
	const rootTag = computed(() => (isStretched.value ? props.tag ?? 'div' : link.tag.value))
	const rootHref = computed(() => (isStretched.value ? undefined : link.href.value))
	const handleLinkClick = (event: MouseEvent) => {
		link.navigate?.(event)
	}

	// `isClickable` drives the ripple, the `__overlay` element, the
	// `--link` modifier class and the click-to-navigate bridge. It must be
	// true whenever the card is interactive for any reason — i.e. when
	// EITHER of the following holds:
	//   • `props.link` toggles explicit router-link mode
	//   • `link.isClickable.value` — useLink detects an `href`, a `to`,
	//     OR an `onClick` listener (on attrs or props)
	//
	// Unlike `OrigamChip` / `OrigamListItem`, Card has no group notion, so
	// there is no `!!group` disjunct to carry over here.
	//
	// Pre-fix the chain was `… && props.link && (props.link || …)`. The
	// middle `props.link` short-circuited the whole parenthesis to false
	// whenever the consumer didn't opt into link mode, making
	// `link.isClickable.value` dead code — an `href`-only card rendered as
	// an `<a>` but stayed visually and behaviourally inert. Same repair as
	// `OrigamListItem` and `OrigamChip` before it.
	const isClickable = computed(() => {
		return !props.disabled && !isStretched.value && (props.link || link.isClickable.value)
	})

	/*********************************************************
	 * isHoverable
	 *
	 * @description
	 * Gates whether `@mouseenter`/`@mouseleave` are even wired to the root
	 * element. Mirrors the guard the hand-rolled `origam-card--hover` class
	 * has always carried (`props.hover && !(props.disabled || props.flat)`)
	 * minus the `props.hover` check, since a real mouse hover — not just a
	 * forced `hover` prop — must also respect it.
	 *
	 * @description
	 * Before this, `onMouseenter`/`onMouseleave` (from `useStateFlag`) were
	 * bound unconditionally: a `flat` or `disabled` Card still flipped
	 * `isHover` to `true` on real mouse hover, which now that
	 * `useStateFlag`'s hover suffix resolves to a real `&--hover` rule
	 * (`--hover`, not the dead `--hovered`) painted `cursor:pointer` + a
	 * ripple overlay + `box-shadow-hover` on cards that were never meant to
	 * look interactive. This restores the original intent — a decorative
	 * Card stops reacting to hover — without duplicating the hand-rolled
	 * class's condition (see `cardClasses` below, still gated on
	 * `props.hover` specifically).
	 ********************************************************/
	const isHoverable = computed(() => {
		return !props.disabled && !props.flat
	})

	/*********************************************************
	 * mouseenterHandler / mouseleaveHandler
	 *
	 * @description
	 * Template-safe wrappers around `isHoverable` — keeps the conditional
	 * out of the `<template>` (repo convention: no expressions in event
	 * bindings). Binding `undefined` removes the native listener entirely
	 * (Vue's `patchEvent` treats a nullish handler as "no listener"), it
	 * does not merely no-op it.
	 ********************************************************/
	const mouseenterHandler = computed(() => (isHoverable.value ? onMouseenter : undefined))
	const mouseleaveHandler = computed(() => (isHoverable.value ? onMouseleave : undefined))

	// Combined click handler — drives both `isActive` (so `activeColor`
	// / `activeBgColor` resolve via `useStateEffect`) and the link
	// navigation when the Card is interactive (`link` prop / clickable).

	/*********************************************************
	 * isChildClick (#1765)
	 *
	 * @description
	 * Only a clickable card has an active state, and a click handled by an interactive
	 * child (expansion panel header, button…) is not a click on the card.
	 ********************************************************/
	const isChildClick = (event: MouseEvent) => {
		const hit = (event.target as Element | null)?.closest?.(CARD_INTERACTIVE_CHILD_SELECTOR)

		return !!hit && hit !== root.value && !!root.value?.contains(hit)
	}

	const handleClick = (event: MouseEvent) => {
		if (isClickable.value && !isChildClick(event)) onActive()
		if (isClickable.value && link.navigate) {
			link.navigate(event)
		}
	}

	/*********************************************************
	 * cardRole / cardTabindex (#392)
	 *
	 * @description
	 * A Card rendered with `href`/`to` is a native `<a>` — already
	 * focusable, already announced as a link, `role="button"` on top of
	 * that would misrepresent it. A Card made clickable only through a
	 * `@click` listener or the `link` prop (no URL to navigate to) stays
	 * a `<div>` (or `tag`): a `<button>` is not an option here because
	 * it is phrasing content and cannot legally contain the flow content
	 * a Card renders (header, image, footer slots, …) — the content
	 * model rejects it outright, so ARIA is the only remaining option,
	 * not a shortcut around the native element. `role="button"` +
	 * `tabindex="0"` restore the semantics a native control would have
	 * given for free.
	 * @description
	 * A purely decorative Card (`isClickable` false) must NOT become
	 * focusable — the symmetric defect flagged in #392 alongside the
	 * missing tabindex/role.
	 ********************************************************/
	const cardRole = computed(() => {
		return isClickable.value && !link.isLink.value ? 'button' : undefined
	})
	const cardTabindex = computed(() => {
		if (props.disabled) return -1
		return isClickable.value && !link.isLink.value ? 0 : undefined
	})

	/*********************************************************
	 * handleKeydown (#392)
	 *
	 * @description
	 * Native `<a href>` already activates on Enter and needs no help;
	 * this handler only runs for the ARIA-button `<div>` path
	 * (`isClickable && !link.isLink`). Enter AND Space both activate —
	 * Space is prevented from scrolling the page, matching the WAI-ARIA
	 * button pattern.
	 * @description
	 * Dispatches a real `click()` on the root element instead of
	 * re-implementing the click behaviour here: Card never declares
	 * `click` as its own emit (see `ICardEmits`), so a consumer's
	 * `@click="fn"` reaches the root purely through Vue's automatic
	 * `$attrs` fallthrough merge, not through anything this component's
	 * script can call directly. A synthetic `click()` re-triggers that
	 * exact same native event path — both `handleClick` and the
	 * consumer's own listener — instead of guessing at how to invoke an
	 * attrs-only handler by hand (same bridging pattern already used by
	 * `OrigamFileField` / `OrigamSwitch`).
	 ********************************************************/
	const handleKeydown = (event: KeyboardEvent) => {
		if (!isClickable.value || link.isLink.value) return

		if (event.key === KEYBOARD_VALUES.ENTER || event.key === ' ') {
			event.preventDefault()
			root.value?.click()
		}
	}

	/*********************************************************
	 * Loader
	 *
	 * @description
	 * Controls the card loader slot and progress renderer.
	 *
	 * @description
	 * `loadingText` is handed to the ACTIVE renderer's `label` prop in the
	 * template — `<origam-skeleton>` and `<origam-progress>` both already
	 * own the "locale key -> aria-label" wiring (`t(props.label)`, default
	 * key `'origam.loading'`), so nothing is re-implemented here and the
	 * default announcement stays the shared one. Bound BEFORE
	 * `v-bind="loaderConfig.overrides"` so a per-instance
	 * `loading="{ type, label }"` still wins.
	 ********************************************************/
	const {loaderClasses, loaderConfig} = useLoader(props, LOADER_KIND.LINE)

	const slots = useSlots()

	/*********************************************************
	 * Skeleton silhouette
	 *
	 * @description
	 * `loading="{ type: 'skeleton' }"` draws the card's own anatomy — media,
	 * title, subtitle, two lines, actions — as light primitives inside ONE
	 * `<OrigamSkeletonGroup>`: one announcement for the zone, one pulse
	 * clock, no wrapper and no per-instance `<style>`. Only the parts the
	 * card really has are drawn (media when there is an `image` / `#asset`,
	 * actions when there is a `#footer`).
	 ********************************************************/
	const isSkeleton = computed(() => loaderConfig.value.isActive && loaderConfig.value.kind === LOADER_KIND.SKELETON)

	const skeletonOverrides = computed(() => splitSkeletonOverrides(loaderConfig.value.overrides, props.loadingText))

	const hasLoading = computed(() => {
		// `loaderConfig` is a `ComputedRef<IResolvedLoader>` from
		// `useLoader`. In `<script setup>` JS the ref must be unwrapped via
		// `.value` to read its fields — pre-fix this read `loaderConfig
		// .isActive` (a property of the Ref object itself, always
		// `undefined`) so `hasLoading` was permanently falsy and the
		// `<template v-if="hasLoading">` block — including the
		// `<origam-card__loader>` div with the linear/circular/skeleton
		// renderer — never mounted. The Card was visually marked
		// `origam-card--loading` (because `loaderClasses` does the
		// auto-unwrap correctly) yet rendered no loader, breaking the
		// "Loading shapes" e2e suite. Btn already uses the correct
		// `loaderConfig.value.isActive` form.
		return slots.loader || loaderConfig.value.isActive
	})

	/*********************************************************
	 * Slots
	 *
	 * @description
	 * Computed flags controlling header, asset, text and
	 * footer section rendering.
	 ********************************************************/
	const hasTitle = computed(() => {
		return slots['header.title'] || props.title != null
	})
	const hasSubtitle = computed(() => {
		return slots['header.subtitle'] || props.subtitle != null
	})
	const hasAsset = computed(() => {
		return !!(slots.asset || props.image)
	})
	const hasFooter = computed(() => {
		return slots.footer
	})
	const hasHeader = computed(() => {
		return slots.header || hasTitle.value || hasSubtitle.value || hasPrepend.value || hasAppend.value
	})
	const hasText = computed(() => {
		return slots.text || props.text != null
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes all border, color, elevation, loader and
	 * layout classes/styles onto the root element.
	 ********************************************************/
	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	const {locationStyles} = useLocation(props)
	const {positionClasses} = usePosition(props)
	// border / rounded / elevation / padding / margin all come from
	// `useStateEffect` above — state-aware versions that honour
	// `:hover="{ … }"` / `:active="{ … }"` overrides.

	const cardStyles = computed(() => {
		return [
			borderStyles.value,
			colorStyles.value,
			dimensionStyles.value,
			elevationStyles.value,
			locationStyles.value,
			roundedStyles.value,
			marginStyles.value,
			paddingStyles.value,
			props.style
		] as StyleValue
	})
	/*********************************************************
	 * contentStyles
	 *
	 * @description
	 * Instance-level `contentDisplay` rides INLINE on the wrapper itself, not as a custom property on the root.
	 * A custom property would inherit into any Card nested in the slot and flatten its content too.
	 ********************************************************/
	const {contentStyles} = useContent(props)
	const cardProgressClasses = computed(() => {
		return [
			'origam-card__progress',
			`origam-card__progress--${loaderConfig.value.kind === 'line' ? 'linear' : loaderConfig.value.kind}`
		]
	})
	const cardClasses = computed(() => {
		return [
			'origam-card',
			{
				'origam-card--disabled': props.disabled,
				'origam-card--flat': props.flat,
				'origam-card--hover': props.hover && !(props.disabled || props.flat),
				'origam-card--link': isClickable.value,
				'origam-card--stretched-link': isStretched.value
			},
			borderClasses.value,
			colorClasses.value,
			densityClasses.value,
			elevationClasses.value,
			paintedHoverClasses.value,
			activeClasses.value,
			loaderClasses.value,
			positionClasses.value,
			roundedClasses.value,
			marginClasses.value,
			paddingClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(cardStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-card__loader---overlay-background`: derived from the
	 * card background of the instance (`color-mix`).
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
		isLoaded
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-card {
		$this: &;

		@at-root :global(#{&}) {
			display: var(--origam-card---display);
			overflow: var(--origam-card---overflow);
			overflow-wrap: var(--origam-card---overflow-wrap);
			position: var(--origam-card---position);
			z-index: var(--origam-card---z-index);

			text-decoration: var(--origam-card---text-decoration);
			transition-duration: var(--origam-card---transition-duration);
			transition-property: var(--origam-card---transition-property);
			transition-timing-function: var(--origam-card---transition-timing-function);

			pointer-events: var(--origam-card---pointer-events);
			user-select: var(--origam-card---user-select);
			cursor: var(--origam-card---cursor);

			background-color: var(--origam-card---background);
			backdrop-filter: var(--origam-card---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-card---backdrop-filter, none);
			box-shadow: var(--origam-card---box-shadow);
			color: var(--origam-card---color);
		}

		// ⛔ #950 — zero-specificity defaults. `:where(&)` compiles to
		// `:where(.origam-card[data-v-hash])` = (0,0,0), so the
		// scale-driven utility classes (`.origam--p-6`, `.origam--m-6`)
		// win the cascade. Without it the scoped compiler pushes this rule
		// to (0,2,0), beats the utility's (0,1,0), and the scale form of
		// both props goes silently inert. Only the DEFAULT is lowered —
		// modifier / state rules keep their (0,2,0) and still win.
		// (`useRounded` already carried this lesson naming Card as the
		// victim; #950 is where it finally reached the padding channel.)
		:where(&) {
			padding-block-start: calc(var(--origam-card---padding-block-start) + var(--origam-card---density));
			padding-block-end: calc(var(--origam-card---padding-block-end) + var(--origam-card---density));
			padding-inline-start: calc(var(--origam-card---padding-inline-start) + var(--origam-card---density));
			padding-inline-end: calc(var(--origam-card---padding-inline-end) + var(--origam-card---density));

			margin-block-start: var(--origam-card---margin-block-start);
			margin-block-end: var(--origam-card---margin-block-end);
			margin-inline-start: var(--origam-card---margin-inline-start);
			margin-inline-end: var(--origam-card---margin-inline-end);
		}

		@at-root :global(#{&}) {
			border-color: var(--origam-card---border-color);
			border-style: var(--origam-card---border-style);
			border-top-width: var(--origam-card---border-top-width, 0);
			border-right-width: var(--origam-card---border-right-width, 0);
			border-bottom-width: var(--origam-card---border-bottom-width, 0);
			border-left-width: var(--origam-card---border-left-width, 0);
			border-start-start-radius: var(--origam-card---border-start-start-radius, 0);
			border-start-end-radius: var(--origam-card---border-start-end-radius, 0);
			border-end-end-radius: var(--origam-card---border-end-end-radius, 0);
			border-end-start-radius: var(--origam-card---border-end-start-radius, 0);
		}

		&__content {
			@at-root :global(#{&}) {
				display: var(--origam-card__content---display, block);
				flex-direction: var(--origam-card__content---flex-direction, row);
				gap: var(--origam-card__content---gap, 0);
			}
		}

		&__asset {
			@at-root :global(#{&}) {
				aspect-ratio: var(--origam-card__asset---aspect-ratio, 16 / 9);
				overflow: hidden;
			}
		}

		&__overlay {
			@at-root :global(#{&}) {
				background-color: var(--origam-card__overlay---background-color, var(--origam-color__overlay---scrim));
				border-radius: var(--origam-card__overlay---border-radius, inherit);
				opacity: var(--origam-card__overlay---opacity, 0);
				pointer-events: var(--origam-card__overlay---pointer-events, none);
				position: var(--origam-card__overlay---position, absolute);
				bottom: var(--origam-card__overlay---position-bottom, 0);
				left: var(--origam-card__overlay---position-left, 0);
				right: var(--origam-card__overlay---position-right, 0);
				top: var(--origam-card__overlay---position-top, 0);
				transition-property: var(--origam-card__overlay---transition-property, opacity);
				transition-duration: var(--origam-card__overlay---transition-duration, 0.2s);
				transition-timing-function: var(--origam-card__overlay---transition-timing-function, ease-in-out);
			}
		}

		&__underlay {
			@at-root :global(#{&}) {
				position: var(--origam-card__underlay---position, absolute);
			}
		}

		// Content only: the overlay owns its opacity (scrim, 0 at rest).
		> *:not(#{$this}__overlay):not(#{$this}__underlay) {
			opacity: var(--origam-card---opacity);
		}

		&--border {
			--origam-card---border-top-width: thin;
			--origam-card---border-right-width: thin;
			--origam-card---border-bottom-width: thin;
			--origam-card---border-left-width: thin;
		}

		&--border-top {
			--origam-card---border-top-width: thin;
			--origam-card---border-right-width: 0;
			--origam-card---border-bottom-width: 0;
			--origam-card---border-left-width: 0;
		}

		&--border-right {
			--origam-card---border-top-width: 0;
			--origam-card---border-right-width: thin;
			--origam-card---border-bottom-width: 0;
			--origam-card---border-left-width: 0;
		}

		&--border-bottom {
			--origam-card---border-top-width: 0;
			--origam-card---border-right-width: 0;
			--origam-card---border-bottom-width: thin;
			--origam-card---border-left-width: 0;
		}

		&--border-left {
			--origam-card---border-top-width: 0;
			--origam-card---border-right-width: 0;
			--origam-card---border-bottom-width: 0;
			--origam-card---border-left-width: thin;
		}

		&--rounded {
			--origam-card---border-start-start-radius: var(--origam-card---border-radius-rounded, 4px);
			--origam-card---border-start-end-radius: var(--origam-card---border-radius-rounded, 4px);
			--origam-card---border-end-end-radius: var(--origam-card---border-radius-rounded, 4px);
			--origam-card---border-end-start-radius: var(--origam-card---border-radius-rounded, 4px);
		}

		&--loading {
			min-width: var(--origam-card--loading---min-width, 240px);
			min-height: var(--origam-card--loading---min-height, 120px);
		}

		&__loader {
			@at-root :global(#{&}) {
				position: relative;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				min-height: var(--origam-card__loader---min-height, 4px);
			}

			:deep(.origam-progress--linear) {
				position: absolute;
				inset-inline: 0;
				inset-block-start: 0;
				width: 100%;
				height: var(--origam-card__progress---linear-height, 4px);
			}

			:deep(.origam-progress--circular) {
				margin: var(--origam-card__progress---circular-margin, 24px auto);
			}
		}

		// The silhouette is a grid of light primitives (no wrapper): two
		// columns so the two actions sit side by side, every other part spans
		// both. `>` keeps the selectors above the primitives' own scoped
		// rules, whatever the order the sheets load in.
		&__skeleton {
			grid-template-columns: auto 1fr;
			padding: var(--origam-card__skeleton---padding);

			> * {
				grid-column: 1 / -1;
			}

			> .origam-card__skeleton-media {
				height: auto;
				aspect-ratio: var(--origam-card__asset---aspect-ratio, 16 / 9);
			}

			> .origam-card__skeleton-title {
				width: 62%;
			}

			> .origam-card__skeleton-subtitle {
				width: 38%;
			}

			> .origam-card__skeleton-line--last {
				width: 84%;
			}

			> .origam-card__skeleton-action {
				grid-column: auto;
			}
		}

		&--loading &__loader:has(.origam-card__progress--circular) {
			position: absolute;
			inset: 0;
			z-index: var(--origam-card__loader---z-index, 3);
			min-height: 0;
			border-radius: inherit;
			// ⛔ LEFT UNDECLARED ON PURPOSE (#593). Declaring this token in the token
			// sheets would substitute the `color-mix()` at `:root`, where
			// `--origam-card---background` holds the root default — freezing the
			// scrim to that one colour. Undeclared, the fallback is evaluated on THIS
			// element, so the mix follows whatever background the card actually
			// carries. Wiring it would cost that and buy a channel that
			// `--origam-card---background` already covers.
			background-color: var(--origam-card__loader---overlay-background, color-mix(in srgb, var(--origam-card---background) 62%, transparent));

			:deep(.origam-progress--circular) {
				margin: 0;
			}
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-card---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-card---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-card---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-card---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		&--absolute {
			--origam-card---position: absolute;
		}

		&--fixed {
			--origam-card---position: fixed;
		}

		&--density-default {
			--origam-card---density: 0px;
		}

		&--density-compact {
			--origam-card---density: -8px;
		}

		&--density-comfortable {
			--origam-card---density: 8px;
		}

		&:hover,
		&:focus-visible,
		&:focus {
			> #{$this}__overlay {
				--origam-card__overlay---opacity: var(--origam-card---overlay-opacity-hover, 0.12);
			}
		}

		&--active,
		[aria-haspopup=menu][aria-expanded=true] {
			> #{$this}__overlay {
				--origam-card__overlay---opacity: var(--origam-card---overlay-opacity-hover, 0.12);
			}

			&:hover,
			&:focus-visible,
			&:focus {
				> #{$this}__overlay {
					--origam-card__overlay---opacity: var(--origam-card---overlay-opacity-hover, 0.12);
				}
			}
		}

		&--disabled {
			--origam-card---pointer-events: none;
			--origam-card---user-select: none;

			> * {
				--origam-card---opacity: var(--origam-card---opacity-disabled, 0.6);
			}
		}

		&--flat {
			--origam-card---box-shadow: none;
		}

		&--link {
			--origam-card---cursor: pointer;
		}

		// #1735 — stretched link: the title link covers the card, interactive
		// descendants sit above it, no veil (the card has no `__overlay` here).
		&--stretched-link {
			--origam-card---cursor: pointer;

			// the header is `position: relative`: it would contain the link's `::after`
			#{$this}__header {
				--origam-card-header---position: static;
			}

			#{$this}__link {
				color: inherit;
				text-decoration: none;

				&::after {
					content: "";
					inset: 0;
					position: absolute;
				}

				&:focus-visible {
					outline: none;

					&::after {
						border-radius: inherit;
						outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
						outline-offset: calc(-1 * var(--origam-border__width---2, 2px));
					}
				}
			}

			:is(a[href], button, input, select, textarea, summary, label, [role="button"], [role="link"]):not(#{$this}__link) {
				position: relative;
				z-index: 1;
			}
		}

		&--hover {
			--origam-card---cursor: pointer;

			&:before {
				border-radius: var(--origam-card__before---border-radius, inherit);
				bottom: var(--origam-card__before---bottom, 0);
				content: var(--origam-card__before---content, "");
				display: var(--origam-card__before---display, block);
				left: var(--origam-card__before---left, 0);
				pointer-events: var(--origam-card__before---pointer-events, none);
				position: var(--origam-card__before---position, absolute);
				right: var(--origam-card__before---right, 0);
				top: var(--origam-card__before---top, 0);
				transition: var(--origam-card__before---transition, inherit);
				opacity: var(--origam-card__before---opacity, 1);
				z-index: var(--origam-card__before---z-index, -1);
				box-shadow: var(--origam-card__before---box-shadow, var(--origam-card---before-box-shadow));
			}

			&:after {
				border-radius: var(--origam-card__after---border-radius, inherit);
				bottom: var(--origam-card__after---bottom, 0);
				content: var(--origam-card__after---content, "");
				display: var(--origam-card__after---display, block);
				left: var(--origam-card__after---left, 0);
				pointer-events: var(--origam-card__after---pointer-events, none);
				position: var(--origam-card__after---position, absolute);
				right: var(--origam-card__after---right, 0);
				top: var(--origam-card__after---top, 0);
				transition: var(--origam-card__after---transition, inherit);
				z-index: var(--origam-card__after---z-index, 1);
				opacity: var(--origam-card__after---opacity, 0);
				box-shadow: var(--origam-card__after---box-shadow, var(--origam-card---after-box-shadow));
			}

			&:hover {
				--origam-card---box-shadow: var(--origam-card---box-shadow-hover);

				&:after {
					--origam-card__after---opacity: 1;
				}

				&:before {
					--origam-card__after---opacity: 0;
				}
			}
		}
	}
</style>

<style
		lang="scss"
		scoped
>
	.origam-card {
		@at-root :global(#{&}) {
			--origam-card---border-width: var(--origam-card---border-top-width, var(--origam-card---border-top-width, 0px)) var(--origam-card---border-left-width, 0px) var(--origam-card---border-bottom-width, 0px) var(--origam-card---border-right-width, 0px);
			--origam-card---border-radius: var(--origam-card---border-start-start-radius, 0px) var(--origam-card---border-start-end-radius, 0px) var(--origam-card---border-end-start-radius, 0px) var(--origam-card---border-end-end-radius, 0px);
		}
	}
</style>
