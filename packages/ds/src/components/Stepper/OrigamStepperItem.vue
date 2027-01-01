<template>
	<component
			:is="isClickable ? 'button' : 'div'"
			:id="id"
			:class="itemClasses"
			:style="rootStyles"
			:type="isClickable ? 'button' : undefined"
			:aria-current="resolvedStatus === STEPPER_ITEM_STATUS.ACTIVE ? 'step' : undefined"
			:aria-label="stepAriaLabel"
			:disabled="isClickable && resolvedStatus === STEPPER_ITEM_STATUS.ACTIVE ? true : undefined"
			@click="handleClick"
	>
		<slot
				name="prepend"
				:index="index"
				:status="resolvedStatus"
		/>

		<span
				v-contrast
				:class="indicatorClasses"
				aria-hidden="true"
		>
			<template v-if="resolvedStatus === STEPPER_ITEM_STATUS.DONE">
				<origam-icon :icon="STEPPER_ITEM_CHECK_ICON" />
			</template>
			<template v-else-if="resolvedStatus === STEPPER_ITEM_STATUS.ERROR">
				<origam-icon :icon="STEPPER_ITEM_EXCLAMATION_ICON" />
			</template>
			<template v-else-if="icon">
				<origam-icon :icon="icon" />
			</template>
			<template v-else>
				{{ (index ?? 0) + 1 }}
			</template>
		</span>

		<span class="origam-stepper-item__label">
			<span
					v-if="title"
					class="origam-stepper-item__title"
			>{{ title }}</span>
			<span
					v-if="subtitle"
					class="origam-stepper-item__subtitle"
			>{{ subtitle }}</span>
		</span>

		<slot
				name="append"
				:index="index"
				:status="resolvedStatus"
		/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { StyleValue, computed, inject } from 'vue'

	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import { ORIGAM_STEPPER_KEY } from '../../consts/Stepper/stepper.const'
	import { STEPPER_ITEM_CHECK_ICON, STEPPER_ITEM_EXCLAMATION_ICON } from '../../consts/Stepper/stepper-item.const'
	import { DIRECTION } from '../../enums/Commons/direction.enum'
	import { STEPPER_ITEM_STATUS } from '../../enums/Stepper/stepper.enum'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import vContrast from '../../directives/Contrast/contrast.directive'

	import type { IStepperItemEmits, IStepperItemProps, IStepperItemSlots } from '../../interfaces/Stepper/stepper-item.interface'

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IStepperItemProps>(), {
		index: 0
	})

	/*********************************************************
	 * Labels — localised through the DS i18n provider (`useLocale`).
	 * Keys live under `origam.stepper.*` in the shipped locale messages.
	 * `stepAriaLabel` uses positional interpolation: {0} = step number, {1} = title.
	 ********************************************************/
	const { t } = useLocale()

	const stepAriaLabel = computed<string | undefined>(() => {
		if (!props.title) return undefined
		return t('origam.stepper.step_aria_label', (props.index ?? 0) + 1, props.title)
	})

	const emit = defineEmits<IStepperItemEmits>()

	defineSlots<IStepperItemSlots>()

	const { filterProps } = useProps<IStepperItemProps>(props)

	// Inject stepper context from parent
	const stepper = inject(ORIGAM_STEPPER_KEY)

	// Resolved clickable: parent wrapper's `clickable` prop wins by default
	// (set via provide/inject), and the item-level `clickable` prop can
	// only OVERRIDE it when explicitly `true`. Pre-fix this used a
	// `props.clickable !== undefined` check, but Vue 3 auto-coerces
	// unprovided Boolean props to `false` (not `undefined`), so the item
	// always reported `clickable=false` and never consulted the inject —
	// reproduced by the `Clickable item click updates the active step`
	// e2e (item rendered as `<div>` instead of `<button>`).
	const isClickable = computed(() => {
		if (props.clickable === true) return true
		return stepper?.clickable.value ?? false
	})

	// Status resolution: explicit prop wins, else compute from modelValue
	const resolvedStatus = computed(() => {
		if (props.status !== undefined) return props.status
		const modelValue = stepper?.modelValue.value ?? 0
		const idx = props.index ?? 0
		if (idx < modelValue) return STEPPER_ITEM_STATUS.DONE
		if (idx === modelValue) return STEPPER_ITEM_STATUS.ACTIVE
		return STEPPER_ITEM_STATUS.PENDING
	})

	/*********************************************************
	 * Event handlers
	 ********************************************************/

	const handleClick = () => {
		if (!isClickable.value) return
		emit('click', props.index ?? 0)
		if (stepper) {
			stepper.modelValue.value = props.index ?? 0
		}
	}

	/*********************************************************
	 * Class & Style
	 ********************************************************/
	const orientation = computed(() => stepper?.orientation.value ?? DIRECTION.HORIZONTAL)

	const rootStyles = computed<StyleValue>(() => props.style as StyleValue)


	const itemClasses = computed(() => [
		'origam-stepper-item',
		`origam-stepper-item--${resolvedStatus.value}`,
		`origam-stepper-item--${orientation.value}`,
		{
			'origam-stepper-item--clickable': isClickable.value,
			'origam-stepper-item--colored': !!stepper?.color.value
		},
		props.class
	])

	const indicatorClasses = computed(() => [
		'origam-stepper-item__indicator',
		`origam-stepper-item__indicator--${resolvedStatus.value}`
	])

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({
		filterProps,
		resolvedStatus
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-stepper-item {
		$this: &;

		@at-root :global(#{&}) {
			display: flex;
			flex-direction: column;
			align-items: center;
			gap: var(--origam-stepper---gap, 8px);
			flex: 1;
			min-width: 0;
			background: none;
			border: none;
			padding: 0;
			margin: 0;
			cursor: default;
			text-decoration: none;
		}

		&--clickable {
			cursor: pointer;

			&:hover {
				#{$this}__indicator {
					opacity: 0.85;
				}
			}

			&:focus-visible {
				outline: 2px solid var(--origam-stepper---indicator-active-bg, var(--origam-color__action--primary---bg));
				outline-offset: 2px;
				border-radius: var(--origam-radius---full, 9999px);
			}
		}

		&__indicator {
			@at-root :global(#{&}) {
				display: flex;
				align-items: center;
				justify-content: center;
				width: var(--origam-stepper---indicator-size, 32px);
				height: var(--origam-stepper---indicator-size, 32px);
				border-radius: var(--origam-radius---full, 9999px);
				font-size: var(--origam-stepper---indicator-font-size, 0.75rem);
				font-weight: var(--origam-stepper---indicator-font-weight, 500);
				flex-shrink: 0;
				transition: background-color 0.2s ease, color 0.2s ease;

				background-color: var(--origam-stepper---indicator-bg, var(--origam-color__surface---overlay));
				color: var(--origam-stepper---indicator-color, var(--origam-color__text---secondary));
				border: var(--origam-stepper---indicator-border-width, 2px) solid currentColor;
			}

			:deep(.origam-icon) {
				font-size: calc(var(--origam-stepper---indicator-font-size, 0.75rem) * 1.4);
				line-height: 1;
			}

			@each $status in (active, done) {
				&--#{$status} {
					$status-color: var(
						--origam-stepper---color-#{$status},
						var(--origam-stepper---color, var(--origam-color__action--primary---bg))
					);

					color: $status-color;
					border-color: $status-color;
					background-color: var(
						--origam-stepper---background-color,
						color-mix(in srgb, #{$status-color} 16%, transparent)
					);
				}
			}

			// The stepper's own `color` prop wins over the per-status tokens: the item
			// inherits the colour the stepper root already resolved (class or inline).
			#{$this}--colored &--active,
			#{$this}--colored &--done {
				color: inherit;
				border-color: currentColor;
			}

			&--error {
				background-color: var(--origam-stepper---indicator-error-bg, var(--origam-color__feedback--danger---bg));
				color: var(--origam-stepper---indicator-error-color, var(--origam-color__feedback--danger---fg));
				border-color: var(--origam-stepper---indicator-error-bg, var(--origam-color__feedback--danger---bg));
			}
		}

		&__label {
			@at-root :global(#{&}) {
				display: flex;
				flex-direction: column;
				align-items: center;
				text-align: center;
				min-width: 0;
			}
		}

		&--vertical {
			flex-direction: row;
			align-items: flex-start;
			gap: var(--origam-stepper---gap, 8px);

			#{$this}__label {
				align-items: flex-start;
				text-align: start;
			}

			// Vertical: the subtitle wraps by default (own token, so a root-level
			// `subtitle---white-space` override still reaches horizontal steppers).
			#{$this}__subtitle {
				white-space: var(--origam-stepper-item--vertical__subtitle---white-space, normal);
			}
		}

		&__title {
			@at-root :global(#{&}) {
				font-size: var(--origam-stepper---title-font-size, 0.875rem);
				font-weight: var(--origam-stepper---title-font-weight, 500);
				color: var(--origam-stepper---title-color, var(--origam-color__text---primary));
				white-space: var(--origam-stepper-item__title---white-space, nowrap);
				overflow: hidden;
				text-overflow: ellipsis;
				max-width: 100%;
			}
		}

		&__subtitle {
			@at-root :global(#{&}) {
				font-size: var(--origam-stepper---subtitle-font-size, 0.75rem);
				color: var(--origam-stepper---subtitle-color, var(--origam-color__text---secondary));
				white-space: var(--origam-stepper-item__subtitle---white-space, nowrap);
				overflow: hidden;
				text-overflow: ellipsis;
				max-width: 100%;
			}
		}
	}
</style>
