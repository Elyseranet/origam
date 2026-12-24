<template>
	<slot
			name="activator"
			v-bind="activatorProps"
	/>
	<template v-if="isMounted && hasContent">
		<teleport
				:disabled="!teleportTarget"
				:to="teleportTarget"
		>
			<div
					:id="id"
					ref="root"
					:class="overlayClasses"
					:style="overlayStyles"
					v-bind="{ ...scopeId, ...$attrs }"
			>
				<origam-overlay-scrim
						ref="scrimEl"
						:active="isActive && !!scrim"
						:scrim="scrim"
						v-bind="{...scrimEvents, ...scrimColor}"
				/>
				<origam-transition
						:target="target"
						:transition="transition"
						appear
						persisted
						@after-enter="handleAfterEnter"
						@after-leave="handleAfterLeave"
				>
					<div
							v-show="isActive"
							ref="contentEl"
							v-click-outside="{ handler: handleClickOutside, closeConditional, include: () => activatorEl ? [activatorEl] : [] }"
							:class="overlayContentClasses"
							:style="overlayContentStyles"
							v-bind="{ ...contentEvents, ...contentProps }"
					>
						<slot
								name="default"
								v-bind="{isActive}"
						/>
					</div>
				</origam-transition>
			</div>
		</Teleport>
	</template>
</template>

<script
		lang="ts"
		setup
>
	import { computed, mergeProps, onBeforeUnmount, ref, StyleValue, toRef, watch } from 'vue'
	import OrigamFade from '../Transition/OrigamFade.vue'
	import OrigamOverlayScrim from './OrigamOverlayScrim.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'

	import { useActivated } from '../../composables/Commons/activated.composable'
	import { useActivator } from '../../composables/Commons/activator.composable'
	import { useBackButton } from '../../composables/Commons/backButton.composable'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useHydration } from '../../composables/Commons/hydration.composable'
	import { useLazy } from '../../composables/Commons/lazy.composable'
	import { useLocationStrategies } from '../../composables/Commons/locationStrategies.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRouter } from '../../composables/Commons/router.composable'
	import { useRtl } from '../../composables/Commons/rtl.composable'
	import { useScopeId } from '../../composables/Commons/scopeId.composable'
	import { useScrollStrategies } from '../../composables/Commons/scrollStrategies.composable'
	import { useStack } from '../../composables/Commons/stack.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTeleport } from '../../composables/Commons/teleport.composable'
	import { useToggleScope } from '../../composables/Commons/toggleScope.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'

	import { IN_BROWSER } from '../../consts/Commons/commons.const'

	import vClickOutside from '../../directives/ClickOutside/clickOutside.directive'

	import { BLOCK } from '../../enums/Commons/anchor.enum'
	import { EASING } from '../../enums/Transition/transition.enum'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import { LOCATION_STRATEGIES } from '../../enums/Commons/location.enum'
	import { SCROLL_STRATEGIES } from '../../enums/Commons/scroll.enum'

	import type { IOverlayProps, IOverlayEmits, IOverlaySlots } from '../../interfaces/Overlay/overlay.interface'


	import type { TOrigamOverlayScrim } from '../../types/Overlay/overlay-scrim.type'
	import type { TTransitionProps } from '../../types/Transition/transition.type'

	import { animate } from '../../utils/Commons/animation.util'
	import { convertToUnit } from '../../utils/Commons/commons.util'
	import { getScrollParent } from '../../utils/Commons/scroll.util'

	/*********************************************************
	 * inheritAttrs — #853
	 *
	 * @description
	 * The template's actual root is a FRAGMENT: the `activator` slot
	 * (line 2) sits as a sibling of the `<template v-if="isMounted &&
	 * hasContent">` block that wraps the `<Teleport>`. With a multi-root
	 * template, Vue's automatic single-root attrs fallthrough cannot
	 * apply, and — since `$attrs` is already explicitly forwarded onto
	 * the teleported `<div>` below (`v-bind="{ ...scopeId, ...$attrs }"`)
	 * — the automatic attempt is redundant, not missing. Without this
	 * flag, Vue still runs its dev-only fallthrough check on every
	 * render, finds the "fragment root" case, and logs a "Extraneous
	 * non-props attributes" warning whose component trace serializes
	 * every ancestor's props — including Vue Router's `RouteProvider`,
	 * whose `vnode` prop is the entire page's reactive vnode graph
	 * (~4.4 MB per occurrence, dominated by repeated "[Circular]").
	 * `OrigamOverlay` backs every floating/teleported component (Menu,
	 * Dialog, Tooltip, Snackbar, Picker, …), so this single flag removes
	 * the warning at its only source rather than in each consumer.
	 * Same defect family as #818 (a single missing `inheritAttrs` caused
	 * 12 `aria-allowed-attr` violations).
	 ********************************************************/
	defineOptions({ inheritAttrs: false })

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits and filterProps for the Overlay component.
	 * `openOnClick` defaults to `true` so the activator button opens
	 * the overlay out of the box. Without this default, `useActivator`'s
	 * fallback (`props.openOnClick == null && !openOnHover && !openOnFocus`)
	 * resolved to `undefined` when Vue coerces the missing boolean prop
	 * to `false` — and the strict equality `props.openOnClick == null`
	 * never matched, leaving every event hook off.
	 ********************************************************/
	const props = withDefaults(defineProps<IOverlayProps>(), {
		// `openOnClick` defaults to `true` so the activator button opens
		// the overlay out of the box. Without this default, `useActivator`'s
		// fallback (`props.openOnClick == null && !openOnHover && !openOnFocus`)
		// resolved to `undefined` when Vue coerces the missing boolean prop
		// to `false` — and the strict equality `props.openOnClick == null`
		// never matched, leaving every event hook off. Consumers can still
		// pass `:open-on-click="false"` explicitly to disable.
		openOnClick: true,
		scrim: true,
		zIndex: 2000,
		closeOnBack: true,
		locationStrategy: LOCATION_STRATEGIES.STATIC,
		location: BLOCK.BOTTOM,
		origin: 'auto',
		scrollStrategy: SCROLL_STRATEGIES.BLOCK,
		// 12px breathing room from each viewport edge enforced by the
		// connected location strategy. Components whose activator can
		// span the full viewport (`<origam-select>`) override to `0`
		// to keep the dropdown flush with the activator's left edge.
		// Listed here in `withDefaults` so the SFC compiler emits the
		// explicit prop declaration — type-only inheritance through
		// `IOverlayProps → ILocationStrategyProps` doesn't always make
		// it into the runtime declaration through HMR.
		viewportMargin: 12,
		transition: () => ({component: OrigamFade}) as unknown as TTransitionProps
	})

	const emits = defineEmits<IOverlayEmits>()

	defineSlots<IOverlaySlots>()

	const {filterProps} = useProps<IOverlayProps>(props)

	/*********************************************************
	 * Value
	 *
	 * @description
	 * model drives open/close state. isActive wraps it with a
	 * disabled-guard so a disabled overlay can't be opened.
	 ********************************************************/
	const model = useVModel(props, 'modelValue')
	const isActive = computed({
		get: () => model.value,
		set: v => {
			if (!(v && props.disabled)) model.value = v
		}
	})

	/*********************************************************
	 * Teleport, lazy, stack & activator
	 *
	 * @description
	 * teleportTarget resolves the portal target (body, or contained).
	 * hasContent / onAfterLeave implement lazy unmounting.
	 * globalTop / localTop / stackStyles manage the z-index stack.
	 * useActivator wires activator events, target ref, content events
	 * and scrim events.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	/*********************************************************
	 * disableGlobalStack
	 *
	 * @description
	 * ⛔ ADR-005 — `computed` (not `toRef`) so an optional `boolean |
	 * undefined` prop normalises to a definite `boolean` for `useStack`'s
	 * `Ref<boolean>` parameter, while still deferring the read past
	 * `setup()` (see the long comment in `stack.composable.ts`).
	 ********************************************************/
	const {teleportTarget} = useTeleport(computed(() => props.attach || props.contained))
	const {hasContent, onAfterLeave} = useLazy(props, isActive)
	const disableGlobalStack = computed(() => !!props.disableGlobalStack)
	const {globalTop, snapshotTop, wasTopAt, localTop, stackStyles} = useStack(isActive, toRef(props, 'zIndex'), disableGlobalStack)
	const {
		activatorEl,
		activatorRef,
		target,
		targetEl,
		targetRef,
		activatorEvents,
		contentEvents,
		scrimEvents
	} = useActivator(props, {isActive, isTop: localTop})
	const {dimensionStyles} = useDimension(props)
	const isMounted = useHydration()
	const {scopeId} = useScopeId()
	const {rtlClasses} = useRtl()

	watch(() => props.disabled, (v) => {
		if (v) isActive.value = false
	})

	/*********************************************************
	 * Content & location
	 *
	 * @description
	 * root and contentEl are the DOM refs for the overlay wrapper and
	 * the positioned content panel. useLocationStrategies computes
	 * contentStyles and updateLocation. useScrollStrategies blocks or
	 * repositions scroll while the overlay is open.
	 ********************************************************/
	const root = ref<HTMLElement>()
	const contentEl = ref<HTMLElement>()
	const scrimEl = ref<TOrigamOverlayScrim>()
	const {contentStyles, updateLocation} = useLocationStrategies(props, {
		contentEl,
		target,
		isActive
	})
	const overlayContentStyles = computed(() => {
		return [
			dimensionStyles.value,
			contentStyles.value
		]
	})
	const overlayContentClasses = computed(() => {
		return [
			'origam-overlay__content',
			props.contentClass
		]
	})
	/*********************************************************
	 * Note
	 *
	 * @description
	 * Open and on screen: a `<KeepAlive>` deactivation releases the lock and the listeners.
	 ********************************************************/
	const isActivated = useActivated()
	const isShown = computed(() => isActive.value && isActivated.value)

	useScrollStrategies(props, {
		root,
		contentEl,
		targetEl,
		isActive: isShown,
		updateLocation
	})

	/*********************************************************
	 * Click outside
	 *
	 * @description
	 * handleClickOutside closes the overlay on outside clicks,
	 * or bounces it when persistent.
	 * closeConditional guards the directive so it only fires
	 * while the overlay is active and at the top of the stack.
	 ********************************************************/

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClickOutside = (e: MouseEvent) => {
		emits('click:outside', e)

		if (!props.persistent) isActive.value = false
		else animateClick()
	}

	const closeConditional = () => {
		return isActive.value && globalTop.value
	}

	/*********************************************************
	 * Keydown handler (Escape)
	 *
	 * @description
	 * Closes the overlay on Escape when it is the topmost overlay,
	 * or bounces it when persistent. Attached to the window while
	 * the overlay is active so multiple overlays each handle Escape
	 * independently.
	 *
	 * @description
	 * The `keydown` emit itself is forwarded unconditionally, ahead of the
	 * Escape-only logic below — it documents "any key pressed while the
	 * overlay is open" (IOverlayEmits/the doc), not only the Escape key
	 * this handler reacts to. The window listener is only attached while
	 * `isActive` (see the `watch` below), so "while open" is already the
	 * natural gate.
	 ********************************************************/
	const handleKeydown = (e: KeyboardEvent) => {
		emits('keydown', e)

		if (e.key === KEYBOARD_VALUES.ESC && wasTopAt(e)) {
			if (!props.persistent) {
				isActive.value = false
				if (contentEl.value?.contains(document.activeElement)) {
					activatorEl.value?.focus()
				}
			} else animateClick()
		}
	}

	if (IN_BROWSER) {
		watch(isShown, val => {
			if (val) {
				window.addEventListener('keydown', snapshotTop, true)
				window.addEventListener('keydown', handleKeydown)
			} else {
				window.removeEventListener('keydown', snapshotTop, true)
				window.removeEventListener('keydown', handleKeydown)
			}
		}, {immediate: true})
	}

	onBeforeUnmount(() => {
		if (!IN_BROWSER) return

		window.removeEventListener('keydown', snapshotTop, true)
		window.removeEventListener('keydown', handleKeydown)
	})

	/*********************************************************
	 * Back-button / router integration
	 *
	 * @description
	 * When closeOnBack is true, intercepts the browser back-button
	 * and closes the overlay instead of navigating away.
	 ********************************************************/
	const router = useRouter()
	useToggleScope(() => props.closeOnBack, () => {
		useBackButton(router, () => {
			if (globalTop.value && isActive.value) {
				if (!props.persistent) isActive.value = false
				else animateClick()

				return false
			}

			return undefined
		})
	})

	const top = ref<number>()
	watch(() => isActive.value && (props.absolute || props.contained) && teleportTarget.value == null, (val) => {
		if (val) {
			const scrollParent = getScrollParent(root.value)
			if (scrollParent && scrollParent !== document.scrollingElement) {
				top.value = scrollParent.scrollTop
			}
		}
	})

	// Add a quick "bounce" animation to the content
	const animateClick = () => {
		if (props.noClickAnimation) return

		if (contentEl.value) {
			animate(contentEl.value, [
				{transformOrigin: 'center'},
				{transform: 'scale(1.03)'},
				{transformOrigin: 'center'}
			], {
				duration: 150,
				easing: EASING.STANDARD
			})
		}
	}

	const handleAfterEnter = () => {
		emits('afterEnter')
	}

	const handleAfterLeave = () => {
		onAfterLeave()
		emits('afterLeave')
	}

	/*********************************************************
	 * Scrim color
	 *
	 * @description
	 * When `scrim` is a string, it is treated as a color token.
	 ********************************************************/
	const scrimColor = useBackgroundColor(computed(() => {
		return typeof props.scrim === 'string' ? props.scrim : null
	}))

	/*********************************************************
	 * Activator slot props
	 *
	 * @description
	 * activatorProps merges the activator ref, target ref, activator
	 * events and consumer-provided activatorProps for the slot binding.
	 ********************************************************/
	const activatorProps = computed(() => {
		return {
			isActive: isActive.value,
			props: mergeProps({ref: activatorRef, targetRef}, activatorEvents.value, props.activatorProps)
		}
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * overlayStyles / overlayClasses compose the BEM root element.
	 ********************************************************/
	const overlayStyles = computed(() => {
		return [
			stackStyles.value,
			{top: convertToUnit(top.value)},
			props.style
		] as StyleValue
	})
	const overlayClasses = computed(() => {
		return [
			'origam-overlay',
			{
				'origam-overlay--absolute': props.absolute || props.contained,
				'origam-overlay--active': isActive.value,
				'origam-overlay--contained': props.contained
			},
			rtlClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(overlayStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Exposes internal DOM refs and update helpers to parent refs.
	 ********************************************************/
	defineExpose({
		activatorEl,
		scrimEl,
		target,
		animateClick,
		contentEl,
		globalTop,
		localTop,
		wasTopAt,
		updateLocation,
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
	.origam-overlay {
		$this: &;

		@at-root :global(#{&}) {
			border-radius: var(--origam-overlay---border-radius, inherit);
			display: var(--origam-overlay---display, flex);
			left: 0;
			pointer-events: var(--origam-overlay---pointer-events, none);
			position: var(--origam-overlay---position, fixed);
			top: 0;
			bottom: 0;
			right: 0;
		}

		&__content {
			@at-root :global(#{&}) {
				outline: var(--origam-overlay__content---outline, none);
				position: var(--origam-overlay__content---position, absolute);
				pointer-events: var(--origam-overlay__content---pointer-events, auto);
				contain: var(--origam-overlay__content---contain, layout);
			}
		}

		&__scrim {
			@at-root :global(#{&}) {
				pointer-events: var(--origam-overlay__scrim---pointer-events, auto);
				background-color: var(--origam-overlay__scrim---background-color, var(--origam-color__overlay---scrim)); // TODO: rename to color.overlay.backdrop once #arbitration2 resolved
				border-radius: var(--origam-overlay__scrim---border-radius, inherit);
				bottom: var(--origam-overlay__scrim---position-bottom, 0);
				left: var(--origam-overlay__scrim---position-left, 0);
				opacity: var(--origam-overlay__scrim---opacity, 0.32);
				position: var(--origam-overlay__scrim---position, fixed);
				right: var(--origam-overlay__scrim---position-right, 0);
				top: var(--origam-overlay__scrim---position-top, 0);
			}
		}

    &--is-rtl {
      direction: rtl;
    }

    &--is-ltr {
      direction: ltr;
    }

		&--absolute {
			position: var(--origam-overlay__absolute---position, absolute);
		}

		&--contained {
			#{$this}__scrim {
				position: var(--origam-overlay__contained---scrim-position, absolute);
			}
		}

		&--scroll-blocked {
			padding-inline-end: 0px;
		}
	}
</style>
