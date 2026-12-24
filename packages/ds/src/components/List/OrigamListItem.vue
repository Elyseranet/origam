<template>
	<origam-list-item-wrapper :role="wrapperRole">
	<component
			:is="link.tag.value"
			:id="styleId"
			v-ripple="isClickable && ripple"
			:aria-disabled="ariaDisabled"
			:aria-selected="ariaSelected"
			:class="listItemClasses"
			:href="link.href.value"
			:role="anchorRole"
			:style="listItemStyles"
			:tabindex="listItemTabIndex"
			v-bind="$attrs"
			@click="handleClick"
			@keydown="handleKeyDown"
	>
    <span
		    v-if="isClickable || isActive"
		    key="overlay"
		    class="origam-list-item__overlay"
    />
		<span
				key="underlay"
				class="origam-list-item__underlay"
		/>

		<slot name="wrapper">
			<div
					v-if="hasPrepend"
					key="prepend"
					class="origam-list-item__prepend"
					v-bind="prependCommandAttrs"
					@click="handleClickPrepend"
					@keydown="handleKeydownPrepend"
			>
				<slot
						name="prepend"
						v-bind="slotProps"
				>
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
			</div>

			<div
					class="origam-list-item__content"
					data-no-activator=""
			>
				<div
						v-if="hasTitle"
						key="title"
						class="origam-list-item__title"
						:style="titleTypographyStyles"
				>
					<slot
							name="title"
							v-bind="{ title }"
					>{{ title }}
					</slot>
				</div>

				<div
						v-if="hasSubtitle"
						key="subtitle"
						class="origam-list-item__subtitle"
						:style="subtitleTypographyStyles"
				>
					<slot
							name="subtitle"
							v-bind="{ subtitle }"
					>{{ subtitle }}
					</slot>
				</div>

				<slot
						name="default"
						v-bind="slotProps"
				/>
			</div>

			<div
					v-if="hasAppend"
					key="append"
					class="origam-list-item__append"
					v-bind="appendCommandAttrs"
					@click="handleClickAppend"
					@keydown="handleKeydownAppend"
			>
				<slot
						name="append"
						v-bind="slotProps"
				>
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
			</div>
		</slot>
	</component>
	</origam-list-item-wrapper>
</template>

<script
		lang="ts"
		setup
>
	import { computed, onBeforeMount, StyleValue, toRef, useAttrs, useSlots, watch } from 'vue'
	import OrigamAvatar from '../Avatar/OrigamAvatar.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'

	import OrigamListItemWrapper from './OrigamListItemWrapper.vue'
	import { useAccessibleCommand } from '../../composables/Commons/accessibleCommand.composable'
	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useLink } from '../../composables/Commons/link.composable'
	import { useList } from '../../composables/List/list.composable'
	import { useNestedItem } from '../../composables/Commons/nestedItem.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import vRipple from '../../directives/Ripple/ripple.directive'

	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LIST_ITEM_ROLE } from '../../enums/List/list-item.enum'

	import type { IListItemProps, IListItemEmits, IListItemSlots } from '../../interfaces/List/list-item.interface'


	import type { TListItemSlot } from '../../types/List/list-item.type'

	const attrs = useAttrs()

	/*********************************************************
	 * Global
	 ********************************************************/

	/*********************************************************
	 * inheritAttrs (#1249)
	 *
	 * @description
	 * The root is `ListItemWrapper`, which forwards no attrs: they are bound to the interactive element.
	 ********************************************************/
	defineOptions({inheritAttrs: false})

	const props = withDefaults(defineProps<IListItemProps>(), {tag: 'div', active: undefined})

	const emits = defineEmits<IListItemEmits>()

	defineSlots<IListItemSlots>()

	const {filterProps} = useProps<IListItemProps>(props)

	const slots = useSlots()
	const link = useLink(props, attrs)
	const id = computed(() => props.value === undefined ? link.href.value : props.value)

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {
		select,
		isSelected,
		isIndeterminate,
		isGroupActivator,
		root,
		parent,
		openOnSelect
	} = useNestedItem(id, false)
	const list = useList()
	/*********************************************************
	 * Colour — BOTH channels (#436)
	 *
	 * @description
	 * The row only ever consumed `bgColor`, through
	 * `useBackgroundColor(toRef(props, 'bgColor'))`. `IListItemProps`
	 * extends `IColorProps` all the same, so `color` was a declared,
	 * documented, story-exposed prop that painted nothing.
	 * @description
	 * It is not an exotic prop either: `<origam-list>` AND
	 * `<origam-list-group>` both forward `color` down to every descendant
	 * `<origam-list-item>` through their defaults provider — that
	 * forwarding landed on a prop the row dropped. `useBothColor` is the
	 * same hook `<origam-list>` / `<origam-list-subheader>` already use;
	 * it resolves the pair and delegates to `useColor`.
	 ********************************************************/
	// Phase 3 (Vague D) — class-first companion alongside inline styles.
	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {densityClasses} = useDensity(props)
	// Only `sizeClasses` is consumed — NEVER `sizeStyles`. Its non-tokenised
	// branch emits an identical `width` AND `height` (a square), which would
	// destroy a list row. The rung classes below drive `min-height` + block
	// padding instead; see the `&--size-*` rules in the style block.
	const {sizeClasses} = useSize(props)

	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	const {isOn: isActiveFlag} = useStateFlag(props, {state: 'active'})
	const {
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, undefined, hoverState, undefined)
	const {dimensionStyles} = useDimension(props)

	/*********************************************************
	 * Typography — dual-surface (title + subtitle children)
	 *
	 * One ITypographyProps set drives both BEM children.
	 * SCSS reads the 4 vars on each surface at root level
	 * (no per-size suffix) → fontSize / fontWeight /
	 * letterSpacing / lineHeight all have a real visual effect.
	 * fontFamily is not read by either surface → not exposed.
	 ********************************************************/
	const { typographyStyles: titleTypographyStyles } = useTypography(props, 'list-item__title')
	const { typographyStyles: subtitleTypographyStyles } = useTypography(props, 'list-item__subtitle')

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
		hasAppend,
		hasPrepend
	} = useAdjacent(props, toRef(props, 'prependIcon'), toRef(props, 'appendIcon'))

	/*********************************************************
	 * isPrependZoneFocusable / isAppendZoneFocusable
	 *
	 * @description
	 * issue #443 — same <a>-content-model gating as OrigamChip/OrigamBreadcrumbItem:
	 * the root is `<a>` whenever `link.isLink` is true, and a <button>/<a>
	 * forbids any descendant with a `tabindex` attribute specified.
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
		component: 'OrigamListItem',
		zone: 'prepend',
		prop: 'prependAriaLabel',
		active: isPrependZoneFocusable,
		label: () => props.prependAriaLabel
	})
	const appendCommandAttrs = useAccessibleCommand({
		component: 'OrigamListItem',
		zone: 'append',
		prop: 'appendAriaLabel',
		active: isAppendZoneFocusable,
		label: () => props.appendAriaLabel
	})

	const isActive = computed(() => {
		return isActiveFlag.value || (props.active === false ? false : link.isActive?.value) || isSelected.value
	})
	/*********************************************************
	 * itemRole (#424)
	 *
	 * @description
	 * The row never picks its own role — it reads the one its list
	 * PUBLISHED through `ORIGAM_LIST_KEY` (`listitem` in list mode,
	 * `option` in selection mode). That way the container and its rows
	 * can never disagree: an `option` outside a `listbox`, or a
	 * `listitem` inside one, is a broken ARIA contract and neither is
	 * reachable from here.
	 * @description
	 * Two rows still get no role at all. A bare `<OrigamListItem>` used
	 * outside any list (`list` falsy — no ancestor provided the key): no
	 * ARIA is better than a role whose promised container doesn't exist.
	 * And a group activator, which only toggles expand/collapse and never
	 * fires `select()` (see `click` below) — it is a control, not one of
	 * the list's own rows.
	 ********************************************************/
	const itemRole = computed(() => {
		return list && !isGroupActivator ? list.itemRole.value : undefined
	})
	/*********************************************************
	 * ariaSelected / ariaDisabled
	 *
	 * @description
	 * `aria-selected` is REQUIRED state on `option` and meaningless on
	 * `listitem` — a plain list row that reports "not selected" invents a
	 * selection the list does not offer. Both attributes are therefore
	 * gated on the option role, and both are computed here rather than in
	 * the template: no logic in the markup, and the role comparison has a
	 * single home if the role set ever grows.
	 ********************************************************/
	/*********************************************************
	 * wrapperRole / anchorRole (#1249)
	 *
	 * @description
	 * An explicit `role` REPLACES the implicit one: `role="listitem"` on
	 * the `<a>` made a link announce as a list item (WCAG 4.1.2). In list
	 * mode a link row therefore renders `<div role="listitem"><a>`: the
	 * role moves to a wrapper and the `<a>` keeps its implicit `link`
	 * role. The `<a>` stays the whole visual row, so classes, styles,
	 * ripple, tabindex and handlers stay on it. Selection mode (`option`)
	 * and every non-link row keep the flat structure.
	 ********************************************************/
	const isListitemLink = computed(() => {
		return link.isLink.value && itemRole.value === LIST_ITEM_ROLE.LISTITEM
	})
	const wrapperRole = computed(() => {
		return isListitemLink.value ? itemRole.value : undefined
	})
	const anchorRole = computed(() => {
		return isListitemLink.value ? undefined : itemRole.value
	})
	const isOption = computed(() => {
		return itemRole.value === LIST_ITEM_ROLE.OPTION
	})
	const ariaSelected = computed(() => {
		return isOption.value ? isSelected.value : undefined
	})
	const ariaDisabled = computed(() => {
		return isOption.value || itemRole.value === LIST_ITEM_ROLE.MENUITEM ? props.disabled : undefined
	})
	// `isClickable` drives cursor: pointer, the ripple, the keydown
	// handler, the `--link` modifier class, the focusable tabindex, and
	// the click bridge. It must be true whenever the item is interactive
	// for any reason — i.e. when ANY of the following holds:
	//   • `props.link` toggles explicit router-link mode
	//   • `link.isClickable.value` — useLink detects an `href`, a `to`,
	//     OR an `onClick` listener (on attrs or props)
	//   • `props.value != null && !!list` — selectable value inside a
	//     list group (e.g. the items inside the Select dropdown)
	//
	// Pre-fix the chain was `… && props.link && (props.link || …)`. The
	// middle `props.link` short-circuited the whole expression to false
	// whenever the consumer didn't opt into link mode, killing cursor
	// feedback / ripple / keyboard activation on every click-only item
	// (notably Select dropdown items, which only carry `onClick` in
	// `menuListItemProps`). Drop the redundant precondition and let the
	// OR chain own the decision.
	const isClickable = computed(() => {
		return !props.disabled && (props.link || link.isClickable.value || (props.value != null && !!list))
	})
	const lineClasses = computed(() => {
		return [
			props.lines ? `origam-list-item--${props.lines}-line` : undefined
		]
	})
	const listItemTabIndex = computed(() => {
		if (!isClickable.value) return undefined

		return list ? -2 : 0
	})

	const setActiveLink = () => {
		if (parent.value != null) {
			root.open(parent.value, true)
		}
		openOnSelect(true)
	}

	watch(() => link.isActive?.value, val => {
		if (!val) {
			return
		}

		setActiveLink()
	})

	/*********************************************************
	 * Events
	 ********************************************************/
	const click = (e: MouseEvent) => {
		emits('click', e)

		if (isGroupActivator || !isClickable.value) return

		link.navigate?.(e)

		if (props.value != null) {
			select(!isSelected.value, e)
		}
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClick = (e: MouseEvent) => {
		click(e)
	}
	/*********************************************************
	 * handleKeyDown (#439)
	 *
	 * @description
	 * `@keydown="isClickable && !link.isLink && handleKeyDown"` used to compile
	 * to `$event => (cond && _ctx.handleKeyDown)` — Vue's inline-statement
	 * form for anything more complex than a bare member expression. The
	 * expression EVALUATES `handleKeyDown` (a function reference) and
	 * stops there; it never CALLS it.
	 * @description
	 * Root cause fixed at the binding (`@keydown="handleKeyDown"`, the one
	 * form Vue auto-invokes with `$event`) — the guard moves in here,
	 * where wrapping it in `&&`/`?:` again can't silently undo the fix
	 * (see issue #439 / #397).
	 * @description
	 * #1066 — a row with `href`/`to` is a real <a>: Enter is native. Intercepting it
	 * (preventDefault) made vue-router's navigate() bail on `defaultPrevented`.
	 ********************************************************/
	const handleKeyDown = (e: KeyboardEvent) => {
		if (!isClickable.value || link.isLink.value) return

		if (e.key === KEYBOARD_VALUES.ENTER || e.key === ' ') {
			e.preventDefault()
			click(e as any as MouseEvent)
		}
	}

	/*********************************************************
	 * Slots
	 ********************************************************/
	const slotProps = computed(() => {
		return ({
			isActive: isActive.value,
			select,
			isSelected: isSelected.value,
			isIndeterminate: isIndeterminate.value
		} satisfies TListItemSlot)
	})
	const hasTitle = computed(() => {
		return slots.title || props.title != null
	})
	const hasSubtitle = computed(() => {
		return slots.subtitle || props.subtitle != null
	})

	list?.updateHasPrepend(hasPrepend)
	list?.updateHasAppend(hasAppend)

	onBeforeMount(() => {
		if (link.isActive?.value) {
			setActiveLink()
		}
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const listItemStyles = computed(() => {
		return [
			dimensionStyles.value,
			borderStyles.value,
			colorStyles.value,
			paddingStyles.value,
			marginStyles.value,
			roundedStyles.value,
			props.style
		] as StyleValue
	})
	const listItemClasses = computed(() => {
		return [
			'origam-list-item',
			{
				'origam-list-item--active': isActive.value,
				'origam-list-item--disabled': props.disabled,
				'origam-list-item--link': isClickable.value,
				'origam-list-item--nav': props.nav,
				'origam-list-item--prepend': !hasPrepend && list && list.hasPrepend.value,
				'origam-list-item--append': !hasAppend && list && list.hasAppend.value,
				'origam-list-item--slim': props.slim,
				[`${props.activeClass}`]: props.activeClass && isActive.value
			},
			colorClasses.value,
			borderClasses.value,
			densityClasses.value,
			sizeClasses.value,
			elevationClasses.value,
			lineClasses.value,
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
	 * #375 — the template used to write `:id="props.id"` explicitly,
	 * because the bare name `id` is ALREADY a local (the nested-item
	 * registration key computed above from `value`/`href` — DO NOT feed
	 * `props.id` into that one, `useNestedItem` uses it synchronously as
	 * a Map key, see #372/#442).
	 * @description
	 * Renaming this SEPARATE `useStyle` local to `styleId` and seeding it
	 * with `() => props.id` gives the template an unambiguous,
	 * rule-compliant binding (`:id="styleId"`) without touching the
	 * registration identity at all.
	 ********************************************************/
	const {id: styleId, css, load, isLoaded, unload} = useStyle(listItemStyles, () => props.id)


	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		isGroupActivator,
		isSelected,
		list,
		select,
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
	.origam-list-item {
		$this: &;

		// Declared locally rather than inherited from the global reset in
		// `assets/scss/main.scss`: the row height is the contract of the
		// `--size-*` rungs below, and it must resolve to the same number
		// whether or not the consumer imported the reset sheet. Same
		// precedent as `.origam-field__input`, which declares it too.
		@at-root :global(#{&}) {
			align-items: var(--origam-list-item---align-items, center);
			display: var(--origam-list-item---display, grid);
			flex: var(--origam-list-item---flex, none);
			grid-template-areas: var(--origam-list-item---grid-template-areas, "prepend content append");
			grid-template-columns: var(--origam-list-item---grid-template-columns, max-content 1fr auto);

			max-width: var(--origam-list-item---max-width, 100%);
			// Density is added ONCE, on this term only — mirrors
			// `.origam-field__input`'s own `min-height: max(calc(height + density), lineHeight + padding)`.
			// The block padding below stays fixed per rung (no density term), exactly
			// like the field's `--origam-field__input---padding-top/bottom`, which are
			// only rung-dependent. Adding density a second time here (or a third time
			// via the block padding) double/triple-counts it — see the mixin comment.
			// `border-box` is declared here rather than inherited: the rung scale
			// below resolves to a DIFFERENT height under each box model, so leaving
			// it to the consumer's reset made the row depend on whether that reset
			// was loaded. Measured on x-large + comfortable: 60px without the reset
			// (content-box), 52px with it (border-box) — the second is what a built
			// app renders, and it silently broke the control/row match. Declaring
			// the model makes the scale mean one thing everywhere.
			box-sizing: border-box;

			// Density is added ONCE, on this term only — mirrors
			// `.origam-field__input`'s own `min-height: max(height + density, …)`.
			// Under `border-box` this min-height IS the row height, so the rungs
			// below hand it the FULL rung, not the rung minus its padding.
			min-height: max(calc(var(--origam-list-item---min-height, var(--origam-list__item---min-height, 56px)) + var(--origam-list---density, 0px)), 1.5rem);

			text-decoration: var(--origam-list-item---text-decoration, none);

			outline: var(--origam-list-item---outline, none);
			position: var(--origam-list-item---position, relative);
		}

		// ⛔ #950 — zero-specificity defaults. `:where(&)` compiles to
		// `:where(.origam-list-item[data-v-hash])` = (0,0,0), so the
		// scale-driven utility classes (`.origam--p-6`, `.origam--m-6`)
		// win the cascade. Without it the scoped compiler pushes this rule
		// to (0,2,0), beats the utility's (0,1,0), and the scale form of
		// both props goes silently inert. Only the DEFAULT is lowered —
		// `&--active`, `&:hover` and the rest keep their (0,2,0).
		:where(&) {
			padding-block-start: var(--origam-list-item---padding-block-start, 8px);
			padding-block-end: var(--origam-list-item---padding-block-end, 8px);
			padding-inline-start: calc(var(--origam-list-item---padding-inline-start, 16px) + var(--origam-list---indent-padding, 0px) + var(--origam-list---density, 0px));
			padding-inline-end: calc(var(--origam-list-item---padding-inline-end, 16px) + var(--origam-list---density, 0px));

			margin-block-start: var(--origam-list-item---margin-block-start, 0);
			margin-block-end: var(--origam-list-item---margin-block-end, 0);
			margin-inline-start: var(--origam-list-item---margin-inline-start, 0);
			margin-inline-end: var(--origam-list-item---margin-inline-end, 0);
		}

		@at-root :global(#{&}) {
			border-color: var(--origam-list-item---border-color, var(--origam-color__text---primary));
			border-style: var(--origam-list-item---border-style, solid);
			border-width: var(--origam-list-item---border-width, 0);
			border-radius: var(--origam-list-item---border-radius, 0px);
		}

		&--border {
			--origam-list-item---border-width: thin;
		}

		&--rounded {
			--origam-list-item---border-radius: 4px;
		}

		// `slim` (#440) — the class was emitted by `listItemClasses` with no
		// rule anywhere to read it, so the prop painted nothing while the doc
		// promised "reduced inner spacing" and the story shipped a checkbox.
		//
		// It narrows the INLINE padding only. The block padding belongs to the
		// `--size-*` rungs, which pin the row on the shared control-height
		// scale; touching it here would take the row off that scale and undo
		// the field/row match those rungs exist to hold. The base rule adds
		// indent + density to the same `calc()`, so a slim row inside an
		// indented group still lines up with its siblings.
		&--slim {
			--origam-list-item---padding-inline-start: var(--origam-list-item--slim---padding-inline-start, 8px);
			--origam-list-item---padding-inline-end: var(--origam-list-item--slim---padding-inline-end, 8px);
		}

		/*********************************************************
		 * Densité — la LIGNE fait autorité, la liste ne pose qu'un défaut
		 *
		 * @description
		 * Ces trois règles REDÉCLARENT `--origam-list---density`, la même
		 * custom property que `.origam-list--density-*` pose sur la liste
		 * (`OrigamList.vue:453-463`), avec les mêmes valeurs. Elles
		 * n'ajoutent PAS un second terme au `calc()` de la règle de base.
		 *
		 * @description
		 * ⛔ CETTE DISTINCTION EST TOUT LE TICKET (#571). Mesuré en
		 * Chromium, liste en `compact` :
		 *
		 *   redéclaration (ici)          min-height = 48px  — inchangé
		 *   second terme dans le calc()  min-height = 40px  — -8px compté DEUX FOIS
		 *
		 * Une redéclaration écrit la même valeur sur un élément plus
		 * proche : le `calc()` la lit une fois. C'est ce qui rend ce
		 * câblage gratuit en rendu à l'intérieur d'une liste, et c'est la
		 * promesse sur laquelle l'arbitrage a été rendu.
		 *
		 * @description
		 * Ce que ça répare : une ligne SANS liste ancêtre n'avait aucune
		 * densité — la variable ne venait que de la liste, donc la prop
		 * rendait 56px quelle que soit sa valeur. Mesuré avant/après :
		 * `density="compact"` hors liste passe de 56px à 48px.
		 *
		 * @description
		 * ⚠️ `withDefaults` ne pose AUCUNE densité par défaut et
		 * `useDensity` n'émet rien sur `null`/`undefined` : une ligne à
		 * laquelle personne ne passe `density` n'émet donc aucune de ces
		 * classes, et la valeur de la liste la traverse intacte. C'est ce
		 * qui préserve `<origam-list density="comfortable">`. Le thème
		 * livré posait `density: 'compact'` sur CHAQUE ligne, ce qui aurait
		 * fait gagner la ligne contre la liste sur tout le catalogue —
		 * l'entrée a été retirée de `origam.theme.ts` dans le même lot.
		 ********************************************************/
		&--density-default {
			--origam-list---density: 0px;
		}

		&--density-compact {
			--origam-list---density: -8px;
		}

		&--density-comfortable {
			--origam-list---density: 8px;
		}

		// Row-height scale, aligned rung for rung on the control-height scale
		// (`--origam-input__control---height-{sm,md,lg,xl}` = 28/36/44/52px) so
		// a row and a field of the same `size` share an identical vertical
		// footprint. The block padding is the field's own per-size padding —
		// (rung - 24px title line-height) / 2.
		//
		// The row is `border-box` (declared on the base rule above), so the
		// `min-height` there IS the rendered height: the rung goes in whole,
		// and the block padding only positions the 24px title inside it.
		// Density is NOT touched here — the base rule already applies it once,
		// to `min-height` only, which is where the field applies it too.
		//
		// The result reproduces `.origam-field__input` exactly:
		// `max(controlHeight + density, 1.5rem + paddingTop + paddingBottom)`.
		@mixin size-rung($rung, $block) {
			--origam-list-item---min-height: #{$rung};
			--origam-list-item---padding-block-start: #{$block};
			--origam-list-item---padding-block-end: #{$block};
		}

		&--size-small {
			@include size-rung(var(--origam-list-item---height-sm, 28px), var(--origam-list-item---padding-block-sm, 2px));
		}

		// `x-small` maps onto the default rung on purpose: `.origam-field` has no
		// `--size-x-small` rule, so a field at that size renders at 36px. Giving
		// the row a smaller rung would re-create the mismatch instead of fixing it.
		&--size-x-small,
		&--size-default {
			@include size-rung(var(--origam-list-item---height-md, 36px), var(--origam-list-item---padding-block-md, 6px));
		}

		&--size-large {
			@include size-rung(var(--origam-list-item---height-lg, 44px), var(--origam-list-item---padding-block-lg, 10px));
		}

		&--size-x-large {
			@include size-rung(var(--origam-list-item---height-xl, 52px), var(--origam-list-item---padding-block-xl, 14px));
		}

		&--active {
			#{$this}__prepend,
			#{$this}__append {
				&,
				> .origam-badge {
					.origam-icon {
						--origam-list-item__icon---opacity: 1;
					}
				}
			}
		}

		&--disabled {
			pointer-events: var(--origam-list-item---pointer-events, none);
			user-select: var(--origam-list-item---user-select, none);
			opacity: var(--origam-list-item---opacity, 0.6);
		}

		&--one-line {
			#{$this}__subtitle {
				-webkit-line-clamp: 1;
			}
		}

		&--two-line {
			#{$this}__subtitle {
				-webkit-line-clamp: 2;
			}
		}

		&--three-line {
			#{$this}__prepend {
				--origam-list-item__prepend---align-self: start;
			}

			#{$this}__append {
				--origam-list-item__append---align-self: start;
			}

			#{$this}__subtitle {
				-webkit-line-clamp: 3;
			}
		}

		&--nav {
			// ⛔ #934 — same dead name as `.origam-list--nav` carried:
			// `--origam-list-item---padding-inline` is read nowhere. The base
			// rule reads the two longhands, inside a `calc()` that also folds
			// in indent and density, so they go in here under the same names.
			--origam-list-item---padding-inline-start: var(--origam-space---2, 8px);
			--origam-list-item---padding-inline-end: var(--origam-space---2, 8px);

			&:not(:only-child) {
				--origam-list-item---margin-block-end: 4px;
			}

			.origam-list-item-wrapper:not(:only-child) > & {
				--origam-list-item---margin-block-end: 4px;
			}

			#{$this}__title {
				--origam-list-item__title---font-size: 0.8125rem;
				--origam-list-item__title---font-weight: 500;
				--origam-list-item__title---letter-spacing: normal;
				--origam-list-item__title---line-height: 1rem;
			}

			#{$this}__subtitle {
				--origam-list-item__subtitle---font-size: 0.75rem;
				--origam-list-item__subtitle---font-weight: 400;
				--origam-list-item__subtitle---letter-spacing: 0.0178571429em;
				--origam-list-item__subtitle---line-height: 1rem;
			}
		}

		&--link {
			cursor: var(--origam-list-item---cursor, pointer);

			// Focus ring (#1358) — same semantic token as Btn / FileField: a theme re-colours it
			// via `--origam-color__border---focus`. Inset so the list's overflow can't clip it.
			&:focus-visible {
				outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
				outline-offset: calc(-1 * var(--origam-border__width---2, 2px));
			}

			&:hover,
			&:focus-visible {
				> #{$this}__overlay {
					--origam-list-item__overlay---opacity: var(--origam-list-item---overlay-opacity-hover, 0.08);
				}
			}
		}

		&--active,
		[aria-haspopup=menu][aria-expanded=true] {
			> #{$this}__overlay {
				--origam-list-item__overlay---opacity: var(--origam-list-item---overlay-opacity-active, 0.12);
			}

			&:hover,
			&:focus-visible {
				> #{$this}__overlay {
					--origam-list-item__overlay---opacity: var(--origam-list-item---overlay-opacity-active-hover, 0.16);
				}
			}
		}

		&__overlay {
			// ⛔ C2 (#597, deja tranche en PR #586) — `--origam-list-item__overlay
			// ---background-color` et `---transition-timing-function` restent NON
			// DECLARES, a dessein : leur second echelon
			// (`--origam-list__item---overlay-*`) est, lui, declare et type
			// (`TTokenName`). Declarer le premier echelon a `:root` le figerait et
			// MASQUERAIT DEFINITIVEMENT ce crochet de theming public. La garde
			// compare des noms, pas des chaines de repli : faux positif, pas dette.
			@at-root :global(#{&}) {
				background-color: var(--origam-list-item__overlay---background-color, var(--origam-list__item---overlay-background-color, currentColor));
				border-radius: var(--origam-list-item__overlay---border-radius, inherit);
				opacity: var(--origam-list-item__overlay---opacity, var(--origam-list__item---overlay-opacity, 0));
				pointer-events: var(--origam-list-item__overlay---pointer-events, none);
				position: var(--origam-list-item__overlay---position, absolute);
				bottom: var(--origam-list-item__overlay---position-bottom, 0);
				left: var(--origam-list-item__overlay---position-left, 0);
				right: var(--origam-list-item__overlay---position-right, 0);
				top: var(--origam-list-item__overlay---position-top, 0);
				transition-property: var(--origam-list-item__overlay---transition-property, opacity);
				transition-duration: var(--origam-list-item__overlay---transition-duration, 0.2s);
				transition-timing-function: var(--origam-list-item__overlay---transition-timing-function, var(--origam-list__item---overlay-transition-timing-function, ease-in-out));
			}
		}

		&__underlay {
			@at-root :global(#{&}) {
				position: var(--origam-list-item__underlay---position, absolute);
			}
		}

		&__prepend,
		&__append {
			&,
			> .origam-badge {
				.origam-icon {
					opacity: var(--origam-list-item__icon---opacity, 0.87);
				}
			}
		}

		&__prepend {
			@at-root :global(#{&}) {
				align-items: var(--origam-list-item__prepend---align-items, center);
				align-self: var(--origam-list-item__prepend---align-self, center);
				display: var(--origam-list-item__prepend---display, flex);
				grid-area: var(--origam-list-item__prepend---grid-area, prepend);
				min-width: var(--origam-list-item__prepend---min-width, 24px);
				min-height: var(--origam-list-item__prepend---min-height, 24px);
			}
		}

		&__append {
			@at-root :global(#{&}) {
				align-items: var(--origam-list-item__append---align-items, center);
				align-self: var(--origam-list-item__append---align-self, center);
				display: var(--origam-list-item__append---display, flex);
				grid-area: var(--origam-list-item__append---grid-area, append);
				min-width: var(--origam-list-item__append---min-width, 24px);
				min-height: var(--origam-list-item__append---min-height, 24px);
			}
		}

		&__content {
			@at-root :global(#{&}) {
				align-self: var(--origam-list-item__content---align-self, center);
				grid-area: var(--origam-list-item__content---grid-area, content);
				overflow: var(--origam-list-item__content---overflow, hidden);
			}
		}

		&__title {
			@at-root :global(#{&}) {
				hyphens: var(--origam-list-item__title---hyphens, auto);
				overflow-wrap: var(--origam-list-item__title---overflow-wrap, normal);
				overflow: var(--origam-list-item__title---overflow, hidden);
				padding-block-start: var(--origam-list-item__title---padding-block-start, 0);
				padding-block-end: var(--origam-list-item__title---padding-block-end, 0);
				padding-inline-start: var(--origam-list-item__title---padding-inline-start, 0);
				padding-inline-end: var(--origam-list-item__title---padding-inline-end, 0);
				white-space: var(--origam-list-item__title---white-space, nowrap);
				text-overflow: var(--origam-list-item__title---text-overflow, ellipsis);
				word-break: var(--origam-list-item__title---word-break, normal);
				word-wrap: var(--origam-list-item__title---word-wrap, break-word);
				font-size: var(--origam-list-item__title---font-size, var(--origam-list__item---title-font-size, 1rem));
				font-weight: var(--origam-list-item__title---font-weight, 400);
				letter-spacing: var(--origam-list-item__title---letter-spacing, 0.009375em);
				line-height: var(--origam-list-item__title---line-height, 1.5rem);
				text-transform: var(--origam-list-item__title---text-transform, none);
			}
		}

		&__subtitle {
			@at-root :global(#{&}) {
				-webkit-box-orient: vertical;
				display: var(--origam-list-item__subtitle---display, -webkit-box);
				opacity: var(--origam-list-item__subtitle---opacity, 0.6);
				overflow: var(--origam-list-item__subtitle---overflow, hidden);
				padding-block-start: var(--origam-list-item__subtitle---padding-block-start, 0);
				padding-block-end: var(--origam-list-item__subtitle---padding-block-end, 0);
				padding-inline-start: var(--origam-list-item__subtitle---padding-inline-start, 0);
				padding-inline-end: var(--origam-list-item__subtitle---padding-inline-end, 0);
				text-overflow: var(--origam-list-item__subtitle---text-overflow, ellipsis);
				word-break: var(--origam-list-item__subtitle---word-break, break-all);
				font-size: var(--origam-list-item__subtitle---font-size, var(--origam-list__item---subtitle-font-size, 0.875rem));
				font-weight: var(--origam-list-item__subtitle---font-weight, 400);
				letter-spacing: var(--origam-list-item__subtitle---letter-spacing, 0.0178571429em);
				line-height: var(--origam-list-item__subtitle---line-height, 1rem);
				text-transform: var(--origam-list-item__subtitle---text-transform, none);
			}
		}
	}
</style>

