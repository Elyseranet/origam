<template>
	<teleport
			:disabled="teleportDisabled"
			:to="teleportTo"
			defer
	>
		<origam-transition :transition="transition">
			<component
					:is="tag"
					v-if="isActive"
					:id="id"
					ref="rootEl"
					:aria-label="drawerAriaLabel"
					:aria-modal="isModal ? 'true' : undefined"
					:role="isModal ? 'dialog' : undefined"
					:tabindex="isModal ? -1 : undefined"
					:class="drawerClasses"
					:style="drawerStyles"
					v-bind="{...scopeId, ...$attrs}"
					@mouseenter="handleMouseEnter"
					@mouseleave="handleMouseLeave"
			>
				<div class="origam-drawer__wrapper">
					<slot name="wrapper">
						<div
								v-if="hasPrepend"
								class="origam-drawer__prepend"
						>
							<slot name="prepend"/>
						</div>

						<div
								v-if="hasContent"
								class="origam-drawer__content"
						>
							<slot name="default"/>
						</div>

						<div
								v-if="hasAppend"
								class="origam-drawer__append"
						>
							<slot name="append"/>
						</div>
					</slot>
				</div>
			</component>
		</origam-transition>
		<origam-overlay-scrim
				v-if="isActive"
				ref="scrimRef"
				:active="isTemporary && (isDragging || isActive && !!scrim)"
				:scrim="scrim"
				:style="scrimStyles"
				v-bind="scopeId"
				@click="handleClickScrim"
		/>
	</teleport>
</template>

<script
		lang="ts"
		setup
>
	import {
		computed,
		ComputedRef,
		isRef,
		nextTick,
		onBeforeMount,
		onBeforeUnmount,
		onServerPrefetch,
		Ref,
		ref,
		shallowRef,
		StyleValue,
		toRef,
		useSlots,
		watch
	} from 'vue'
	import OrigamOverlayScrim from '../Overlay/OrigamOverlayScrim.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'

	import { useActivated } from '../../composables/Commons/activated.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useLayoutItem } from '../../composables/Commons/layoutItem.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRouter } from '../../composables/Commons/router.composable'
	import { useScopeId } from '../../composables/Commons/scopeId.composable'
	import { useSsrBoot } from '../../composables/Commons/ssrBoot.composable'
	import { useStack } from '../../composables/Commons/stack.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useSticky } from '../../composables/Commons/sticky.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTeleport } from '../../composables/Commons/teleport.composable'
	import { useHydration } from '../../composables/Commons/hydration.composable'
	import { useToggleScope } from '../../composables/Commons/toggleScope.composable'
	import { useTouch } from '../../composables/Commons/touch.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { IN_BROWSER } from '../../consts/Commons/commons.const'
	import { INLINE } from '../../enums/Commons/anchor.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

	import type { IDrawerProps, IDrawerEmits, IDrawerSlots } from '../../interfaces/Drawer/drawer.interface'


	import { coversViewport, holdsFocus, int, trapFocus } from '../../utils/Commons/commons.util'
	import { lockScroll } from '../../utils/Commons/scroll.util'

	/*********************************************************
	 * inheritAttrs — #916 / #853
	 *
	 * @description
	 * The single root is a `<teleport>`, and Vue treats the TELEPORT
	 * shapeFlag exactly like a fragment for automatic attrs inheritance —
	 * its own message says so ("renders fragment or text or teleport root
	 * nodes"). It therefore logs "Extraneous non-props attributes", whose
	 * component trace serialises every ancestor's props including Vue
	 * Router's `RouteProvider` vnode (~4.4 MB per occurrence, #853).
	 *
	 * `$attrs` is ALREADY forwarded by hand onto the visible root below
	 * (`v-bind="{...scopeId, ...$attrs}"` on the `<component :is="tag">`),
	 * so this flag removes a redundant attempt, not a working one.
	 *
	 * ⛔ Reading `$attrs` in the template is NOT enough on its own, and that
	 * is worth knowing: Vue suppresses the warning when `$attrs` was read
	 * through the public proxy DURING THE RENDER THAT WOULD WARN
	 * (`markAttrsAccessed()`). Here the read sits inside `v-if="isActive"`
	 * under a `defer`red teleport, so on any render where the drawer is
	 * closed the read never happens and the warning fires. Measured before
	 * this flag: 2 occurrences on a single closed mount.
	 ********************************************************/
	defineOptions({ inheritAttrs: false })

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, and composable bootstrapping.
	 ********************************************************/
	const props = withDefaults(defineProps<IDrawerProps>(), {
		tag: 'nav',
		permanent: null,
		rail: null,
		railWidth: 56,
		scrim: true,
		width: 256,
		location: INLINE.LEFT,
		modelValue: true,
		// `null` (NOT undefined / false) so Vue's boolean prop coercion
		// doesn't silently force the heuristic off. See IDrawerProps doc.
		push: null,
		clipped: null,
		// Same device, same reason — #attach-harmonisation. An UNSET
		// `attach` must stay distinguishable from an explicit `false`:
		// unset keeps the layout-wrapper / orphan-inline default below,
		// `false` escapes it to `document.body` like the rest of the
		// Overlay family. See IDrawerProps.attach doc.
		attach: null,
		// Default enter / leave animation: the drawer slides its FULL
		// width in / out of view. The matching `origam-transition--drawer-*`
		// keyframes live in OrigamDrawer.vue's global <style> block at
		// the bottom of the file — `translateX(-100%)` for left,
		// `translateX(100%)` for right, `translateY(±100%)` for top /
		// bottom. We pass the name as a string so Vue's <Transition>
		// auto-applies the matching classes; the keyframes are
		// guaranteed to be loaded because they ship with this very
		// component.
		//
		// Consumer overrides:
		//   :transition="false"                  → no animation
		//   :transition="'origam-transition--…'" → another named transition
		//   :transition="{ component: OrigamFade }" → custom component
		transition: 'origam-transition--drawer'
	})

	const emits = defineEmits<IDrawerEmits>()

	defineSlots<IDrawerSlots>()

	const {filterProps} = useProps<IDrawerProps>(props)

	// Phase 3 (Vague C) — class-first companion alongside inline styles.
	// `backgroundColorClasses` ships `.origam--bg-{intent}` for tokenised
	// intents on the drawer root; `backgroundColorStyles` keeps the
	// legacy raw-color fallback in parallel.

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {backgroundColorClasses, backgroundColorStyles} = useBackgroundColor(toRef(props, 'bgColor'))
	const {densityClasses} = useDensity(props)

	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	const {config: activeState} = useStateFlag(props, {state: 'active'})

	/*********************************************************
	 * Value
	 *
	 * @description
	 * Active state, width derivation, and location/sticky flags.
	 * Declared BEFORE `useStateEffect` so it can be passed in.
	 ********************************************************/
	const isActive = useVModel(props, 'modelValue', false, v => !!v)

	const {
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, isActive, hoverState, activeState)
	const slots = useSlots()
	const router = useRouter()
	const {ssrBootStyles} = useSsrBoot()
	const {scopeId} = useScopeId()
	const {t} = useLocale()
	const rootEl = ref<HTMLElement>()
	const isHovering = shallowRef(false)

	/*********************************************************
	 * width
	 *
	 * @description
	 * #384 — `Number(props.width)` / `Number(props.railWidth)`
	 * returned NaN for any CSS length string (`Number('256px')`
	 * === NaN). Unlike OrigamBottomNav/OrigamSystemBar, this
	 * component has no `useDimension()` fallback — this value
	 * is the ONLY source feeding `useLayoutItem`'s `elementSize`,
	 * so the invalid `width: NaN` declaration was silently
	 * dropped and the drawer rendered with NO explicit width at
	 * all instead of a wrong one. `int()` parses both a bare
	 * number and a CSS-length string (`parseInt(value, 10)`).
	 ********************************************************/
	const width = computed(() => {
		const isExpanded = props.rail && props.expandOnHover && isHovering.value

		return int(props.rail && !isExpanded ? props.railWidth : props.width)
	})
	const location = computed(() => {
		return props.location as 'left' | 'right' | 'bottom'
	})
	const isTemporary = computed(() => !props.permanent && (props.temporary))
	const isSticky = computed(() => {
		return props.sticky && !isTemporary.value && location.value !== 'bottom'
	})

	useToggleScope(() => props.expandOnHover && props.rail != null, () => {
		watch(isHovering, val => emits('update:rail', !val))
	})
	useToggleScope(() => !props.disableResizeWatcher, () => {
		watch(isTemporary, val => !props.permanent && (nextTick(() => isActive.value = !val)))
	})
	useToggleScope(() => !props.disableRouteWatcher && !!router, () => {
		watch(router!.currentRoute, () => isTemporary.value && (isActive.value = false))
	})

	watch(() => props.permanent, val => {
		if (val) isActive.value = true
	})

	const initActive = () => {
		if (props.modelValue != null || isTemporary.value) return

		isActive.value = props.permanent as boolean
	}
	onBeforeMount(initActive)
	/*********************************************************
	 * SSR initial state — #1223
	 *
	 * @description
	 * `onBeforeMount` never runs during SSR, so a `permanent` drawer rendered
	 * inactive on the server but active on the client (mismatch).
	 ********************************************************/
	onServerPrefetch(initActive)

	/*********************************************************
	 * Modal behaviour — #1454
	 *
	 * @description
	 * A `temporary` drawer with a scrim blocks the page behind it, so it is
	 * modal: `role="dialog"` + `aria-modal`, focus trapped inside, Escape
	 * closes it (top of the global stack only, same `useStack` as the
	 * Overlay family), and focus returns to whatever held it before opening.
	 ********************************************************/
	const isActivated = useActivated()
	const isModal = computed(() => isActivated.value && isActive.value && isTemporary.value && !!props.scrim)
	const {snapshotTop, wasTopAt} = useStack(isModal, shallowRef(1000), shallowRef(false))
	let returnFocusEl: HTMLElement | null = null

	/*********************************************************
	 * Tab wrap
	 *
	 * @description
	 * Leaving the last focusable moves focus out of the document (no
	 * `focusin` fires), so only a keydown guard can trap it.
	 ********************************************************/
	const handleModalKeydown = (e: KeyboardEvent) => {
		if (!wasTopAt(e)) return
		if (e.key === KEYBOARD_VALUES.ESC) {
			isActive.value = false
			return
		}
		if (rootEl.value) trapFocus(e, rootEl.value)
	}

	/*********************************************************
	 * Scroll lock — #2052
	 *
	 * @description
	 * #2052 — a modal drawer filling the viewport locks the page behind it.
	 ********************************************************/
	const scrimRef = ref<InstanceType<typeof OrigamOverlayScrim>>()

	const giveFocusBack = () => {
		if (returnFocusEl?.isConnected && holdsFocus(rootEl.value)) returnFocusEl.focus({preventScroll: true})
		returnFocusEl = null
	}

	if (IN_BROWSER) {
		watch(() => isModal.value ? scrimRef.value?.$el as Element | undefined : undefined, (el, _, onCleanup) => {
			if (el instanceof Element && coversViewport(el)) onCleanup(lockScroll(document.documentElement))
		}, {immediate: true, flush: 'post'})

		watch(isModal, async val => {
			if (val) {
				returnFocusEl = document.activeElement as HTMLElement | null
				window.addEventListener('keydown', snapshotTop, true)
				window.addEventListener('keydown', handleModalKeydown)
				await nextTick()
				rootEl.value?.focus({preventScroll: true})
			} else {
				window.removeEventListener('keydown', snapshotTop, true)
				window.removeEventListener('keydown', handleModalKeydown)
				giveFocusBack()
			}
		}, {immediate: true})

		onBeforeUnmount(() => {
			if (isModal.value) giveFocusBack()
			window.removeEventListener('keydown', snapshotTop, true)
			window.removeEventListener('keydown', handleModalKeydown)
		})
	}

	/*********************************************************
	 * Drag
	 *
	 * @description
	 * Touch-drag to open/close the drawer.
	 ********************************************************/
	const {isDragging, dragProgress, dragStyles} = useTouch({
		isActive: isActive as Ref<boolean>,
		isTemporary,
		width,
		touchless: toRef(props, 'touchless'),
		position: location
	})

	/*********************************************************
	 * Layout
	 *
	 * @description
	 * Registers the drawer as a layout item. When no OrigamLayout
	 * ancestor exists, `layoutId` is 'origam-layout-orphan' and the
	 * teleport is disabled so the drawer renders inline.
	 ********************************************************/
	const layoutSize = computed(() => {
		// Push gate: if the drawer isn't supposed to push the layout,
		// reserve 0 space so adjacent toolbar / main / footer stay full
		// width regardless of whether the drawer is currently visible.
		if (!isPushing.value) return 0

		const restingSize = props.rail && props.expandOnHover ? int(props.railWidth) : width.value
		const size = isTemporary.value ? 0 : restingSize

		return isDragging.value ? size * dragProgress.value : size
	})

	// ── Push / clipped resolution ─────────────────────────────────
	//
	// `push`: does the drawer reserve space in the layout grid (push
	//          adjacent toolbar / main / footer) or overlay them?
	//   • explicit prop wins
	//   • else: permanent drawers push, temporary drawers overlay
	//
	// `clipped`: does the drawer slot BELOW the AppBar (and any other
	//            top-anchored layout item) or extend full-height
	//            (covering the AppBar from the left)?
	//   • explicit prop wins
	//   • else: HTML declaration order decides
	//     (AppBar before Drawer → clipped; Drawer before AppBar → full-height)
	//
	// Effective order:
	//   • clipped=true  → bump order to 1 so drawer comes AFTER any
	//                     AppBar registered at order 0
	//   • clipped=false → keep order 0 so drawer comes BEFORE the AppBar
	//   • default (undefined) → 0 + natural HTML order via
	//     `registered.value` insertion (top items at index < drawer index
	//     will register first)
	const isPushing = computed<boolean>(() => {
		// `null` means "not set by consumer" — fall back to heuristic
		// (permanent drawers push, temporary drawers overlay).
		// `true` / `false` is the explicit consumer choice.
		if (props.push === null || props.push === undefined) {
			return !!props.permanent && !props.temporary
		}
		return !!props.push
	})
	const layoutOrder = computed(() => {
		const explicit = int(props.order as string)
		if (Number.isFinite(explicit)) return explicit
		if (props.clipped === true)  return 1
		if (props.clipped === false) return 0
		return 0 // HTML order decides via registered.value insertion
	})

	/*********************************************************
	 * ⛔ `props.name` est lu EAGERLY ici, et c'est VOULU (ADR-005).
	 *
	 * @description
	 * `useLayoutItem` se sert de cet `id` pour `provide(
	 * ORIGAM_LAYOUT_ITEM_KEY, {id})`, `layout.register(vm, {..., id})` et
	 * `layout.unregister(id)` au demontage : il exige une valeur STABLE des
	 * le setup. Le differer laisserait un element fantome dans le layout et
	 * n'en desenregistrerait aucun.
	 *
	 * @description
	 * `name` est une IDENTITE, pas un reglage visuel — au meme titre qu'un
	 * `id`. Arbitrage utilisateur du 2026-09-02 : un theme n'a pas vocation
	 * a nommer un element de layout. L'exception est actee dans
	 * `scripts/guards/lib/setup-reads.exceptions.mjs`, avec sa raison.
	 ********************************************************/
	const {layoutItemStyles, layoutItemScrimStyles, layoutId} = useLayoutItem({
		id: props.name,
		order: layoutOrder,
		position: location,
		layoutSize,
		elementSize: width,
		// `active` controls the VISUAL transform of the drawer (open
		// vs off-screen via translateX(0%) / translateX(-110%)).
		// It must follow `isActive` regardless of push mode — otherwise
		// the inline transform would stick the drawer off-screen even
		// when the consumer is trying to display it. The PUSH gate
		// lives in `layoutSize` above (returns 0 → no layer reservation).
		active: computed(() => isActive.value || isDragging.value) as ComputedRef<boolean>,
		disableTransitions: computed(() => isDragging.value),
		absolute: computed(() =>
				props.absolute || (isSticky.value && typeof isStuck.value !== 'string')
		)
	})

	// `useLayoutItem` falls back to `layoutId: 'origam-layout-orphan'`
	// when no `<OrigamLayout>` ancestor is in the tree (stories, modal
	// previews, tests). The corresponding `#origam-layout-orphan
	// .origam-layout__wrapper` selector doesn't exist in the DOM, so
	// `<teleport :to="…">` silently no-ops and the drawer never mounts.
	// Detect the orphan case and disable the teleport — Vue's
	// `disabled` flag falls back to inline rendering at the declared
	// position, which is what the consumer expects in standalone use.
	const resolvedLayoutId = computed<string>(() => isRef(layoutId) ? layoutId.value : layoutId)
	const isLayoutOrphan = computed(() => resolvedLayoutId.value === 'origam-layout-orphan')
	const teleportDrawer = computed(() => {
		return `#${resolvedLayoutId.value} .origam-layout__wrapper`
	})

	/*********************************************************
	 * `attach` — #attach-harmonisation
	 *
	 * @description
	 * `OrigamDrawer`'s OWN default target (the layout wrapper above, or
	 * inline when orphaned) is NOT `document.body`, unlike the rest of
	 * the Overlay family — so `attach` only overrides it when the
	 * consumer EXPLICITLY sets it. `props.attach !== null` is that
	 * signal (the `null` default, like `push` / `clipped`, survives
	 * Vue's boolean-prop casting untouched). When overridden, resolution
	 * goes through the same `useTeleport()` every other teleporting
	 * component in the DS consumes — `?? false` only normalises the type
	 * for the composable; the attach-ed branch below never calls it with
	 * `null` because `hasExplicitAttach` already excludes that case.
	 ********************************************************/
	const hasExplicitAttach = computed(() => props.attach !== null)
	const { teleportTarget: attachTarget } = useTeleport(computed(() => props.attach || false))

	/*********************************************************
	 * Hydration — #1223
	 *
	 * @description
	 * The default branch teleported during SSR and the first client render
	 * (hydration mismatch). Stay inline until hydrated so the client's first
	 * render matches the server.
	 *
	 * @description
	 * `to` must stay a string: Vue's SSR renders NOTHING for a Teleport
	 * without a target, even when disabled.
	 ********************************************************/
	const isHydrated = useHydration()

	const teleportDisabled = computed(() => {
		return hasExplicitAttach.value ? !attachTarget.value : (isLayoutOrphan.value || !isHydrated.value)
	})
	const teleportTo = computed(() => {
		return hasExplicitAttach.value ? attachTarget.value : teleportDrawer.value
	})

	const {isStuck, stickyStyles} = useSticky({rootEl, isSticky, layoutItemStyles})

	/*********************************************************
	 * Scrim
	 *
	 * @description
	 * Scrim opacity follows drag progress when dragging.
	 ********************************************************/
	const scrimStyles = computed(() => ({
		...isDragging.value ? {
			opacity: dragProgress.value * 0.2,
			transition: 'none'
		} : undefined,
		...layoutItemScrimStyles.value
	}))

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClickScrim = () => {
		isActive.value = false
	}

	/*********************************************************
	 * Hover
	 *
	 * @description
	 * Expand-on-hover rail mode toggle.
	 ********************************************************/
	const handleMouseEnter = () => {
		isHovering.value = true
	}
	const handleMouseLeave = () => {
		isHovering.value = false
	}

	/*********************************************************
	 * Slots
	 *
	 * @description
	 * Detects presence of prepend, default (content), and append slots.
	 ********************************************************/
	const hasPrepend = computed(() => {
		return slots.prepend
	})
	const hasContent = computed(() => {
		return slots.default
	})
	const hasAppend = computed(() => {
		return slots.append
	})

	/*********************************************************
	 * Nom accessible
	 *
	 * @description
	 * Le repli était la chaîne anglaise `'Navigation'` écrite en dur dans
	 * le gabarit, derrière un `||` — la position exacte où le détecteur C8
	 * est aveugle. Elle était annoncée telle quelle par tout lecteur
	 * d'écran, quelle que soit la langue active.
	 *
	 * @description
	 * `name` reste prioritaire : c'est le libellé que le consommateur a
	 * choisi. On ne retombe sur le catalogue que s'il n'en a fourni aucun.
	 * Lecture DIFFÉRÉE dans un `computed` (ADR-005) — contrairement à la
	 * lecture eager de `name` par `useLayoutItem`, qui est une exception
	 * actée parce qu'un id de layout doit être stable dès le setup.
	 ********************************************************/
	const drawerAriaLabel = computed(() => props.name || t('origam.drawer.aria_label'))

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * drawerClasses and drawerStyles computed properties.
	 ********************************************************/
	const drawerStyles = computed(() => {
		return [
			backgroundColorStyles.value,
			roundedStyles.value,
			elevationStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			layoutItemStyles.value,
			dragStyles.value,
			ssrBootStyles.value,
			stickyStyles.value,
			props.style
		] as StyleValue
	})
	const drawerClasses = computed(() => {
		return [
			'origam-drawer',
			`origam-drawer--${location.value}`,
			{
				'origam-drawer--expand-on-hover': props.expandOnHover,
				'origam-drawer--floating': props.floating,
				'origam-drawer--is-hovering': isHovering.value,
				'origam-drawer--rail': props.rail,
				'origam-drawer--temporary': isTemporary.value,
				'origam-drawer--active': isActive.value,
				'origam-drawer--sticky': isSticky.value
			},
			backgroundColorClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(drawerStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-layout---zIndex`: nothing in the DS writes it; it is an
	 * optional override that falls back to `--origam-drawer---z-index`.
	 ********************************************************/

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards filterProps to parent components.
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
	.origam-drawer {
		@at-root :global(#{&}) {
			-webkit-overflow-scrolling: touch;

			display: var(--origam-drawer---display);
			flex-direction: var(--origam-drawer---flex-direction);

			height: var(--origam-drawer---height);
			max-width: var(--origam-drawer---max-width);
			width: var(--origam-drawer---width);

			pointer-events: var(--origam-drawer---pointer-events);

			transform: var(--origam-layout---transform);
			transition-duration: var(--origam-drawer---transition-duration);
			transition-property: var(--origam-drawer---transition-property);
			transition-timing-function: var(--origam-drawer---transition-timing-function);

			position: var(--origam-layout---position, var(--origam-drawer---position));
			z-index: var(--origam-layout---zIndex, var(--origam-drawer---z-index, 1000));

			border-color: var(--origam-drawer---border-color);
			border-style: var(--origam-drawer---border-style);
			border-top-width: var(--origam-drawer---border-top-width, 0);
			border-right-width: var(--origam-drawer---border-right-width, 0);
			border-bottom-width: var(--origam-drawer---border-bottom-width, 0);
			border-left-width: var(--origam-drawer---border-left-width, 0);
			border-start-start-radius: var(--origam-drawer---border-start-start-radius, 0);
			border-start-end-radius: var(--origam-drawer---border-start-end-radius, 0);
			border-end-end-radius: var(--origam-drawer---border-end-end-radius, 0);
			border-end-start-radius: var(--origam-drawer---border-end-start-radius, 0);

			background-color: var(--origam-drawer---background);
			box-shadow: var(--origam-drawer---box-shadow);
			color: var(--origam-drawer---color);
		}

		&--border {
			--origam-drawer---border-top-width: var(--origam-drawer__border---border-width, thin);
			--origam-drawer---border-right-width: var(--origam-drawer__border---border-width, thin);
			--origam-drawer---border-bottom-width: var(--origam-drawer__border---border-width, thin);
			--origam-drawer---border-left-width: var(--origam-drawer__border---border-width, thin);
			--origam-drawer---box-shadow: var(--origam-drawer__border---box-shadow, var(--origam-shadow---none));
		}

		&--top {
			top: 0;
			--origam-drawer---border-bottom-width: var(--origam-drawer__top---border-bottom-width, thin);
		}

		&--bottom {
			left: 0;
			--origam-drawer---border-top-width: var(--origam-drawer__bottom---border-top-width, thin);
		}

		&--left {
			top: 0;
			left: 0;
			right: auto;
			--origam-drawer---border-right-width: var(--origam-drawer__left---border-right-width, thin);
		}

		&--right {
			top: 0;
			left: auto;
			right: 0;
			--origam-drawer---border-left-width: var(--origam-drawer__right---border-left-width, thin);
		}

		&--floating {
			border: none;
		}

		&--temporary {
			--origam-drawer---box-shadow: var(--origam-drawer__temporary---box-shadow, var(--origam-shadow---lg));
		}

		&--sticky {
			--origam-drawer---height: var(--origam-drawer__sticky---height, auto);
			--origam-drawer---transition-property: var(--origam-drawer__sticky---transition-property, box-shadow, transform, visibility, width, height, left, right);
		}

		&:deep(.origam-list) {
			overflow: hidden;
		}

		&__content {
			@at-root :global(#{&}) {
				flex: var(--origam-drawer__content---flex, 0 1 auto);
				height: var(--origam-drawer__content---height, 100%);
				max-width: var(--origam-drawer__content---max-width, 100%);
				overflow-x: var(--origam-drawer__content---overflow-x, hidden);
				overflow-y: var(--origam-drawer__content---overflow-y, auto);
			}
		}

		&__img {
			@at-root :global(#{&}) {
				height: var(--origam-drawer__img---height, 100%);
				left: 0;
				position: var(--origam-drawer__img---position, absolute);
				top: 0;
				width: var(--origam-drawer__img---width, 100%);
				z-index: var(--origam-drawer__img---z-index, -1);
			}

			img {
				height: inherit;
				object-fit: cover;
				width: inherit;
			}
		}

		&__scrim {
			@at-root :global(#{&}) {
				position: var(--origam-drawer__scrim---position, absolute);
				top: var(--origam-drawer__scrim---position-top, 0);
				left: var(--origam-drawer__scrim---position-left, 0);
				width: var(--origam-drawer__scrim---width, 100%);
				height: var(--origam-drawer__scrim---height, 100%);
				background: var(--origam-drawer__scrim---background, var(--origam-color__overlay---scrim));
				opacity: var(--origam-drawer__scrim---opacity, 0.2);
				transition-property: var(--origam-drawer__scrim---transition-property, opacity);
				transition-duration: var(--origam-drawer__scrim---transition-duration, var(--origam-motion__duration---medium));
				transition-timing-function: var(--origam-drawer__scrim---transition-timing-function, var(--origam-motion__easing---standard));
				z-index: var(--origam-drawer__scrim---z-index, var(--origam-zIndex---raised));
			}
		}

		&__prepend,
		&__append {
			flex: none;
			overflow: hidden;
		}
	}
</style>

<!--
	Drawer-specific enter / leave keyframes. GLOBAL (no `scoped`) so
	the Vue transition classes injected by OrigamTransition match.
	Unlike the generic OrigamSlideX (15 px shift + fade), the drawer
	slides the FULL panel width via `translateX(-100 %)` / `100 %`
	so the open / close motion reads as a true slide rather than a
	subtle fade with a hint of movement.

	The four `--{location}-*` selectors handle each docking edge
	(left, right, top, bottom) so the panel always slides AWAY from
	the consumer area regardless of where it docks.
-->
<style lang="scss">
	// `!important` is mandatory: useLayoutItem emits an inline
	// `transform: translateX(0%)` on the drawer root (it manages the
	// open / close translation itself via active.value). Inline styles
	// beat CSS rules unless the rule is `!important`. Without it, the
	// keyframe transforms below are stomped → drawer never animates
	// visibly.

	.origam-transition--drawer {
		&-enter-active,
		&-leave-active {
			transition-property: transform !important;
			transition-duration: 0.25s !important;
			transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1) !important;
		}

		// Default (left) — slide out to the left.
		&-enter-from,
		&-leave-to {
			transform: translateX(-100%) !important;
		}
	}

	// After the rule above: same specificity, both `!important`, the later wins.
	@media (prefers-reduced-motion: reduce) {
		.origam-transition--drawer-enter-active,
		.origam-transition--drawer-leave-active {
			transition-duration: 0.01ms !important;
		}
	}

	// Right drawer slides out to the right.
	.origam-drawer--right.origam-transition--drawer-enter-from,
	.origam-drawer--right.origam-transition--drawer-leave-to {
		transform: translateX(100%) !important;
	}

	// Top drawer slides up out of view.
	.origam-drawer--top.origam-transition--drawer-enter-from,
	.origam-drawer--top.origam-transition--drawer-leave-to {
		transform: translateY(-100%) !important;
	}

	// Bottom drawer slides down out of view.
	.origam-drawer--bottom.origam-transition--drawer-enter-from,
	.origam-drawer--bottom.origam-transition--drawer-leave-to {
		transform: translateY(100%) !important;
	}

	// ── Generic-transition overrides scoped to the drawer ────────────
	//
	// OrigamSlideX / OrigamSlideY / OrigamFade are generic transitions
	// used across the design system. Their keyframe transforms have NO
	// `!important`, so when applied to the drawer they get stomped by
	// useLayoutItem's inline `transform: translateX(0%)` — the result
	// is that the consumer sees only the opacity portion of the
	// keyframe (a fade) instead of the intended slide. Override
	// per-transition on the `.origam-drawer` selector so the transforms
	// win without affecting the same transition used on other
	// components.

	// slide-x: full panel width, location-aware.
	.origam-drawer.origam-transition--slide-x-enter-from,
	.origam-drawer.origam-transition--slide-x-leave-to {
		transform: translateX(-100%) !important;
		opacity: 0 !important;
	}
	.origam-drawer--right.origam-transition--slide-x-enter-from,
	.origam-drawer--right.origam-transition--slide-x-leave-to {
		transform: translateX(100%) !important;
	}

	// slide-y: full panel height, location-aware.
	.origam-drawer.origam-transition--slide-y-enter-from,
	.origam-drawer.origam-transition--slide-y-leave-to {
		transform: translateY(-100%) !important;
		opacity: 0 !important;
	}
	.origam-drawer--bottom.origam-transition--slide-y-enter-from,
	.origam-drawer--bottom.origam-transition--slide-y-leave-to {
		transform: translateY(100%) !important;
	}

	// fade: opacity-only, no transform. The drawer's inline transform
	// stays at `translateX(0%)` throughout — only the alpha animates.
	.origam-drawer.origam-transition--fade-enter-from,
	.origam-drawer.origam-transition--fade-leave-to {
		opacity: 0 !important;
	}
</style>


