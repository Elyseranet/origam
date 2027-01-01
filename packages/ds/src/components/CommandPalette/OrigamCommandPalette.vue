<template>
	<teleport
			:disabled="!teleportTarget"
			:to="teleportTarget"
	>
		<transition name="origam-command-palette--fade">
			<div
					v-if="isActive"
					:id="id"
					ref="rootRef"
					:class="rootClasses"
					:style="rootStyles"
					:data-cy="dataCy"
					v-bind="{ ...$attrs }"
					@click.self="handleBackdropClick"
					@keydown="handleKeydown"
			>
				<div
						ref="dialogRef"
						:aria-label="dialogAriaLabel"
						:class="dialogClasses"
						:style="dialogStyles"
						aria-modal="true"
						role="dialog"
						tabindex="-1"
				>
					<div class="origam-command-palette__search">
						<slot name="search-icon">
							<origam-icon
									:icon="searchIcon"
									:size="20"
									aria-hidden="true"
									class="origam-command-palette__search-icon"
							/>
						</slot>
						<input
								:id="inputId"
								ref="inputRef"
								v-model="query"
								:aria-activedescendant="activeOptionId"
								:aria-controls="listboxId"
								:aria-expanded="hasResults"
								:placeholder="resolvedPlaceholder"
								:style="inputTypographyStyles"
								aria-autocomplete="list"
								autocomplete="off"
								class="origam-command-palette__input"
								role="combobox"
								spellcheck="false"
								type="text"
								@input="handleInput"
								@keydown.down.prevent="moveActive(1)"
								@keydown.up.prevent="moveActive(-1)"
								@keydown.enter.prevent="handleEnter"
						/>
					</div>

					<span
							class="origam-command-palette__status"
							role="status"
					>{{ statusText }}</span>

					<div
							:id="listboxId"
							:aria-label="resolvedPlaceholder"
							:style="listStyles"
							class="origam-command-palette__list"
							role="listbox"
					>
						<div
								v-if="loading"
								class="origam-command-palette__loading"
						>
							<slot name="loading">
								<origam-icon
										:icon="loadingIcon"
										:size="20"
										class="origam-command-palette__loading-icon"
								/>
							</slot>
						</div>

						<template
								v-else-if="hasResults"
						>
							<template
									v-for="group in groupedResults"
									:key="group.label || '__default__'"
							>
								<div
										v-if="group.label"
										:style="groupTitleTypographyStyles"
										class="origam-command-palette__group-title"
								>
									{{ group.label }}
								</div>

								<button
										v-for="entry in group.items"
										:id="optionDomId(entry.item.id)"
										:key="entry.item.id"
										:aria-disabled="entry.item.disabled ? 'true' : 'false'"
										:aria-selected="entry.item.id === activeCommandId ? 'true' : 'false'"
										:class="itemClasses(entry.item)"
										:disabled="entry.item.disabled"
										role="option"
										tabindex="-1"
										type="button"
										@click="handleItemClick(entry.item)"
										@mousemove="handleItemHover(entry.item)"
								>
									<slot
											name="item"
											v-bind="{ command: entry.item, isActive: entry.item.id === activeCommandId }"
									>
										<origam-icon
												v-if="entry.item.icon"
												:icon="entry.item.icon"
												:size="18"
												class="origam-command-palette__item-icon"
										/>

										<span class="origam-command-palette__item-text">
											<span class="origam-command-palette__item-label">{{ entry.item.label }}</span>
											<span
													v-if="entry.item.description"
													class="origam-command-palette__item-description"
											>
												{{ entry.item.description }}
											</span>
										</span>

										<origam-kbd
												v-if="entry.item.kbd && entry.item.kbd.length > 0"
												:combination="[...entry.item.kbd]"
												class="origam-command-palette__item-kbd"
												variant="outlined"
										/>
									</slot>
								</button>
							</template>
						</template>

						<div
								v-else
								class="origam-command-palette__empty"
						>
							<slot name="empty">
								{{ resolvedEmptyText }}
							</slot>
						</div>
					</div>

					<div
							v-if="slots.footer || hasDefaultFooter"
							class="origam-command-palette__footer"
					>
						<slot name="footer">
							<span class="origam-command-palette__footer-hint">
								<origam-kbd :combination="['arrowup', 'arrowdown']" variant="tonal"/>
								{{ navigateText }}
							</span>
							<span class="origam-command-palette__footer-hint">
								<origam-kbd :combination="['enter']" variant="tonal"/>
								{{ selectText }}
							</span>
							<span class="origam-command-palette__footer-hint">
								<origam-kbd :combination="['esc']" variant="tonal"/>
								{{ closeText }}
							</span>
						</slot>
					</div>
				</div>
			</div>
		</transition>
	</teleport>
</template>

<script
		lang="ts"
		setup
>
	import { computed, nextTick, onBeforeUnmount, ref, shallowRef, StyleValue, useSlots, watch } from 'vue'

	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamKbd from '../Kbd/OrigamKbd.vue'

	import { useActivated } from '../../composables/Commons/activated.composable'
	import { useCommand } from '../../composables/CommandPalette/command.composable'

	import { useHotkey } from '../../composables/Commons/hotkey.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useStack } from '../../composables/Commons/stack.composable'
	import { useTeleport } from '../../composables/Commons/teleport.composable'

	import { useTypography } from '../../composables/Commons/typography.composable'

	import { useVModel } from '../../composables/Commons/vModel.composable'

	import {
		COMMAND_PALETTE_DEFAULT_HOTKEY,
		COMMAND_PALETTE_DEFAULT_MAX_HEIGHT,
		COMMAND_PALETTE_DEFAULT_WIDTH,
		COMMAND_PALETTE_LOADING_ICON,
		COMMAND_PALETTE_MAGNIFY_ICON,
		COMMAND_PALETTE_Z_INDEX
	} from '../../consts/CommandPalette/command-palette.const'
	import { IN_BROWSER } from '../../consts/Commons/commons.const'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

	import type { ICommand } from '../../interfaces/CommandPalette/command.interface'
	import type { ICommandPaletteProps, ICommandPaletteSlots, ICommandPaletteEmits } from '../../interfaces/CommandPalette/command-palette.interface'


	import type { IRenderedGroup } from '../../interfaces/CommandPalette/command-palette-rendered-group.interface'

	import { coversViewport, holdsFocus } from '../../utils/Commons/commons.util'
	import { consoleWarn } from '../../utils/Commons/console.util'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'
	import { lockScroll } from '../../utils/Commons/scroll.util'

	import { fuzzyMatch, type IFuzzyMatchResult } from '../../utils/CommandPalette/fuzzy-match.util'

	/*********************************************************
	 * inheritAttrs — #916 / #853
	 *
	 * @description
	 * The single root is a `<teleport>` (to `document.body` by default, or
	 * wherever `attach` resolves via `useTeleport`), and Vue treats the
	 * TELEPORT shapeFlag like a fragment for automatic attrs inheritance —
	 * its own message says "renders fragment or text or teleport root
	 * nodes". It therefore logs "Extraneous non-props attributes", whose
	 * component trace serialises every ancestor's props including Vue
	 * Router's `RouteProvider` vnode: ~4.4 MB per occurrence, the mechanism
	 * behind #853's 5.5 GB log.
	 *
	 * This palette does NOT go through `OrigamOverlay` — it owns a hand-rolled
	 * `<teleport>` — so #915's fix on the overlay does not reach it. `attach`
	 * is resolved the same way `OrigamOverlay` resolves it though — through
	 * the shared `useTeleport()` composable, the single consumption point for
	 * the whole DS (#attach-harmonisation).
	 *
	 * ⛔ The flag alone would SILENTLY swallow the consumer's attributes, and
	 * there is a real one: `packages/marketing/src/layouts/default.vue` passes
	 * `data-cy="global-command-palette"`, which is not a declared prop and so
	 * arrives in `$attrs`. They are therefore forwarded explicitly onto the
	 * backdrop root above — the visible root of the teleported subtree, the
	 * element already carrying `id`, `class`, `style` and `data-cy`.
	 *
	 * ⚠️ `v-bind="{ ...$attrs }"` sits AFTER `:data-cy="dataCy"` ON PURPOSE. The
	 * component hardcodes `dataCy = 'origam-command-palette'`; placed before
	 * the spread it would mask the consumer's own value, which is exactly
	 * #492's silent loss. Standard Vue merge order applies: for a scalar key
	 * the later source wins, while `class` and `style` are concatenated by
	 * `mergeProps` rather than replaced.
	 ********************************************************/
	defineOptions({ inheritAttrs: false })

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<ICommandPaletteProps>(), {
		modelValue: false,
		hotkey: () => COMMAND_PALETTE_DEFAULT_HOTKEY,
		placeholder: 'origam.command_palette.placeholder',
		emptyText: 'origam.command_palette.empty_text',
		maxHeight: COMMAND_PALETTE_DEFAULT_MAX_HEIGHT,
		width: COMMAND_PALETTE_DEFAULT_WIDTH,
		loading: false,
		searchIcon: COMMAND_PALETTE_MAGNIFY_ICON,
		loadingIcon: COMMAND_PALETTE_LOADING_ICON,
		filter: true,
		closeOnSelect: true,
		closeOnEscape: true,
		closeOnBackdrop: true
	})

	const emit = defineEmits<ICommandPaletteEmits>()

	defineSlots<ICommandPaletteSlots>()
	const slots = useSlots()

	/*********************************************************
	 * v-model — single source of truth for open/close.
	 *
	 * @description
	 * `useVModel` keeps `isActive` in sync with both the prop and the
	 * registry singleton (`useCommand`). Components mounted without an
	 * explicit `commands` prop fall back to the global registry.
	 ********************************************************/

	const isActive = useVModel(props, 'modelValue')
	const { commands: registryCommands, isOpen: registryOpen } = useCommand()

	// When a consumer drives the palette through `useCommand().open()`,
	// mirror the registry's open state onto the local v-model so the
	// declarative prop API stays consistent.
	watch(registryOpen, (next) => {
		if (next !== isActive.value) isActive.value = next
	})

	watch(isActive, (next) => {
		if (next !== registryOpen.value) registryOpen.value = next
	})

	/*********************************************************
	 * Teleport — #attach-harmonisation
	 *
	 * @description
	 * `attach` was previously absent and the palette hard-coded
	 * `<teleport to="body">`. `useTeleport` is the single resolution
	 * point the rest of the Overlay family (`OrigamOverlay`) already
	 * consumes — deferred into a `computed` (never read eagerly in
	 * `setup()`) so a themed `attach` value is honoured.
	 ********************************************************/
	const { teleportTarget } = useTeleport(computed(() => props.attach || false))

	/*********************************************************
	 * IDs & refs
	 ********************************************************/

	/*********************************************************
	 * Overlay stack — #2053
	 *
	 * @description
	 * The palette is a layer like any other: while it is open, the overlay it
	 * was opened from is no longer the top one, so it neither takes the focus
	 * back nor closes on the palette's `Escape`.
	 ********************************************************/
	const {stackStyles} = useStack(isActive, shallowRef(COMMAND_PALETTE_Z_INDEX), shallowRef(false))

	const uid = getUid()
	const inputId = computed(() => `origam-command-palette-input-${uid}`)
	const listboxId = computed(() => `origam-command-palette-listbox-${uid}`)
	const dataCy = computed(() => 'origam-command-palette')

	/*********************************************************
	 * Dialog accessible name (issue #404)
	 *
	 * @description
	 * Was `aria-labelledby="inputId"`, pointing the dialog's name at the
	 * `<input>`. Measured with a real Playwright `ariaSnapshot()` against
	 * Chromium: the dialog announced with NO name at all — a placeholder
	 * does not reliably promote to the accessible name of an ELEMENT
	 * REFERENCING it via `aria-labelledby` (it only names the input
	 * itself). `aria-label` and `aria-labelledby` can't coexist —
	 * `aria-labelledby` always wins when both are present — so the fix
	 * replaces it outright with a dedicated, always-present label rather
	 * than keeping a dead attribute alongside a working one.
	 ********************************************************/
	const {t} = useLocale()
	const dialogAriaLabel = computed(() => t('origam.command_palette.aria_label'))

	/*********************************************************
	 * `placeholder` et `emptyText` transportent une CLÉ (#404, C8)
	 *
	 * @description
	 * Leurs valeurs par défaut étaient les chaînes anglaises `'Search…'` et
	 * `'No results'`, écrites en dur dans `withDefaults` — donc rendues
	 * telles quelles dans toutes les langues. Le placeholder est doublement
	 * exposé : il remplit l'`<input role="combobox">`, dont il constitue le
	 * nom accessible, et il sert d'`aria-label` à la listbox.
	 *
	 * @description
	 * Le défaut est désormais une clé de catalogue, résolue par `t()`. Rien
	 * ne casse pour un consommateur qui passe du texte littéral : l'adaptateur
	 * intégré rend la clé INCHANGÉE quand elle est absente du catalogue, donc
	 * `placeholder="Chercher un client"` s'affiche verbatim. C'est le contrat
	 * déjà en vigueur sur `OrigamPagination`.
	 ********************************************************/
	const resolvedPlaceholder = computed(() => t(props.placeholder))
	const resolvedEmptyText = computed(() => t(props.emptyText))

	/*********************************************************
	 * Announced result count — #2059 (WCAG 4.1.3)
	 ********************************************************/
	const statusText = computed(() => {
		if (props.loading) return ''

		return hasResults.value ? t('origam.command_palette.results_count', filtered.value.length) : resolvedEmptyText.value
	})

	const rootRef = ref<HTMLElement>()
	const dialogRef = ref<HTMLElement>()
	const inputRef = ref<HTMLInputElement>()

	/*********************************************************
	 * Hotkey registration
	 *
	 * @description
	 * `useHotkey` returns a cleanup closure. We collect every closure
	 * from each combination so the listeners can be torn down together
	 * if the prop changes at runtime (rare but supported).
	 ********************************************************/

	const normalizedHotkeys = computed<ReadonlyArray<ReadonlyArray<string>>>(() => {
		const raw = props.hotkey

		if (!raw) return []
		if (raw.length === 0) return []

		// A nested array means the user passed multiple combinations.
		if (Array.isArray(raw[0])) {
			return raw as ReadonlyArray<ReadonlyArray<string>>
		}

		return [raw as ReadonlyArray<string>]
	})

	const toggle = (): void => {
		isActive.value = !isActive.value
	}

	if (IN_BROWSER) {
		const installed: Array<() => void> = []

		watch(normalizedHotkeys, (next) => {
			while (installed.length > 0) {
				const dispose = installed.pop()
				try {
					dispose?.()
				} catch {
					// `useHotkey` swallows its own errors — defensive guard
					// so a misbehaving cleanup never crashes the component.
				}
			}

			next.forEach((combo) => {
				const keysAsString = combo.join('+')
				// `useHotkey` itself ignores key combinations when focus is
				// inside an INPUT / TEXTAREA / contentEditable element
				// (its `inputs: false` default). That matches the brief —
				// we don't want to grab ⌘K typed inside a user input.
				const cleanup = useHotkey(keysAsString, () => toggle())
				installed.push(cleanup)
			})
		}, { immediate: true })
	}

	/*********************************************************
	 * Scroll lock — #2052
	 *
	 * @description
	 * The palette is modal: the page behind it stays put, unless the palette
	 * is confined to a part of it (`attach`).
	 ********************************************************/
	const isActivated = useActivated()

	if (IN_BROWSER) {
		watch(() => isActivated.value && isActive.value ? rootRef.value : undefined, (el, _, onCleanup) => {
			if (el && coversViewport(el)) onCleanup(lockScroll(document.documentElement))
		}, {immediate: true, flush: 'post'})
	}

	/*********************************************************
	 * Data source — declarative prop vs global registry.
	 ********************************************************/

	const sourceCommands = computed<ReadonlyArray<ICommand>>(() => {
		if (props.commands && (props.commands.length > 0 || props.filter !== true)) return props.commands

		return registryCommands.value
	})

	/*********************************************************
	 * Query + filtering
	 ********************************************************/

	const query = ref<string>('')

	const filtered = computed<ReadonlyArray<IFuzzyMatchResult<ICommand>>>(() => {
		if (typeof props.filter === 'function') {
			return props.filter(sourceCommands.value, query.value).map((item) => ({ item, score: 0 }))
		}

		if (props.filter === false) {
			return sourceCommands.value.map((item) => ({ item, score: 0 }))
		}

		return fuzzyMatch(sourceCommands.value as ReadonlyArray<ICommand>, query.value, (cmd) => ({
			label: cmd.label,
			haystack: [
				cmd.label,
				...(cmd.keywords ?? []),
				cmd.description ?? ''
			].join(' ')
		}))
	})

	const hasResults = computed<boolean>(() => filtered.value.length > 0)

	/*********************************************************
	 * Grouping
	 *
	 * @description
	 * When `query` is empty we honour the `group` field on each command
	 * — commands without a group fall in a leading default bucket.
	 * When the query is non-empty we keep the fuzzy ranking flat
	 * (groups would conflict with score-based ordering).
	 ********************************************************/

	const groupedResults = computed<ReadonlyArray<IRenderedGroup>>(() => {
		if (query.value.trim().length > 0) {
			// Flat view when ranked.
			return [{ label: null, items: filtered.value }]
		}

		const buckets = new Map<string | null, Array<IFuzzyMatchResult<ICommand>>>()
		const order: Array<string | null> = []

		filtered.value.forEach((entry) => {
			const key = entry.item.group ?? null

			if (!buckets.has(key)) {
				buckets.set(key, [])
				order.push(key)
			}

			buckets.get(key)!.push(entry)
		})

		return order.map((key) => ({
			label: key,
			items: buckets.get(key) ?? []
		}))
	})

	/*********************************************************
	 * Active selection (keyboard cursor)
	 ********************************************************/

	const flatResults = computed<ReadonlyArray<ICommand>>(() => {
		const flat: Array<ICommand> = []

		groupedResults.value.forEach((g) => {
			g.items.forEach((entry) => flat.push(entry.item))
		})

		return flat
	})

	const activeIndex = ref<number>(0)

	const activeCommandId = computed<string | undefined>(() => {
		return flatResults.value[activeIndex.value]?.id
	})

	const activeOptionId = computed<string | undefined>(() => {
		if (!activeCommandId.value) return undefined

		return optionDomId(activeCommandId.value)
	})

	function optionDomId (commandId: string): string {
		return `origam-command-palette-option-${uid}-${commandId}`
	}

	// Reset the active cursor whenever the result set changes — keeps
	// the highlight on the first match instead of pointing past the
	// end of a shorter list.
	watch(filtered, () => {
		activeIndex.value = 0
		nextTick(() => scrollActiveIntoView())
	})

	function moveActive (delta: number): void {
		const len = flatResults.value.length

		if (len === 0) return

		// Skip disabled commands — they cannot be activated.
		let next = activeIndex.value
		for (let i = 0; i < len; i++) {
			next = (next + delta + len) % len
			if (!flatResults.value[next].disabled) break
		}

		activeIndex.value = next
		nextTick(() => scrollActiveIntoView())
	}

	function scrollActiveIntoView (): void {
		if (!IN_BROWSER) return
		const id = activeCommandId.value
		if (!id) return

		const el = document.getElementById(optionDomId(id))
		el?.scrollIntoView({ block: 'nearest' })
	}

	/*********************************************************
	 * Selection
	 ********************************************************/

	async function selectCommand (cmd: ICommand): Promise<void> {
		if (cmd.disabled) return

		emit('select', cmd)

		/*********************************************************
		 * Note
		 *
		 * @description
		 * Before `perform`: a dialog it opens must remember the opener, not the input about to go.
		 ********************************************************/
		if (props.closeOnSelect && returnFocusEl?.isConnected) returnFocusEl.focus({ preventScroll: true })

		try {
			await cmd.perform()
		} finally {
			if (props.closeOnSelect) {
				isActive.value = false
			}
		}
	}

	function warnPerformFailure (error: unknown): void {
		consoleWarn(`<OrigamCommandPalette> command perform() rejected: ${String(error)}`)
	}

	function handleItemClick (cmd: ICommand): void {
		selectCommand(cmd).catch(warnPerformFailure)
	}

	function handleItemHover (cmd: ICommand): void {
		const idx = flatResults.value.findIndex(item => item.id === cmd.id)
		if (idx !== -1) activeIndex.value = idx
	}

	function handleEnter (): void {
		const cmd = flatResults.value[activeIndex.value]
		if (cmd) selectCommand(cmd).catch(warnPerformFailure)
	}

	function handleEscape (): void {
		if (props.closeOnEscape) isActive.value = false
	}

	function handleBackdropClick (): void {
		if (props.closeOnBackdrop) isActive.value = false
	}

	function handleKeydown (e: KeyboardEvent): void {
		/*********************************************************
		 * Keyboard — #2053
		 *
		 * @description
		 * `Escape` is taken anywhere in the palette, not only in the input.
		 * `Tab` is trapped: nothing else in the dialog is tabbable, so focus stays on the input.
		 ********************************************************/
		if (e.key === KEYBOARD_VALUES.ESC) {
			e.preventDefault()
			handleEscape()
		}
		if (e.key === 'Tab') {
			e.preventDefault()
			inputRef.value?.focus()
		}
	}

	function handleInput (): void {
		emit('query', query.value)
	}

	/*********************************************************
	 * Focus management — restore the previously focused element on close.
	 ********************************************************/

	let returnFocusEl: HTMLElement | null = null

	watch(isActive, async (next) => {
		if (next) {
			if (IN_BROWSER) {
				returnFocusEl = document.activeElement as HTMLElement | null
			}

			query.value = ''
			activeIndex.value = 0
			await nextTick()
			inputRef.value?.focus({ preventScroll: true })
		} else {
			giveFocusBack()
		}
	})

	const giveFocusBack = () => {
		if (returnFocusEl?.isConnected && holdsFocus(rootRef.value)) returnFocusEl.focus({ preventScroll: true })
		returnFocusEl = null
	}

	onBeforeUnmount(() => {
		if (isActive.value) giveFocusBack()
	})

	/*********************************************************
	 * Note
	 *
	 * @description
	 * The palette comes back with a `<KeepAlive>` reactivation: take the focus again.
	 ********************************************************/
	watch(isActivated, async (val) => {
		if (!val || !isActive.value) return

		await nextTick()
		inputRef.value?.focus({ preventScroll: true })
	})

	/*********************************************************
	 * Footer fallback strings
	 *
	 * @description
	 * Les trois indices du pied de palette passent par `t()` (#764, C8).
	 * `closeText` REUTILISE la cle generique `origam.close` deja livree
	 * dans les deux locales plutot que d'en creer une quatrieme : c'est
	 * le meme mot, dans le meme sens, en anglais comme en francais.
	 * `navigate` / `select` n'avaient pas d'equivalent existant et
	 * vivent dans l'espace de noms du composant.
	 ********************************************************/

	const navigateText = computed<string>(() => t('origam.command_palette.footer_navigate'))
	const selectText = computed<string>(() => t('origam.command_palette.footer_select'))
	const closeText = computed<string>(() => t('origam.close'))
	const hasDefaultFooter = computed<boolean>(() => true)

	/*********************************************************
	 * Typography
	 *
	 * @description
	 * Two BEM surfaces consume a font-size token:
	 *   __group-title  → --origam-command-palette__group-title---font-size
	 *   __input        → --origam-command-palette__input---font-size
	 * Both are driven by the same `fontSize` prop (ITypographyProps).
	 * Other typography props (fontWeight, letterSpacing, …) emit their
	 * CSS vars but the SCSS does not read them on either surface — they
	 * have no visual effect and are not exposed in the story controls.
	 ********************************************************/

	const { typographyStyles: groupTitleTypographyStyles } = useTypography(props, 'command-palette__group-title')
	const { typographyStyles: inputTypographyStyles } = useTypography(props, 'command-palette__input')

	/*********************************************************
	 * Class & Style
	 ********************************************************/

	function itemClasses (cmd: ICommand) {
		return [
			'origam-command-palette__item',
			{
				'origam-command-palette__item--active': cmd.id === activeCommandId.value,
				'origam-command-palette__item--disabled': cmd.disabled
			}
		]
	}

	function toUnit (value: number | string | undefined): string | undefined {
		if (value === undefined) return undefined
		if (typeof value === 'number') return `${value}px`

		return value
	}

	const rootClasses = computed(() => {
		return [
			'origam-command-palette',
			props.class
		]
	})

	/*********************************************************
	 * Stack level — #2053
	 *
	 * @description
	 * Alone, the CSS token decides; stacked over a dialog, the palette must paint above it.
	 ********************************************************/
	const rootStyles = computed<StyleValue>(() => {
		const stacked = stackStyles.value.zIndex > COMMAND_PALETTE_Z_INDEX

		return [stacked ? stackStyles.value : undefined, props.style] as StyleValue
	})

	const dialogClasses = computed(() => {
		return ['origam-command-palette__dialog']
	})

	const dialogStyles = computed<StyleValue>(() => {
		return [
			{ '--origam-command-palette---width': toUnit(props.width) }
		] as StyleValue
	})

	const listStyles = computed<StyleValue>(() => {
		return [
			{ '--origam-command-palette---max-height': toUnit(props.maxHeight) }
		] as StyleValue
	})

	/*********************************************************
	 * Expose
	 ********************************************************/

	defineExpose({
		query,
		filtered,
		activeIndex,
		isActive
	})
</script>

<style
		lang="scss"
		scoped
>
	@use '../../assets/scss/helpers' as ds;

	.origam-command-palette__status {
		@at-root :global(#{&}) {
			@include ds.ds-visually-hidden;
		}
	}

	.origam-command-palette {
		@at-root :global(#{&}) {
			position: fixed;
			inset: 0;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: flex-start;
			padding-top: var(--origam-command-palette---padding-top, 18vh);
			z-index: var(--origam-command-palette---z-index, 2500);
			background-color: var(--origam-command-palette--backdrop---background-color, rgba(0, 0, 0, 0.45));
			backdrop-filter: var(--origam-command-palette--backdrop---backdrop-filter, blur(6px));
		}

		&__dialog {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				width: min(var(--origam-command-palette---width, 640px), calc(100vw - 32px));
				max-height: calc(100vh - 96px);
				background-color: var(--origam-command-palette---background-color, var(--origam-color__surface---raised, #fff));
				border: var(--origam-command-palette---border-width, 1px) solid var(--origam-command-palette---border-color, var(--origam-color__border---subtle, rgba(0, 0, 0, 0.12)));
				border-radius: var(--origam-command-palette---border-radius, 12px);
				box-shadow: var(--origam-command-palette---box-shadow, 0 24px 48px rgba(0, 0, 0, 0.18));
				overflow: hidden;
				color: var(--origam-command-palette---color, var(--origam-color__text---primary, #171717));
			}
		}

		&__search {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				gap: 10px;
				padding: var(--origam-command-palette__input---padding, 12px 16px);
				border-bottom: 1px solid var(--origam-command-palette__input---border-color, var(--origam-color__border---subtle, rgba(0, 0, 0, 0.08)));
			}

			/* The input drops its own outline: the row carries the ring (#2090), inside the dialog, which clips its overflow. */
			&:has(.origam-command-palette__input:focus-visible) {
				outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
				outline-offset: calc(-1 * var(--origam-border__width---2, 2px));
				border-start-start-radius: var(--origam-command-palette---border-radius, 12px);
				border-start-end-radius: var(--origam-command-palette---border-radius, 12px);
			}
		}

		&__search-icon {
			flex: 0 0 auto;
			color: var(--origam-command-palette__input---icon-color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55)));
		}

		&__input {
			@at-root :global(#{&}) {
				flex: 1 1 auto;
				background: transparent;
				border: 0;
				outline: none;
				color: inherit;
				font: inherit;
				font-size: var(--origam-command-palette__input---font-size, 1rem);
				padding: 0;
			}

			&::placeholder {
				color: var(--origam-command-palette__input---placeholder-color, var(--origam-color__text---tertiary, rgba(0, 0, 0, 0.4)));
			}
		}

		&__list {
			@at-root :global(#{&}) {
				max-height: var(--origam-command-palette---max-height, 480px);
				overflow-y: auto;
				padding: var(--origam-command-palette__list---padding, 6px);
			}
		}

		&__group-title {
			@at-root :global(#{&}) {
				padding: var(--origam-command-palette__group-title---padding, 10px 12px 6px);
				color: var(--origam-command-palette__group-title---color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55)));
				font-size: var(--origam-command-palette__group-title---font-size, 0.75rem);
				text-transform: uppercase;
				letter-spacing: 0.04em;
				font-weight: 600;
				user-select: none;
			}
		}

		&__item {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				gap: 12px;
				width: 100%;
				background: transparent;
				border: 0;
				text-align: start;
				cursor: pointer;
				color: inherit;
				font: inherit;
				padding: var(--origam-command-palette__item---padding, 8px 12px);
				min-height: var(--origam-command-palette__item---height, 40px);
				border-radius: var(--origam-command-palette__item---border-radius, 8px);
				background-color: var(--origam-command-palette__item---background-color, transparent);
				transition: background-color 80ms ease;
			}

			&--active {
				background-color: var(--origam-command-palette__item---background-color-active, var(--origam-color__action--secondary---bg, rgba(0, 0, 0, 0.06)));
				color: var(--origam-command-palette__item---color-active, var(--origam-color__text---primary, #171717));
			}

			&--disabled {
				cursor: not-allowed;
				opacity: 0.45;
			}

			&:focus-visible {
				outline: 2px solid currentColor;
				outline-offset: 2px;
			}
		}

		&__item-icon {
			flex: 0 0 auto;
			color: var(--origam-command-palette__item---icon-color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.6)));
		}

		&__item-text {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				gap: 2px;
				flex: 1 1 auto;
				min-width: 0;
			}
		}

		&__item-label {
			@at-root :global(#{&}) {
				font-weight: 500;
				line-height: 1.3;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}

		&__item-description {
			@at-root :global(#{&}) {
				font-size: 0.8125rem;
				color: var(--origam-command-palette__item---description-color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55)));
				line-height: 1.2;
				white-space: nowrap;
				overflow: hidden;
				text-overflow: ellipsis;
			}
		}

		&__item-kbd {
			flex: 0 0 auto;
			margin-inline-start: auto;
			gap: var(--origam-command-palette__item-kbd---gap, 4px);
		}

		&__empty {
			@at-root :global(#{&}) {
				padding: 32px 16px;
				text-align: center;
				color: var(--origam-command-palette__empty---color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55)));
				font-size: 0.875rem;
			}
		}

		&__loading {
			@at-root :global(#{&}) {
				display: flex;
				justify-content: center;
				align-items: center;
				padding: 24px;
			}
		}

		&__loading-icon {
			animation: origam-command-palette-spin 800ms linear infinite;
		}

		&__footer {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				justify-content: flex-end;
				gap: 16px;
				padding: var(--origam-command-palette__footer---padding, 8px 12px);
				border-top: 1px solid var(--origam-command-palette__footer---border-color, var(--origam-color__border---subtle, rgba(0, 0, 0, 0.08)));
				color: var(--origam-command-palette__footer---color, var(--origam-color__text---secondary, rgba(0, 0, 0, 0.55)));
				font-size: 0.75rem;
			}
		}

		&__footer-hint {
			@at-root :global(#{&}) {
				display: inline-flex;
				align-items: center;
				gap: 6px;
			}
		}
	}

	@keyframes origam-command-palette-spin {
		to {
			transform: rotate(360deg);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.origam-command-palette__loading-icon {
			animation: none;
		}
	}

	.origam-command-palette--fade-enter-active,
	.origam-command-palette--fade-leave-active {
		transition: opacity 140ms ease;
	}

	.origam-command-palette--fade-enter-from,
	.origam-command-palette--fade-leave-to {
		opacity: 0;
	}

	@media (prefers-reduced-motion: reduce) {
		.origam-command-palette--fade-enter-active,
		.origam-command-palette--fade-leave-active {
			transition: opacity 60ms ease;
		}
	}
</style>
