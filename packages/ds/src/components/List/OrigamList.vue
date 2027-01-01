<template>
	<origam-list-frame :wrap="hasLimit">
		<template #list>
			<component
					:is="tag"
					:id="id"
					ref="contentRef"
					:class="listClasses"
					:style="listStyles"
					:tabindex="tabIndex"
					:role="listRole"
					v-bind="$attrs"
					@focus="handleFocus"
					@focusin="handleFocusIn"
					@focusout="handleFocusOut"
					@keydown="handleKeydown"
					@mousedown="handleMouseDown"
			>
				<origam-defaults-provider :defaults="slotDefaults">
					<slot name="default">
						<origam-list-children
								v-if="items"
								:items="items"
								:return-object="returnObject"
								:hidden-from="hiddenFrom"
						>
							<template
									v-if="hasChildrenItem"
									#children="{item, index}"
							>
								<slot
										name="childrenItem"
										v-bind="{item, index}"
								/>
							</template>

							<template
									v-if="hasDivider"
									#divider="{itemProps}"
							>
								<slot
										name="divider"
										v-bind="itemProps"
								/>
							</template>

							<template
									v-if="hasSubheader"
									#subheader="{itemProps}"
							>
								<slot
										name="subheader"
										v-bind="itemProps"
								/>
							</template>

							<template
									v-if="hasGroup"
									#group="{itemProps}"
							>
								<slot
										name="group"
										v-bind="itemProps"
								/>
							</template>

							<template
									v-if="hasGroupActivator"
									#groupActivator="{props, isOpen, events, toggleIcon}"
							>
								<slot
										name="groupActivator"
										v-bind="{props, isOpen, events, toggleIcon}"
								/>
							</template>

							<template
									v-if="hasItem"
									#item="{itemProps}"
							>
								<slot
										name="item"
										v-bind="itemProps"
								/>
							</template>
						</origam-list-children>
					</slot>
				</origam-defaults-provider>
			</component>
		</template>

		<template #toggle>
			<slot
					name="show-all"
					v-bind="showAllSlotProps"
			>
				<origam-btn
						variant="text"
						size="small"
						:aria-expanded="isExpanded"
						:aria-controls="id"
						data-cy="origam-list-toggle"
						@click="toggle"
				>
					<template #default>
						{{ toggleLabel }}
					</template>
				</origam-btn>
			</slot>
		</template>
	</origam-list-frame>
</template>

<script
		lang="ts"
		setup
>
	import { computed, defineAsyncComponent, inject, onBeforeUnmount, onMounted, ref, shallowRef, StyleValue, toRef, useSlots } from 'vue'
	import OrigamDefaultsProvider from '../DefaultsProvider/OrigamDefaultsProvider.vue'
	import OrigamListFrame from './OrigamListFrame'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useCreateList } from '../../composables/List/createList.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useItems } from '../../composables/Commons/items.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { useNested } from '../../composables/Commons/nested.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { ORIGAM_MENU_KEY } from '../../consts/Menu/menu.const'

	import { DENSITY } from '../../enums/Commons/density.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LINES, LIST_ROLE } from '../../enums/List/list.enum'
	import { LIST_ITEM_ROLE } from '../../enums/List/list-item.enum'
	import { OPEN_STRATEGY, SELECT_STRATEGY } from '../../enums/Commons/nested.enum'

	import type { IListProps, IListEmits, IListSlots } from '../../interfaces/List/list.interface'


	import type { TFocusLocation } from '../../types/Commons/commons.type'

	import type { TListItemRole } from '../../types/List/list-item.type'

	import { deepEqual, focusableChildren, focusChild, omitUndefined } from '../../utils/Commons/commons.util'
	import { serialiseGridGap, serialiseGridTracks } from '../../utils/Grid/grid.util'

	/*********************************************************
	 * Lazy items renderer (#1893)
	 *
	 * @description
	 * Only the `items` path renders OrigamListChildren, so slot lists never fetch the group/item machinery.
	 ********************************************************/
	const OrigamListChildren = defineAsyncComponent(() => import('./OrigamListChildren.vue'))
	const OrigamBtn = defineAsyncComponent(() => import('../Btn/OrigamBtn.vue'))

	defineOptions({inheritAttrs: false})

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IListProps>(), {
		tag: 'div',
		lines: LINES.ONE,
		selectStrategy: SELECT_STRATEGY.SINGLE_LEAF,
		openStrategy: OPEN_STRATEGY.LIST,
		itemType: 'type',
		items: () => [],
		itemTitle: 'title',
		itemValue: 'value',
		itemChildren: 'children',
		itemProps: 'props',
		valueComparator: deepEqual,
		density: DENSITY.DEFAULT
	})

	defineEmits<IListEmits>()

	defineSlots<IListSlots>()

	const {filterProps} = useProps<IListProps>(props)

	// Push visual-token props down to every descendant `<origam-list-item>` as
	// DEFAULTS — items that pass their own props still win.
	// Forward ONLY what the consumer actually passed — see #263. `color` /
	// `bgColor` are `TColor` (which includes `false`) so Vue coerces them to a
	// concrete `false` when unset; `size` additionally leaked a bare
	// `undefined`, which `mergeDeep` copies unconditionally and which
	// therefore ERASED any ancestor/theme item size.
	const wasPropPassed = usePassedProps(props)
	const slotDefaults = computed(() => ({
		'origam-list-item': omitUndefined({
			density: wasPropPassed('density') ? props.density : undefined,
			size: wasPropPassed('size') ? props.size : undefined,
			color: wasPropPassed('color') ? props.color : undefined,
			bgColor: wasPropPassed('bgColor') ? props.bgColor : undefined,
			lines: wasPropPassed('lines') ? props.lines : undefined
		}),
		'origam-list-group': omitUndefined({
			expandIcon: wasPropPassed('expandIcon') ? props.expandIcon : undefined,
			collapseIcon: wasPropPassed('collapseIcon') ? props.collapseIcon : undefined
		})
	}))

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {items} = useItems(props)

	/*********************************************************
	 * Limit + expand (#1171)
	 *
	 * @description
	 * `items` path only: slotted children cannot be counted. Everything is read
	 * lazily (computed) so a theme-resolved `limit` (ADR-005) is seen.
	 * Rows beyond `limit` stay in the DOM, collapsed with `display: none`; a revealed row fades in (CSS only: @starting-style, off under prefers-reduced-motion; hiding is immediate so a hidden row is never focusable). The toggle (async Btn, kept out of other lists' chunk) is a sibling AFTER the list; `inheritAttrs: false` sends attributes to the list element, not the frame. With `columns`, `display: contents` on `.origam-list-children` hands its rows to the root grid (#1170).
	 ********************************************************/
	const {t} = useLocale()
	const isExpanded = useVModel(props, 'expanded', () => false)
	const hasLimit = computed(() => typeof props.limit === 'number' && props.limit >= 0 && items.value.length > props.limit)
	const total = computed(() => items.value.length)
	const hiddenCount = computed(() => hasLimit.value ? total.value - (props.limit as number) : 0)
	const hiddenFrom = computed(() => hasLimit.value && !isExpanded.value ? props.limit : undefined)
	const toggle = () => {
		isExpanded.value = !isExpanded.value
	}
	const toggleLabel = computed(() => isExpanded.value ? t('origam.list.show_fewer') : t('origam.list.show_all', total.value))
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {densityClasses} = useDensity(props)
	const {dimensionStyles} = useDimension(props)
	const {elevationClasses, elevationStyles} = useElevation(props)
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)
	const {children, open, parents, select} = useNested(props)
	const slots = useSlots()

	/*********************************************************
	 * Selection mode — le rôle décrit ce que la liste EST (#424)
	 *
	 * @description
	 * The root used to hard-code `role="listbox"`. A listbox is a
	 * SELECTION widget: it promises `option` children carrying
	 * `aria-selected`, and a screen reader announces it as one. A nav
	 * list, a list of subheaders and dividers, or `<origam-menu>`'s item
	 * list is none of that — announcing them as a listbox is exactly the
	 * "bad ARIA" the W3C rule warns about.
	 * @description
	 * ⛔ The mode CANNOT be read off `props.selectStrategy`: that prop has
	 * a `withDefaults` value, so it is always truthy and every list on
	 * earth would stay a listbox. `usePassedProps` reads `vnode.props`
	 * instead — the difference between "the consumer asked for selection"
	 * and "Vue filled in a default".
	 * @description
	 * Those signals are exactly what `<origam-select>` passes (`:selected`
	 * AND an explicit `:select-strategy`) and exactly what `<origam-menu>`
	 * does not. Select therefore keeps its combobox contract intact —
	 * `aria-controls` / `aria-activedescendant` still point at a real
	 * listbox of real options — while Menu stops claiming to be one.
	 * @description
	 * Listening to `update:selected` counts too: that emit only ever fires
	 * when a selection changes, so wiring it IS asking for selection. It
	 * has to be read off `vnode.props` — Vue strips the listener of a
	 * DECLARED emit out of `$attrs`, so `useAttrs()` would never see it.
	 *
	 * @description
	 * Inside a `role="menu"` overlay the rows are menu items, not list items.
	 ********************************************************/
	const isSelectable = computed(() => {
		return wasPropPassed('selected')
			|| wasPropPassed('selectStrategy')
			|| wasPropPassed('onUpdate:selected')
	})
	const menu = inject(ORIGAM_MENU_KEY, null)
	const isMenuList = computed(() => !isSelectable.value && !!menu?.isMenu())

	const listRole = computed(() => {
		if (isMenuList.value) return LIST_ROLE.GROUP

		return isSelectable.value ? LIST_ROLE.LISTBOX : LIST_ROLE.LIST
	})
	const itemRole = computed<TListItemRole>(() => {
		if (isMenuList.value) return LIST_ITEM_ROLE.MENUITEM

		return isSelectable.value ? LIST_ITEM_ROLE.OPTION : LIST_ITEM_ROLE.LISTITEM
	})

	useCreateList(itemRole)

	const isFocused = shallowRef(false)
	const contentRef = ref<HTMLElement>()

	const lineClasses = computed(() => {
		return [
			props.lines ? `origam-list--${props.lines}-line` : undefined
		]
	})
	/*********************************************************
	 * Tabstop de la racine (#1601)
	 *
	 * @description
	 * La racine n'est un tabstop que pour déléguer le focus à un item
	 * interactif (roving focus). Une liste statique n'en a aucun : un arrêt
	 * clavier sur elle ne fait rien. Items rendus plus tard (slot lazy) ou
	 * dont le `tabindex` change : le MutationObserver resynchronise.
	 ********************************************************/
	const hasFocusableItems = shallowRef(false)
	const syncFocusableItems = () => {
		hasFocusableItems.value = !!contentRef.value && focusableChildren(contentRef.value).length > 0
	}
	let itemsObserver: MutationObserver | undefined
	onMounted(() => {
		syncFocusableItems()
		if (!contentRef.value) return
		itemsObserver = new MutationObserver(syncFocusableItems)
		itemsObserver.observe(contentRef.value, {childList: true, subtree: true, attributes: true, attributeFilter: ['tabindex', 'disabled']})
	})
	onBeforeUnmount(() => itemsObserver?.disconnect())
	const tabIndex = computed(() => {
		if (!hasFocusableItems.value) return undefined

		return (props.disabled || isFocused.value) ? -1 : 0
	})

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleFocus = (e: FocusEvent) => {
		if (!isFocused.value && !(e.relatedTarget && contentRef.value?.contains(e.relatedTarget as Node))) {
			focus()
		}
	}
	const handleFocusIn = () => {
		isFocused.value = true
	}
	const handleFocusOut = () => {
		isFocused.value = false
	}
	const handleKeydown = (e: KeyboardEvent) => {
		if (!contentRef.value) return

		if (e.key === KEYBOARD_VALUES.DOWN) {
			focus('next')
		} else if (e.key === KEYBOARD_VALUES.UP) {
			focus('prev')
		} else if (e.key === KEYBOARD_VALUES.HOME) {
			focus('first')
		} else if (e.key === KEYBOARD_VALUES.END) {
			focus('last')
		} else {
			return
		}

		e.preventDefault()
	}
	const handleMouseDown = () => {
		isFocused.value = true
	}
	const focus = (location?: TFocusLocation) => {
		if (contentRef.value) {
			return focusChild(contentRef.value, location)
		}
	}

	/*********************************************************
	 * Slots
	 ********************************************************/
	const hasChildrenItem = computed(() => {
		return slots.childrenItem
	})
	const hasDivider = computed(() => {
		return slots.divider
	})
	const hasSubheader = computed(() => {
		return slots.subheader
	})
	const hasGroup = computed(() => {
		return slots.group
	})
	const hasGroupActivator = computed(() => {
		return slots.groupActivator
	})
	const hasItem = computed(() => {
		return slots.item
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const columnsStyles = computed(() => omitUndefined({
		'--origam-list---template-columns': serialiseGridTracks(props.columns),
		'--origam-list---gap': serialiseGridGap(props.gap)
	}))
	const listStyles = computed(() => {
		return [
			columnsStyles.value,
			colorStyles.value,
			dimensionStyles.value,
			borderStyles.value,
			roundedStyles.value,
			elevationStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const listClasses = computed(() => {
		return [
			'origam-list',
			{
				'origam-list--disabled': props.disabled,
				'origam-list--nav': props.nav,
				'origam-list--slim': props.slim,
				'origam-list--columns': props.columns !== undefined
			},
			colorClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			elevationClasses.value,
			lineClasses.value,
			roundedClasses.value,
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
	const {id, css, load, isLoaded, unload} = useStyle(listStyles, () => props.id)

	const showAllSlotProps = computed(() => ({
		expanded: isExpanded.value,
		toggle,
		hiddenCount: hiddenCount.value,
		total: total.value,
		controls: id.value
	}))


	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		open,
		select,
		listRole,
		itemRole,
		focus,
		children,
		parents,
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
	.origam-list {
		// ⛔ #950 — zero-specificity default. `:where(&)` compiles to
		// `:where(.origam-list[data-v-hash])` = (0,0,0), so the
		// scale-driven utility class (`.origam--p-6` from `padding="6"`)
		// wins the cascade. Without it the scoped compiler pushes this
		// rule to (0,2,0), beats the utility's (0,1,0), and the scale
		// form of `padding` goes silently inert. Only the DEFAULT is
		// lowered — modifier / state rules keep their (0,2,0).
		:where(&) {
			padding-block-start: var(--origam-list---padding-block-start, 8px);
			padding-block-end: var(--origam-list---padding-block-end, 8px);
			padding-inline-start: var(--origam-list---padding-inline-start, 0);
			padding-inline-end: var(--origam-list---padding-inline-end, 0);
		}

		@at-root :global(#{&}) {
			position: var(--origam-list---position, relative);
			overflow: var(--origam-list---overflow, auto);
			outline: var(--origam-list---outline, none);

			border-color: var(--origam-list---border-color, var(--origam-color__text---primary));
			border-style: var(--origam-list---border-style, solid);
			border-width: var(--origam-list---border-width, 0);
			border-radius: var(--origam-list---border-radius, 0px);

			background: var(--origam-list---background, var(--origam-color__surface---default));
			box-shadow: var(--origam-list---box-shadow, var(--origam-shadow---none));
			color: var(--origam-list---color, var(--origam-color__text---primary));

			pointer-events: var(--origam-list---pointer-events, auto);
			user-select: var(--origam-list---user-select, auto);
		}

		&--border {
			--origam-list---border-width: thin;
			--origam-list---box-shadow: none;
		}

		&--columns {
			display: grid;
			grid-template-columns: var(--origam-list---template-columns, none);
			gap: var(--origam-list---gap, 0);

			> :deep(.origam-list-children) {
				display: contents;
			}
		}

		:deep(.origam-list-children__item) {
			transition-property: opacity;
			transition-duration: var(--origam-list__item---transition-duration, 0.2s);
			transition-timing-function: ease-out;

			@starting-style {
				opacity: 0;
			}

			@media (prefers-reduced-motion: reduce) {
				transition: none;
			}
		}

		:deep(.origam-list-children__item--collapsed) {
			display: none;
			opacity: 0;
		}

		&--disabled {
			--origam-list---pointer-events: none;
			--origam-list---user-select: none;
		}

		&--nav {
			// ⛔ #934 — this used to declare `--origam-list---padding-inline`,
			// a name NOTHING reads. A custom property is not a shorthand: it
			// expands to nothing, so `padding-inline-start/end` above kept
			// resolving to the sheet's `--origam-space---0`. Measured on the
			// marketing appbar menu across all 8 identities: list inline
			// padding `0px/0px`, so the rows ran edge-to-edge inside the menu
			// and their hover surface was clipped by the menu's own corner
			// radius. The two longhands are the names the base rule reads.
			--origam-list---padding-inline-start: var(--origam-space---1, 4px);
			--origam-list---padding-inline-end: var(--origam-space---1, 4px);

			// ⛔ L'AXE VERTICAL DOIT ETRE DECLARE ICI AUSSI, et pas seulement dans
			// la feuille. Mesure du 2026-09-30, menu nav de la barre marketing sur
			// les 8 identites : `--origam-list---padding-block-start/end` valait
			// `0` sur SEPT d'entre elles, et `var(--origam-space---2)` sur la seule
			// `origam`. La feuille (`light.css:1716`) donne bien 8px, mais la
			// matrice de theme runtime emet `0` pour chaque marque, et `origam`
			// n'y echappe que parce qu'elle porte encore le reset genere
			// (`origam-reset.generated.ts`, cf. #609) qui le re-declare.
			//
			// Une declaration SUR L'ELEMENT bat celle de `:root` : la poser ici
			// neutralise l'ecart entre identites sans toucher aux 7 themes. Le
			// rendu passait de 5-7px en vertical contre 13-27px en inline — un
			// facteur 4 sur cartoon et glass — a des gouttieres du meme ordre.
			--origam-list---padding-block-start: var(--origam-space---1, 4px);
			--origam-list---padding-block-end: var(--origam-space---1, 4px);

			--origam-list-subheader---font-size: var(--origam-list__subheader---nav-font-size, 0.75rem);

			// ⛔ INDENT A ZERO EN MODE NAV — il rendait les items ASYMETRIQUES.
			// `OrigamListItem` calcule
			// `padding-inline-start: calc(base + indent + density)` mais
			// `padding-inline-end: calc(base + density)` : l'indent ne s'applique
			// QU'AU COTE START. Avec -8px, un item de menu recevait donc 8px de
			// moins a gauche qu'a droite. Mesure : du bord du menu au texte,
			// `origam` 12px a gauche contre 20px a droite, `apple` 14/18,
			// `ecom`/`editorial`/`geek` 13/17 — cinq identites sur huit
			// desequilibrees.
			//
			// L'indent sert a decaler les niveaux IMBRIQUES ; un menu de
			// navigation est plat, il n'a rien a indenter. Les listes imbriquees
			// gardent `--origam-list---indent-padding` intact hors mode nav.
			--origam-list---indent-padding: 0px;

			// ⛔ HAUTEUR DE RANGEE RESSERREE — 48px -> 36px, decision de
			// l'utilisateur (2026-09-30), et elle a un COUT qu'il a accepte en
			// connaissance de cause.
			//
			// `OrigamListItem` calcule
			// `min-height: max(calc(base + densite), 1.5rem)`. Avec la base de
			// feuille a 56px et la densite compacte a -8px, une rangee de menu
			// faisait 48px : les libelles restaient a 50px les uns des autres
			// alors que les gouttieres venaient d'etre resserrees a 8-11px. C'est
			// la hauteur de rangee, PAS une gouttiere, qui portait le reste du
			// desequilibre signale.
			//
			// ⚠️ 36px passe SOUS la cible tactile de 44x44 recommandee par WCAG
			// 2.5.5. Le compromis est assume pour un menu de navigation d'en-tete,
			// dense et pointe a la souris. ⛔ NE PAS propager cette valeur aux
			// listes hors mode `nav` : une liste de contenu garde 48px, et c'est
			// pour cela que la declaration vit dans `&--nav` et nulle part
			// ailleurs. La base ajoute la densite, donc on vise 44 pour obtenir 36
			// en densite compacte.
			--origam-list-item---min-height: var(--origam-list--nav---item-min-height, 44px);

			// Le `min-height` seul ne suffit pas : mesure, la rangee rendait 40px
			// et non 36, parce que le CONTENU la depassait — texte plus les 8px de
			// padding haut et bas de l'item. On resserre donc aussi ce padding en
			// mode nav, sinon la hauteur demandee reste theorique.
			:deep(.origam-list-item) {
				--origam-list-item---padding-block-start: var(--origam-list--nav---item-padding-block, 6px);
				--origam-list-item---padding-block-end: var(--origam-list--nav---item-padding-block, 6px);
			}

			// ⛔ L'ECART ENTRE PASTILLES ETAIT NUL — le desequilibre signale.
			// Mesure du 2026-09-30 sur le menu « Features » (10 items), 8
			// identites : la pastille d'un item est en retrait de 12 a 15px a
			// gauche ET a droite, mais l'ecart VERTICAL entre deux pastilles
			// valait `0` sur SEPT identites sur huit (geek : 5px). Les rangees se
			// touchent donc bord a bord pendant que les cotes respirent — un
			// rapport infini, pas seulement desequilibre.
			//
			// La liste est un conteneur BLOC : pas de `gap` disponible sans la
			// passer en flex, ce qui toucherait les ~200 consommateurs de
			// `origam-list`. La marge entre freres adjacents obtient le meme
			// resultat sans changer le mode de disposition, et ne s'applique qu'au
			// mode nav.
			// ⛔ `:deep()` EST OBLIGATOIRE ICI, et une regle scopee nue ne marche
			// PAS. Mesure : l'item porte `data-v-5f5f508b` (OrigamListItem) et le
			// scope de l'appelant, mais PAS `data-v-05b52ddf` (OrigamList) — les
			// items arrivent par le SLOT, donc ils appartiennent au scope de celui
			// qui les ecrit, pas a celui de la liste qui les recoit. Une regle
			// scopee nue compile en `… .origam-list-item[data-v-05b52ddf]` et ne
			// matche jamais : le premier essai a rendu un ecart de 0px, identique
			// a l'etat d'avant. `:deep()` pose l'attribut sur l'ANCETRE, qui lui
			// le porte.
			// #1249 — a link row sits in `.origam-list-item-wrapper`, so adjacency is read on the wrapper too.
			:deep(.origam-list-item + .origam-list-item),
			:deep(.origam-list-item-wrapper + .origam-list-item-wrapper > .origam-list-item),
			:deep(.origam-list-item-wrapper + .origam-list-item),
			:deep(.origam-list-item + .origam-list-item-wrapper > .origam-list-item) {
				margin-block-start: var(--origam-list--nav---item-gap, 2px);
			}
		}

		&--rounded {
			--origam-list---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-x-small {
			--origam-list---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-list---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-list---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-list---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-list---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-list---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--subheader {
			--origam-list---padding-block-start: 0px;
		}

		&--slim {
			--origam-list-group---prepend-width: var(--origam-list---slim-prepend-width, 28px);
		}

		&--density-compact {
			--origam-list---density: -8px;
		}

		&--density-comfortable {
			--origam-list---density: 8px;
		}

		&__overlay {
			@at-root :global(#{&}) {
				background-color: var(--origam-list__overlay---background-color, var(--origam-color__overlay---scrim));
				border-radius: var(--origam-list__overlay---border-radius, inherit);
				opacity: var(--origam-list__overlay---opacity, 0);
				pointer-events: var(--origam-list__overlay---pointer-events, none);
				position: var(--origam-list__overlay---position, absolute);
				bottom: var(--origam-list__overlay---position-bottom, 0);
				left: var(--origam-list__overlay---position-left, 0);
				right: var(--origam-list__overlay---position-right, 0);
				top: var(--origam-list__overlay---position-top, 0);
				transition-property: var(--origam-list__overlay---transition-property, opacity);
				transition-duration: var(--origam-list__overlay---transition-duration, 0.2s);
				transition-timing-function: var(--origam-list__overlay---transition-timing-function, ease-in-out);
			}
		}
	}
</style>

