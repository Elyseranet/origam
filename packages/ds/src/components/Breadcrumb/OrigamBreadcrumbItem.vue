<template>
	<component
			:is="link.tag.value"
			:id="id"
			v-contrast
			:aria-current="isActive ? 'page' : undefined"
			:class="breadcrumbItemClasses"
			:href="link.href.value"
			:style="breadcrumbItemStyles"
			@click="link.navigate"
			@mouseenter="handleMouseenter"
			@mouseleave="handleMouseleave"
	>
		<template v-if="hasPrepend">
      <span
		      key="prepend"
		      class="origam-breadcrumb-item__prepend"
		      v-bind="prependCommandAttrs"
		      @click="handleClickPrepend"
		      @keydown="handleKeydownPrepend"
      >
        <slot name="prepend">
          <origam-avatar
		          v-if="prependAvatar"
		          key="prepend-avatar"
		          :density="density"
		          :image="prependAvatar"
          />
          <origam-icon
		          v-if="prependIcon"
		          key="prepend-icon"
		          :density="density"
		          :icon="prependIcon"
          />
        </slot>
      </span>
		</template>

		<slot name="default">
			<span>{{ title }}</span>
		</slot>

		<template v-if="hasAppend">
      <span
		      key="append"
		      class="origam-breadcrumb-item__append"
		      v-bind="appendCommandAttrs"
		      @click="handleClickAppend"
		      @keydown="handleKeydownAppend"
      >
       <slot name="append">
         <origam-avatar
		         v-if="appendAvatar"
		         key="append-avatar"
		         :density="density"
		         :image="appendAvatar"
         />
         <origam-icon
		         v-if="appendIcon"
		         key="append-icon"
		         :density="density"
		         :icon="appendIcon"
         />
       </slot>
      </span>
		</template>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import OrigamAvatar from '../Avatar/OrigamAvatar.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { useAccessibleCommand } from '../../composables/Commons/accessibleCommand.composable'
	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useDensity } from '../../composables/Commons/density.composable'
	import { useLink } from '../../composables/Commons/link.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import { DENSITY } from '../../enums/Commons/density.enum'

	import type { IBreadcrumbItemProps, IBreadcrumbItemEmits, IBreadcrumbItemSlots } from '../../interfaces/Breadcrumb/breadcrumb-item.interface'


	import { computed, ComputedRef, StyleValue, toRef, useAttrs } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props resolved against the closest OrigamBreadcrumb
	 * defaults provider.
	 ********************************************************/
	const props = withDefaults(defineProps<IBreadcrumbItemProps>(), {tag: 'span', active: undefined, density: DENSITY.DEFAULT})

	defineEmits<IBreadcrumbItemEmits>()

	defineSlots<IBreadcrumbItemSlots>()

	const {filterProps} = useProps<IBreadcrumbItemProps>(props)

	const attrs = useAttrs()

	const link = useLink(props, attrs)

	/*********************************************************
	 * Effect
	 *
	 * @description
	 * Hover, active state and color resolution.
	 ********************************************************/
	const {isOn: isHover, config: hoverState, set: handleMouseenter, unset: handleMouseleave} = useStateFlag(props, {state: 'hover'})
	const {isOn: active, config: activeState, classes: activeClasses} = useStateFlag(props, {state: 'active'})

	const isActive = computed(() => {
		return active.value || (props.active === false ? false : link.isActive?.value)
	})

	// Phase 3 (Vague D) — class-first companion alongside inline styles.

	/*********************************************************
	 * Color
	 ********************************************************/

	const { colorClasses, colorStyles, borderClasses, borderStyles, roundedClasses, roundedStyles, paddingClasses, paddingStyles, marginClasses, marginStyles } = useStateEffect(props, isHover, isActive as unknown as ComputedRef<boolean>, hoverState, activeState, computed(() => !!props.disabled))

	/*********************************************************
	 * Adjacent (prepend / append)
	 *
	 * @description
	 * Resolves prepend/append icons and click handlers.
	 ********************************************************/

	/*********************************************************
	 * Icon
	 ********************************************************/

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {
		hasAppend,
		hasPrepend,
		onClickPrepend: handleClickPrepend,
		onClickAppend: handleClickAppend,
		onKeydownPrepend: handleKeydownPrepend,
		onKeydownAppend: handleKeydownAppend,
		isPrependClickable,
		isAppendClickable
	} = useAdjacent(props, toRef(props, 'prependIcon'), toRef(props, 'appendIcon'))

	/*********************************************************
	 * isPrependZoneFocusable / isAppendZoneFocusable
	 *
	 * @description
	 * issue #443 — a <button>/<a> content model forbids ANY descendant with
	 * a `tabindex` attribute specified (WHATWG: "no descendant with the
	 * tabindex attribute specified"). The root renders as `<a>` whenever
	 * `link.isLink` is true (useLink: `tag = isLink ? 'a' : props.tag`),
	 * so the zone can only become its own tab stop when the root is NOT
	 * a link — otherwise the fix would ship invalid, non-conformant markup
	 * (and most browsers won't let the nested tabindex receive focus via
	 * Tab anyway). Same reasoning applies to OrigamChip/OrigamListItem
	 * (also useLink-based) and is why OrigamBtn/OrigamExpansionPanelHeader
	 * (root ALWAYS a real <button>) are deliberately left untouched by
	 * this ticket — see the audit note in the PR description.
	 ********************************************************/
	const isPrependZoneFocusable = computed(() => isPrependClickable.value && !link.isLink?.value)
	const isAppendZoneFocusable = computed(() => isAppendClickable.value && !link.isLink?.value)

	/*********************************************************
	 * prependCommandAttrs / appendCommandAttrs — #747
	 *
	 * @description
	 * Built locally rather than taken from `useAdjacent`, because the gate
	 * is `isXxxZoneFocusable` (link-aware) and not raw clickability. The
	 * hook's own pair is never read here, so its lazy warning never fires
	 * twice for the same zone.
	 ********************************************************/
	const prependCommandAttrs = useAccessibleCommand({
		component: 'OrigamBreadcrumbItem',
		zone: 'prepend',
		prop: 'prependAriaLabel',
		active: isPrependZoneFocusable,
		label: () => props.prependAriaLabel
	})
	const appendCommandAttrs = useAccessibleCommand({
		component: 'OrigamBreadcrumbItem',
		zone: 'append',
		prop: 'appendAriaLabel',
		active: isAppendZoneFocusable,
		label: () => props.appendAriaLabel
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes all spacing, color and variant classes/styles.
	 ********************************************************/
	const {densityClasses} = useDensity(props)
	const breadcrumbItemStyles = computed(() => {
		return [
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const breadcrumbItemClasses = computed(() => {
		return [
			'origam-breadcrumb-item',
			{
				'origam-breadcrumb-item--link': !!link.href.value,
				'origam-breadcrumb-item--disabled': props.disabled
			},
			activeClasses.value,
			colorClasses.value,
			densityClasses.value,
			roundedClasses.value,
			borderClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})

	const {id, css, load, isLoaded, unload} = useStyle(breadcrumbItemStyles, () => props.id)

	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface: filterProps, style utilities.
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
	.origam-breadcrumb-item {
		@at-root :global(#{&}) {
			--origam-breadcrumb-item---border-top-width: 0px;
			--origam-breadcrumb-item---border-left-width: 0px;
			--origam-breadcrumb-item---border-bottom-width: 0px;
			--origam-breadcrumb-item---border-right-width: 0px;
			--origam-breadcrumb-item---border-width: var(--origam-breadcrumb-item---border-top-width) var(--origam-breadcrumb-item---border-left-width) var(--origam-breadcrumb-item---border-bottom-width) var(--origam-breadcrumb-item---border-right-width);
			--origam-breadcrumb-item---density: 0px;
			--origam-breadcrumb-item---margin-inline-start: 0px;
			--origam-breadcrumb-item---margin-inline-end: 0px;
			--origam-breadcrumb-item---margin-block-start: 0px;
			--origam-breadcrumb-item---margin-block-end: 0px;
			--origam-breadcrumb-item---padding-block-start: 8px;
			--origam-breadcrumb-item---padding-block-end: 8px;
			--origam-breadcrumb-item---padding-inline-start: 8px;
			--origam-breadcrumb-item---padding-inline-end: 8px;
			--origam-breadcrumb-item---transition:
				transform var(--origam-breadcrumb-item---transition-duration-transform) var(--origam-breadcrumb-item---transition-timing-function),
				color var(--origam-breadcrumb-item---transition-duration-color) var(--origam-breadcrumb-item---transition-timing-function);

			align-items: center;
			display: inline-flex;
			vertical-align: middle;

			text-decoration: var(--origam-breadcrumb-item---text-decoration);

			transition: var(--origam-breadcrumb-item---transition);

			background: var(--origam-breadcrumb-item---background);
			box-shadow: var(--origam-breadcrumb-item---box-shadow);
			color: var(--origam-breadcrumb-item---color);
			opacity: var(--origam-breadcrumb-item---opacity);

			border-color: var(--origam-breadcrumb-item---border-color);
			border-style: var(--origam-breadcrumb-item---border-style);
			border-width: var(--origam-breadcrumb-item---border-width);
			border-radius: var(--origam-breadcrumb-item---border-radius);
		}

		// ⛔ #950 — zero-specificity defaults. `:where(&)` compiles to
		// `:where(.origam-breadcrumb-item[data-v-hash])` = (0,0,0), so the
		// scale-driven utility classes (`.origam--p-6`, `.origam--m-6`)
		// win the cascade. Without it the scoped compiler pushes this rule
		// to (0,2,0), beats the utility's (0,1,0), and the scale form of
		// both props goes silently inert. Only the DEFAULT is lowered —
		// `&--disabled`, `&--active` and the rest keep their (0,2,0).
		:where(&) {
			padding-block-start: calc(var(--origam-breadcrumb-item---padding-block-start) - var(--origam-breadcrumb-item---density));
			padding-block-end: calc(var(--origam-breadcrumb-item---padding-block-end) - var(--origam-breadcrumb-item---density));
			padding-inline-start: calc(var(--origam-breadcrumb-item---padding-inline-start) - var(--origam-breadcrumb-item---density));
			padding-inline-end: calc(var(--origam-breadcrumb-item---padding-inline-end) - var(--origam-breadcrumb-item---density));

			margin-block-start: var(--origam-breadcrumb-item---margin-block-start);
			margin-block-end: var(--origam-breadcrumb-item---margin-block-end);
			margin-inline-start: var(--origam-breadcrumb-item---margin-inline-start);
			margin-inline-end: var(--origam-breadcrumb-item---margin-inline-end);
		}

		&--disabled {
			--origam-breadcrumb-item---opacity: var(--origam-breadcrumb-item---opacity-disabled, 0.5);
			pointer-events: none;
		}

		&[aria-current='page'] {
			--origam-breadcrumb-item---opacity: var(--origam-opacity---100);
		}

		&--density-comfortable {
			--origam-breadcrumb-item---density: -8px;
		}

		&--density-default {
			--origam-breadcrumb-item---density: 0px;
		}

		&--density-compact {
			--origam-breadcrumb-item---density: 8px;
		}

		&__prepend,
		&__append {
			align-items: center;
			display: inline-flex;
		}
	}
</style>
