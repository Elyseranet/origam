<template>
	<component
			:is="tag"
			:id="styleId"
			v-contrast
			:aria-labelledby="id"
			:class="listGroupClasses"
			:role="groupRole"
			:style="listGroupStyles"
	>
		<origam-defaults-provider :defaults="slotDefaults">
			<slot name="default">
				<origam-list-group-activator class="origam-list-group__activator">
					<slot
							name="activator"
							v-bind="{ events: activatorEvents, props: activatorProps, isOpen, toggleIcon }"
					>
						<origam-list-item
								:active="isOpen"
								:append-avatar="appendAvatar"
								:append-aria-label="appendAriaLabel"
								:append-icon="appendActivatorIcon"
								:prepend-avatar="prependAvatar"
								:prepend-aria-label="prependAriaLabel"
								:prepend-icon="prependActivatorIcon"
								:title="title"
								:value="value"
								v-bind="activatorProps"
								v-on="activatorEvents"
						/>
					</slot>
				</origam-list-group-activator>

				<origam-transition
						:disabled="!isBooted"
						:transition="transition"
				>
					<div
							v-if="isOpen"
							:aria-labelledby="id"
							class="origam-list-group__items"
							role="group"
					>
						<slot name="items"/>
					</div>
				</origam-transition>
			</slot>
		</origam-defaults-provider>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { LIST_GROUP_CHEVRON_DOWN_ICON, LIST_GROUP_CHEVRON_UP_ICON } from '../../consts/List/list-group.const'
	import { computed, ref, StyleValue, toRef } from 'vue'
	import OrigamDefaultsProvider from '../DefaultsProvider/OrigamDefaultsProvider.vue'
	import OrigamExpandY from '../Transition/OrigamExpandY.vue'
	import OrigamListGroupActivator from './OrigamListGroupActivator.vue'
	import OrigamListItem from './OrigamListItem.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useList } from '../../composables/List/list.composable'
	import { useNestedItem } from '../../composables/Commons/nestedItem.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useSsrBoot } from '../../composables/Commons/ssrBoot.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { omitUndefined } from '../../utils/Commons/commons.util'

	import { LIST_ITEM_ROLE } from '../../enums/List/list-item.enum'

	import type { IListGroupProps, IListGroupEmits, IListGroupSlots } from '../../interfaces/List/list-group.interface'
	import type { IListActivatorProps } from '../../interfaces/List/list-group-activator.interface'


	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IListGroupProps>(), {
		tag: 'div',
		expandIcon: LIST_GROUP_CHEVRON_DOWN_ICON,
		collapseIcon: LIST_GROUP_CHEVRON_UP_ICON
	})

	const emits = defineEmits<IListGroupEmits>()

	defineSlots<IListGroupSlots>()


	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	const {
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, undefined, hoverState, undefined)
	const {filterProps} = useProps<IListGroupProps>(props)

	// Push visual-token props down to every descendant `<origam-list-item>` as
	// DEFAULTS — items that pass their own props still win.
	// Forward ONLY what the consumer actually passed — see #263. `color` /
	// `bgColor` are `TColor`, which includes `false`, so Vue coerces them to a
	// concrete `false` when unset and `omitUndefined` alone cannot see it.
	const wasPropPassed = usePassedProps(props)
	const slotDefaults = computed(() => ({
		'origam-list-item': omitUndefined({
			color: wasPropPassed('color') ? props.color : undefined,
			bgColor: wasPropPassed('bgColor') ? props.bgColor : undefined
		})
	}))

	// Phase 3 (Vague D) — class-first companion alongside inline styles.
	/*********************************************************
	 * Composables
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const {isOpen, open, id: _id} = useNestedItem(toRef(props, 'value'), true)
	const id = computed(() => `origam-list-group--id-${String(_id.value)}`)
	const list = useList()
	const {isBooted} = useSsrBoot()
	const transition = ref({component: OrigamExpandY})

	/*********************************************************
	 * groupRole (aria-required-children)
	 *
	 * @description
	 * The activator row deliberately carries NO role (see `OrigamListItem`'s
	 * `itemRole` — a group activator toggles expand/collapse, it is not one
	 * of the list's own rows). Closed by default, that left the ambient
	 * `<origam-list>` with ZERO `listitem`/`option` descendant — axe's
	 * `aria-required-children` flags a `list`/`listbox` with no owned row at
	 * all. The whole group (activator + its nested items) is, from the
	 * ambient list's point of view, ONE of its own rows — exactly the native
	 * `<li><button aria-expanded>…</button><ul>…</ul></li>` shape.
	 * @description
	 * The role must match what the AMBIENT list actually allows as an owned
	 * child: a plain `list` only owns `listitem` (`role="group"` is NOT a
	 * permitted child of `list` — verified against axe-core's aria-roles
	 * table), while a `listbox` owns `group` (never `listitem`, which would
	 * misreport a non-selectable row as an option-bearing item). No ambient
	 * list at all (a standalone `<OrigamListGroup>`) gets no role — a
	 * `listitem` outside any `list` would trade this violation for
	 * `aria-required-parent`.
	 ********************************************************/
	const groupRole = computed(() => {
		if (!list) return undefined
		return list.itemRole.value === LIST_ITEM_ROLE.LISTITEM ? LIST_ITEM_ROLE.LISTITEM : 'group'
	})

	const toggleIcon = computed(() => {
		if (isOpen.value) {
			return props.collapseIcon
		}

		return props.expandIcon
	})
	const activatorProps = computed(() => {
		return {
			class: 'origam-list-group__header',
			id: id.value,
			'onClick': handleClick
		} as IListActivatorProps
	})

	const activatorEvents = computed(() => ({}))

	const prependActivatorIcon = computed(() => {
		return props.prependIcon
	})
	const appendActivatorIcon = computed(() => {
		return props.appendIcon || toggleIcon.value
	})

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClick = (e: Event) => {
		emits('click:activator', {open: !isOpen.value, event: e})

		open(!isOpen.value, e)
	}

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const listGroupStyles = computed(() => {
		return [
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const listGroupClasses = computed(() => {
		return [
			'origam-list-group',
			{
				'origam-list-group--prepend': list && list.hasPrepend.value,
				'origam-list-group--append': list && list.hasAppend.value,
				'origam-list-group--fluid': props.fluid,
				'origam-list-group--open': isOpen.value
			},
			colorClasses.value,
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const {id: styleId, css, load, isLoaded, unload} = useStyle(listGroupStyles, () => props.id)


	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		isOpen,
		filterProps,
		css,
		id,
		load,
		unload,
		isLoaded,
		styleId
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-list-group {
		$this: &;

		&--fluid {
			--origam-list-group---list-indent-size: var(--origam-list-group--fluid---list-indent-size, 0px);

			&#{$this}--prepend {
				--origam-list-group---parent-padding: var(--origam-list---indent-padding, 0px);
			}
		}

		&--prepend {
			--origam-list-group---parent-padding: calc(var(--origam-list---indent-padding, 0px) + var(--origam-list-group---prepend-width, 16px));
		}

		&__items {
			@at-root :global(#{&}) {
				--origam-list---indent-padding: calc(var(--origam-list-group---parent-padding, 0px) + var(--origam-list-group---list-indent-size, 16px));
			}
		}

		&__header {
			.origam-list-item {
				$item: &;

				&--active {
					&:not(:focus-visible) {
						#{$item}__overlay {
							opacity: var(--origam-list-group__header--active---opacity, 0);
						}
					}

					&:hover {
						#{$item}__overlay {
							opacity: var(--origam-list-group__header--active--hover---opacity, var(--origam-list__group---header-active-hover-opacity, calc(0.04 * 1)));
						}
					}
				}
			}
		}
	}
</style>

