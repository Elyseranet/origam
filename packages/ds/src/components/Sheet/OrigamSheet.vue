<template>
	<component
			:is="tag"
			:id="id"
			:ref="rootEl"
			:class="sheetClasses"
			:style="sheetStyles"
			@click="onActive()"
			@mouseenter="onMouseenter"
			@mouseleave="onMouseleave"
	>
		<button
				v-if="showHandle"
				ref="handleEl"
				:aria-label="handleAriaLabel"
				class="origam-sheet__handle"
				data-cy="sheet-bottom-handle"
				type="button"
				@keydown="handleHandleKeydown"
		>
			<span class="origam-sheet__handle-pill"/>
		</button>

		<slot name="default"/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, type Ref, ref, StyleValue, toRef, watch } from 'vue'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useLocation } from '../../composables/Commons/location.composable'
	import { usePosition } from '../../composables/Commons/position.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { resolveHeightPx, useSheetSwipe } from '../../composables/Sheet/sheetSwipe.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'

	import type { ISheetProps } from '../../interfaces/Sheet/sheet.interface'

	import type { ISheetEmits, ISheetSlots } from '../../interfaces/Sheet/sheet-emits.interface'

	import type { TColor } from '../../types/Commons/color.type'
	import type { TSheetSnapId, TSheetSnapPoint } from '../../types/Sheet/sheet.type'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<ISheetProps>(), {
		tag: 'div',
		swipeable: false,
		side: undefined,
		defaultSnap: 'half',
		open: undefined,
		disabled: false,
		persistent: false,
		handleLabel: 'origam.sheet.handle.aria_label'
	})

	const emit = defineEmits<ISheetEmits>()

	defineSlots<ISheetSlots>()

	const {filterProps} = useProps<ISheetProps>(props)

	// Phase 3 (Vague C) — class-first companion alongside inline styles.
	// `colorClasses` ships `.origam--bg-{intent}` / `.origam--color-{intent}`
	// for tokenised intents; `colorStyles` keeps the legacy raw-color
	// fallback. Both are wired in parallel (strategy "a") so consumers
	// transitioning from hex to intents never see a regression.
	/*********************************************************
	 * Composables
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(
		toRef(props, 'bgColor') as Ref<TColor | undefined>,
		toRef(props, 'color') as Ref<TColor | undefined>
	)
	const {isOn: isHover, config: hoverState, classes: hoverClasses, set: onMouseenter, unset: onMouseleave} = useStateFlag(props, {state: 'hover'})
	const {isOn: isActive, config: activeState, classes: activeClasses, toggle: onActive} = useStateFlag(props, {state: 'active'})
	const {
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, isActive, hoverState, activeState)
	const {dimensionStyles} = useDimension(props)
	const {locationStyles} = useLocation(props)
	const {positionClasses} = usePosition(props)

	const {t} = useLocale()

	/*********************************************************
	 * handleAriaLabel
	 *
	 * @description
	 * `handleLabel` carries a locale key, not final text, so the drag
	 * handle's accessible name follows the active locale.
	 * @description
	 * Resolved in a computed and never eagerly in the setup body, so a
	 * value supplied by `theme.components` is still seen (ADR-005).
	 ********************************************************/
	const handleAriaLabel = computed(() => t(props.handleLabel))

	// ───────────────────────── swipe gesture ────────────────────────────

	const rootEl = ref<HTMLElement | null>(null)

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleEl = ref<HTMLElement | null>(null)

	/**
	 * The default snap-point preset is mirrored from the composable so
	 * consumers can pass a partial array without losing the rest. We
	 * accept the prop verbatim when present.
	 */
	const DEFAULT_SNAP_POINTS: ReadonlyArray<TSheetSnapPoint> = [
		{ id: 'closed', height: 0 },
		{ id: 'peek',   height: '120px' },
		{ id: 'half',   height: '50vh' },
		{ id: 'full',   height: '90vh' }
	]

	const swipeEnabled = computed(() => props.swipeable && props.side === 'bottom')
	const showHandle = computed(() => swipeEnabled.value)

	const snapPointsRef = computed(() => props.snapPoints ?? DEFAULT_SNAP_POINTS)
	const defaultSnapRef = computed<TSheetSnapId>(() => props.defaultSnap ?? 'half')
	const disabledRef = computed(() => props.disabled || !swipeEnabled.value)
	const persistentRef = computed(() => !!props.persistent)

	// `useSheetSwipe` mounts pointer listeners regardless — we gate
	// activation via `disabled`. This avoids re-instantiating the
	// composable when the user toggles `swipeable` at runtime.
	const {
		currentSnap,
		dragOffset,
		isDragging,
		currentSnapHeight,
		snapTo
	} = useSheetSwipe({
		el: rootEl,
		handle: handleEl,
		snapPoints: snapPointsRef,
		defaultSnap: defaultSnapRef,
		disabled: disabledRef,
		persistent: persistentRef
	})

	// Sync v-model:open ↔ snap-point semantics:
	// - external `:open=false` → snapTo('closed')
	// - external `:open=true`  → snapTo(defaultSnap) when currently closed
	watch(() => props.open, (next) => {
		if (next === undefined || !swipeEnabled.value) return
		if (next === false && currentSnap.value !== 'closed') {
			snapTo('closed')
		} else if (next === true && currentSnap.value === 'closed') {
			snapTo(defaultSnapRef.value)
		}
	}, {immediate: true})

	watch(currentSnap, (next, prev) => {
		emit('update:snap', next)
		const wasClosed = prev === 'closed'
		const isClosed = next === 'closed'
		if (wasClosed !== isClosed) {
			emit('update:open', !isClosed)
		}
	})

	// ───────────────────────── classes & styles ─────────────────────────

	/*********************************************************
	 * swipeStyles
	 *
	 * @description
	 * Inline gesture styles applied only when the swipe is active. We
	 * intentionally keep the rest of the height/transform contract in
	 * the SCSS block — calc()-based defaults and CSS variables stay
	 * consumer-overridable, while the live values during a drag are
	 * driven from JS to track the pointer pixel-perfectly.
	 * @description
	 * Sheet's effective height = current snap height + live drag offset
	 * (capped to the largest snap so the user can't pull it off-screen at
	 * the top). `resolveHeightPx` is the SAME resolver `useSheetSwipe`
	 * uses internally (exported from `sheetSwipe.composable.ts`) — reused
	 * here rather than re-implementing a second height parser that could
	 * drift from it.
	 ********************************************************/
	const swipeStyles = computed(() => {
		if (!swipeEnabled.value) return {}
		const maxHeight = Math.max(...snapPointsRef.value.map((s) => resolveHeightPx(s.height)))
		const liveHeight = isDragging.value
			? Math.min(maxHeight, Math.max(0, currentSnapHeight.value + dragOffset.value))
			: currentSnapHeight.value
		return {
			'--origam-sheet---swipe-height': `${liveHeight}px`,
			'transition': isDragging.value ? 'none' : 'height 200ms ease'
		}
	})

	/*********************************************************
	 * sortedSnapPoints / handleHandleKeydown
	 *
	 * @description
	 * ⛔ issue C6 (a11y audit) — the drag handle rendered a real, focusable
	 * `<button>` with an accessible name ("Drag handle") but NO way to
	 * operate it from the keyboard: `useSheetSwipe` only wires
	 * `pointerdown` / `pointermove` / `pointerup` (see
	 * `sheetSwipe.composable.ts`), so the ENTIRE swipe-to-resize feature
	 * was a WCAG 2.1.1 (Keyboard) violation — a screen-reader / switch
	 * user tabs to a button that announces itself as operable and gets
	 * nothing from Enter or Space.
	 * @description
	 * This restores a keyboard-operable path through the same discrete
	 * snap points the gesture already commits to, without inventing any
	 * ARIA the native `<button>` doesn't already carry for free.
	 ********************************************************/
	const sortedSnapPoints = computed(() => {
		return [...snapPointsRef.value].sort((a, b) => resolveHeightPx(a.height) - resolveHeightPx(b.height))
	})

	const handleHandleKeydown = (event: KeyboardEvent) => {
		if (disabledRef.value) return

		const points = sortedSnapPoints.value
		const currentIndex = points.findIndex((p) => p.id === currentSnap.value)

		if (currentIndex === -1) return

		switch (event.key) {
			case KEYBOARD_VALUES.UP:
				event.preventDefault()
				snapTo(points[Math.min(currentIndex + 1, points.length - 1)].id)
				break
			case KEYBOARD_VALUES.DOWN:
				event.preventDefault()
				snapTo(points[Math.max(currentIndex - 1, 0)].id)
				break
			case KEYBOARD_VALUES.HOME:
				event.preventDefault()
				snapTo(points[0].id)
				break
			case KEYBOARD_VALUES.END:
				event.preventDefault()
				snapTo(points[points.length - 1].id)
				break
		}
	}

	const sheetStyles = computed(() => {
		return [
			dimensionStyles.value,
			locationStyles.value,
			roundedStyles.value,
			elevationStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			colorStyles.value,
			swipeStyles.value,
			props.style
		] as StyleValue
	})

	/*********************************************************
	 * Class & Style
	 ********************************************************/

	const sheetClasses = computed(() => {
		return [
			'origam-sheet',
			colorClasses.value,
			elevationClasses.value,
			positionClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			roundedClasses.value,
			hoverClasses.value,
			activeClasses.value,
			swipeEnabled.value && 'origam-sheet--swipeable',
			swipeEnabled.value && `origam-sheet--side-${props.side}`,
			swipeEnabled.value && `origam-sheet--snap-${currentSnap.value}`,
			isDragging.value && 'origam-sheet--dragging',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(sheetStyles, () => props.id)


	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-sheet---swipe-height`: written per instance while
	 * swiping.
	 ********************************************************/

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		filterProps,
		// Imperative gesture handles for advanced consumers (test hooks,
		// programmatic open/close from Dialog wrappers, …).
		snapTo,
		currentSnap,
		isDragging,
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
	.origam-sheet {
		@at-root :global(#{&}) {
			position: var(--origam-sheet---position);
			display: var(--origam-sheet---display);
			box-sizing: var(--origam-sheet---box-sizing);

			border-color: var(--origam-sheet---border-color);
			border-style: var(--origam-sheet---border-style);
			border-top-width: var(--origam-sheet---border-top-width, var(--origam-sheet---border-width, 0));
			border-right-width: var(--origam-sheet---border-right-width, var(--origam-sheet---border-width, 0));
			border-bottom-width: var(--origam-sheet---border-bottom-width, var(--origam-sheet---border-width, 0));
			border-left-width: var(--origam-sheet---border-left-width, var(--origam-sheet---border-width, 0));
			border-radius: var(--origam-sheet---border-radius);

			width: var(--origam-sheet---width);
			max-width: var(--origam-sheet---max-width);
			min-width: var(--origam-sheet---min-width);
			height: var(--origam-sheet---height);
			max-height: var(--origam-sheet---max-height);
			min-height: var(--origam-sheet---min-height);
		}

		// ⛔ #950 — zero-specificity defaults so the scale-driven utility
		// classes (`.origam--p-6` from `padding="6"`, `.origam--m-6` from
		// `margin="6"`) win the cascade. Without `:where()`, Vue's scoped
		// compiler appends `[data-v-hash]` here and pushes this rule to
		// (0,2,0), beating the utility's (0,1,0) — and the scale form of
		// both props goes silently inert. Only the DEFAULT is lowered:
		// every modifier / state rule keeps its (0,2,0) and still wins.
		:where(&) {
			padding-block-start: var(--origam-sheet---padding-block-start);
			padding-block-end: var(--origam-sheet---padding-block-end);
			padding-inline-start: var(--origam-sheet---padding-inline-start);
			padding-inline-end: var(--origam-sheet---padding-inline-end);

			margin-block-start: var(--origam-sheet---margin-block-start);
			margin-block-end: var(--origam-sheet---margin-block-end);
			margin-inline-start: var(--origam-sheet---margin-inline-start);
			margin-inline-end: var(--origam-sheet---margin-inline-end);
		}

		@at-root :global(#{&}) {
			background: var(--origam-sheet---background);
			backdrop-filter: var(--origam-sheet---backdrop-filter, none);
			-webkit-backdrop-filter: var(--origam-sheet---backdrop-filter, none);
			box-shadow: var(--origam-sheet---box-shadow);
			color: var(--origam-sheet---color);
		}

		&--border {
			--origam-sheet---border-top-width: var(--origam-sheet--border---border-top-width, var(--origam-border__width---thin, 1px));
			--origam-sheet---border-right-width: var(--origam-sheet--border---border-right-width, var(--origam-border__width---thin, 1px));
			--origam-sheet---border-bottom-width: var(--origam-sheet--border---border-bottom-width, var(--origam-border__width---thin, 1px));
			--origam-sheet---border-left-width: var(--origam-sheet--border---border-left-width, var(--origam-border__width---thin, 1px));
			box-shadow: var(--origam-sheet--border---box-shadow, var(--origam-sheet---box-shadow));
		}

		&--rounded {
			--origam-sheet---border-radius: var(--origam-sheet--rounded---border-radius, var(--origam-radius---2xl, 24px));
		}

		&--rounded-x-small {
			--origam-sheet---border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			--origam-sheet---border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			--origam-sheet---border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			--origam-sheet---border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			--origam-sheet---border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			--origam-sheet---border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-shaped {
			border-start-start-radius: var(--origam-sheet---border-radius-rounded, 16px);
			border-start-end-radius: 0;
			border-end-start-radius: 0;
			border-end-end-radius: var(--origam-sheet---border-radius-rounded, 16px);
		}

		&--rounded-shaped-invert {
			border-start-start-radius: 0;
			border-start-end-radius: var(--origam-sheet---border-radius-rounded, 16px);
			border-end-start-radius: var(--origam-sheet---border-radius-rounded, 16px);
			border-end-end-radius: 0;
		}

		&--absolute {
			--origam-sheet---position: absolute;
		}

		&--fixed {
			--origam-sheet---position: fixed;
		}

		&--relative {
			--origam-sheet---position: relative;
		}

		&--sticky {
			--origam-sheet---position: sticky;
		}

		&--swipeable {
			--origam-sheet---position: absolute;
			--origam-sheet---width: 100%;
			--origam-sheet---max-width: 100%;
			--origam-sheet---height: var(--origam-sheet---swipe-height, 0px);
			--origam-sheet---max-height: 100%;
			--origam-sheet---border-radius: var(--origam-sheet__swipeable---border-radius, var(--origam-radius---2xl, 24px));
			border-end-start-radius: 0;
			border-end-end-radius: 0;
			overflow: hidden;
		}

		&--side-bottom {
			left: 0;
			right: 0;
			bottom: 0;
		}

		&--dragging {
			transition: none !important;
		}

		&__handle {
			@at-root :global(#{&}) {
				appearance: none;
				margin: 0;
				padding-inline: 0;
				border: 0;
				background: none;
				color: inherit;
				font: inherit;
				display: flex;
				align-items: center;
				justify-content: center;
				width: 100%;
				padding-block: var(--origam-sheet__handle---margin-block, 8px);
				cursor: grab;
				touch-action: none;
				user-select: none;
			}
		}

		&--dragging &__handle {
			cursor: grabbing;
		}

		&__handle-pill {
			@at-root :global(#{&}) {
				display: block;
				width: var(--origam-sheet__handle---width, 32px);
				height: var(--origam-sheet__handle---height, 4px);
				background-color: var(--origam-sheet__handle---color, var(--origam-color__border---subtle));
				border-radius: var(--origam-sheet__handle---border-radius, var(--origam-radius---full, 9999px));
			}
		}
	}
</style>

