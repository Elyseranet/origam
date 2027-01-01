<template>
	<origam-transition :transition="transition">
		<component
				:is="tag"
				v-if="isActive"
				:id="id"
				v-contrast
				:data-origam-color-locked="colorLocked"
				:class="bottomNavClasses"
				:aria-label="t('origam.bottom_nav.aria_label')"
				@mouseenter="handleMouseenter"
				@mouseleave="handleMouseleave"
		>
			<div class="origam-bottom-nav__content">
				<origam-defaults-provider :defaults="slotDefaults">
					<slot name="default">
						<template
								v-for="(item, index) in items"
								:key="index"
						>
							<slot
									:name="`item.${index}`"
									v-bind="{props: item}"
							>
								<slot
										name="item"
										v-bind="{props: item, index}"
								>
									<origam-btn
											ref="origamBtnRef"
											rounded="var(--origam-btn---border-radius, 0px)"
											class="origam-bottom-nav__btn"
											v-bind="item"
									/>
								</slot>
							</slot>
						</template>
					</slot>
				</origam-defaults-provider>
			</div>
		</component>
	</origam-transition>
</template>

<script
		lang="ts"
		setup
>
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamDefaultsProvider from '../DefaultsProvider/OrigamDefaultsProvider.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'
	import OrigamTranslateBottom from '../Transition/OrigamTranslateBottom.vue'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useGroup } from '../../composables/Commons/group.composable'
	import { useLayoutItem } from '../../composables/Commons/layoutItem.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSsrBoot } from '../../composables/Commons/ssrBoot.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { ORIGAM_BTN_TOGGLE_KEY } from '../../consts/Btn/btn-toggle.const'
	import { BLOCK } from '../../enums/Commons/anchor.enum'
	import { MODE } from '../../enums/Commons/mode.enum'

	import type { IBottomNavProps, IBottomNavEmits, IBottomNavSlots } from '../../interfaces/BottomNav/bottom-nav.interface'
	import type { IBreadcrumbItemProps } from '../../interfaces/Breadcrumb/breadcrumb-item.interface'

	import type { TOrigamBtn } from '../../types/Btn/btn.type'
	import type { TTransitionProps } from '../../types/Transition/transition.type'

	import { convertToUnit, int, omitUndefined } from '../../utils/Commons/commons.util'

	import { computed, provide, ref, StyleValue, toRef } from 'vue'
	import type { ComputedRef } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props and slot defaults propagation to child buttons
	 * via OrigamDefaultsProvider.
	 ********************************************************/
	const props = withDefaults(defineProps<IBottomNavProps>(), {
		tag: 'nav',
		name: 'bottom-navigation',
		modelValue: true,
		selectedClass: 'origam-bottom-nav__btn--selected',
		mode: MODE.VERTICAL,
		position: 'start',
		location: BLOCK.BOTTOM,
		items: () => [] as Array<TOrigamBtn>,
		// Default transition — slide up from the bottom of the viewport.
		// Passed as a component descriptor (not just a name string) so the
		// matching `<style>` block of `OrigamTranslateBottom` is guaranteed
		// to be injected globally; a bare name like
		// `'origam-transition--translate-bottom'` only works if the
		// component is already mounted somewhere else (fragile).
		transition: () => ({component: OrigamTranslateBottom}) as unknown as TTransitionProps
	})

	defineEmits<IBottomNavEmits>()

	defineSlots<IBottomNavSlots>()

	const {filterProps} = useProps<IBottomNavProps>(props)
	const {t} = useLocale()

	// When `color` is explicitly set, mark the element so `v-contrast` keeps
	// the chosen foreground instead of forcing black/white for legibility.
	const colorLocked = computed(() => (props.color ? 'true' : undefined))

	// Push visual-token props down to every descendant `<origam-btn>` (the
	// bottom-nav button children) as DEFAULTS — items that pass their own
	// props still win. The ADR-005 resolver picks this up automatically.
	// Forward ONLY what the consumer actually passed — see #263 and the same
	// guard on `OrigamBtnGroup` / `OrigamAvatarGroup`. A prop the consumer
	// never set must NOT be forwarded: `mergeDeep` (used by
	// `provideDefaults` to combine this map with an
	// ancestor/theme `'origam-btn'` entry) copies it unconditionally and
	// silently overwrites the theme default.
	//
	// A plain `omitUndefined` is NOT enough here: `color` / `bgColor` are
	// `TColor` (which includes `false`) and `hover` / `active` are
	// `boolean | IHoverState / IActiveState`, so Vue's boolean-prop coercion
	// resolves every one of them to the concrete value `false` when unset —
	// there is no `undefined` left to filter. `density` was the reverse case:
	// it leaked a bare `undefined`, which `mergeDeep` copies just the same and
	// which therefore ERASED any themed button density. Measured before the
	// fix: under a theme setting `'origam-btn': { color: 'success', density:
	// 'comfortable' }`, a standalone button rendered
	// `origam--color-success origam-btn--density-comfortable` while the very
	// same button inside `<origam-bottom-nav>` rendered neither.
	const wasPropPassed = usePassedProps(props)
	const slotDefaults = computed(() => ({
		'origam-btn': omitUndefined({
			density: wasPropPassed('density') ? props.density : undefined,
			variant: props.variant,
			color: wasPropPassed('color') ? props.color : undefined,
			bgColor: wasPropPassed('bgColor') ? props.bgColor : undefined,
			// New API: forward `hover` / `active` (boolean | object)
			// to each child OrigamBtn; the legacy split `hoverColor` /
			// `hoverBgColor` / `activeColor` / `activeBgColor` props no
			// longer exist on the parent or the children.
			hover: wasPropPassed('hover') ? props.hover : undefined,
			active: wasPropPassed('active') ? props.active : undefined
		})
	}))

	/*********************************************************
	 * Effect
	 *
	 * @description
	 * Hover, active, color and scroll-aware visibility state.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/
	const {isOn: isActive, classes: activeClasses} = useStateFlag(props, {state: 'active', source: 'modelValue'})
	const {classes: hoverClasses, set: handleMouseenter, unset: handleMouseleave} = useStateFlag(props, {state: 'hover'})
	// Phase 3 (Vague C) — class-first companion alongside inline styles.
	// `colorClasses` ships `.origam--bg-{intent}` / `.origam--color-{intent}`
	// ONLY for the resting state — `useStateEffect` returns `[]` for
	// hover/active so the inline `colorStyles` keeps owning those slots
	// (no utility class exists for `bgHover`/`bgActive` rungs).

	/*********************************************************
	 * Color
	 *
	 * @description
	 * The BottomNav is a CONTAINER — hover/active interaction
	 * effects belong to its child buttons, not to the nav surface
	 * itself. We deliberately feed `ref(false)` to `useStateEffect`
	 * for both `isHover` and `isActive` so:
	 *   • The resting bg stays on the intent's `bg` rung (same
	 *     teinte as the child buttons in their resting state).
	 *   • Hovering the nav doesn't darken the whole bar.
	 *   • `isActive` from `useStateFlag(props, {state: 'active', source: 'modelValue'})` means
	 *     "the nav is currently displayed" (drives slide-in), NOT
	 *     a pressed state — feeding it would resolve to `bgActive`
	 *     (color-mix -30 %) and paint the resting bar darker than
	 *     its buttons. The `hover` / `active` object props are still
	 *     propagated to the child OrigamBtn instances via
	 *     `slotDefaults` (see above) — that's where they take visual
	 *     effect.
	 ********************************************************/

	const { colorClasses, colorStyles, borderClasses, borderStyles, roundedClasses, roundedStyles, elevationClasses, elevationStyles, paddingClasses, paddingStyles, marginClasses, marginStyles } = useStateEffect(props, ref(false), ref(false))

	/*********************************************************
	 * Layout
	 *
	 * @description
	 * Registers as a layout item so sibling regions offset
	 * correctly; height accounts for density.
	 ********************************************************/
	const {ssrBootStyles} = useSsrBoot()

	/*********************************************************
	 * height
	 *
	 * @description
	 * Two DIFFERENT consumers need "the height minus 8px in compact
	 * density", and they must NOT share the same value:
	 *
	 * - `height` (numeric, px) — feeds `useLayoutItem`'s internal
	 *   offset/geometry math, which needs a plain number (it cannot
	 *   reactively resolve `vh`/`rem`/`%` to a live pixel value without
	 *   a `ResizeObserver`). #384 — `Number(props.height)` returned NaN
	 *   for any CSS length string (`Number('96px')` === NaN); replaced
	 *   with `int()` (parseInt-based, already used elsewhere in this
	 *   catalogue for the same "read the leading number off a
	 *   possibly-unit-suffixed prop" need), which reads the numeric
	 *   prefix regardless of a trailing unit.
	 *
	 * - `heightStyle` (CSS declaration string) — what the browser
	 *   actually paints. This one MUST preserve the consumer's original
	 *   unit. #384's first fix pass reused the numeric `height` above
	 *   for BOTH purposes (`convertToUnit(height.value)`), which
	 *   silently re-serialised ANY unit as a bare px number: passing
	 *   `height="50vh"` rendered a fixed `50px`, not `50vh` — a
	 *   regression proven at runtime (Playwright against a live
	 *   Histoire `Design` variant): computed height measured `50px`
	 *   against a 612px-tall sandbox instead of the expected ~306px
	 *   (50% of viewport), a 256px miss. When `density` isn't
	 *   `'compact'` no override is needed at all — `dimensionStyles`
	 *   (via `useDimension`/`convertToUnit`) already emits the correct,
	 *   unit-preserving `height` declaration, so `heightStyle` stays
	 *   `undefined` and lets it win. When `density === 'compact'`, the
	 *   subtraction is expressed as a native CSS `calc()` on the
	 *   unit-preserving value (`convertToUnit(props.height)`, e.g.
	 *   `50vh` / `10rem` / `96px`) instead of pre-computing in JS —
	 *   the browser resolves `calc(50vh - 8px)` correctly for any unit,
	 *   which a JS numeric subtraction cannot (CSS-first per this
	 *   repo's engineering principles). For an already-px value this is
	 *   mathematically identical to the previous plain-number result
	 *   (`calc(96px - 8px)` computes to `88px`, matching the documented
	 *   "height - 8px" contract).
	 ********************************************************/
	const height = computed(() => {
		if (props.height) {
			return int(props.height) - (props.density === 'compact' ? 8 : 0)
		}

		return 48
	})

	const heightStyle = computed(() => {
		if (!props.height) return undefined
		if (props.density !== 'compact') return undefined

		return `calc(${convertToUnit(props.height)} - 8px)`
	})

	/*********************************************************
	 * ⛔ `props.name` est lu EAGERLY ici, et c'est VOULU (ADR-005).
	 *
	 * @description
	 * `setup-reads.mjs` signale cette lecture, a juste titre : le resolveur
	 * de props de theme ecrit dans `beforeCreate`, APRES l'execution de
	 * `setup()`. Une valeur capturee ici ne verra donc jamais celle du
	 * theme.
	 *
	 * @description
	 * Elle ne peut pas etre differee pour autant. `useLayoutItem` se sert
	 * de cet `id` pour trois choses qui exigent une valeur STABLE des le
	 * setup : `provide(ORIGAM_LAYOUT_ITEM_KEY, {id})`, `layout.register(vm,
	 * {..., id})` et `layout.unregister(id)` au demontage. Un identifiant
	 * qui changerait apres l'enregistrement laisserait un element fantome
	 * dans le layout et n'en desenregistrerait aucun.
	 *
	 * @description
	 * La vraie question n'est donc pas « comment differer cette lecture »
	 * mais « un theme a-t-il vocation a nommer un element de layout ? ».
	 * `name` est une IDENTITE, pas un reglage visuel — au meme titre qu'un
	 * `id`. Tant que la reponse est non, cette lecture est correcte et le
	 * signalement de l'outil est un faux positif a connaitre.
	 ********************************************************/
	/*********************************************************
	 * position — `location`, plus l'echelon du layout
	 *
	 * @description
	 * #550 (critere C1) — `location` etait DECLAREE (via `ILayoutItemProps`)
	 * et jamais lue : le cote d'accroche etait fige a
	 * `computed(() => 'bottom')`. `useCreateLayout` s'en sert pour tout :
	 * l'ancre (`{[position]: 0}`), le sens de la translation d'entree/sortie,
	 * le `height`/`width` en `calc()` et le decalage des freres. Cablee comme
	 * sur `OrigamAppBar`, avec `BLOCK.BOTTOM` en defaut — comportement
	 * actuel a l'identique pour qui ne passe rien.
	 *
	 * @description
	 * ⛔ Ne pas confondre avec la prop `position` du composant
	 * (`'start' | 'center' | 'end'`), qui regle le placement HORIZONTAL de la
	 * barre quand elle n'occupe pas toute la largeur. `location` regle le
	 * COTE d'accroche dans l'`<origam-layout>` (`top`/`bottom`/`left`/
	 * `right`). Les deux ne se rencontrent que si `location` est horizontal,
	 * cas ou la classe `origam-bottom-nav--position-*` (left/right) et
	 * l'ancre du layout se disputent le meme axe : le rendu par defaut de la
	 * famille reste `location="bottom"`.
	 *
	 * @description
	 * `toRef` (et non `props.location` lu ici) : ADR-005, le resolveur de
	 * props de theme ecrit dans `beforeCreate`, APRES `setup()`.
	 ********************************************************/
	const {layoutItemStyles} = useLayoutItem({
		id: props.name,
		order: computed(() => int(props.order ?? 0)),
		position: toRef(props, 'location'),
		layoutSize: computed(() => isActive.value ? height.value : 0),
		elementSize: height,
		active: isActive as ComputedRef<boolean>,
		absolute: toRef(props, 'absolute')
	})

	// The ADR-005 resolver handles each `OrigamBtn`'s visual-token fallback —
	// no manual merge needed here. Items are spread as-is; `provideDefaults`
	// above supplies the group-level defaults.
	const items = computed(() => {
		return props.items as Array<IBreadcrumbItemProps>
	})

	const group = useGroup(props, ORIGAM_BTN_TOGGLE_KEY)

	/*********************************************************
	 * aria-current (#2093)
	 *
	 * @description
	 * Follows the selection (the router drives it for `to` links). A forced `active` is styling: never announced.
	 ********************************************************/
	provide(ORIGAM_BTN_TOGGLE_KEY, {...group, itemAria: selected => selected ? {'aria-current': 'page'} : undefined})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes slide-in transform, layout, color, rounding
	 * and spacing classes/styles onto the root element.
	 ********************************************************/
	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	/*********************************************************
	 * bottomNavStyles
	 *
	 * @description
	 * #383 — layoutItemStyles MUST come before dimensionStyles here.
	 * useStyle() flattens every source into ONE #id{...} rule, so source
	 * order (not specificity) decides which width declaration wins when
	 * both are present. useLayoutItem unconditionally writes
	 * width: calc(100% - left - right) while docked in an OrigamLayout —
	 * placing it FIRST lets a consumer-supplied width (from
	 * dimensionStyles) override it, instead of the layout's calc()
	 * silently winning every time (the previous order, which broke the
	 * documented default usage OrigamLayout > OrigamBottomNav and made
	 * position decorative alongside it).
	 ********************************************************/
	const bottomNavStyles = computed(() => {
		return [
			layoutItemStyles.value,
			// All dimension props (width / minWidth / maxWidth / minHeight /
			// maxHeight / height). `heightStyle` only overrides `height` in
			// `density="compact"` — otherwise it stays `undefined` and this wins.
			dimensionStyles.value,
			{
				height: heightStyle.value
			},
			roundedStyles.value,
			elevationStyles.value,
			colorStyles.value,
			borderStyles.value,
			ssrBootStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const bottomNavClasses = computed(() => {
		return [
			'origam-bottom-nav',
			`origam-bottom-nav--${props.mode}`,
			`origam-bottom-nav--position-${props.position}`,
			{
				'origam-bottom-nav--grow': props.grow
			},
			activeClasses.value,
			hoverClasses.value,
			borderClasses.value,
			colorClasses.value,
			densityClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			paddingClasses.value,
			marginClasses.value,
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
	const {id, css, load, isLoaded, unload} = useStyle(bottomNavStyles, () => props.id)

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
	.origam-bottom-nav {
		$this: &;

		@at-root :global(#{&}) {
			display: flex;
			overflow: hidden;

			box-sizing: border-box;
			position: absolute;
			left: 0;
			right: 0;
			bottom: 0;
			width: 100%;

			transition: var(--origam-bottom-nav---transition-property) var(--origam-bottom-nav---transition-duration) var(--origam-bottom-nav---transition-timing-function);

			max-width: var(--origam-bottom-nav---max-width);
			min-height: calc(var(--origam-bottom-nav---height) - var(--origam-bottom-nav---density));

			background-color: var(--origam-bottom-nav---background);
			box-shadow: var(--origam-bottom-nav---box-shadow);
			color: var(--origam-bottom-nav---color);

			border-color: var(--origam-bottom-nav---border-color);
			border-style: var(--origam-bottom-nav---border-style);
			border-top-width: var(--origam-bottom-nav---border-top-width, var(--origam-bottom-nav---border-width, 0));
			border-right-width: var(--origam-bottom-nav---border-right-width, var(--origam-bottom-nav---border-width, 0));
			border-bottom-width: var(--origam-bottom-nav---border-bottom-width, var(--origam-bottom-nav---border-width, 0));
			border-left-width: var(--origam-bottom-nav---border-left-width, var(--origam-bottom-nav---border-width, 0));
			border-radius: var(--origam-bottom-nav---border-radius);

			padding-block-start: calc(var(--origam-bottom-nav---padding-block-start) - var(--origam-bottom-nav---density));
			padding-block-end: calc(var(--origam-bottom-nav---padding-block-end) - var(--origam-bottom-nav---density));
			padding-inline-start: calc(var(--origam-bottom-nav---padding-inline-start) - var(--origam-bottom-nav---density));
			padding-inline-end: calc(var(--origam-bottom-nav---padding-inline-end) - var(--origam-bottom-nav---density));
			margin-block-start: var(--origam-bottom-nav---margin-block-start);
			margin-block-end: var(--origam-bottom-nav---margin-block-end);
			margin-inline-start: var(--origam-bottom-nav---margin-inline-start);
			margin-inline-end: var(--origam-bottom-nav---margin-inline-end);
		}

		&__content {
			@at-root :global(#{&}) {
				flex: none;
				display: flex;
				justify-content: var(--origam-bottom-nav__content---justify-content);
				align-items: var(--origam-bottom-nav__content---align-items);
				flex-wrap: var(--origam-bottom-nav__content---flex-wrap);
				width: 100%;
				transform: var(--origam-bottom-nav__content---transform);
			}

			> :deep(.origam-btn) {
				--origam-btn---font-size: 0.75rem;
				--origam-btn---text-transform: none;

				--origam-btn---height: 100%;
				--origam-btn---width: auto;
				--origam-btn---max-width: 168px;
				--origam-btn---min-width: 80px;

				--origam-btn---border-radius: 0;

				.origam-btn__content,
				.origam-btn__icon {
					transition: inherit;
				}

				.origam-btn__icon {
					font-size: 1.5rem;
				}

				// #277 — item icon size, set on the wrappers so the icon inherits it. `1em` = unchanged.
				.origam-btn__prepend,
				.origam-btn__append,
				.origam-btn__content:has(> .origam-icon:only-child) {
					font-size: var(--origam-bottom-nav__icon---size, 1em);
					// #277 — the icon glyph must not take the button's text spacing. The token is `initial`
					// by default: both declarations are then invalid and the values stay inherited.
					letter-spacing: var(--origam-bottom-nav__icon---letter-spacing);
					text-indent: var(--origam-bottom-nav__icon---letter-spacing);
				}
			}
		}

		&--elevated {
			--origam-bottom-nav---box-shadow: var(--origam-bottom-nav--elevated---box-shadow);
		}

		&--position-start {
			left: 0;
			right: auto;
		}

		&--position-center {
			left: 0;
			right: 0;
			margin-inline: auto;
		}

		&--position-end {
			left: auto;
			right: 0;
		}

		&--border {
			--origam-bottom-nav---border-width: thin;
			--origam-bottom-nav---border-top-width: thin;
			--origam-bottom-nav---border-right-width: thin;
			--origam-bottom-nav---border-bottom-width: thin;
			--origam-bottom-nav---border-left-width: thin;
		}

		&--rounded {
			--origam-bottom-nav---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-x-small {
			--origam-bottom-nav---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-bottom-nav---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-bottom-nav---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-bottom-nav---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-bottom-nav---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-bottom-nav---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--density-comfortable {
			--origam-bottom-nav---density: -8px;
		}

		&--density-default {
			--origam-bottom-nav---density: 0px;
		}

		&--density-compact {
			--origam-bottom-nav---density: 8px;
		}

		&--active {
			--origam-bottom-nav---box-shadow: var(--origam-bottom-nav--active---box-shadow);
		}

		&--grow {
			#{$this}__content {
				> :deep(.origam-btn) {
					flex-grow: 1;
				}
			}
		}

		&--horizontal {
			#{$this}__content {
				> :deep(.origam-btn) {
					.origam-btn__loader {
						display: flex;
						// #277 — the pill overflows sideways: reserve it inside the item and before the label.
						column-gap: calc(var(--origam-bottom-nav__indicator---padding-inline) + var(--origam-bottom-nav__indicator---gap));
						padding-inline: var(--origam-bottom-nav__indicator---padding-inline);
					}
				}

				// Margins are composed with the button's own icon margins, which are not zero in a row. The start one is
				// a percentage here (the items' height is `100%`): a theme with a pill sets it through the token.
				> :deep(.origam-btn:not(.origam-btn--stacked) .origam-btn__prepend) {
					margin-inline-start: var(--origam-bottom-nav__icon---margin-inline-start, var(--origam-btn__prepend---margin-inline-start));
				}

				> :deep(.origam-btn--active .origam-btn__prepend) {
					margin-block: calc(-1 * var(--origam-bottom-nav__indicator---padding-block));
					margin-inline-start: calc(var(--origam-bottom-nav__icon---margin-inline-start, var(--origam-btn__prepend---margin-inline-start, 0px)) - var(--origam-bottom-nav__indicator---padding-inline));
					margin-inline-end: calc(var(--origam-btn__prepend---margin-inline-end, 0px) - var(--origam-bottom-nav__indicator---padding-inline));
				}

				> :deep(.origam-btn--active .origam-btn__content:has(> .origam-icon:only-child)) {
					margin: calc(-1 * var(--origam-bottom-nav__indicator---padding-block)) calc(-1 * var(--origam-bottom-nav__indicator---padding-inline));
				}
			}
		}

		// #277 — active-item pill behind the icon (Material 3), in every mode and on stacked buttons. The negative
		// margins cancel the padding, so the icon box keeps its size. Unset tokens paint and move nothing.
		#{$this}__content {
			> :deep(.origam-btn--active .origam-btn__prepend),
			> :deep(.origam-btn--active .origam-btn__content:has(> .origam-icon:only-child)) {
				background-color: var(--origam-bottom-nav__indicator---background-color);
				border-radius: var(--origam-bottom-nav__indicator---border-radius);
				padding: var(--origam-bottom-nav__indicator---padding-block) var(--origam-bottom-nav__indicator---padding-inline);
			}
		}

		&--vertical,
		&--shift {
			#{$this}__content {
				// The loader's top padding and row gap (on every item, so labels stay aligned) reserve the
				// pill's overflow, inside the item and clear of the label.
				> :deep(.origam-btn .origam-btn__loader) {
					row-gap: calc(var(--origam-bottom-nav__indicator---padding-block) + var(--origam-bottom-nav__indicator---gap));
					padding-block-start: var(--origam-bottom-nav__indicator---padding-block);
					box-sizing: border-box;
				}

				> :deep(.origam-btn--active .origam-btn__prepend),
				> :deep(.origam-btn--active .origam-btn__content:has(> .origam-icon:only-child)) {
					margin: calc(-1 * var(--origam-bottom-nav__indicator---padding-block)) calc(-1 * var(--origam-bottom-nav__indicator---padding-inline));
				}

				> :deep(.origam-btn) {
					.origam-btn__loader {
						grid-template-areas: "prepend" "content" "append";
						grid-template-columns: auto;
						grid-template-rows: max-content max-content max-content;
						justify-items: center;
						align-content: center;
					}

					.origam-btn__prepend {
						--origam-btn__prepend---margin-inline-end: 0px;
					}

					.origam-btn__append {
						--origam-btn__prepend---margin-inline-start: 0px;
					}

					.origam-btn__content {
						--origam-btn__prepend---margin-inline-start: 0px;
						--origam-btn__prepend---margin-inline-end: 0px;
					}
				}
			}
		}

		// A stacked button spaces its icon by 4px below and by nothing sideways (OrigamBtn): keep both under the pill.
		#{$this}__content {
			> :deep(.origam-btn.origam-btn--active.origam-btn--stacked .origam-btn__loader .origam-btn__prepend) {
				margin-inline: calc(-1 * var(--origam-bottom-nav__indicator---padding-inline));
				margin-block-end: calc(4px - var(--origam-bottom-nav__indicator---padding-block));
			}
		}

		&--shift {
			#{$this}__content {
				> :deep(.origam-btn) {
					&:not(#{$this}__btn--selected) {
						.origam-btn__content {
							transform: translateY(0.5rem);
							transition: inherit;
							opacity: 0;
						}
					}
				}
			}
		}
	}
</style>
