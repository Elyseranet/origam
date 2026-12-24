<template>
	<component
			:is="tag"
			:id="id"
			ref="resizeRef"
			:aria-label="rootAriaLabel"
			:class="paginationClasses"
			:style="paginationStyles"
			@keydown="handleKeydown"
	>
		<span
				v-if="withInfo"
				class="origam-pagination__info"
				:style="typographyStyles"
				data-cy="pagination-info"
		>
			<slot
					name="info"
					v-bind="{ start: infoStart, end: infoEnd, total: totalInt }"
			>
				{{ t(infoText, infoStart, infoEnd, totalInt) }}
			</slot>
		</span>

		<template v-if="compact">
			<ul class="origam-pagination__list origam-pagination__list--compact">
				<template v-if="showFirstLastPage">
					<li
							key="first"
							class="origam-pagination__first"
					>
						<slot
								name="first"
								v-bind="{...controls.first}"
						>
							<origam-btn v-bind="{...controls.first }"/>
						</slot>
					</li>
				</template>

				<li
						v-if="showPrevNext"
						key="prev"
						class="origam-pagination__prev"
				>
					<slot
							name="prev"
							v-bind="{...controls.prev}"
					>
						<origam-btn v-bind="{...controls.prev }"/>
					</slot>
				</li>

				<li class="origam-pagination__compact-label">
					<span>{{ t(pageText) }}</span>
					<input
							ref="compactInputRef"
							:value="page"
							:min="start"
							:max="length"
							:disabled="disabled"
							type="number"
							class="origam-pagination__compact-input"
							:aria-label="t(pageNumberAriaLabel)"
							data-cy="pagination-compact-input"
							@change="handleCompactInput"
							@keydown.enter.prevent="handleCompactInput"
					/>
					<span>{{ t(ofText) }}</span>
					<span>{{ length }}</span>
				</li>

				<li
						v-if="showPrevNext"
						key="next"
						class="origam-pagination__next"
				>
					<slot
							name="next"
							v-bind="{...controls.next}"
					>
						<origam-btn v-bind="{...controls.next }"/>
					</slot>
				</li>

				<template v-if="showFirstLastPage">
					<li
							key="last"
							class="origam-pagination__last"
					>
						<slot
								name="last"
								v-bind="{...controls.last}"
						>
							<origam-btn v-bind="{...controls.last }"/>
						</slot>
					</li>
				</template>
			</ul>
		</template>

		<template v-else>
			<ul class="origam-pagination__list">
				<template v-if="showFirstLastPage">
					<li
							key="first"
							class="origam-pagination__first"
					>
						<slot
								name="first"
								v-bind="{...controls.first}"
						>
							<origam-btn v-bind="{...controls.first }"/>
						</slot>
					</li>
				</template>

				<li
						v-if="showPrevNext"
						key="prev"
						class="origam-pagination__prev"
				>
					<slot
							name="prev"
							v-bind="{...controls.prev}"
					>
						<origam-btn v-bind="{...controls.prev }"/>
					</slot>
				</li>

				<template
						v-for="(item) in items"
						:key="item.key"
				>
					<li
							:class="{'origam-pagination__item--is-active': item.isActive}"
							class="origam-pagination__item"
					>
						<slot :name="`item-${item.key}`">
							<slot name="item">
								<origam-btn
										:text="item.page.toString()"
										v-bind="{ ...item.props }"
								/>
							</slot>
						</slot>
					</li>
				</template>

				<li
						v-if="showPrevNext"
						key="next"
						class="origam-pagination__next"
				>
					<slot
							name="next"
							v-bind="{...controls.next}"
					>
						<origam-btn v-bind="{...controls.next }"/>
					</slot>
				</li>

				<template v-if="showFirstLastPage">
					<li
							key="last"
							class="origam-pagination__last"
					>
						<slot
								name="last"
								v-bind="{...controls.last}"
						>
							<origam-btn v-bind="{...controls.last }"/>
						</slot>
					</li>
				</template>
			</ul>
		</template>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { ComponentPublicInstance, computed, nextTick, ref, shallowRef, StyleValue } from "vue"
	import OrigamBtn from '../Btn/OrigamBtn.vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useDisplay } from '../../composables/Commons/display.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRefs } from '../../composables/Commons/refs.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useResizeObserver } from '../../composables/Commons/resizeObserver.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { VARIANT } from '../../enums/Commons/variant.enum'

	import type { IPaginationProps, IPaginationEmits, IPaginationSlots } from '../../interfaces/Pagination/pagination.interface'


	import { createRange, int } from '../../utils/Commons/commons.util'
	import { resolveRoundedCornerValue } from '../../utils/Commons/spacing.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits and filterProps for the Pagination component.
	 ********************************************************/
	const props = withDefaults(defineProps<IPaginationProps>(), {
		prevIcon: 'mdi:mdi-chevron-left',
		nextIcon: 'mdi:mdi-chevron-right',
		firstIcon: 'mdi:mdi-chevron-double-left',
		lastIcon: 'mdi:mdi-chevron-double-right',
		tag: 'nav',
		ellipsis: '...',
		length: 1,
		start: 1,
		ariaLabel: 'origam.pagination.aria_label.root',
		pageAriaLabel: 'origam.pagination.aria_label.page',
		currentPageAriaLabel: 'origam.pagination.aria_label.current_page',
		firstAriaLabel: 'origam.pagination.aria_label.first',
		previousAriaLabel: 'origam.pagination.aria_label.previous',
		nextAriaLabel: 'origam.pagination.aria_label.next',
		lastAriaLabel: 'origam.pagination.aria_label.last',
		compact: false,
		showPrevNext: true,
		pageText: 'origam.pagination.page',
		ofText: 'origam.pagination.of',
		withInfo: false,
		infoText: 'origam.pagination.info',
		perPage: 10,
		pageNumberAriaLabel: 'origam.pagination.aria_label.page_number'
	})

	const emits = defineEmits<IPaginationEmits>()

	defineSlots<IPaginationSlots>()

	const {filterProps} = useProps<IPaginationProps>(props)

	const {t} = useLocale()

	/*********************************************************
	 * Value
	 *
	 * @description
	 * page is the controlled current-page number.
	 * width / maxButtons support the responsive total-visible calculation.
	 * The uncontrolled seed is passed as `() => props.start`, not
	 * `props.start` (#448): a plain read right here, in the setup body,
	 * would freeze the pre-theme value, since `useVModel` runs before the
	 * ADR-005 theme-props resolver patches `instance.props`. The getter
	 * form defers the read to `useVModel`'s internal `seed()`, which only
	 * runs on first actual access — after the resolver has already run.
	 ********************************************************/
	/*********************************************************
	 * Page
	 *
	 * @description
	 * `modelValue` n'a plus de defaut (#640) pour que le repli vers `start`
	 * soit atteignable. Son type devient donc `number | undefined`, alors
	 * qu'au runtime `start` (defaut 1) garantit toujours une valeur.
	 * `transformIn` rend cette garantie EXPLICITE a l'execution plutot que
	 * de la masquer par un cast, qui aurait eteint le rouge de vue-tsc sans
	 * repondre a la question.
	 ********************************************************/
	const page = useVModel(props, 'modelValue', () => props.start, (v?: number) => v ?? props.start)

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {width} = useDisplay()
	const maxButtons = shallowRef(-1)

	const {resizeRef} = useResizeObserver((entries: ResizeObserverEntry[]) => {
		if (!entries.length) return

		const {target, contentRect} = entries[0]

		const firstItem = target.querySelector('.origam-pagination__list > *') as HTMLElement

		if (!firstItem) return

		const totalWidth = contentRect.width
		// spacing between two items is the list's column gap (#1278: it replaced the li margins)
		const itemWidth =
				firstItem.offsetWidth +
				(parseFloat(getComputedStyle(firstItem.parentElement!).columnGap) || 0)

		maxButtons.value = getMax(totalWidth, itemWidth)
	})
	const {refs, updateRef} = useRefs<ComponentPublicInstance>()

	/*********************************************************
	 * Range & items
	 *
	 * @description
	 * length / start are int-coerced copies of the props.
	 * totalVisible computes how many page buttons fit.
	 * range produces the raw sequence (numbers + ellipsis strings).
	 * sharedBtnColorProps / controlColorProps forward the uniform six-field
	 * IColorProps contract to every btn in the row so `color`/`bgColor`
	 * changes repaint them all simultaneously.
	 * items maps range to the full button prop objects.
	 * controls produces the first/prev/next/last button prop objects.
	 ********************************************************/
	const length = computed(() => {
		return int(props.length)
	})
	const start = computed(() => {
		return int(props.start)
	})
	const totalVisible = computed(() => {
		if (props.totalVisible != null) {
			return int(props.totalVisible)
		}

		if (maxButtons.value >= 0) {
			return maxButtons.value
		}

		return getMax(width.value, 58)
	})
	const range = computed(() => {
		if (length.value <= 0 || isNaN(length.value) || length.value > Number.MAX_SAFE_INTEGER) return []

		if (totalVisible.value <= 0) return []
		else if (totalVisible.value === 1) return [page.value]

		if (length.value <= totalVisible.value) {
			return createRange(length.value, start.value)
		}

		const even = totalVisible.value % 2 === 0
		const middle = even ? totalVisible.value / 2 : Math.floor(totalVisible.value / 2)
		const left = even ? middle : middle + 1
		const right = length.value - middle

		if (left - page.value >= 0) {
			return [...createRange(Math.max(1, totalVisible.value - 1), start.value), props.ellipsis, length.value]
		} else if (page.value - right >= (even ? 1 : 0)) {
			const rangeLength = totalVisible.value - 1
			const rangeStart = length.value - rangeLength + start.value
			return [start.value, props.ellipsis, ...createRange(rangeLength, rangeStart)]
		} else {
			const rangeLength = Math.max(1, totalVisible.value - 3)
			const rangeStart = rangeLength === 1 ? page.value : page.value - Math.ceil(rangeLength / 2) + start.value
			return [start.value, props.ellipsis, ...createRange(rangeLength, rangeStart), props.ellipsis, length.value]
		}
	})
	// Uniform color contract — every btn in the row (page items 1..n,
	// the ellipsis, AND first / prev / next / last) receives the SAME
	// six IColorProps fields. Changing `color` repaints every text/icon,
	// changing `bgColor` repaints every surface, hover/active rungs
	// work identically. The active item differentiates itself via
	// `active: true` only; a disabled btn shows its standard --disabled
	// veil (Btn's opacity rule), nothing intent-specific.
	// User report: "putain pourquoi tous les btn ne sont pas gérés de
	// la même manière sur la pagination ; je change la couleur, tous
	// les btns voient leur couleur changer ; etc."
	const sharedBtnColorProps = computed(() => {
		// ── Surface / text contrast synthesis (colored mode) ──────────
		// In `--colored` mode the pagination paints the inner btn's
		// surface via the SCSS `--bg-base` CSS var — useStateEffect on
		// the inner btn doesn't see the bg side of the contract because
		// the consumer didn't necessarily pass `bgColor` to the
		// pagination root. Without that info, the btn's fg resolves to
		// `tokenForegroundForIntent(color)` = the same-hue subtle rung
		// (e.g. primary.fgSubtle = primary.700 — dark violet on a
		// primary.500 surface, the very "violet-on-violet" the user
		// just spotted on screen).
		//
		// Synthesise bgColor = color when the consumer only specified
		// `color`: the inner btn's useStateEffect then detects the
		// color-clash (`color === bgColor` both intents) and swaps fg
		// to the bg's paired contrast token (primary.fg = white). The
		// JS-side bg is the same intent the SCSS already paints, so the
		// inline declaration is harmless (same value), and the fg now
		// wins by virtue of being on the same axis as the synthesised
		// bg.
		// NB: `TColor = string | false | null | undefined`, and Vue's
		// defineProps emits `false` (not `undefined`) when a TColor prop
		// is omitted. We MUST use `||` (truthy fallback), NOT `??`
		// (nullish only) — `false ?? "primary"` keeps `false` and the
		// synthesis silently no-ops, while `false || "primary"` falls
		// through to the consumer's chosen intent as intended.
		//
		// hover / active are NOT forwarded here: the inner `<OrigamBtn>`
		// derives its own hover/active darken cascade (bgHover / bgActive
		// token rungs) from ITS OWN `hover` / `active` state via
		// `useStateFlag` + `useStateEffect` — Pagination never had a
		// `hover` / `active` object prop of its own to relay, and the
		// legacy flat `hoverColor` / `hoverBgColor` / `activeColor` /
		// `activeBgColor` props this comment used to describe forwarding
		// were removed (`OrigamBtn` had already stopped reading them —
		// this forwarding was dead code). The active PAGE item still
		// differentiates itself via the per-item `active: true` boolean
		// (see `controls` below), which IS live.
		const baseBg = props.bgColor || props.color
		return {
			// In colored mode force `flat` so the btn actually PAINTS the
			// pagination-driven `--origam-btn---background-color`. The theme's
			// default `text` variant sets `background-color: transparent
			// !important`, which would otherwise swallow the colored fill. When
			// no color is set, leave `variant` undefined → the neutral text look.
			variant: baseBg ? VARIANT.FLAT : undefined,
			// Size / density flow through to every nav btn so the whole row
			// scales consistently — matches the PDF spec which shows the
			// pagination at sm / default / lg sizes (no per-btn override).
			size: props.size ?? 'small',
			density: props.density,
			rounded: 'var(--origam-pagination---border-radius, 8px)',
		}
	})
	const controlColorProps = sharedBtnColorProps

	const items = computed(() => {
		return range.value.map((item, index) => {
			const ref = (e: any) => updateRef(e, index)

			if (typeof item === 'string') {
				return {
					isActive: false,
					key: `ellipsis-${index}`,
					page: item,
					props: {
						ref,
						// Same six IColorProps as the rest of the row —
						// even though the ellipsis is non-clickable
						// (`disabled: true`), it must read as visually
						// part of the same nav row, just dimmed by the
						// Btn's --disabled veil. Pre-fix it rendered
						// in the default neutral grey while the
						// surrounding btns took the consumer's bgColor,
						// breaking the user's "tous les btn ensemble"
						// expectation.
						...sharedBtnColorProps.value,
						ellipsis: true,
						icon: true,
						disabled: true
					}
				}
			} else {
				const isActive = item === page.value
				return {
					isActive,
					key: item,
					page: item,
					props: {
						ref,
						...sharedBtnColorProps.value,
						// Neutral active page: `flat` paints the fill on the btn itself (the `text`
						// variant forces it transparent), so `v-contrast` measures the real surface (#1278)
						...(isActive && !sharedBtnColorProps.value.variant ? { variant: VARIANT.FLAT } : {}),
						...(isActive ? activeBtnColorProps.value : {}),
						ellipsis: false,
						// `icon: true` keeps the btn in icon-mode so its
						// width clamps to its height — a 36×36 square at
						// the default size. The pagination SCSS override
						// re-sets the corner radius from the btn's
						// default 50% to 8px, producing the rounded-SQUARE
						// shape the PDF prescribes (NOT a full circle).
						// Inactive page btns paint a transparent surface
						// via the `&:not(&--colored) .origam-btn:not(--active)`
						// rule below, so they read as plain numbers; only
						// the active page paints the intent-coloured fill.
						icon: true,
						disabled: !!props.disabled || +props.length < 2,
						// `active: true` lets the inner `<origam-btn>`
						// add its own --active overlay so the current
						// page reads as selected — without forcing the
						// non-active items into a different shape. All
						// six IColorProps fields are forwarded
						// uniformly via `sharedBtnColorProps` (above),
						// so a `color` / `bgColor` change on the
						// pagination updates EVERY btn at once — the
						// behaviour the user expects from a uniform row
						// of nav buttons.
						active: isActive,
						'aria-current': isActive ? 'page' : undefined,
						'aria-label': t(isActive ? props.currentPageAriaLabel : props.pageAriaLabel, item),
						onClick: (e: Event) => setValue(e, item)
					}
				}
			}
		})
	})
	const rootAriaLabel = computed(() => t(props.ariaLabel))

	/*********************************************************
	 * ⛔ TOUS les `*AriaLabel` sont des CLÉS, jamais du texte prêt.
	 *
	 * @description
	 * Leurs valeurs par défaut sont des clés de catalogue
	 * (`'origam.pagination.aria_label.first'`, …). Elles DOIVENT passer par
	 * `t()` avant d'atteindre un `aria-label`. Cinq ne le faisaient pas : la
	 * `<nav>` racine et les boutons premier / précédent / suivant / dernier
	 * annonçaient la clé littérale, alors que les boutons de PAGE, eux,
	 * étaient corrects — l'incohérence tenait dans le même fichier, à trente
	 * lignes d'écart.
	 *
	 * @description
	 * Un consommateur qui passe sa propre valeur passe donc une CLÉ, pas une
	 * chaîne : c'est le contrat déjà en vigueur pour `pageAriaLabel`, et il est
	 * documenté comme tel. Filet : `OrigamPagination.spec.ts`, dont le dernier
	 * cas refuse tout `aria-label` commençant par `origam.` sur la barre.
	 ********************************************************/
	/*********************************************************
	 * Couleur de la page active (#1658)
	 *
	 * @description
	 * `activeColor` / `activeBgColor` ne teintent que la page courante, par
	 * les mêmes props couleur du bouton interne. Vide : rien n'est ajouté,
	 * le contrat uniforme de `color` / `bgColor` reste intact.
	 ********************************************************/
	const activeBtnColorProps = computed(() => {
		const bgColor = props.activeBgColor || props.activeColor || props.bgColor || props.color
		if (!bgColor) return {}

		return {
			variant: VARIANT.FLAT,
			color: props.activeColor || props.color,
			bgColor
		}
	})
	const controls = computed(() => {
		const prevDisabled = !!props.disabled || page.value <= start.value
		const nextDisabled = !!props.disabled || page.value >= start.value + length.value - 1

		// `withInfo` mode renders Prev / Next as TEXT BUTTONS with the
		// chevron as a prepend / append icon (PDF spec: WITH INFO).
		// Default mode keeps them icon-only (the chevron alone). The
		// first / last controls always stay icon-only — they only show
		// when `showFirstLastPage` is set and are decorative anchors.
		const prevTextual = props.withInfo
			? {
				text: t(props.previousText ?? 'origam.pagination.previous'),
				prependIcon: props.prevIcon,
				icon: false,
			}
			: {
				icon: props.prevIcon,
			}
		const nextTextual = props.withInfo
			? {
				text: t(props.nextText ?? 'origam.pagination.next'),
				appendIcon: props.nextIcon,
				icon: false,
			}
			: {
				icon: props.nextIcon,
			}

		return {
			first: {
				...controlColorProps.value,
				icon: props.firstIcon,
				onClick: (e: Event) => setValue(e, start.value, 'first'),
				disabled: prevDisabled,
				'aria-label': t(props.firstAriaLabel),
				'aria-disabled': prevDisabled
			},
			prev: {
				...controlColorProps.value,
				...prevTextual,
				onClick: (e: Event) => setValue(e, page.value - 1, 'prev'),
				disabled: prevDisabled,
				'aria-label': t(props.previousAriaLabel),
				'aria-disabled': prevDisabled
			},
			next: {
				...controlColorProps.value,
				...nextTextual,
				onClick: (e: Event) => setValue(e, page.value + 1, 'next'),
				disabled: nextDisabled,
				'aria-label': t(props.nextAriaLabel),
				'aria-disabled': nextDisabled
			},
			last: {
				...controlColorProps.value,
				icon: props.lastIcon,
				onClick: (e: Event) => setValue(e, start.value + length.value - 1, 'last'),
				disabled: nextDisabled,
				'aria-label': t(props.lastAriaLabel),
				'aria-disabled': nextDisabled
			}
		}
	})

	/*********************************************************
	 * Keyboard navigation
	 *
	 * @description
	 * handleKeydown moves the page with arrow keys and updates focus.
	 * getMax computes the maximum visible buttons from available width.
	 * setValue sets the page value and fires the named event.
	 * updateFocus focuses the newly-active page button.
	 ********************************************************/
	const getMax = (totalWidth: number, itemWidth: number) => {
		const minButtons = props.showFirstLastPage ? 5 : 3
		return Math.max(0, Math.floor(
				// Round to two decimal places to avoid floating point errors
				+((totalWidth - itemWidth * minButtons) / itemWidth).toFixed(2)
		))
	}
	const setValue = (e: Event, value: number, event?: any) => {
		e.preventDefault()
		page.value = value

		if (event) {
			emits(event, value)
		}
	}
	const updateFocus = () => {
		const currentIndex = page.value - start.value

		refs.value[currentIndex]?.$el.focus()
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleKeydown = (e: KeyboardEvent) => {
		if (e.key === KEYBOARD_VALUES.LEFT && !props.disabled && page.value > +props.start) {
			page.value = page.value - 1
			nextTick(updateFocus)
		} else if (e.key === KEYBOARD_VALUES.RIGHT && !props.disabled && page.value < start.value + length.value - 1) {
			page.value = page.value + 1
			nextTick(updateFocus)
		}
	}

	/*********************************************************
	 * Compact mode
	 *
	 * @description
	 * compactInputRef holds the native number input for compact mode.
	 * handleCompactInput clamps and applies the typed value.
	 ********************************************************/
	const compactInputRef = ref<HTMLInputElement | null>(null)

	const handleCompactInput = (e: Event) => {
		const input = e.target as HTMLInputElement
		const raw = parseInt(input.value, 10)
		const clamped = isNaN(raw)
			? start.value
			: Math.min(Math.max(raw, start.value), length.value)

		// Sync the input's displayed value to the clamped value
		input.value = String(clamped)
		page.value = clamped
	}

	/*********************************************************
	 * With-info label
	 *
	 * @description
	 * "Showing 21-40 of 248" range label.
	 * `total` (items count) drives the right-hand bound; `perPage` slices
	 * the range; `currentPage` (== `page.value`) anchors it. When `total`
	 * is omitted we fall back to `length * perPage` so the label still
	 * renders something sensible. End is clamped to `total` so the last
	 * page reads "41-43 of 43" rather than "41-50 of 43".
	 ********************************************************/
	const perPageInt = computed(() => {
		const v = int(props.perPage)
		return Number.isFinite(v) && v > 0 ? v : 10
	})
	const totalInt = computed(() => {
		if (props.total != null) return int(props.total)
		return length.value * perPageInt.value
	})
	const infoStart = computed(() => {
		if (totalInt.value <= 0) return 0
		return (page.value - start.value) * perPageInt.value + 1
	})
	const infoEnd = computed(() => {
		if (totalInt.value <= 0) return 0
		return Math.min(infoStart.value + perPageInt.value - 1, totalInt.value)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * `--colored` modifier is toggled as soon as the consumer passes any
	 * truthy intent on `color`/`bgColor`. Drives the SCSS branch that
	 * lets the inner OrigamBtn instances render with their own intent
	 * fill (PDF "stylé" look). When absent, the SCSS overrides the
	 * btn's default surface to a transparent neutral so the row reads
	 * as a subtle, ghost-like nav.
	 ********************************************************/
	const isColored = computed(() => !!(props.color || props.bgColor))

	const { sizeClasses } = useSize(props)
	const { densityClasses } = useDensity(props)
	const { typographyStyles } = useTypography(props, 'pagination--info')

	/*********************************************************
	 * Spacing / border / elevation
	 *
	 * @description
	 * `IPaginationProps` extends IPaddingProps / IMarginProps / IBorderProps /
	 * IElevationProps. None of the four were consumed: the row could not be
	 * padded, spaced, bordered or raised despite the types promising it.
	 * These paint the pagination ROW itself — the per-page buttons keep
	 * taking their own size / density through `btnProps` above.
	 ********************************************************/
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { borderClasses, borderStyles } = useBorder(props)
	const { elevationClasses, elevationStyles } = useElevation(props)
	const { roundedClasses, roundedStyles } = useRounded(props)

	/*********************************************************
	 * Rounded
	 *
	 * @description
	 * `rounded` paints the row AND feeds the token the page buttons already
	 * read (`--origam-pagination---border-radius`), so one prop reshapes the
	 * whole bar.
	 ********************************************************/
	const buttonRadiusStyle = computed(() => {
		const radius = resolveRoundedCornerValue(props.rounded)

		return radius ? `--origam-pagination---border-radius: ${radius}` : ''
	})

	const paginationClasses = computed(() => {
		return [
			'origam-pagination',
			{
				'origam-pagination--colored': isColored.value,
				'origam-pagination--compact': !!props.compact,
				'origam-pagination--with-info': !!props.withInfo
			},
			sizeClasses.value,
			densityClasses.value,
			borderClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const paginationStyles = computed(() => {
		return [
			borderStyles.value,
			elevationStyles.value,
			roundedStyles.value,
			buttonRadiusStyle.value,
			marginStyles.value,
			paddingStyles.value,
			props.style
		] as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(paginationStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-pagination__item---font-size` follows the button size of
	 * the instance; `--origam-pagination__item--is-active---color`
	 * follows `--fg-base`, computed on the instance.
	 ********************************************************/

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Exposes filterProps to parent ref consumers.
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
	.origam-pagination {
		// ── Unified color logic ────────────────────────────────────
		//
		// Single derivation rule, identical to what every component
		// in the design system should do (cf. ADR on color logic):
		//
		//     normal  →  bgColor
		//     hover   →  color-mix(bgColor, black 20 %)   ← derived
		//     active  →  color-mix(bgColor, black 30 %)   ← derived
		//
		// Consumers can short-circuit any state by setting the
		// matching CSS var (the JS-level `activeBgColor` /
		// `hoverBgColor` props funnel into these vars upstream).
		//
		//   --origam-pagination---background-color           (normal)
		//   --origam-pagination---background-color-hover     (hover  override)
		//   --origam-pagination__item--is-active---background-color
		//                                                    (active override)
		//
		// `--colored` just repoints the base bg to the intent
		// token (and the paired fg) — every state cascades from it
		// automatically, so we no longer maintain two branches.
		//
		// IMPORTANT: these CSS-custom-property declarations live BEFORE
		// the nested rules below. Modern Sass (and the future CSS spec)
		// will hoist nested rules above bare declarations, so keeping
		// the order is "declarations → nested rules" prevents the
		// `mixed-decls` deprecation warning.
		@at-root :global(#{&}) {
			--bg-base: var(--origam-pagination---background-color, var(--origam-pagination__item---background-color, transparent));
			--fg-base: var(--origam-pagination---color, var(--origam-pagination__item---color, currentColor));

			display: flex;
			flex-wrap: wrap;
			align-items: center;
			justify-content: center;
			gap: var(--origam-pagination---gap-info, 16px);
		}
		// ⛔ #950 — zero-specificity default. `:where(&)` compiles to
		// `:where(.origam-pagination[data-v-hash])` = (0,0,0), so the
		// scale-driven utility class (`.origam--p-6` from `padding="6"`)
		// wins the cascade. Without it the scoped compiler pushes this
		// rule to (0,2,0) and beats the utility's (0,1,0). Only the
		// DEFAULT is lowered — `&--with-info` and the other modifiers
		// keep their (0,2,0).
		// NB — `margin` is NOT wrapped here: the census measured it ALIVE
		// on this component (the root declares no margin at all), so
		// there is nothing to lower.
		:where(&) {
			padding-block: var(--origam-pagination---padding-block, 0);
			padding-inline: var(--origam-pagination---padding-inline, 0);
		}

		&--with-info {
			justify-content: space-between;
		}

		&__info {
			@at-root :global(#{&}) {
				display: inline-flex;
				align-items: center;
				color: var(--origam-pagination--info---color, currentColor);
				font-size: var(--origam-pagination--info---font-size, 0.75rem);
				font-weight: var(--origam-pagination--info---font-weight, 400);
				white-space: nowrap;
			}
		}

		&__list {
			@at-root :global(#{&}) {
				display: inline-flex;
				// #1278 — wraps on narrow containers; spacing is a gap (block / inline), not li margins
				flex-wrap: wrap;
				gap: var(--origam-pagination---gap-block, var(--origam-pagination---gap, 4px)) var(--origam-pagination---gap-inline, var(--origam-pagination---gap, 4px));
				list-style-type: none;
				justify-content: center;
				margin: 0;
				padding: 0;
			}
		}

		&--colored {
			// ⛔ #596 — these two READ the `--primary` state tokens, not a
			// `-colored` suffix. The sheets have always declared
			// `--origam-pagination--primary---{background-color,color}` with
			// exactly the values below as their value, while this block read
			// `--origam-pagination---{background-color,color}-colored` — two
			// grammars whose names never coincide, so the declaration was
			// dormant and the fallback did all the work (the #550 defect
			// shape). Renaming the READ side rather than duplicating the
			// declaration keeps ONE grammar — `--{state}---{property}` — and
			// matches `--origam-pagination--primary---box-shadow` three lines
			// below, which this file already reads correctly. Rendering is
			// unchanged: declared value == the fallback it replaces, in light
			// and in dark.
			--bg-base: var(
				--origam-pagination--primary---background-color,
				var(--origam-color__action--primary---bg)
			);
			--fg-base: var(
				--origam-pagination--primary---color,
				var(--origam-color__action--primary---fg)
			);

			:deep(.origam-btn) {
				box-shadow: var(--origam-pagination--primary---box-shadow, none);
			}
		}

		// Normal state — every non-hover, non-active btn paints --bg-base.
		:deep(.origam-btn:not(:hover):not(.origam-btn--active)) {
			--origam-btn---background-color: var(--bg-base);
			--origam-btn---color: var(--fg-base);
		}

		// Hover state — derived: 20 % darker than --bg-base.
		// Consumer can override via --origam-pagination---background-color-hover.
		//
		// ⛔ #596 — `--origam-pagination---color-hover` STAYS UNDECLARED in the
		// token sheets, deliberately. Its fallback is `var(--fg-base)`, and
		// `--fg-base` is synthesised PER INSTANCE on `.origam-pagination`
		// itself (line ~800, and repointed by `&--colored`). A custom
		// property's computed value is its specified value with `var()`
		// ALREADY substituted ON THE DECLARING ELEMENT — so a `:root`
		// declaration of `var(--fg-base)` would be substituted where
		// `--fg-base` does not exist, become guaranteed-invalid, and every
		// read would fall straight back to the inline fallback again. The
		// rendering would be byte-identical and the guard would go green on a
		// channel that does nothing: a lie, not a fix. It therefore stays in
		// `baseline/token-var-channels.json` as a known false positive — the
		// guard compares NAMES, not fallback chains.
		:deep(.origam-btn:hover:not(.origam-btn--active)) {
			--origam-btn---background-color: var(
				--origam-pagination---background-color-hover,
				var(--origam-pagination__item---background-color-hover,
				color-mix(in srgb, var(--bg-base), black 20%))
			);
			--origam-btn---color: var(--origam-pagination---color-hover, var(--fg-base));
		}

		// Same "text-variant blocks background-color" contract as the
		// active state below — `--origam-btn---background-color` set on
		// `.origam-btn:hover` above has zero visual effect in uncolored/
		// ghost mode, regardless of what it resolves to. Unlike the active
		// state, `.origam-btn`'s NATIVE hover feedback (its own
		// `.origam-btn__overlay`, opacity 0.12) isn't suppressed by any
		// Pagination rule — but that overlay's default paint colour
		// (`--origam-color__overlay---scrim`) is WHITE in the light theme,
		// so a 12 % white tint over an already-transparent/white page is
		// imperceptible in practice (verified via getComputedStyle: overlay
		// background rgb(255, 255, 255) at opacity 0.12). Repaint it with
		// the SAME `--origam-pagination---background-color-hover` token the
		// (dead, for this branch) rule above already references — it's
		// seeded globally at :root (→ neutral action-secondary-bgHover,
		// #e6e6e6 in the light theme), so this is the first rule that
		// actually surfaces the value everyone already had access to.
		&:not(&--colored) :deep(.origam-btn:hover:not(.origam-btn--active) .origam-btn__overlay) {
			background-color: var(--origam-pagination---background-color-hover);
			opacity: 1;
		}

		// Active state — derived: 30 % darker than --bg-base.
		// Consumer can override via the matching `is-active` vars.
		//
		// ⛔ #596 — of the four `--item--is-active---*` channels read below,
		// only `---border-color` is declared in the token sheets (its fallback
		// is the plain literal `transparent`). The other three STAY UNDECLARED
		// on purpose, each for a measured reason:
		//
		//   • `---color` falls back to `var(--fg-base)` — synthesised per
		//     instance, so a `:root` declaration is guaranteed-invalid and
		//     inert (same mechanism as the hover block above). Worse, the
		//     sheets carry a DORMANT near-twin under the other grammar,
		//     `--origam-pagination__item---active-color:
		//     var(--origam-color__action--primary---fg)` = WHITE. "Renaming"
		//     that declaration onto this read — the #550 reflex — would paint
		//     the active page label white on the untinted (transparent /
		//     white) surface of uncolored mode: invisible. Exactly the
		//     BottomNav trap: a name that reads right and inverts the render.
		//
		//   • `---background-color` is read TWICE with two DIFFERENT fallbacks
		//     — `color-mix(… var(--bg-base), black 30%)` here, and
		//     `var(--origam-color__neutral---200, #e6e6e6)` on the overlay
		//     below. No single declaration preserves both, and its dormant
		//     twin `--origam-pagination__item---active-background-color` is
		//     `action--primary---bg`, which matches neither. The overlay value
		//     is the one a user-reported defect was fixed to (652a770e, then
		//     cb10d654) — re-pointing it is a design decision, not a wiring
		//     one.
		//
		//   • `---active-overlay-opacity` is likewise read twice, with `1` on
		//     the uncolored branch and `0` on the colored one — opposite
		//     defaults by design, so no root value can hold both (its dormant
		//     twin says `0.12`, which is neither).
		//
		// All three stay in `baseline/token-var-channels.json`. A theme can
		// still set them: an override lands on an element inside the
		// component, where `--bg-base` / `--fg-base` DO resolve.
		&__item--is-active :deep(.origam-btn) {
			--origam-btn---background-color: var(
				--origam-pagination__item--is-active---background-color,
				color-mix(in srgb, var(--bg-base), black 30%)
			);
			--origam-btn---color: var(
				--origam-pagination__item--is-active---color,
				var(--fg-base)
			);
			--origam-btn---border-color: var(
				--origam-pagination__item--is-active---border-color,
				transparent
			);
		}

		// The `--origam-btn---background-color` derivation above (and the
		// hover rule before it) can NEVER visually apply in uncolored/ghost
		// mode. The origam baseline theme (packages/ds/src/themes/
		// origam.theme.ts, since 9a082b90) sets `'origam-btn': { variant:
		// 'text', size: 'small' }` as the default for every Btn that doesn't
		// receive an explicit `variant` prop — which is exactly this
		// branch's inner buttons (`variant: baseBg ? VARIANT.FLAT :
		// undefined`, undefined here). `.origam-btn--variant-text` then
		// unconditionally forces `background-color: transparent !important`
		// — a deliberate, tested contract (btn.spec.ts:591, "--variant-text:
		// background-color declaration is transparent !important"), NOT a
		// bug this component may work around by feeding the CSS var a
		// different value. Confirmed: overriding
		// `--origam-btn---background-color` here has zero visual effect
		// on a text-variant button, on any engine.
		//
		// Before 9a082b90 introduced that theme default, these inner
		// buttons had no forced variant and the color-mix background fill
		// genuinely worked (cb10d654's commit message recorded the
		// then-correct `color(srgb 0 0 0 / 0.3)` result for this exact
		// case) — the theme change silently broke it, reproducing the
		// exact "indistinguishable active page" defect this file's
		// user-reported origin (652a770e) was fixed for.
		//
		// The only mechanism that CAN still paint a text-variant button is
		// its own `.origam-btn__overlay` — a separate absolutely-positioned
		// element Btn itself uses for native hover/active feedback, exempt
		// from the `--variant-text` rule (which only targets `.origam-btn`
		// itself). Its default `background-color` token
		// (`--origam-color__overlay---scrim`) is WHITE in the light theme
		// (verified via getComputedStyle) — useless for a darkening effect
		// — so paint it with the same neutral-200 target color instead, at
		// full opacity, which composites to exactly the intended
		// rgb(230, 230, 230) over the (transparent) resting surface.
		// #1278 — superseded: the neutral active page is a `flat` btn (see `items`), so the
		// fill is the btn's own background and `v-contrast` measures it. The overlay no
		// longer carries the fill.
		&:not(&--colored) &__item--is-active :deep(.origam-btn) {
			--origam-btn---background-color: var(
				--origam-pagination__item--is-active---background-color,
				var(--origam-color__neutral---200, #e6e6e6)
			);
		}

		// The fill lives on `.origam-btn` itself in both modes: collapse the overlay
		// so it doesn't double-darken on top of it.
		&__item--is-active :deep(.origam-btn__overlay) {
			opacity: 0;
		}

		// All pagination buttons (numbered pages + prev / next chevrons
		// + ellipsis) share a single rounded-square shape (PDF spec:
		// active "2" rendered as an ~8px-radius purple square, NOT a
		// circle). The earlier `--icon` override forced 9999px on every
		// btn that received `icon: true|"mdi-…"` — producing the round
		// page numbers + round chevrons the user reported as a mismatch
		// against the print mockups.
		// Item text size: size-driven by default (the btn size class), overridable per
		// pagination. The fallback is read ON the btn, where the size class declares it (#1278).
		:deep(.origam-btn) {
			font-size: var(--origam-pagination__item---font-size, var(--origam-btn---font-size));
			border-radius: var(--origam-pagination---border-radius, 8px);
		}

		:deep(.origam-btn--rounded) {
			border-radius: var(--origam-pagination---border-radius-rounded, 24px);
		}

		// Explicitly override the `--icon` btn's default 50% radius back
		// to the pagination shape. Without this the inner OrigamBtn's
		// own `&--icon { border-radius: 50% }` (set inside the btn's
		// scoped styles) wins, restoring the circular pages.
		:deep(.origam-btn--icon) {
			--origam-btn---border-radius: var(--origam-pagination---border-radius, 8px);
			--origam-btn---border-radius-icon: var(--origam-pagination---border-radius, 8px);
			border-radius: var(--origam-pagination---border-radius, 8px);
		}

		:deep(.origam-btn__overlay) {
			transition: none;
		}

		&__list--compact {
			flex-wrap: nowrap;
			align-items: center;
			width: auto;
		}

		&__compact-label {
			@at-root :global(#{&}) {
				display: inline-flex;
				align-items: center;
				gap: var(--origam-pagination---label-gap, 8px);
				list-style: none;
				white-space: nowrap;
			}
		}

		&__compact-input {
			@at-root :global(#{&}) {
				display: inline-block;
				width: var(--origam-pagination---input-width, 3em);
				padding-inline: var(--origam-pagination---input-padding-inline, 4px);
				text-align: center;
				border: 1px solid currentColor;
				border-radius: var(--origam-pagination---border-radius, 4px);
				font: inherit;
				line-height: 1.5;

				appearance: textfield;
			}

			&::-webkit-inner-spin-button,
			&::-webkit-outer-spin-button {
				appearance: none;
				margin: 0;
			}

			&:focus-visible {
				outline: 2px solid currentColor;
				outline-offset: 2px;
			}
		}
	}
</style>
