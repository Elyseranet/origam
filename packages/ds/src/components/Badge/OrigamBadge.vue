<template>
	<component
			:is="tag"
			:class="badgeClasses"
			:style="badgeStyles"
			v-bind="restAttrs"
			@mouseenter="handleMouseenter"
			@mouseleave="handleMouseleave"
	>
		<div class="origam-badge__wrapper">
			<slot name="default"/>

			<origam-transition :transition="transition">
				<span
						v-show="modelValue"
						:id="id"
						v-contrast
						:aria-label="badgeAriaLabel"
						:class="badgeContentClasses"
						:style="typographyStyles"
						aria-atomic="true"
						aria-live="polite"
						role="status"
						v-bind="badgeAttrs"
				>
					<template v-if="!dot">
						<slot name="badge">
							<template v-if="hasPrepend">
								<span
										key="prepend"
										class="origam-badge__prepend"
										v-bind="prependCommandAttrs"
										@click="handleClickPrepend"
										@keydown="handleKeydownPrepend"
								>
									<slot name="prepend">
										<origam-avatar
												v-if="prependAvatar"
												key="prepend-avatar"
												:image="prependAvatar"
										/>
										<origam-icon
												v-if="prependIcon"
												key="prepend-icon"
												:icon="prependIcon"
										/>
									</slot>
								</span>
							</template>

							<template v-if="hasIcon">
								<origam-icon
										key="content-icon"
										:icon="icon"
								/>
							</template>
							<template v-else-if="content !== undefined && content !== null && content !== ''">
								<span class="origam-badge__content">{{ content }}</span>
							</template>

							<template v-if="hasAppend">
								<span
										key="append"
										class="origam-badge__append"
										v-bind="appendCommandAttrs"
										@click="handleClickAppend"
										@keydown="handleKeydownAppend"
								>
									<slot name="append">
										<origam-avatar
												v-if="appendAvatar"
												key="append-avatar"
												:image="appendAvatar"
										/>
										<origam-icon
												v-if="appendIcon"
												key="append-icon"
												:icon="appendIcon"
										/>
									</slot>
								</span>
							</template>
						</slot>
					</template>
				</span>
			</origam-transition>
		</div>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import OrigamAvatar from '../Avatar/OrigamAvatar.vue'
	import OrigamFade from '../Transition/OrigamFade.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamTransition from '../Transition/OrigamTransition.vue'

	import { useAdjacent } from '../../composables/Commons/adjacent.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useLocation } from '../../composables/Commons/location.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useStatus } from '../../composables/Commons/status.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import type { IBadgeProps, IBadgeEmits, IBadgeSlots } from '../../interfaces/Badge/badge.interface'
	import type { TTransitionProps } from '../../types/Transition/transition.type'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import { omit, pick } from '../../utils/Commons/commons.util'

	import { computed, ref, StyleValue, useAttrs } from 'vue'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, locale and attributes splitting for the Badge.
	 ********************************************************/
	const props = withDefaults(defineProps<IBadgeProps>(), {
		tag: 'div',
		location: 'top right',
		label: 'origam.badge',
		// Default transition: fade — the canonical default for any
		// `modelValue: boolean` show/hide component. Passed as a
		// component descriptor (not a bare name string) so the matching
		// `<style>` block of `OrigamFade` is guaranteed to be injected
		// globally without depending on another OrigamFade instance
		// being already mounted in the page.
		transition: () => ({component: OrigamFade}) as unknown as TTransitionProps
	})

	defineEmits<IBadgeEmits>()

	defineSlots<IBadgeSlots>()

	const {filterProps} = useProps<IBadgeProps>(props)
	const {t} = useLocale()

	const attrs = useAttrs()

	/*********************************************************
	 * Effect
	 *
	 * @description
	 * Hover, active state, color and location resolution.
	 ********************************************************/
	const {classes: hoverClasses, isOn: isHover, config: hoverState, unset: handleMouseleave, set: handleMouseenter} = useStateFlag(props, {state: 'hover'})
	/*********************************************************
	 * @description
	 * `modelValue` is the VISIBILITY (v-show): it keeps its `--active` marker class but must not feed the colour effect (#1307).
	 ********************************************************/
	const {classes: activeClasses} = useStateFlag(props, {state: 'active', source: 'modelValue'})
	// Phase 3 (Vague D) — class-first companion alongside inline styles.
	// The badge pill (`__badge` span) is the visual surface; classes go
	// there, not on the wrapper root.

	/*********************************************************
	 * Color
	 *
	 * @description
	 * #1744 — `statusForcesIntent` is off (like Alert, #1654): `status` no longer
	 * paints an inline intent over `--origam-badge--{status}---background-color`
	 * / `---color`, and an explicit `bgColor` / `color` wins.
	 ********************************************************/

	const { colorClasses, colorStyles, borderClasses, borderStyles, roundedClasses, roundedStyles, elevationClasses, elevationStyles } = useStateEffect(props, isHover, ref(false), hoverState, undefined, undefined, {statusForcesIntent: false})

	/*********************************************************
	 * Composables
	 ********************************************************/
	/*********************************************************
	 * Icon
	 ********************************************************/

	const {typographyStyles} = useTypography(props, 'badge__badge')

	const {icon, prependIcon, appendIcon, statusClasses} = useStatus(props)
	const {
		onClickPrepend: handleClickPrepend,
		onClickAppend: handleClickAppend,
		onKeydownPrepend: handleKeydownPrepend,
		onKeydownAppend: handleKeydownAppend,
		prependCommandAttrs,
		appendCommandAttrs,
		hasAppend,
		hasPrepend
	} = useAdjacent(props, prependIcon, appendIcon)
	const sideOffset = (side: string): number => {
		if (['top', 'bottom'].includes(side)) return +(props.offsetY ?? 0)
		if (['left', 'right'].includes(side)) return +(props.offsetX ?? 0)
		return 0
	}
	const {locationStyles} = useLocation(props, true, side => {
		const [dotBase, contentBase] = props.floating ? [2, 4] : [8, 12]

		return (props.dot ? dotBase : contentBase) + sideOffset(side)
	})

	/*********************************************************
	 * Content
	 *
	 * @description
	 * Badge content capped at `max` and icon flag.
	 ********************************************************/
	const hasIcon = computed(() => {
		return !!icon.value
	})

	const content = computed(() => {
		const value = Number(props.content)

		if (!props.max || isNaN(value)) {
			return props.content
		} else if (value <= +props.max) {
			return value
		}

		return `${props.max}+`
	})

	/*********************************************************
	 * badgeAriaLabel
	 *
	 * @description
	 * #380 — `t(label, content)` used to pass `content` as a POSITIONAL
	 * interpolation argument to the `origam.badge` template ("Badge"),
	 * which has no `{0}` placeholder: the value was silently dropped.
	 * A badge whose content is already text (a count, "NEW", …) doesn't
	 * need the translated prefix — announce the content directly, and
	 * fall back to the translated generic label only when there is no
	 * content to read (dot mode, icon-only mode).
	 ********************************************************/
	const badgeAriaLabel = computed(() => {
		const hasTextContent = !props.dot && !hasIcon.value && content.value !== undefined && content.value !== null && content.value !== ''

		return hasTextContent ? String(content.value) : t(props.label)
	})

	const badgeAttrs = computed<Record<string, unknown>>(() => {
		return pick(attrs as Record<string, any>, [
			'aria-atomic',
			'aria-label',
			'aria-live',
			'role',
			'title'
		])
	})
	const restAttrs = computed(() => {
		return omit(attrs as Record<string, any>, [
			'aria-atomic',
			'aria-label',
			'aria-live',
			'role',
			'title'
		])
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Composes all classes/styles for the root wrapper and
	 * applies location/color styles to the badge pill via
	 * useStyle.
	 ********************************************************/
	const badgeStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const badgeClasses = computed(() => {
		return [
			'origam-badge',
			{
				'origam-badge--dot': props.dot,
				'origam-badge--floating': props.floating,
				'origam-badge--inline': props.inline
			},
			hoverClasses.value,
			activeClasses.value,
			statusClasses.value,
			props.class
		]
	})

	const badgeContentStyles = computed(() => {
		return [
			elevationStyles.value,
			colorStyles.value,
			roundedStyles.value,
			borderStyles.value,
			props.inline ? {} : locationStyles.value
		] as StyleValue
	})
	const badgeContentClasses = computed(() => {
		return [
			'origam-badge__badge',
			colorClasses.value,
			roundedClasses.value,
			borderClasses.value,
			elevationClasses.value
		]
	})

	/*********************************************************
	 * useStyle
	 *
	 * @description
	 * #381 — the `id` returned by useStyle is a GENERATED identifier,
	 * only meant for the scoped stylesheet selector. Without
	 * `() => props.id` here, it shadowed the `id` PROP of the same
	 * name: the template's `:id="id"` on the content pill
	 * (.origam-badge__badge) rendered the generated id, never the
	 * consumer's.
	 ********************************************************/
	const {id, css, load, isLoaded, unload} = useStyle(badgeContentStyles, () => props.id)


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
	.origam-badge {
		$this: &;

		@at-root :global(#{&}) {
			display: inline-flex;
			line-height: 1;
		}

		&__badge {
			@at-root :global(#{&}) {
				align-items: center;
				justify-content: center;
				display: inline-flex;
				gap: var(--origam-badge__badge---gap, 2px);

				position: var(--origam-badge__badge---position);
				pointer-events: var(--origam-badge__badge---pointer-events);
				transition: var(--origam-badge__badge---transition-property) var(--origam-badge__badge---transition-duration) var(--origam-badge__badge---transition-timing-function);

				border-width: var(--origam-badge__badge---border-width);
				border-style: var(--origam-badge__badge---border-style);
				border-color: var(--origam-badge__badge---border-color);
				border-radius: var(--origam-badge__badge---border-radius);

				font-size: var(--origam-badge__badge---font-size);
				font-weight: var(--origam-badge__badge---font-weight);
				text-align: var(--origam-badge__badge---text-align);
				text-indent: var(--origam-badge__badge---text-indent);
				white-space: var(--origam-badge__badge---white-space);

				height: var(--origam-badge__badge---height);
				width: var(--origam-badge__badge---width, auto);
				min-width: var(--origam-badge__badge---min-width);

				padding-block-start: var(--origam-badge__badge---padding-block-start);
				padding-block-end: var(--origam-badge__badge---padding-block-end);
				padding-inline-start: var(--origam-badge__badge---padding-inline-start);
				padding-inline-end: var(--origam-badge__badge---padding-inline-end);
				margin-block-start: var(--origam-badge__badge---margin-block-start);
				margin-block-end: var(--origam-badge__badge---margin-block-end);
				margin-inline-start: var(--origam-badge__badge---margin-inline-start);
				margin-inline-end: var(--origam-badge__badge---margin-inline-end);

				background-color: var(--origam-badge__badge---background-color);
				color: var(--origam-badge__badge---color);
				box-shadow: var(--origam-badge__badge---box-shadow);
			}

			:deep(.origam-icon) {
				color: inherit;
				font-size: 0.75rem;
			}

			:deep(img),
			:deep(.origam-img) {
				height: 100%;
				width: 100%;
			}

			&#{$this}--border {
				--origam-badge__badge---border-width: 2px;
			}

			&#{$this}--elevated {
				--origam-badge__badge---box-shadow: var(--origam-badge__badge---box-shadow-elevated, var(--origam-shadow---md));
			}

			&#{$this}--rounded {
				--origam-badge__badge---border-radius: var(--origam-radius---md, 8px);
			}

			&#{$this}--rounded-x-small {
				--origam-badge__badge---border-radius: var(--origam-radius---xs, 2px);
			}

			&#{$this}--rounded-small {
				--origam-badge__badge---border-radius: var(--origam-radius---sm, 4px);
			}

			&#{$this}--rounded-default {
				--origam-badge__badge---border-radius: var(--origam-radius---md, 8px);
			}

			&#{$this}--rounded-medium {
				--origam-badge__badge---border-radius: var(--origam-radius---lg, 12px);
			}

			&#{$this}--rounded-large {
				--origam-badge__badge---border-radius: var(--origam-radius---xl, 16px);
			}

			&#{$this}--rounded-x-large {
				--origam-badge__badge---border-radius: var(--origam-radius---2xl, 24px);
			}

			&#{$this}--rounded-shaped {
				border-start-start-radius: var(--origam-radius---xl, 16px);
				border-start-end-radius: 0;
				border-end-start-radius: 0;
				border-end-end-radius: var(--origam-radius---xl, 16px);
			}

			&#{$this}--rounded-shaped-invert {
				border-start-start-radius: 0;
				border-start-end-radius: var(--origam-radius---xl, 16px);
				border-end-start-radius: var(--origam-radius---xl, 16px);
				border-end-end-radius: 0;
			}
		}

		&__wrapper {
			@at-root :global(#{&}) {
				position: relative;

				display: var(--origam-badge__wrapper---display);
				align-items: var(--origam-badge__wrapper---align-items);
				justify-content: var(--origam-badge__wrapper---justify-content);

				padding-block-start: var(--origam-badge__wrapper---padding-block-start);
				padding-block-end: var(--origam-badge__wrapper---padding-block-end);
				padding-inline-start: var(--origam-badge__wrapper---padding-inline-start);
				padding-inline-end: var(--origam-badge__wrapper---padding-inline-end);
				margin-block-start: var(--origam-badge__wrapper---margin-block-start);
				margin-block-end: var(--origam-badge__wrapper---margin-block-end);
				margin-inline-start: var(--origam-badge__wrapper---margin-inline-start);
				margin-inline-end: var(--origam-badge__wrapper---margin-inline-end);
			}
		}

		&--dot {
			#{$this}__badge {
				--origam-badge__badge---border-width: 1.5px;
				--origam-badge__badge---height: 9px;
				--origam-badge__badge---width: 9px;
				--origam-badge__badge---min-width: 0;
				--origam-badge__badge---padding-block-start: 0;
				--origam-badge__badge---padding-block-end: 0;
				--origam-badge__badge---padding-inline-start: 0;
				--origam-badge__badge---padding-inline-end: 0;
				--origam-badge__badge---text-indent: -9999px;
			}
		}

		&--inline {
			#{$this}__badge {
				--origam-badge__badge---position: relative;
				vertical-align: middle;
			}

			#{$this}__wrapper {
				--origam-badge__wrapper---display: inline-flex;
				--origam-badge__wrapper---align-items: center;
				--origam-badge__wrapper---justify-content: center;
				--origam-badge__wrapper---margin-inline: 4px;
			}
		}

		&--warning {
			--origam-badge__badge---background-color: var(--origam-badge--warning---background-color, var(--origam-color__feedback--warning---bg));
			--origam-badge__badge---color: var(--origam-badge--warning---color, var(--origam-color__feedback--warning---fg));
		}

		&--success {
			--origam-badge__badge---background-color: var(--origam-badge--success---background-color, var(--origam-color__feedback--success---bg));
			--origam-badge__badge---color: var(--origam-badge--success---color, var(--origam-color__feedback--success---fg));
		}

		&--info {
			--origam-badge__badge---background-color: var(--origam-badge--info---background-color, var(--origam-color__feedback--info---bg));
			--origam-badge__badge---color: var(--origam-badge--info---color, var(--origam-color__feedback--info---fg));
		}

		&--error {
			--origam-badge__badge---background-color: var(--origam-badge--danger---background-color, var(--origam-badge--error---background-color, var(--origam-color__feedback--danger---bg)));
			--origam-badge__badge---color: var(--origam-badge--danger---color, var(--origam-badge--error---color, var(--origam-color__feedback--danger---fg)));
		}
	}
</style>

