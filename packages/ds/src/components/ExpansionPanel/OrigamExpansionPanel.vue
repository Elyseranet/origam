<template>
	<component
			:is="tag"
			:id="id"
			v-contrast
			:class="expansionPanelClasses"
			:style="expansionPanelStyles"
	>
		<div
				:class="[...elevationClasses]"
				:style="elevationStyles"
				class="origam-expansion-panel__shadow"
		/>

		<template v-if="hasLoading">
			<slot name="loader">
				<div
						v-if="loaderConfig.kind !== 'skeleton'"
						class="origam-expansion-panel__loader"
				>
					<origam-progress
							:active="true"
							:indeterminate="loaderConfig.indeterminate"
							:model-value="loaderConfig.modelValue"
							:type="loaderConfig.kind === 'circular' ? PROGRESS_TYPE.CIRCULAR : PROGRESS_TYPE.LINEAR"
							:class="expansionPanelProgressClasses"
							:label="loadingText"
							thickness="4"
							v-bind="loaderConfig.overrides"
					/>
				</div>
			</slot>
		</template>

		<template v-if="hasHeader">
			<slot
					name="header"
					v-bind="expansionPanelHeaderProps"
			>
				<origam-expansion-panel-header
						key="header"
						ref="origamExpansionPanelHeaderRef"
						class="origam-expansion-panel__header"
						v-bind="expansionPanelHeaderProps"
				>
					<template
							v-if="slots.prepend"
							#prepend="prependSlotProps"
					>
						<slot
								name="prepend"
								v-bind="prependSlotProps"
						/>
					</template>

					<template
							v-if="slots.title"
							#title="titleSlotProps"
					>
						<slot
								name="title"
								v-bind="titleSlotProps"
						>
							{{ title }}
						</slot>
					</template>

					<template
							v-if="slots.append"
							#append="appendSlotProps"
					>
						<slot
								name="append"
								v-bind="appendSlotProps"
						/>
					</template>
				</origam-expansion-panel-header>
			</slot>
		</template>

		<template v-if="hasContent">
			<slot
					name="wrapper"
					v-bind="expansionPanelContentProps"
			>
				<origam-expansion-panel-content
						key="content"
						ref="origamExpansionPanelContentRef"
						class="origam-expansion-panel__content"
						v-bind="expansionPanelContentProps"
				>
					<template
							v-if="slots.default"
							#default
					>
						<slot name="default"/>
					</template>
				</origam-expansion-panel-content>
			</slot>
		</template>

		<slot
				v-else
				name="default"
		/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, provide, ref, StyleValue, toRef, useSlots } from 'vue'
	import OrigamExpansionPanelContent from './OrigamExpansionPanelContent.vue'
	import OrigamExpansionPanelHeader from './OrigamExpansionPanelHeader.vue'
	import OrigamProgress from '../Progress/OrigamProgress.vue'

	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useGroupItem } from '../../composables/Commons/groupItem.composable'
	import { useLoader } from '../../composables/Commons/loader.composable'
	import { filterPropsOf, useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { getUid } from '../../utils/Commons/getCurrentInstance.util'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { ORIGAM_EXPANSION_PANEL_KEY } from '../../consts/ExpansionPanel/expansion-panel.const'

	import { LOADER_KIND } from '../../enums/Commons/loader.enum'
	import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'

	import type { IExpansionPanelProps, IExpansionPanelEmits, IExpansionPanelSlots } from '../../interfaces/ExpansionPanel/expansion-panel.interface'


	import type { TOrigamExpansionPanelContent } from '../../types/ExpansionPanel/expansion-panel-content.type'
	import type { TOrigamExpansionPanelHeader } from '../../types/ExpansionPanel/expansion-panel-header.type'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props resolved through the parent OrigamExpansionPanels defaults
	 * provider, group registration, and composable setup.
	 ********************************************************/
	const props = withDefaults(defineProps<IExpansionPanelProps>(), {
		tag: 'div'
	})

	defineEmits<IExpansionPanelEmits>()

	defineSlots<IExpansionPanelSlots>()

	const {filterProps} = useProps<IExpansionPanelProps>(props)

	const origamExpansionPanelHeaderRef = ref<TOrigamExpansionPanelHeader>()
	const origamExpansionPanelContentRef = ref<TOrigamExpansionPanelContent>()

	const groupItem = useGroupItem(props, ORIGAM_EXPANSION_PANEL_KEY)
	const slots = useSlots()

	/*********************************************************
	 * Group
	 *
	 * @description
	 * Tracks selection state, position relative to selected siblings,
	 * and provides the group context to child header/content.
	 ********************************************************/
	const isDisabled = computed(() => {
		return groupItem?.disabled.value || props.disabled
	})

	const selectedIndices = computed(() => {
		return groupItem?.group.items.value.reduce<number[]>((arr, item, index) => {
			if (groupItem?.group.selected.value.includes(item.id)) {
				arr.push(index)
			}

			return arr
		}, [])
	})

	const isBeforeSelected = computed(() => {
		const index = groupItem?.group.items.value.findIndex((item) => {
			return item.id === groupItem?.id
		}) ?? -1

		return !groupItem?.isSelected.value && selectedIndices.value?.some((selectedIndex) => {
			return selectedIndex - index === 1
		})
	})
	const isAfterSelected = computed(() => {
		const index = groupItem?.group.items.value.findIndex((item) => {
			return item.id === groupItem?.id
		}) ?? -1

		return !groupItem?.isSelected.value && selectedIndices.value?.some((selectedIndex) => {
			return selectedIndex - index === -1
		})
	})

	/*********************************************************
	 * Header/content ARIA cross-reference
	 *
	 * @description
	 * `<OrigamExpansionPanelHeader>` / `<OrigamExpansionPanelContent>` don't
	 * self-register into a group — they both `inject` this SAME shared
	 * object. `headerId` / `contentId` are mutable slots each side writes
	 * its own resolved DOM id into, so the OTHER side can read the REAL
	 * id for `aria-controls` / `aria-labelledby` instead of guessing the
	 * generated-fallback naming scheme (#519, #520).
	 ********************************************************/
	const headerId = ref<string>()
	const contentId = ref<string>()

	if (groupItem !== null) {
		provide(ORIGAM_EXPANSION_PANEL_KEY, {...groupItem, headerId, contentId, uid: getUid()})
	}

	/*********************************************************
	 * Loader
	 *
	 * @description
	 * Controls the line/circular/skeleton loader at the panel top.
	 ********************************************************/
	const {loaderClasses, loaderConfig} = useLoader(props, LOADER_KIND.LINE)

	const hasLoading = computed(() => {
		return slots.loader || loaderConfig.value.isActive
	})

	/*********************************************************
	 * Slots
	 *
	 * @description
	 * Determines which structural sections to render.
	 ********************************************************/
	/*********************************************************
	 * hasContent (#420)
	 *
	 * @description
	 * `<OrigamExpansionPanels>` forwards its own `content` /
	 * `content.{index}` slot to this component's `#default` slot (see
	 * `OrigamExpansionPanels.vue`, the `<template v-if="slots[…] ||
	 * slots.content" #default>` block) — never to a slot literally named
	 * `content` on THIS component. No consumer of `<origam-expansion-panel>`
	 * anywhere in the DS passes a slot named `content`, so `slots.content`
	 * was always `false` and this computed only ever turned true via the
	 * `content` PROP. Without a slot or that prop, the template fell to the
	 * `v-else` branch (`<slot v-else name="default"/>`), which bypasses
	 * `<origam-expansion-panel-content>` entirely — no `v-show`, no `role=
	 * "region"`, no `aria-labelledby`, no lazy mount, no transition. A
	 * closed panel's body rendered anyway because it was never wrapped in
	 * the component that hides it at rest.
	 ********************************************************/
	const hasContent = computed(() => {
		return slots.default || !!props.content
	})
	const hasHeader = computed(() => {
		return slots.header || slots.title || slots.prepend || slots.append || !!props.title
	})

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const expansionPanelHeaderProps = computed(() => {
		return filterPropsOf(OrigamExpansionPanelHeader, props, ['class', 'id', 'style', 'tag'])
	})
	const expansionPanelContentProps = computed(() => {
		return filterPropsOf(OrigamExpansionPanelContent, props, ['class', 'id', 'style', 'tag'])
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composable-driven class and style composition.
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/
	const {densityClasses} = useDensity(props)

	const {isOn: isHover, config: hoverState} = useStateFlag(props, {state: 'hover'})
	const {isOn: isActive, config: activeState} = useStateFlag(props, {state: 'active'})
	const {
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles,
	} = useStateEffect(props, isHover, isActive, hoverState, activeState)
	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const {colorClasses, colorStyles} = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const expansionPanelStyles = computed(() => {
		return [
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const expansionPanelProgressClasses = computed(() => {
		return [
			'origam-expansion-panel__progress',
			`origam-expansion-panel__progress--${loaderConfig.value.kind === 'line' ? 'linear' : loaderConfig.value.kind}`
		]
	})
	const expansionPanelClasses = computed(() => {
		return [
			'origam-expansion-panel',
			{
				'origam-expansion-panel--active': groupItem?.isSelected.value,
				'origam-expansion-panel--before-active': isBeforeSelected.value,
				'origam-expansion-panel--after-active': isAfterSelected.value,
				'origam-expansion-panel--disabled': isDisabled.value
			},
			loaderClasses.value,
			colorClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			elevationClasses.value,
			roundedClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(expansionPanelStyles, () => props.id)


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
	.origam-expansion-panel {
		@at-root :global(#{&}) {
			flex: var(--origam-expansion-panel---flex, 1 0 100%);
			max-width: var(--origam-expansion-panel---max-width, 100%);
			position: var(--origam-expansion-panel---position, relative);
			transition-duration: var(--origam-expansion-panel---transition-duration, 0.3s);
			transition-property: var(--origam-expansion-panel---transition-property, margin-top, border-radius, border, max-width);
			transition-timing-function: var(--origam-expansion-panel---transition-timing-function, cubic-bezier(0.4, 0, 0.2, 1));
			border-radius: var(--origam-expansion-panel---border-radius, 4px);
		}

		&:not(:first-child) {
			&:after {
				border-top-style: solid;
				border-top-width: thin;
				border-top-color: var(--origam-expansion-panel---divider-color, var(--origam-color__border---subtle));
				opacity: var(--origam-expansion-panel---divider-opacity, 0.12);
				content: "";
				left: 0;
				position: absolute;
				right: 0;
				top: 0;
				transition: var(--origam-expansion-panel---transition-duration, 0.3s) opacity var(--origam-expansion-panel---transition-timing-function, cubic-bezier(0.4, 0, 0.2, 1));
			}
		}

		&--disabled {
			:deep(.origam-expansion-panel-header) {
				color: var(--origam-expansion-panel---disabled-color, var(--origam-color__text---disabled));
				pointer-events: var(--origam-expansion-panel---disabled-pointer-events, none);

				.origam-expansion-panel-header__overlay {
					opacity: var(--origam-expansion-panel---disabled-overlay-opacity, 0.4615384615);
				}
			}
		}

		&--active {
			&:not(:first-child),
			+ .origam-expansion-panel {
				margin-top: var(--origam-expansion-panel---active-margin-top, 16px);

				&:after {
					opacity: 0;
				}
			}

			:deep(.origam-expansion-panel-header) {
				border-bottom-left-radius: 0;
				border-bottom-right-radius: 0;

				&:not(.origam-expansion-panel-header--static) {
					min-height: var(--origam-expansion-panel__header---min-height-active, 64px);
				}
			}
		}

		&__shadow {
			@at-root :global(#{&}) {
				position: var(--origam-expansion-panel__shadow---position, absolute);
				top: var(--origam-expansion-panel__shadow---top, 0);
				left: var(--origam-expansion-panel__shadow---left, 0);
				width: var(--origam-expansion-panel__shadow---width, 100%);
				height: var(--origam-expansion-panel__shadow---height, 100%);
				box-shadow: var(--origam-expansion-panel__shadow---box-shadow, var(--origam-shadow---sm));
				border-radius: var(--origam-expansion-panel__shadow---border-radius, inherit);
				z-index: var(--origam-expansion-panel__shadow---z-index, -1);
			}
		}
	}
</style>

