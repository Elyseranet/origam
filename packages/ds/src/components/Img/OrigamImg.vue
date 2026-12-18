<template>
	<origam-responsive
			:id="id"
			v-intersect.once="intersect"
			:aria-label="alt || undefined"
			:class="imgClasses"
			:role="alt ? 'img' : undefined"
			:style="imgStyles"
			v-bind="responsiveProps"
	>
		<template #additional>
			<origam-transition
					:appear="fadesIn"
					:transition="transition"
			>
				<img
						v-show="isPictureShown"
						ref="image"
						:alt="alt"
						:class="imgPictureClasses"
						:crossorigin="crossorigin"
						:draggable="draggable"
						:fetchpriority="fetchpriority"
						:loading="nativeLoading"
						:referrerpolicy="referrerpolicy"
						:sizes="sizes"
						:src="normalisedSrc.src"
						:srcset="normalisedSrc.srcset"
						:style="imgContentStyles"
						@error="handleError"
						@load="handleLoad"
				/>
			</origam-transition>
			<origam-transition :transition="transition">
				<img
						v-if="normalisedSrc.lazySrc && !isLoaded"
						:alt="alt"
						:class="imgPictureClasses"
						:crossorigin="crossorigin"
						:draggable="draggable"
						:referrerpolicy="referrerpolicy"
						:src="normalisedSrc.lazySrc"
						:style="imgContentStyles"
				/>
			</origam-transition>
			<origam-transition
					:transition="transition"
					appear
			>
				<component
						:is="tag"
						v-if="(isLoading || (isError && !slots.error)) && slots.placeholder"
						class="origam-img__placeholder"
				>
					<slot name="placeholder"/>
				</component>
			</origam-transition>
			<origam-transition
					:transition="transition"
					appear
			>
				<component
						:is="tag"
						v-if="isError && slots.error"
						class="origam-img__error"
				>
					<slot name="error"/>
				</component>
			</origam-transition>
			<component
					:is="tag"
					v-if="gradient"
					:style="imgGradientStyles"
					class="origam-img__gradient"
			/>
		</template>

		<template
				v-if="hasContent"
				#default
		>
			<slot name="default"/>
		</template>
	</origam-responsive>
</template>

<script
		lang="ts"
		setup
>
	import {
		computed,
		inject,
		nextTick,
		onBeforeMount,
		onBeforeUnmount,
		ref,
		shallowRef,
		ssrContextKey,
		StyleValue,
		toRef,
		useSlots,
		watch
	} from 'vue'
	import OrigamResponsive from '../Responsive/OrigamResponsive.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { IN_BROWSER, SUPPORTS_INTERSECTION } from '../../consts/Commons/commons.const'

	import vIntersect from '../../directives/Intersect/intersect.directive'

	import { IMG_STATE } from '../../enums/Img/img.enum'

	import type { IImgProps, ISrcObject, IImgEmits, IImgSlots } from '../../interfaces/Img/img.interface'


	import type { TImgState } from '../../types/Img/img.type'

	import { convertToUnit, pick } from '../../utils/Commons/commons.util'
	import { getCurrentInstance } from '../../utils/Commons/getCurrentInstance.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, composables, and image load lifecycle setup.
	 ********************************************************/
	const props = withDefaults(defineProps<IImgProps>(), {
		tag: 'div'
	})

	const emits = defineEmits<IImgEmits>()

	defineSlots<IImgSlots>()

	const {filterProps} = useProps<IImgProps>(props)

	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {roundedClasses, roundedStyles} = useRounded(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)
	const slots = useSlots()

	const vm = getCurrentInstance('OrigamImg')
	const currentSrc = shallowRef('') // Set from srcset
	const image = ref<HTMLImageElement>()

	/*********************************************************
	 * state — ADR-005, no eager read of `props.eager` (#653 family)
	 *
	 * @description
	 * The seed used to be `shallowRef(props.eager ? LOADING : IDLE)` —
	 * an eager read of `props.eager` in the body of `setup()`, taken
	 * BEFORE the theme-props-resolver's `beforeCreate` hook patches
	 * `instance.props`. Always seeding `IDLE` is behaviour-preserving:
	 * `init()` (called from `onBeforeMount`, which runs AFTER
	 * `beforeCreate`) unconditionally overwrites `state` to `LOADING`
	 * whenever the resolved `props.eager` is true — the only path
	 * where the seed's value would otherwise have mattered.
	 ********************************************************/
	const state = shallowRef<TImgState>(IMG_STATE.IDLE)
	const naturalWidth = shallowRef<number>()
	const naturalHeight = shallowRef<number>()

	const normalisedSrc = computed<ISrcObject>(() => {
		return props.src && typeof props.src === 'object'
				? {
					src: props.src.src,
					srcset: props.srcset || props.src.srcset,
					lazySrc: props.lazySrc || props.src.lazySrc,
					aspectRatio: Number(props.aspectRatio || props.src.aspectRatio || 0)
				} : {
					src: props.src,
					srcset: props.srcset,
					lazySrc: props.lazySrc,
					aspectRatio: Number(props.aspectRatio || 0)
				}
	})
	/*********************************************************
	 * hasExplicitRatio
	 *
	 * @description
	 * #1873 — raw presence, not `Number(...)`: '16/9' is NaN there but is a ratio.
	 * Without one the box keeps the image's natural size (`aspect-ratio: auto`
	 * in imgStyles + `--intrinsic`), instead of the viewport ratio OrigamResponsive derives.
	 ********************************************************/
	const hasExplicitRatio = computed(() => !!(props.aspectRatio || (typeof props.src === 'object' && props.src?.aspectRatio)))
	const aspectRatio = computed(() => {
		return normalisedSrc.value.aspectRatio || naturalWidth.value! / naturalHeight.value! || 0
	})

	/*********************************************************
	 * responsiveProps — computed instead of a setup-time pick() (#684)
	 *
	 * @description
	 * Was a plain `pick(props, [...])` call in the body of `setup()`,
	 * evaluated ONCE and frozen forever: `v-bind="responsiveProps"`
	 * (template) then diffused that stale snapshot for the component's
	 * whole lifetime — none of the 10 listed props (aspectRatio,
	 * contentClass, height, maxHeight, maxWidth, minHeight, minWidth,
	 * width, class, style) ever reacted to a post-mount change.
	 * @description
	 * Wrapped in `computed()` so every read happens at access time, the
	 * same fix shape as `intersect` below (ADR-005) — the initial render
	 * was already correct, which is what made this a C3 (works once,
	 * freezes at usage) rather than a C1.
	 ********************************************************/
	const responsiveProps = computed(() => pick(props, ['tag', 'aspectRatio', 'contentClass', 'height', 'maxHeight', 'maxWidth', 'minHeight', 'minWidth', 'width', 'class', 'style']))

	watch(() => props.src, () => {
		init(state.value !== IMG_STATE.IDLE)
	})
	watch(aspectRatio, (val, oldVal) => {
		if (!val && oldVal && image.value) {
			pollForSize(image.value)
		}
	})

	onBeforeMount(() => init())

	const init = (isIntersecting?: boolean) => {
		if (props.eager && isIntersecting) return
		if (SUPPORTS_INTERSECTION && !isIntersecting && !props.eager) return

		state.value = IMG_STATE.LOADING

		if (normalisedSrc.value.lazySrc) {
			const lazyImg = new Image()
			lazyImg.src = normalisedSrc.value.lazySrc
			pollForSize(lazyImg, null)
		}

		if (!normalisedSrc.value.src) return

		nextTick(() => {
			emits('loadstart', {src: image.value?.currentSrc || normalisedSrc.value.src || ''})

			setTimeout(() => {
				if (vm.isUnmounted) return

				if (image.value?.complete) {
					if (!image.value.naturalWidth) {
						onError()
					}

					if (state.value === IMG_STATE.ERROR) return

					if (!aspectRatio.value) pollForSize(image.value, null)
					if (state.value === IMG_STATE.LOADING) onLoad()
				} else {
					if (!aspectRatio.value) pollForSize(image.value!)
					getSrc()
				}
			})
		})
	}

	const onLoad = () => {
		if (vm.isUnmounted) return

		getSrc()
		pollForSize(image.value!)

		state.value = 'loaded'

		emits('load', {src: image.value?.currentSrc || normalisedSrc.value.src || ''})
	}

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleLoad = () => {
		onLoad()
	}

	const onError = () => {
		if (vm.isUnmounted) return

		state.value = 'error'

		emits('error', {src: image.value?.currentSrc || normalisedSrc.value.src || ''})
	}

	const handleError = () => {
		onError()
	}

	const getSrc = () => {
		const img = image.value

		if (img) currentSrc.value = img.currentSrc || img.src
	}

	let timer = -1

	/*********************************************************
	 * bootFrames — les deux rAF imbriques de `markBooted` (#779)
	 *
	 * @description
	 * Le `clearTimeout(timer)` ci-dessous couvre `pollForSize`, et lui
	 * seul. Les deux `requestAnimationFrame` de `markBooted` n'ont jamais
	 * capture leur handle : c'est exactement le site qu'une heuristique
	 * PAR FICHIER blanchit, puisque le fichier porte bien un
	 * `onBeforeUnmount` — pose pour autre chose.
	 *
	 * @description
	 * Les deux rungs sont suivis, pas seulement le dernier : le rung
	 * externe arme le rung interne, donc annuler un seul handle laisse
	 * l'autre en vol selon l'instant du demontage.
	 ********************************************************/
	const bootFrames = new Set<number>()

	onBeforeUnmount(() => {
		clearTimeout(timer)

		for (const id of bootFrames) cancelAnimationFrame(id)

		bootFrames.clear()
	})

	const pollForSize = (img: HTMLImageElement | undefined, timeout: number | null = 100) => {
		if (!img) return

		const poll = () => {
			clearTimeout(timer)
			if (vm.isUnmounted) return

			const {naturalHeight: imgHeight, naturalWidth: imgWidth} = img

			if (imgHeight || imgWidth) {
				naturalWidth.value = imgWidth
				naturalHeight.value = imgHeight
			} else if (!img.complete && state.value === IMG_STATE.LOADING && timeout != null) {
				timer = window.setTimeout(poll, timeout)
			} else if (img.currentSrc.endsWith('.svg') || img.currentSrc.startsWith('data:image/svg+xml')) {
				naturalWidth.value = 1
				naturalHeight.value = 1
			}
		}

		poll()
	}

	const isBooted = shallowRef(false)

	// When the consumer already passes an explicit `aspect-ratio` (e.g.
	// OrigamAvatar binds `aspectRatio: 1`), the computed starts truthy
	// on mount. Vue's default watch semantic (fire-on-change only)
	// missed the initial value → isBooted stayed false forever →
	// `origam-img--booting` class kept the image hidden behind its
	// placeholder.
	//
	// We can't simply pass `{ immediate: true }` because the watcher
	// body calls `stop()` — referenced via the same `const`, which
	// triggers a TDZ error when `immediate` fires the watcher before
	// the assignment completes. Wrap stop() in a guard instead.
	let stop: (() => void) | null = null
	const markBooted = (val: number | null | undefined) => {
		if (val) {
			// `requestAnimationFrame` is browser-only. When `aspectRatio` is
			// already truthy at setup (consumer passed an explicit
			// `aspect-ratio`, e.g. a fixed logo), this runs during SSR and
			// crashes Node with "requestAnimationFrame is not defined". Guard
			// it: on the server `isBooted` stays false (the `--booting` class
			// is rendered), which matches the client's initial hydration
			// render — the rAF then flips it post-hydration with no mismatch.
			if (IN_BROWSER) {
				// Doesn't work with nextTick, idk why
				const outer = requestAnimationFrame(() => {
					bootFrames.delete(outer)

					const inner = requestAnimationFrame(() => {
						bootFrames.delete(inner)
						isBooted.value = true
					})

					bootFrames.add(inner)
				})

				bootFrames.add(outer)
			}
			stop?.()
		}
	}
	stop = watch(aspectRatio, markBooted)
	// Cover the case where aspectRatio is ALREADY truthy on mount.
	markBooted(aspectRatio.value)

	/*********************************************************
	 * intersect — ADR-005, computed instead of a setup-time ref
	 *
	 * @description
	 * A plain `ref([{ handler, options: props.options }, ...])` reads
	 * `props.options` once, eagerly, in the body of `setup()` — a
	 * theme naming `options` on `origam-img` never reached the
	 * directive. `computed` defers the read to access time (render),
	 * comfortably after the theme-props-resolver's `beforeCreate`.
	 *
	 * @description
	 * #1192 — the directive's binding VALUE is `{ handler, options }` and
	 * `once` is a MODIFIER (`v-intersect.once`). This used to bind the
	 * `withDirectives` tuple `[{ handler, options }, null, ['once']]` as the
	 * value: the directive read `.handler` / `.options` off an array, got
	 * `undefined`, and `init` was never called by an intersection. A visible
	 * image only worked through the native `load` event; a `display:none`
	 * (client-mounted, fading in) one never started.
	 ********************************************************/
	const intersect = computed(() => ({
		handler: init,
		options: props.options
	}))

	/*********************************************************
	 * nativeLoading — native `loading` attribute (CSS/HTML-first)
	 *
	 * @description
	 * Complements the custom `IntersectionObserver`-driven state
	 * machine (which also feeds the placeholder/error slots and the
	 * `load`/`error` emits) with the browser's own lazy-loading
	 * primitive. Read lazily via a computed, so a theme-provided
	 * `eager` reaches it (ADR-005).
	 *
	 * @description
	 * #1192 — `lazy` only while `IDLE`. A client-mounted image is
	 * `display:none` (`v-show`) until its `load`; Chromium never loads a
	 * `loading="lazy"` image that has no box, so that image waited for a
	 * load that nothing would start. Once the IntersectionObserver has
	 * fired (`state` left `IDLE`) the component has itself decided the
	 * image is due, so the native attribute must not veto it. A hydrated
	 * image is unaffected: it starts `IDLE` (`lazy`, as served) and is
	 * visible, so native lazy keeps gating it.
	 ********************************************************/
	const nativeLoading = computed(() => (props.eager || state.value !== IMG_STATE.IDLE ? 'eager' : 'lazy'))

	/*********************************************************
	 * State
	 *
	 * @description
	 * Computed booleans derived from the image load state machine.
	 ********************************************************/
	const isLoaded = computed(() => {
		return state.value === IMG_STATE.LOADED
	})
	const isLoading = computed(() => {
		return state.value === IMG_STATE.LOADING
	})
	const isError = computed(() => {
		return state.value === IMG_STATE.ERROR
	})

	/*********************************************************
	 * fadesIn — client-mounted vs server-rendered (#1182)
	 *
	 * @description
	 * An image hydrated from server HTML must paint at once and never
	 * flash: it is shown unless it errored, and its transition does not
	 * `appear` (an `appear` transition applies its enter-from classes
	 * during hydration). An image mounted on the client (SPA navigation,
	 * dynamic list, `v-if` after hydration) keeps the former behaviour:
	 * hidden until the native `load`, then faded in by `transition`.
	 *
	 * @description
	 * During hydration Vue sets `vnode.el` to the existing server node
	 * BEFORE `setup()` runs; on a fresh client mount it is still null. On
	 * the server `IN_BROWSER` is false, so the `<img>` is always served
	 * visible. Read once, at setup, on purpose: it describes how this
	 * instance came to exist, and never changes.
	 *
	 * @description
	 * #1995 — `ssrContextKey` is provided by renderToString only: a server
	 * pass that sees a `window` (jsdom, edge shims) must not fade either.
	 ********************************************************/
	const fadesIn = IN_BROWSER && !vm.vnode.el && !inject(ssrContextKey, null)
	const isPictureShown = computed(() => {
		return fadesIn ? isLoaded.value : !isError.value
	})
	const hasContent = computed(() => {
		return slots.default
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composable-driven class and style composition.
	 ********************************************************/
	const imgStyles = computed(() => {
		return [
			{'width': convertToUnit(props.width === 'auto' ? naturalWidth.value : props.width)},
			hasExplicitRatio.value ? undefined : {'aspect-ratio': 'auto'},
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const imgClasses = computed(() => {
		return [
			'origam-img',
			{'origam-img--booting': !isBooted.value},
			{'origam-img--intrinsic': !hasExplicitRatio.value && !props.height},
			colorClasses.value,
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const imgPictureClasses = computed(() => {
		return [
			'origam-img__picture',
			{
				'origam-img__picture--cover': props.cover,
				'origam-img__picture--contain': !props.cover,
				'origam-img__picture--preload': normalisedSrc.value.lazySrc && !isLoaded.value
			}
		]
	})
	const imgContentStyles = computed(() => {
		return [
			{objectPosition: props.position}
		]
	})
	const imgGradientStyles = computed(() => {
		return [
			`backgroundImage: linear-gradient(${props.gradient})`
		]
	})
	const {id, css, load, isLoaded: styleIsLoaded, unload} = useStyle(imgStyles, () => props.id)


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
		isLoaded,
		styleIsLoaded
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-img {
		$this: &;

		@at-root :global(#{&}) {
			z-index: var(--origam-img---z-index);
		}

		&--rounded {
			border-radius: var(--origam-radius---2xl, 24px);
		}

		&--rounded-x-small {
			border-radius: var(--origam-radius---xs, 2px);
		}

		&--rounded-small {
			border-radius: var(--origam-radius---sm, 4px);
		}

		&--rounded-default {
			border-radius: var(--origam-radius---md, 8px);
		}

		&--rounded-medium {
			border-radius: var(--origam-radius---lg, 12px);
		}

		&--rounded-large {
			border-radius: var(--origam-radius---xl, 16px);
		}

		&--rounded-x-large {
			border-radius: var(--origam-radius---2xl, 24px);
		}

		// #1861 / #1873 — no ratio and no height given (#1891: an explicit height wins, cover fills it): the box is sized by the image itself, before,
		// without and after JS, so the picture stays in flow instead of an absolute 0px hole.
		&--intrinsic &__picture {
			position: static;
			width: 100%;
			height: auto;
		}

		&__picture {
			@at-root :global(#{&}) {
				z-index: var(--origam-img__picture---z-index);
				position: var(--origam-img__picture---position);
				top: var(--origam-img__picture---top);
				left: var(--origam-img__picture---left);
				width: var(--origam-img__picture---width);
				height: var(--origam-img__picture---height);
			}

			&--preload {
				filter: var(--origam-img__picture--preload---filter);
			}

			&--contain {
				object-fit: var(--origam-img__picture--contain---object-fit);
			}

			&--cover {
				object-fit: var(--origam-img__picture--cover---object-fit);
			}
		}

		&__gradient {
			z-index: var(--origam-img__gradient---z-index);
			position: var(--origam-img__gradient---position);
			top: var(--origam-img__gradient---top);
			left: var(--origam-img__gradient---left);
			width: var(--origam-img__gradient---width);
			height: var(--origam-img__gradient---height);
			background-repeat: var(--origam-img__gradient---background-repeat);
		}

		&__placeholder {
			z-index: var(--origam-img__placeholder---z-index);
			position: var(--origam-img__placeholder---position);
			top: var(--origam-img__placeholder---top);
			left: var(--origam-img__placeholder---left);
			width: var(--origam-img__placeholder---width);
			height: var(--origam-img__placeholder---height);
		}

		&__error {
			z-index: var(--origam-img__error---z-index);
			position: var(--origam-img__error---position);
			top: var(--origam-img__error---top);
			left: var(--origam-img__error---left);
			width: var(--origam-img__error---width);
			height: var(--origam-img__error---height);
		}
	}
</style>

<style>
	:root {
		--origam-img---z-index: 0;

		--origam-img--rounded---border-radius: 4px;

		--origam-img__content---z-index: -1;
		--origam-img__content---position: absolute;
		--origam-img__content---top: 0;
		--origam-img__content---left: 0;
		--origam-img__content---width: 100%;
		--origam-img__content---height: 100%;

		--origam-img__picture---z-index: -1;
		--origam-img__picture---position: absolute;
		--origam-img__picture---top: 0;
		--origam-img__picture---left: 0;
		--origam-img__picture---width: 100%;
		--origam-img__picture---height: 100%;

		--origam-img__picture--preload---filter: blur(4px);

		--origam-img__picture--contain---object-fit: contain;

		--origam-img__picture--cover---object-fit: cover;

		--origam-img__gradient---z-index: -1;
		--origam-img__gradient---position: absolute;
		--origam-img__gradient---top: 0;
		--origam-img__gradient---left: 0;
		--origam-img__gradient---width: 100%;
		--origam-img__gradient---height: 100%;
		--origam-img__gradient---background-repeat: no-repeat;

		--origam-img__placeholder---z-index: -1;
		--origam-img__placeholder---position: absolute;
		--origam-img__placeholder---top: 0;
		--origam-img__placeholder---left: 0;
		--origam-img__placeholder---width: 100%;
		--origam-img__placeholder---height: 100%;

		--origam-img__error---z-index: -1;
		--origam-img__error---position: absolute;
		--origam-img__error---top: 0;
		--origam-img__error---left: 0;
		--origam-img__error---width: 100%;
		--origam-img__error---height: 100%;
	}
</style>
