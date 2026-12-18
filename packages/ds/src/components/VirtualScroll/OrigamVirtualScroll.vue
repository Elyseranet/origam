<template>
	<template v-if="renderless">
		<div
				ref="markerRef"
				:style="{ 'padding-top': convertToUnit(paddingTop) }"
				class="origam-virtual-scroll__spacer"
		/>

		<template
				v-for="(item, index) in computedItems"
				:key="index"
		>
			<origam-virtual-scroll-item
					:renderless="renderless"
					class="origam-virtual-scroll__item"
					@update:height="handleItemResize(index, $event)"
			>
				<template #renderless="{itemRef}">
					<slot
							:name="`item.renderless.${item.index}`"
							v-bind="{ item: item.raw, itemRef }"
					>
						<slot
								name="item.renderless"
								v-bind="{ item: item.raw, index: item.index, itemRef }"
						/>
					</slot>
				</template>
			</origam-virtual-scroll-item>
		</template>

		<div
				class="origam-virtual-scroll__spacer"
				:style="{ 'padding-bottom': convertToUnit(paddingBottom) }"
		/>
	</template>
	<template v-else>
		<div
				:id="id"
				ref="containerRef"
				:class="virtualScrollClasses"
				:style="virtualScrollStyles"
				v-bind="{ ...$attrs }"
				@scrollend="handleScrollend"
				@scroll-passive="handleScroll"
		>
			<div
					ref="markerRef"
					:style="{
              'padding-top': convertToUnit(paddingTop),
              'padding-bottom': convertToUnit(paddingBottom),
            }"
					class="origam-virtual-scroll__container"
			>
				<template
						v-for="(item, index) in computedItems"
						:key="index"
				>
					<origam-virtual-scroll-item
							:renderless="renderless"
							class="origam-virtual-scroll__item"
							@update:height="handleItemResize(index, $event)"
					>
						<template #default>
							<slot
									:name="`item.${item.index}`"
									v-bind="{ item: item.raw }"
							>
								<slot
										name="item"
										v-bind="{ item: item.raw, index: item.index }"
								/>
							</slot>
						</template>
					</origam-virtual-scroll-item>
				</template>
			</div>
		</div>
	</template>
</template>

<script
		lang="ts"
		setup
>
	import { computed, onMounted, onScopeDispose, Ref, StyleValue, toRef } from 'vue'
	import OrigamVirtualScrollItem from './OrigamVirtualScrollItem.vue'

	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useToggleScope } from '../../composables/Commons/toggleScope.composable'
	import { useVirtual } from '../../composables/Commons/virtual.composable'

	import type { IVirtualScrollEmits, IVirtualScrollProps, IVirtualScrollSlots } from '../../interfaces/VirtualScroll/virtual-scroll.interface'

	import { convertToUnit } from '../../utils/Commons/commons.util'
	import { getCurrentInstance } from '../../utils/Commons/getCurrentInstance.util'
	import { getScrollParent } from '../../utils/Commons/scroll.util'

	/*********************************************************
	 * inheritAttrs — #916 / #853
	 *
	 * @description
	 * The root `v-if` chain is MIXED: `v-if="renderless"` renders a FRAGMENT
	 * (spacer div + a `v-for` of items + spacer div, three top-level nodes),
	 * while `v-else` renders a single scroll container `<div>`. Vue cannot
	 * merge fallthrough attributes onto the fragment branch and logs
	 * "Extraneous non-props attributes", whose trace serialises every
	 * ancestor's props including Vue Router's `RouteProvider` vnode
	 * (~4.4 MB per occurrence, #853).
	 *
	 * ⛔ Measured on `develop` before this change, mounting with `class` /
	 * `data-cy` / `aria-label`:
	 *
	 *     renderless=false -> all three LAND on the container
	 *     renderless=true  -> all three land NOWHERE
	 *
	 * The flag alone would therefore silently strip them in the normal
	 * (non-renderless) mode — #492's defect. They are re-bound by hand with
	 * `v-bind="{ ...$attrs }"` on the container above. The renderless branch keeps
	 * forwarding nothing: by definition it owns no element of its own, the
	 * consumer supplies the markup through the `item.renderless` slots.
	 ********************************************************/
	defineOptions({ inheritAttrs: false })

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults and filterProps utility.
	 ********************************************************/
	const props = withDefaults(defineProps<IVirtualScrollProps>(), {
		items: () => []
	})

	defineEmits<IVirtualScrollEmits>()

	defineSlots<IVirtualScrollSlots>()

	const {filterProps} = useProps<IVirtualScrollProps>(props)

	/*********************************************************
	 * Virtual scroll engine
	 *
	 * @description
	 * Core useVirtual composable that manages the visible item
	 * window, padding spacers, and item resize callbacks.
	 * In renderless mode, scroll listeners attach to the
	 * nearest scrollable ancestor instead of an inner div.
	 ********************************************************/
	const vm = getCurrentInstance('OrigamVirtualScroll')

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {dimensionStyles} = useDimension(props)
	const {
		containerRef,
		markerRef,
		handleScroll,
		handleScrollend,
		handleItemResize,
		scrollToIndex,
		paddingTop,
		paddingBottom,
		computedItems
	} = useVirtual(props, toRef(props, 'items') as Ref<readonly any[]>)

	useToggleScope(() => props.renderless, () => {
		function handleListeners (add = false) {
			const method = add ? 'addEventListener' : 'removeEventListener'

			if (containerRef.value === document.documentElement) {
				document[method]('scroll', handleScroll, {passive: true})
				document[method]('scrollend', handleScrollend)
			} else {
				containerRef.value?.[method]('scroll', handleScroll, {passive: true})
				containerRef.value?.[method]('scrollend', handleScrollend)
			}
		}

		onMounted(() => {
			containerRef.value = getScrollParent(vm.vnode.el as HTMLElement, true)
			handleListeners(true)
		})

		onScopeDispose(handleListeners)
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root element classes and styles (non-renderless mode).
	 ********************************************************/
	const virtualScrollStyles = computed(() => {
		return [
			dimensionStyles.value,
			props.style
		] as StyleValue
	})
	const virtualScrollClasses = computed(() => {
		return [
			'origam-virtual-scroll',
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(virtualScrollStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
	 ********************************************************/
	defineExpose({
		scrollToIndex,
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
	.origam-virtual-scroll {
		@at-root :global(#{&}) {
			overflow-y: auto;
			scroll-padding: var(--origam-virtual-scroll---scroll-padding, 0px);
		}

		&__container {
			@at-root :global(#{&}) {
				position: relative;
			}
		}

		&__item {
			transition-duration: var(--origam-virtual-scroll---transition-duration, 100ms);
			transition-timing-function: var(--origam-virtual-scroll---transition-easing, cubic-bezier(0.4, 0, 0.2, 1));
		}

		&__spacer {
			@at-root :global(#{&}) {
				display: block;
			}
		}
	}
</style>
