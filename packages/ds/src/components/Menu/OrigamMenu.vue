<template>
	<origam-overlay
			:id="id"
			ref="origamOverlayRef"
			v-model="isActive"
			:activator="activator"
			:activator-props="activatorProps"
			:class="menuClasses"
			:open-on-click="openOnClick"
			:open-on-context-menu="openOnContextMenu"
			:style="menuStyles"
			:target="target"
			absolute
			role="menu"
			v-bind="{...labelAttrs, ...overlayProps, ...scopeId}"
			@after-enter="handleAfterEnter"
			@keydown="handleKeydown"
			@click:outside="handleClickOutside"
	>
		<template #activator="{props: activatorSlotProps}">
			<slot
					name="activator"
					v-bind="{props: mergeProps(activatorSlotProps, {onContextmenu: handleContextMenu})}"
			/>
		</template>

		<template #default>
			<div
					ref="contentRef"
					:class="menuContentClasses"
					:style="[colorStyles, roundedStyles, borderStyles, elevationStyles, paddingStyles, marginStyles]"
					@keydown.capture="handleContentKeydown"
					@focusin="handleContentFocusin"
			>
				<slot name="default">
					<origam-list
							:density="density"
							:size="size"
							class="origam-menu__list"
							v-bind="listProps"
					>
						<origam-list-subheader
								v-if="title"
								class="origam-menu__title"
						>{{ title }}
						</origam-list-subheader>
						<origam-list-group class="origam-menu__items">
							<template
									v-for="(item, index) in items"
									:key="index"
							>
								<origam-divider
										v-if="itemKind(item) === LIST_ITEM_TYPE.DIVIDER"
										v-bind="structuralProps(item)"
								/>
								<origam-list-subheader
										v-else-if="itemKind(item) === LIST_ITEM_TYPE.SUBHEADER"
										v-bind="structuralProps(item)"
								/>
								<origam-list-item
										v-else-if="!hasChilds(item)"
										class="origam-menu__item"
										v-bind="menuItemProps(item)"
										@click="handleSelect(item)"
								/>
								<origam-menu
										v-else
										v-bind="{...listProps, ...rowProps, ...submenuProps(item), ...overlayProps}"
										:item-type="itemType"
										:item-title="itemTitle"
										:item-props="itemProps"
										:expand-icon="expandIcon"
										:items="childItems(item)"
										:offset="[8,8]"
										:open-on-context-menu="false"
										open-on-click
										@select="handleSelect"
								>
									<template #activator="{props}">
										<origam-list-item
												:append-icon="expandIcon ?? MENU_CHEVRON_RIGHT_ICON"
												class="origam-menu__item"
												v-bind="{...props, ...menuItemProps(item)}"
										/>
									</template>
								</origam-menu>
							</template>
						</origam-list-group>
						<slot name="append"/>
					</origam-list>
				</slot>
			</div>
		</template>
	</origam-overlay>
</template>

<script
		lang="ts"
		setup
>
	import { computed, inject, mergeProps, nextTick, onBeforeUnmount, provide, ref, shallowRef, StyleValue, toRef, useAttrs, watch } from 'vue'
	import OrigamDivider from '../Divider/OrigamDivider.vue'
	import OrigamList from '../List/OrigamList.vue'
	import OrigamListGroup from '../List/OrigamListGroup.vue'
	import OrigamListItem from '../List/OrigamListItem.vue'
	import OrigamListSubheader from '../List/OrigamListSubheader.vue'
	import OrigamOverlay from '../Overlay/OrigamOverlay.vue'
	import OrigamTranslateScale from '../Transition/OrigamTranslateScale.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useRtl } from '../../composables/Commons/rtl.composable'
	import { useScopeId } from '../../composables/Commons/scopeId.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import {
		MENU_CHEVRON_RIGHT_ICON,
		MENU_ROW_ONLY_KEYS,
		ORIGAM_MENU_KEY
	} from '../../consts/Menu/menu.const'

	import { INLINE } from '../../enums/Commons/anchor.enum'
	import { LIST_ITEM_TYPE } from '../../enums/List/list-item.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LOCATION_STRATEGIES } from '../../enums/Commons/location.enum'
	import { SCROLL_STRATEGIES } from '../../enums/Commons/scroll.enum'

	import type { IItemProps } from '../../interfaces/Commons/item.interface'
	import type { IListItemProps } from '../../interfaces/List/list-item.interface'
	import type { IMenuProps, IMenuEmits, IMenuSlots } from '../../interfaces/Menu/menu.interface'


	import type { TOrigamOverlay } from '../../types/Overlay/overlay.type'
	import type { TTransitionProps } from '../../types/Transition/transition.type'

	import { focusableChildren, getNextElement, getPropertyFromItem, omit, pick } from '../../utils/Commons/commons.util'
	import { forwardRefs } from '../../utils/Commons/forwardRefs.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, filterProps and core refs for the Menu component.
	 *
	 * `TSelectItemKey` contains `boolean`: the `undefined` defaults stop Vue casting an absent item key to `false`.
	 ********************************************************/
	const props = withDefaults(defineProps<IMenuProps>(), {
		closeDelay: 250,
		closeOnContentClick: true,
		locationStrategy: LOCATION_STRATEGIES.CONNECTED,
		openDelay: 300,
		scrim: false,
		openOnClick: true,
		location: INLINE.RIGHT,
		scrollStrategy: SCROLL_STRATEGIES.REPOSITION,
		offset: 8,
		itemTitle: undefined,
		itemProps: undefined,
		itemType: 'type',
		// Matches `OrigamList`'s own default (see OrigamList.vue) so a
		// consumer's item objects use the same nested-children key
		// whether they render through `<origam-list>` or `<origam-menu>`.
		itemChildren: 'children',
		transition: () => ({component: OrigamTranslateScale}) as unknown as TTransitionProps
	})

	const emit = defineEmits<IMenuEmits>()

	defineSlots<IMenuSlots>()

	const {filterProps} = useProps<IMenuProps>(props)

	/*********************************************************
	 * Value & color
	 *
	 * @description
	 * isActive drives the overlay open/close state via v-model.
	 * colorStyles produces inline color/background-color from intent
	 * props so `<origam-menu color="primary">` actually takes effect.
	 * `useBothColor` wires those declarations onto `.origam-menu__content`
	 * so the inline-style specificity wins over class-level CSS.
	 ********************************************************/
	// `useBothColor` produces inline `color: …` and `background-color: …`
	// declarations from intent props (`color`, `bgColor`). Pre-fix the
	// SCSS read `var(--origam-menu---background)` from tokens but the
	// consumer-facing `<origam-menu color="primary">` was a silent
	// no-op. Wired here so the inline declaration on the
	// `.origam-menu__content` body wins via inline-style specificity.
	// Phase 3 (Vague C) — class-first companion alongside inline styles.
	// `colorClasses` lands the global `.origam--bg-{intent}` /
	// `.origam--color-{intent}` utility on the menu body for tokenised
	// intents; `colorStyles` keeps the legacy raw-color fallback.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	const {
		roundedClasses, roundedStyles,
		borderClasses, borderStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props)

	/*********************************************************
	 * Value
	 ********************************************************/

	const isActive = useVModel(props, 'modelValue')

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {scopeId} = useScopeId()

	const uid = getUid()

	/*********************************************************
	 * id
	 *
	 * @description
	 * Single tiret: this is a generated ELEMENT ID, not a BEM state
	 * modifier — the repo's double-tiret grammar (`--{state}`) does not
	 * apply here. See OrigamTooltip / OrigamConfirmWrapper /
	 * OrigamCommandPalette for the same `${block}-${uid}` pattern.
	 * Confirmed via #536.
	 ********************************************************/
	const id = computed(() => props.id || `origam-menu-${uid}`)

	const origamOverlayRef = ref<TOrigamOverlay>()

	/*********************************************************
	 * Parent / children menu tree
	 *
	 * @description
	 * Nested menus register with their parent via the ORIGAM_MENU_KEY
	 * injection. The parent tracks how many sub-menus are open so it
	 * knows when it is safe to close itself.
	 *
	 * @description
	 * The keyboard contract of the APG « Menu Button » applies only while the
	 * overlay keeps `role="menu"`: pickers (`dialog`), Select (`presentation`)
	 * and navigation disclosures (`group`) keep their own.
	 ********************************************************/
	const parent = inject(ORIGAM_MENU_KEY, null)
	const openChildren = shallowRef(0)

	const attrs = useAttrs()
	const {t} = useLocale()
	const {isRtl} = useRtl()

	const isMenu = () => (attrs.role ?? 'menu') === 'menu'


	/*********************************************************
	 * Timers bornes a la duree de vie du composant (#753)
	 *
	 * @description
	 * Deux `setTimeout` nus, dont un imbrique
	 * (`setTimeout(() => setTimeout(...))`). Ils survivaient au
	 * demontage :
	 *   - `closeParents()` (40 ms) ecrit `isActive.value` et remonte la
	 *     chaine des menus parents — sur un scope detruit, et surtout
	 *     APRES que la fermeture qui l'a declenche soit terminee ;
	 *   - le double timer du `keydown` rappelle
	 *     `handleActivatorKeydown(e)`, qui rejoue un evenement clavier
	 *     capture avant le demontage.
	 *
	 * @description
	 * Le timer imbrique est la raison pour laquelle un simple
	 * `clearTimeout` du handle exterieur ne suffit pas : au moment du
	 * demontage, le timer INTERIEUR n'est pas encore arme, il n'y a donc
	 * rien a annuler. C'est le drapeau `disposed` qui le couvre, teste a
	 * l'interieur du premier timer avant qu'il n'arme le second.
	 ********************************************************/
	let disposed = false
	const timers = new Set<ReturnType<typeof setTimeout>>()

	const scheduleTimeout = (cb: () => void, delay?: number) => {
		if (disposed) return

		const id = setTimeout(() => {
			timers.delete(id)

			if (disposed) return

			cb()
		}, delay)

		timers.add(id)
	}

	onBeforeUnmount(() => {
		disposed = true

		for (const id of timers) clearTimeout(id)
		timers.clear()
	})

	provide(ORIGAM_MENU_KEY, {
		isMenu,
		close () {
			isActive.value = false
			parent?.close()
		},
		focusTrigger: () => focusTrigger(),
		register () {
			++openChildren.value
		},
		unregister () {
			--openChildren.value
		},
		closeParents () {
			scheduleTimeout(() => {
				if (!openChildren.value) {
					isActive.value = false
					parent?.closeParents()
				}
			}, 40)
		}
	})

	/*********************************************************
	 * Focus management
	 *
	 * @description
	 * Trap focus inside the menu while it is open.
	 * handleFocusIn keeps keyboard focus inside the content panel.
	 * handleKeydown handles Tab and arrow navigation.
	 * handleActivatorKeydown opens the menu on ArrowDown/Up.
	 ********************************************************/

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleFocusIn = async (e: FocusEvent) => {
		const before = e.relatedTarget as HTMLElement | null
		const after = e.target as HTMLElement | null

		await nextTick()

		if (
				isActive.value &&
				before !== after &&
				origamOverlayRef.value?.contentEl &&
				// We're the topmost menu
				origamOverlayRef.value?.globalTop &&
				// It isn't the document or the menu body
				![document, origamOverlayRef.value.contentEl].includes(after!) &&
				// It isn't inside the menu body
				!origamOverlayRef.value.contentEl.contains(after)
		) {
			const focusable = focusableChildren(origamOverlayRef.value.contentEl)
			focusable[0]?.focus({preventScroll: true})
		}
	}

	/*********************************************************
	 * Focus on open / on close
	 *
	 * @description
	 * A keyboard opening records which end of the menu to focus; the focus
	 * moves once the content is rendered, never after a fixed delay. On close,
	 * a focus still inside the menu goes back to the trigger, else to whatever
	 * had it when the menu opened (context menu, field wrapper).
	 *
	 * @description
	 * Other roles (pickers, Select): only what is really laid out, as `focusChild` does.
	 *
	 * @description
	 * The enter transition keeps the content `visibility: hidden` for its first frames.
	 *
	 * @description
	 * Last chance (late content, or a reopening that dropped the focus), then done.
	 *
	 * @description
	 * Opened by a click, the trigger may take the focus after the menu did open.
	 *
	 * @description
	 * Not an element until the activator has been clicked or resolved.
	 *
	 * @description
	 * The menu is named by its trigger; a context menu has none, only a zone.
	 *
	 * @description
	 * A context menu takes the focus however it was opened.
	 ********************************************************/
	const contentRef = ref<HTMLElement>()
	const pendingFocus = shallowRef<'first' | 'last'>()
	const labelAttrs = shallowRef<Record<string, string>>({})
	let previousFocus: HTMLElement | null = null

	const contentEl = () => origamOverlayRef.value?.contentEl as HTMLElement | undefined

	const menuItems = () => {
		const focusable = contentEl() ? focusableChildren(contentEl()!) : []

		const items = isMenu() ? focusable.filter(el => el.getAttribute('role') === 'menuitem') : []

		/*********************************************************
		 * Note
		 *
		 * @description
		 * A menu of buttons, a form or `option` rows has no `menuitem`: enter by what is focusable.
		 ********************************************************/
		return items.length ? items : focusable.filter(el => el.offsetParent !== null)
	}

	const focusPending = () => {
		if (!isActive.value || !pendingFocus.value || contentEl()?.contains(document.activeElement)) return

		const item = menuItems().at(pendingFocus.value === 'first' ? 0 : -1)
		if (!item) return

		item.focus({preventScroll: true})

		if (document.activeElement !== item) requestAnimationFrame(focusPending)
	}
	const handleAfterEnter = () => {
		focusPending()
		pendingFocus.value = undefined
	}

	const handleContentFocusin = (e: FocusEvent) => {
		const from = e.relatedTarget as HTMLElement | null

		if (from && !contentEl()?.contains(from)) previousFocus = from
	}

	const triggerEl = () => {
		const el = origamOverlayRef.value?.activatorEl as unknown

		return el instanceof HTMLElement ? el : undefined
	}

	const focusActivator = () => {
		const trigger = triggerEl()
		trigger?.focus()
		if (document.activeElement !== trigger) previousFocus?.focus()
	}
	const focusTrigger = () => {
		if (parent?.isMenu()) parent.focusTrigger()
		else focusActivator()
	}

	const nameMenu = () => {
		if (!isActive.value || !isMenu() || attrs['aria-label'] || attrs['aria-labelledby']) return

		const trigger = triggerEl()

		if (trigger && !props.openOnContextMenu) {
			trigger.id ||= `${id.value}-trigger`
			labelAttrs.value = {'aria-labelledby': trigger.id}
		} else {
			labelAttrs.value = {'aria-label': String(props.title ?? t('origam.menu.label'))}
		}
	}

	watch([isActive, contentRef, pendingFocus], () => {
		nameMenu()
		focusPending()
	}, {flush: 'post'})

	watch(isActive, (val) => {
		if (val) {
			previousFocus = document.activeElement as HTMLElement | null
			if (props.openOnContextMenu && !props.openOnClick) pendingFocus.value = 'first'

			return
		}

		pendingFocus.value = undefined

		if (contentEl()?.contains(document.activeElement)) focusActivator()
	})

	watch(isActive, (val) => {
		if (val) {
			parent?.register()
			document.addEventListener('focusin', handleFocusIn, {once: true})
		} else {
			parent?.unregister()
			document.removeEventListener('focusin', handleFocusIn)
		}
	})

	const handleClickOutside = () => {
		parent?.closeParents()
	}

	/*********************************************************
	 * handleContextMenu
	 *
	 * @description
	 * Relays the native `contextmenu` DOM event as the `contextmenu`
	 * emit. Merged onto the activator slot's props (see the template)
	 * rather than routed through `useActivator`/`OrigamOverlay` — those
	 * are shared by every activator-based component (Tooltip, Dialog,
	 * Snackbar, Picker, Drawer…), so wiring the emit there would grow the
	 * blast radius to all of them for a channel `IMenuEmits` alone
	 * declares. Deliberately unconditional (not gated on
	 * `openOnContextMenu`): a parent wiring "show my OWN context menu
	 * instead" is exactly the case where `openOnContextMenu` is `false`.
	 *
	 * @description
	 * A context menu does not open on arrows.
	 *
	 * @description
	 * Enter / Space: the native click that follows toggles the menu; only the focus is ours.
	 *
	 * @description
	 * A submenu row only opens sideways; up and down stay the parent's.
	 *
	 * @description
	 * Captured before the row's own `keydown`: Enter and Space become a real
	 * click, so they select AND close exactly like the pointer does.
	 *
	 * @description
	 * A submenu row already opens through its own activator handlers.
	 *
	 * @description
	 * Not prevented: the browser moves on from the trigger.
	 ********************************************************/
	const handleContextMenu = (e: MouseEvent) => {
		emit('contextmenu', e)
	}

	/**
	 * Fires the `select` emit for a picked leaf row.
	 *
	 * Bound only on the `v-if="!hasChilds(item)"` branch of the items
	 * loop, so a row that merely opens a submenu stays silent — opening a
	 * submenu is navigation, not a choice. The row's own `onClick` (spread
	 * through `menuItemProps`) still runs: Vue merges the two handlers
	 * rather than letting one replace the other, so consumers already
	 * relying on per-item callbacks keep working unchanged.
	 */
	const handleSelect = (item: IListItemProps) => {
		if (props.disabled) return

		emit('select', item)
	}
	const handleKeydown = (e: KeyboardEvent) => {
		if (props.disabled) return

		if (e.key === KEYBOARD_VALUES.TAB) {
			const nextElement = getNextElement(
					focusableChildren(origamOverlayRef.value?.contentEl as Element, false),
					e.shiftKey ? 'prev' : 'next',
					(el: HTMLElement) => el.tabIndex >= 0
			)
			if (!nextElement) {
				isActive.value = false
				origamOverlayRef.value?.activatorEl?.focus()
			}
		}
	}
	const handleActivatorKeydown = (e: KeyboardEvent) => {
		if (props.disabled) return
		if (props.openOnContextMenu && !props.openOnClick) return

		if (e.key === KEYBOARD_VALUES.ENTER || e.key === ' ') {
			if ((e.target as Element).matches('button, a[href], [role="menuitem"]')) pendingFocus.value = 'first'

			return
		}

		if (parent?.isMenu()) {
			if (e.key !== (isRtl.value ? KEYBOARD_VALUES.LEFT : KEYBOARD_VALUES.RIGHT)) return
		} else if (e.key !== KEYBOARD_VALUES.DOWN && e.key !== KEYBOARD_VALUES.UP) {
			return
		}

		e.preventDefault()
		pendingFocus.value = e.key === KEYBOARD_VALUES.UP ? 'last' : 'first'
		isActive.value = true
	}
	const handleContentKeydown = (e: KeyboardEvent) => {
		if (props.disabled || !isMenu() || e.ctrlKey || e.metaKey || e.altKey) return

		const item = e.target as HTMLElement
		if (item.getAttribute('role') !== 'menuitem') return

		if (e.key === KEYBOARD_VALUES.ENTER || e.key === ' ') {
			if (item.hasAttribute('aria-haspopup')) return

			e.preventDefault()
			e.stopPropagation()
			item.click()
		} else if (e.key === (isRtl.value ? KEYBOARD_VALUES.RIGHT : KEYBOARD_VALUES.LEFT) && parent?.isMenu()) {
			e.preventDefault()
			isActive.value = false
		} else if (e.key === KEYBOARD_VALUES.TAB) {
			focusTrigger()
			isActive.value = false
			parent?.close()
		} else if (e.key.length === 1) {
			const items = menuItems()
			const from = items.indexOf(item) + 1
			const match = [...items.slice(from), ...items.slice(0, from)]
					.find(el => el.textContent?.trim().toLocaleLowerCase().startsWith(e.key.toLocaleLowerCase()))

			if (!match) return

			e.preventDefault()
			match.focus()
		}
	}

	/*********************************************************
	 * Computed props forwarded to overlay
	 *
	 * @description
	 * activatorProps merges ARIA attributes with consumer-provided
	 * activatorProps and the activator keydown handler.
	 * overlayProps filters and forwards relevant props to the inner overlay.
	 * hasChilds detects whether a menu item should render as a sub-menu.
	 ********************************************************/
	const activatorProps = computed(() => {
		return mergeProps({
			'aria-haspopup': 'menu',
			'aria-expanded': String(isActive.value),
			'aria-owns': id.value,
			onKeydown: handleActivatorKeydown
		}, props.activatorProps)
	})

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const overlayProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamOverlay, props, ['activatorProps', 'id', 'class', 'style', 'role', 'modelValue', 'absolute', 'activator', 'target', 'openOnClick', 'openOnContextMenu']), wasPropPassed, OrigamOverlay)
	})

	/**
	 * ⛔ BUG 4 FIX — was `return item?.items`, hardcoding the child-items
	 * key to the literal `'items'` and ignoring `props.itemChildren`
	 * entirely (declared on `IItemProps`, defaulted above to `'children'`
	 * — the SAME default `OrigamList` already uses). A consumer whose
	 * item objects nest children under `children` (the DS-wide default,
	 * e.g. `OrigamMediaController`'s `configMenuItems`) got `hasChilds()
	 * === undefined` for every row: no nested `<origam-menu>` was ever
	 * rendered, so a click on that row fell through to the PARENT menu's
	 * ordinary `closeOnContentClick` handling and closed the whole menu
	 * instead of opening a submenu. `childItems` now resolves the
	 * children array through the same `getPropertyFromItem` helper
	 * `transformListItem` (packages/ds/src/utils/List/list-item.util.ts)
	 * already uses for `<origam-list>`, so both components agree on
	 * where an item's children live.
	 */
	/*********************************************************
	 * List and row props relayed to the built-in list (#752)
	 *
	 * @description
	 * Only what was passed (or themed): an absent boolean is `false` in Vue
	 * and would override the list's and the rows' own defaults and themes.
	 ********************************************************/
	const listProps = computed(() => pickPassed(pick(props, ['lines', 'slim', 'nav']), wasPropPassed))
	const rowProps = computed(() => pickPassed(pick(props, ['ripple', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight']), wasPropPassed))

	const childItems = (item: IItemProps): Array<any> => {
		const children = getPropertyFromItem(item, props.itemChildren)

		return Array.isArray(children) ? children : []
	}
	const hasChilds = (item: IItemProps) => {
		return childItems(item).length > 0
	}

	/**
	 * The raw children array lives under `item[props.itemChildren]` (e.g.
	 * `item.children`) — it is NOT a real `<origam-menu>` / `<origam-list-
	 * item>` prop. Spreading `item` as-is (`v-bind="item"`) therefore leaks
	 * that key as a fallthrough attribute. When it cascades down to a
	 * native DOM element it collides with the browser's own read-only
	 * `Element.children` and Vue throws `TypeError: Cannot set property
	 * children of #<Element> which has only a getter` on every render.
	 * `menuItemProps` strips it before spreading (`childItems(item)` is
	 * bound explicitly as `:items="…"` on the recursive `<origam-menu>`
	 * instead — see the template).
	 */
	const menuItemProps = (item: IItemProps) => {
		const row: Record<string, any> = typeof props.itemChildren === 'string'
			? omit(item as Record<string, any>, [props.itemChildren])
			: item as Record<string, any>

		return {
			...rowProps.value,
			...row,
			...(props.itemTitle ? {title: getPropertyFromItem(item, props.itemTitle, row.title)} : {}),
			...(props.itemProps && props.itemProps !== true ? getPropertyFromItem(item, props.itemProps) : {})
		}
	}

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * menuStyles and menuClasses compose the BEM root classes.
	 ********************************************************/
	const itemKind = (item: IItemProps) => getPropertyFromItem(item, props.itemType)

	const structuralProps = (item: IItemProps) => omit(item as Record<string, any>, [String(props.itemType), String(props.itemChildren)])

	const submenuProps = (item: IItemProps) => omit(menuItemProps(item), MENU_ROW_ONLY_KEYS)

	const menuStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const menuContentClasses = computed(() => {
		return [
			'origam-menu__content',
			colorClasses.value,
			roundedClasses.value,
			borderClasses.value,
			elevationClasses.value,
			paddingClasses.value,
			marginClasses.value
		]
	})
	const menuClasses = computed(() => {
		return [
			'origam-menu',
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(menuStyles)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards overlay ref members plus openChildren and filterProps.
	 ********************************************************/
	defineExpose(forwardRefs({openChildren, filterProps,
		css,
		id,
		load,
		unload,
		isLoaded,
		styleId
	}, origamOverlayRef))
</script>

<style
		lang="scss"
		scoped
>
	.origam-menu {
		z-index: var(--origam-menu---z-index, 1000);
		background: transparent;
		box-shadow: none;
	}

	/**
	 * #742 — le plafond de hauteur et le défilement DOIVENT porter sur la
	 * même boîte.
	 *
	 * Deux plafonds coexistent, et aucun des deux n'était le scrollport :
	 *
	 *   1. `.origam-overlay__content` — plafond posé en INLINE par
	 *      `useDimension` quand le consommateur passe `max-height`
	 *      (c'est le chemin d'`OrigamSelect`, qui passe `:max-height="310"`),
	 *      ou par la stratégie de placement quand il n'y a pas de prop.
	 *   2. `.origam-menu__content` — plafond du token
	 *      `--origam-menu---max-height`.
	 *
	 * Le `overflow` était, lui, posé sur `.origam-menu__list` — une boîte
	 * SANS plafond (`max-height: none`), donc `clientHeight === scrollHeight`
	 * et rien à faire défiler. Mesuré avant correctif, Chromium, 30 options :
	 * overlay 240/1453, menu__content 580/1448, list 1448/1448, les trois à
	 * `scrollTop === 0`. Le nom même du token (`--origam-menu__content---overflow`)
	 * disait déjà où la règle devait vivre.
	 *
	 * Le correctif rend `.origam-menu__content` — la boîte qui porte la
	 * surface visible, donc celle dont l'ascenseur doit épouser le rayon et
	 * le fond — scrollport :
	 *
	 *   • `overflow` revient sur `.origam-menu__content` (token inchangé) ;
	 *   • le parent `.origam-overlay__content` devient un conteneur flex
	 *     colonne, ce qui rend son plafond (inline ou calculé) opposable à
	 *     son enfant : sans cela un `max-height` posé sur le PARENT ne
	 *     contraint pas un enfant en flux normal, et le contenu ressort.
	 *   • `min-height: 0` lève le plancher `min-height: auto` des items
	 *     flex, sans quoi l'enfant refuserait de descendre sous la hauteur
	 *     de son contenu et ne défilerait toujours pas.
	 *
	 * Les sous-menus ne sont PAS rognés : `useTeleport` résout
	 * `props.attach || props.contained` à `false` → `document.body`, donc
	 * chaque niveau est téléporté dans `body > .origam-overlay-container` et
	 * n'est jamais un descendant DOM du scrollport. Vérifié en runtime
	 * (`root.contains(flyout) === false`).
	 */
	.origam-menu :deep(.origam-overlay__content) {
		display: flex;
		flex-direction: column;
	}

	.origam-menu__content {
		@at-root :global(#{&}) {
			background: var(--origam-menu---background, var(--origam-color__surface---raised));
			backdrop-filter: var(--origam-menu---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-menu---backdrop-filter, none);
			color: var(--origam-menu---color, var(--origam-color__text---primary));
			border-radius: var(--origam-menu---border-radius, 8px);
			box-shadow: var(--origam-menu---box-shadow);
			max-height: var(--origam-menu---max-height, calc(100vh - 32px));
			min-height: 0;
			overflow: var(--origam-menu__content---overflow, auto);
			/**
			 * `block`, plus `inline-block`. Un item flex est BLOCKIFIÉ : depuis
			 * que le parent est un conteneur flex, `inline-block` ne pouvait
			 * plus gagner — le déclarer aurait été exactement le genre de
			 * déclaration morte que ce ticket corrige. Le rétrécissement au
			 * contenu était déjà assuré par `width: max-content`, pas par
			 * `inline-block` : mesuré avant/après sur 8 panneaux (menu, select,
			 * contextual-menu, date-picker-field, color-picker-field,
			 * media-controller), le rectangle du panneau est IDENTIQUE au pixel.
			 * Seule la boîte parente perd 5px — le descendeur de la line-box
			 * qu'un enfant inline-block imposait à son bloc parent, bande
			 * transparente sous chaque panneau.
			 */
			display: block;
			width: max-content;
		}

		.origam-menu__list {
			max-width: var(--origam-menu__content---max-width, 320px);
			padding: var(--origam-menu__content---padding, 4px);
		}
	}
</style>
