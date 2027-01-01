<template>
	<component
			:is="tag"
			:id="id"
			ref="rootEl"
			:class="infiniteScrollClasses"
			:style="infiniteScrollStyles"
			:tabindex="hasFocusableDescendant ? undefined : 0"
	>
		<div class="origam-infinite-scroll__side" role="status" aria-live="polite" :style="typographyStyles">
			<template v-if="hasStartIntersect">
				<slot
						v-if="isStartError"
						name="error"
						v-bind="{side: INFINITE_SCROLL_SIDE.START, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.START), color }}"
				/>

				<slot
						v-if="isStartEmpty"
						name="empty"
						v-bind="{side: INFINITE_SCROLL_SIDE.START, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.START), color }}"
				>
					<span>{{ t(emptyText) }}</span>
				</slot>

				<template v-if="isManualMode">
					<template v-if="isLoading">
						<slot
								name="loading"
								v-bind="{side: INFINITE_SCROLL_SIDE.START, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.START), color }}"
						>
							<origam-progress
									:color="color"
									:type="PROGRESS_TYPE.CIRCULAR"
									indeterminate
							/>
						</slot>
					</template>

					<slot
							v-if="!isStartEmpty"
							name="loadMore"
							v-bind="{side: INFINITE_SCROLL_SIDE.START, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.START), color }}"
					>
						<origam-btn
								size="small"
								rounded="var(--origam-btn---border-radius, 12px)"
								:color="color"
								:text="t(loadMoreText)"
								@click="intersecting(INFINITE_SCROLL_SIDE.START)"
						/>
					</slot>
				</template>
			</template>
		</div>

		<template v-if="rootEl && hasStartIntersect && isIntersectMode">
			<origam-infinite-scroll-intersect
					:key="INFINITE_SCROLL_SIDE.START"
					:margin="margin"
					:root-ref="rootEl"
					:side="INFINITE_SCROLL_SIDE.START"
					@intersect="handleIntersect"
			/>
		</template>

		<slot name="default"/>

		<template v-if="rootEl && hasEndIntersect && isIntersectMode">
			<origam-infinite-scroll-intersect
					:key="INFINITE_SCROLL_SIDE.END"
					:margin="margin"
					:root-ref="rootEl"
					:side="INFINITE_SCROLL_SIDE.END"
					@intersect="handleIntersect"
			/>
		</template>

		<div class="origam-infinite-scroll__side" role="status" aria-live="polite" :style="typographyStyles">
			<template v-if="hasEndIntersect">
				<slot
						v-if="isEndError"
						name="error"
						v-bind="{side: INFINITE_SCROLL_SIDE.END, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.END), color }}"
				/>

				<slot
						v-if="isEndEmpty"
						name="empty"
						v-bind="{side: INFINITE_SCROLL_SIDE.END, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.END), color }}"
				>
					<span>{{ t(emptyText) }}</span>
				</slot>

				<template v-if="isManualMode">
					<template v-if="isLoading">
						<slot
								name="loading"
								v-bind="{side: INFINITE_SCROLL_SIDE.END, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.END), color }}"
						>
							<origam-progress
									:color="color"
									:type="PROGRESS_TYPE.CIRCULAR"
									indeterminate
							/>
						</slot>
					</template>

					<slot
							v-if="!isEndEmpty"
							name="loadMore"
							v-bind="{side: INFINITE_SCROLL_SIDE.END, props: { onClick: () => intersecting(INFINITE_SCROLL_SIDE.END), color }}"
					>
						<origam-btn
								size="small"
								rounded="var(--origam-btn---border-radius, 12px)"
								:color="color"
								:text="t(loadMoreText)"
								@click="intersecting(INFINITE_SCROLL_SIDE.END)"
						/>
					</slot>
				</template>
			</template>
		</div>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, StyleValue, toRef } from 'vue'
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamInfiniteScrollIntersect from './OrigamInfiniteScrollIntersect.vue'
	import OrigamProgress from '../Progress/OrigamProgress.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import { IN_BROWSER } from '../../consts/Commons/commons.const'

	import { DIRECTION } from '../../enums/Commons/direction.enum'
	import { INFINITE_SCROLL_MODE, INFINITE_SCROLL_SIDE, INFINITE_SCROLL_STATUS } from '../../enums/InfiniteScroll/infinite-scroll.enum'
	import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'

	import type { IInfiniteScrollProps, IInfiniteScrollEmits, IInfiniteScrollSlots } from '../../interfaces/InfiniteScroll/infinite-scroll.interface'


	import type { TInfiniteScrollSide, TInfiniteScrollStatus } from '../../types/InfiniteScroll/infinite-scroll.type'

	import { focusableChildren } from '../../utils/Commons/commons.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, and composable setup.
	 ********************************************************/
	const props = withDefaults(defineProps<IInfiniteScrollProps>(), {
		direction: DIRECTION.VERTICAL,
		side: INFINITE_SCROLL_SIDE.END,
		mode: INFINITE_SCROLL_MODE.INTERSECT,
		tag: 'div',
		loadMoreText: 'origam.infinite_scroll.load_more',
		emptyText: 'origam.infinite_scroll.empty'
	})

	const emits = defineEmits<IInfiniteScrollEmits>()

	defineSlots<IInfiniteScrollSlots>()

	const {filterProps} = useProps<IInfiniteScrollProps>(props)

	const {t} = useLocale()

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {dimensionStyles} = useDimension(props)
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	// BEM-child surface: .origam-infinite-scroll__side reads
	// --origam-infinite-scroll__loader---font-size. Bound directly on both
	// __side divs; only fontSize has a real visual effect (no font-weight /
	// font-family / line-height / letter-spacing rule in the SCSS).
	const {typographyStyles} = useTypography(props, 'infinite-scroll__loader')

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	const rootEl = ref<HTMLDivElement>()
	const isIntersecting = shallowRef(false)

	/*********************************************************
	 * hasFocusableDescendant — scrollable-region-focusable (a11y baseline)
	 *
	 * @description
	 * The root renders `overflow-y: auto` unconditionally, so as soon as
	 * the `default` slot's content is taller than the container it
	 * becomes a genuinely scrollable region. axe-core's
	 * `scrollable-region-focusable` rule requires such a region to be
	 * reachable by keyboard: either it carries its own `tabindex`, or it
	 * contains at least one focusable descendant already in the tab
	 * order.
	 *
	 * @description
	 * Most real consumers slot in interactive rows (links, buttons) —
	 * axe already passes there, and forcing `tabindex="0"` on the root
	 * regardless would add a redundant tab stop in front of content
	 * that is already reachable. The root is therefore only made
	 * focusable when the slotted content has NO focusable descendant at
	 * all (the exact shape of the `intersect`-mode default story: plain
	 * non-interactive rows) — the one case where the region would
	 * otherwise be unreachable by keyboard entirely.
	 *
	 * @description
	 * Recomputed on every DOM mutation inside the root — infinite
	 * scroll content changes constantly (rows are appended on
	 * `@load`), so a value captured only once at mount would go stale
	 * the moment the first page of results lands.
	 ********************************************************/
	const hasFocusableDescendant = shallowRef(false)
	let focusableObserver: MutationObserver | undefined

	const refreshHasFocusableDescendant = () => {
		if (!rootEl.value) return

		hasFocusableDescendant.value = focusableChildren(rootEl.value).length > 0
	}

	onMounted(() => {
		if (!IN_BROWSER || !rootEl.value) return

		refreshHasFocusableDescendant()

		focusableObserver = new MutationObserver(refreshHasFocusableDescendant)
		focusableObserver.observe(rootEl.value, {childList: true, subtree: true})
	})

	onBeforeUnmount(() => {
		focusableObserver?.disconnect()
	})

	const propertyDirection = computed(() => {
		return props.direction === DIRECTION.VERTICAL ? 'scrollTop' : 'scrollLeft'
	})
	const propertySize = computed(() => {
		return props.direction === DIRECTION.VERTICAL ? 'scrollHeight' : 'scrollWidth'
	})
	const propertyContainerSize = computed(() => {
		return props.direction === DIRECTION.VERTICAL ? 'clientHeight' : 'clientWidth'
	})

	const getScrollAmount = () => {
		if (!rootEl.value) return 0

		return rootEl.value[propertyDirection.value]
	}
	const setScrollAmount = (amount: number) => {
		if (!rootEl.value) return

		rootEl.value[propertyDirection.value] = amount
	}

	const getScrollSize = () => {
		if (!rootEl.value) return 0

		return rootEl.value[propertySize.value]
	}
	const getContainerSize = () => {
		if (!rootEl.value) return 0

		return rootEl.value[propertyContainerSize.value]
	}

	onMounted(() => {
		if (!rootEl.value) return

		if (props.side === INFINITE_SCROLL_SIDE.START) {
			setScrollAmount(getScrollSize())
		} else if (props.side === INFINITE_SCROLL_SIDE.BOTH) {
			setScrollAmount(getScrollSize() / 2 - getContainerSize() / 2)
		}
	})

	const currentSide = shallowRef<TInfiniteScrollSide>(INFINITE_SCROLL_SIDE.START)
	const startStatus = shallowRef<TInfiniteScrollStatus>(INFINITE_SCROLL_STATUS.OK)
	const endStatus = shallowRef<TInfiniteScrollStatus>(INFINITE_SCROLL_STATUS.OK)
	const status = computed({
		get () {
			return currentSide.value === INFINITE_SCROLL_SIDE.START ? startStatus.value : endStatus.value
		},
		set (status: TInfiniteScrollStatus) {
			if (currentSide.value === INFINITE_SCROLL_SIDE.START) {
				startStatus.value = status
			} else if (currentSide.value === INFINITE_SCROLL_SIDE.END) {
				endStatus.value = status
			}
		}
	})

	let previousScrollSize = 0

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleIntersect = ({side, isIntersecting: _isIntersecting}: {isIntersecting: boolean, side: TInfiniteScrollSide}) => {
		isIntersecting.value = _isIntersecting

		if (isIntersecting.value) {
			intersecting(side)
		}
	}

	/*********************************************************
	 * scheduleFrame — rAF bound to the component's lifetime (#719)
	 *
	 * @description
	 * `done()` re-arms the intersection three frames later, through two
	 * `nextTick`s. Nothing used to cancel that chain, so a component
	 * unmounted in between kept a continuation queued on a torn-down
	 * environment — the family measured in #706: under Vitest the frame
	 * lands AFTER jsdom is destroyed, `window` no longer exists, and the
	 * *scheduler* itself (`window.requestAnimationFrame` on the next
	 * rung) throws `ReferenceError: window is not defined`. That failure
	 * kills the whole run with zero red tests.
	 *
	 * @description
	 * One mechanism, both failure modes: `onBeforeUnmount` cancels the
	 * frame already armed AND flips `disposed`, which makes any LATER
	 * scheduling attempt a no-op — needed because the scheduling here is
	 * itself deferred behind two `nextTick`s, so at unmount time there is
	 * not always a handle to cancel yet.
	 *
	 * @description
	 * Every armed id is tracked, NOT just the latest: `done()` is called
	 * once per side, so two chains can be in flight at the same time and
	 * a single handle would lose one of them.
	 ********************************************************/
	const frames = new Set<number>()
	let disposed = false

	const scheduleFrame = (cb: () => void) => {
		if (disposed || !IN_BROWSER) return

		const id = window.requestAnimationFrame(() => {
			frames.delete(id)
			cb()
		})

		frames.add(id)
	}

	onBeforeUnmount(() => {
		disposed = true

		for (const id of frames) window.cancelAnimationFrame(id)

		frames.clear()
	})

	/*********************************************************
	 * scheduleFrames — la chaine de rAF, mise a plat
	 *
	 * @description
	 * Remplace mot pour mot l'imbrication
	 * `scheduleFrame(scheduleFrame(scheduleFrame(cb)))` que `done`
	 * portait en ligne : meme nombre de frames, meme ordre, meme
	 * court-circuit sur `disposed` (porte par `scheduleFrame`).
	 *
	 * @description
	 * `count <= 1 ? cb : …` et non `count <= 0` : a 1 il reste UNE
	 * frame a armer, celle qui execute `cb`. Avec `<= 0` la recursion
	 * armerait une frame de trop et decalerait la re-mesure d'un tick.
	 ********************************************************/
	const scheduleFrames = (count: number, cb: () => void) => {
		scheduleFrame(count <= 1 ? cb : () => scheduleFrames(count - 1, cb))
	}

	const rearmIntersect = () => {
		intersecting(currentSide.value)
	}

	/*********************************************************
	 * afterDoneTick — le corps du `nextTick` de `done`, extrait
	 *
	 * @description
	 * Extraction pure (Sonar #771 : plus de 4 niveaux de fonctions
	 * imbriquees a l'ancienne ligne 324). Aucune instruction deplacee,
	 * ajoutee ni retiree — seul le niveau d'imbrication change.
	 ********************************************************/
	const afterDoneTick = () => {
		if (disposed) return

		if (status.value === INFINITE_SCROLL_STATUS.EMPTY || status.value === INFINITE_SCROLL_STATUS.ERROR) return

		if (status.value === INFINITE_SCROLL_STATUS.OK && currentSide.value === INFINITE_SCROLL_SIDE.START) {
			setScrollAmount(getScrollSize() - previousScrollSize + getScrollAmount())
		}

		if (props.mode !== INFINITE_SCROLL_MODE.MANUAL) {
			/*********************************************************
			 * 3 frames — exactement la triple imbrication d'origine.
			 ********************************************************/
			nextTick(() => scheduleFrames(3, rearmIntersect))
		}
	}

	const done = (_status: TInfiniteScrollStatus) => {
		status.value = _status

		nextTick(afterDoneTick)
	}
	const intersecting = (side: TInfiniteScrollSide) => {
		if (props.mode !== 'manual' && !isIntersecting.value) return

		currentSide.value = side

		if (!rootEl.value || isLoading.value) return

		previousScrollSize = getScrollSize()
		status.value = INFINITE_SCROLL_STATUS.LOADING

		emits('load', {side: currentSide.value, done})
	}

	const hasStartIntersect = computed(() => {
		return props.side === INFINITE_SCROLL_SIDE.START || props.side === INFINITE_SCROLL_SIDE.BOTH
	})
	const hasEndIntersect = computed(() => {
		// Pre-fix: `props.side === END || INFINITE_SCROLL_SIDE.BOTH` —
		// the second operand was a string literal (truthy), so this
		// always returned true regardless of the `side` prop. The end
		// sentinel rendered even when `side="start"`, the start
		// sentinel rendered as expected, and side="both" worked by
		// accident.
		return props.side === INFINITE_SCROLL_SIDE.END || props.side === INFINITE_SCROLL_SIDE.BOTH
	})
	const isIntersectMode = computed(() => {
		return props.mode === INFINITE_SCROLL_MODE.INTERSECT
	})
	const isManualMode = computed(() => {
		return props.mode === INFINITE_SCROLL_MODE.MANUAL
	})
	const isLoading = computed(() => {
		return status.value === INFINITE_SCROLL_STATUS.LOADING
	})

	/*********************************************************
	 * Each side shows the answer of its own last load (#2104).
	 ********************************************************/
	const isStartError = computed(() => startStatus.value === INFINITE_SCROLL_STATUS.ERROR)
	const isStartEmpty = computed(() => startStatus.value === INFINITE_SCROLL_STATUS.EMPTY)
	const isEndError = computed(() => endStatus.value === INFINITE_SCROLL_STATUS.ERROR)
	const isEndEmpty = computed(() => endStatus.value === INFINITE_SCROLL_STATUS.EMPTY)

	/*********************************************************
	 * reset — the list was emptied or filtered: forget EMPTY / ERROR.
	 * In intersect mode the sentinel may already be in view, so it is
	 * re-armed by hand (no new intersection would fire).
	 ********************************************************/
	const reset = () => {
		startStatus.value = INFINITE_SCROLL_STATUS.OK
		endStatus.value = INFINITE_SCROLL_STATUS.OK

		if (isIntersectMode.value) nextTick(() => scheduleFrames(3, rearmIntersect))
	}

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composable-driven class and style composition.
	 ********************************************************/
	const infiniteScrollStyles = computed(() => {
		return [
			colorStyles.value,
			dimensionStyles.value,
			props.style
		] as StyleValue
	})
	const infiniteScrollClasses = computed(() => {
		return [
			'origam-infinite-scroll',
			`origam-infinite-scroll--${props.direction}`,
			{
				'origam-infinite-scroll--start': hasStartIntersect.value,
				'origam-infinite-scroll--end': hasEndIntersect.value
			},
			colorClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(infiniteScrollStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards filterProps to parent components.
	 ********************************************************/
	defineExpose({
		reset,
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
	.origam-infinite-scroll {
		@at-root :global(#{&}) {
			overflow-y: auto;
		}

		&__side {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				justify-content: center;
				flex-direction: column;
				gap: var(--origam-infinite-scroll__loader---gap, 12px);
				padding-block: var(--origam-infinite-scroll__empty---padding-block, var(--origam-infinite-scroll__loader---padding-block, 12px));
				padding-inline: var(--origam-infinite-scroll__loader---padding-inline, 0px);
				font-size: var(--origam-infinite-scroll__loader---font-size, 0.875rem);
				color: var(--origam-infinite-scroll__empty---color, var(--origam-color__text---secondary));
			}
		}
	}
</style>
