<template>
	<div
			:id="id"
			:class="sliderFieldTrackClasses"
			:style="sliderFieldTrackStyles"
	>
		<div
				:class="sliderFieldTrackBgClasses"
				:style="sliderFieldTrackBgStyles"
		/>

		<div
				:class="sliderFieldTrackFillClasses"
				:style="sliderFieldTrackFillStyles"
		/>

		<div
				v-if="showTicks && parsedTicks.length"
				:class="sliderFieldTrackTicksClasses"
		>
			<template
					v-for="(tick, index) in parsedTicks"
					:key="index"
			>
				<div
						:class="sliderFieldTickClasses(tick)"
						:style="sliderFieldTickStyles(tick)"
				>
					<div
							v-if="tick.label || slots.item || slots[`item.${index}`]"
							class="origam-slider-field-track__tick-label"
					>
						<slot
								name="item"
								v-bind="{ tick, index }"
						>
							<slot
									:name="`item.${index}`"
									v-bind="{ tick, index }"
							>
								{{ tick.label }}
							</slot>
						</slot>
					</div>
				</div>
			</template>
		</div>
	</div>
</template>

<script
		lang="ts"
		setup
>
	import { indicatorColor } from '../../utils/Commons/color.util'
	import { computed, StyleValue, useSlots } from 'vue'
	import { useBackgroundColor } from '../../composables/Commons/backgroundColor.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import type { ISliderFieldTrackEmits, ISliderFieldTrackProps, ISliderFieldTrackSlots } from '../../interfaces/SliderField/slider-field-track.interface'

	import type { TTick } from '../../types/SliderField/slider-field.type'

	import { convertToUnit, int } from '../../utils/Commons/commons.util'

	const props = withDefaults(defineProps<ISliderFieldTrackProps>(), {
		start: 0,
		stop: 100,
		size: 4,
		min: 0,
		max: 100,
		isVertical: false,
		indexFromEnd: false,
		showTicks: false,
		tickSize: 2
	})

	defineEmits<ISliderFieldTrackEmits>()

	defineSlots<ISliderFieldTrackSlots>()

	const {filterProps} = useProps<ISliderFieldTrackProps>(props)

	const slots = useSlots()

	const isDisabled = computed(() => {
		return !!props.disabled
	})
	const color = computed(() => {
		if (isDisabled.value) return undefined
		if (props.error) return 'danger'
		return props.color
	})
	const bgColor = computed(() => {
		if (isDisabled.value) return undefined
		if (props.error) return 'danger'
		return props.bgColor
	})
	const size = computed(() => {
		if (typeof props?.size === 'number') {
			return int(props.size)
		}

		return 4
	})

	const showTicks = computed(() => {
		return !!props.showTicks
	})

	const parsedTicks = computed<Array<TTick>>(() => {
		const ticks = props.ticks ?? []
		return props.isVertical ? ticks.slice().reverse() : ticks
	})

	/*********************************************************
	 * useRounded(props)
	 *
	 * @description
	 * ⛔ The whole props object: a single ref would lose the props of each
	 * corner.
	 ********************************************************/
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {
		backgroundColorClasses: trackFillColorClasses,
		backgroundColorStyles: trackFillColorStyles
	} = useBackgroundColor(computed(() => indicatorColor(color.value)))
	const {backgroundColorClasses, backgroundColorStyles} = useBackgroundColor(computed(() => indicatorColor(bgColor.value)))

	const startDir = computed(() => `inset-${props.isVertical ? 'block' : 'inline'}-${props.indexFromEnd ? 'end' : 'start'}`)
	const endDir = computed(() => props.isVertical ? 'height' : 'width')

	const backgroundStyles = computed(() => {
		return {
			[startDir.value]: '0%',
			[endDir.value]: '100%'
		}
	})
	const trackFillWidth = computed(() => {
		return props.stop - props.start
	})

	const trackFillStyles = computed(() => {
		return {
			[startDir.value]: convertToUnit(props.start, '%'),
			[endDir.value]: convertToUnit(trackFillWidth.value, '%')
		}
	})

	const sliderFieldTickStyles = (tick: TTick) => {
		const directionValue = tick.value !== props.min && tick.value !== props.max ? convertToUnit(tick.position, '%') : undefined

		return [
			{
				'--origam-slider-field-track__tick---size': convertToUnit(props.tickSize),
				[startDir.value]: directionValue
			},
			props.style
		] as StyleValue
	}
	const sliderFieldTickClasses = (tick: TTick) => {
		return [
			'origam-slider-field-track__tick',
			{
				'origam-slider-field-track__tick--filled': tick.position >= props.start && tick.position <= props.stop,
				'origam-slider-field-track__tick--first': tick.value === props.min,
				'origam-slider-field-track__tick--last': tick.value === props.max
			}
		]
	}

	const sliderFieldTrackStyles = computed(() => {
		return [
			{
				'--origam-slider-field-track---size': convertToUnit(size.value)
			},
			roundedStyles.value,
			props.style
		] as StyleValue
	})
	const sliderFieldTrackClasses = computed(() => {
		return [
			'origam-slider-field-track',
			roundedClasses.value,
			props.class
		]
	})
	const sliderFieldTrackBgStyles = computed(() => {
		return [
			backgroundStyles.value,
			backgroundColorStyles.value
		] as StyleValue
	})
	const sliderFieldTrackBgClasses = computed(() => {
		return [
			'origam-slider-field-track__background',
			backgroundColorClasses.value
		]
	})
	const sliderFieldTrackFillStyles = computed(() => {
		return [
			trackFillStyles.value,
			trackFillColorStyles.value
		] as StyleValue
	})
	const sliderFieldTrackFillClasses = computed(() => {
		return [
			'origam-slider-field-track__fill',
			trackFillColorClasses.value
		]
	})
	const sliderFieldTrackTicksClasses = computed(() => {
		return [
			'origam-slider-field-track__ticks',
			{
				'origam-slider-field-track__ticks--always-show': props.showTicks === 'always'
			}
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(sliderFieldTrackStyles, () => props.id)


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
	.origam-slider-field-track {
		$this: &;

		@at-root :global(#{&}) {
			position: relative;
		}

		// #C2 — zero-specificity default so a scale-driven utility class
		// (`.origam--rounded-lg` from `rounded="lg"`) wins the cascade.
		// Without `:where()`, this scoped rule's [data-v-hash] pushes it
		// to (0,2,0), beating the utility's (0,1,0), and the `rounded`
		// prop's scale form goes silently inert.
		:where(&) {
			border-radius: var(--origam-slider-field__track---border-radius, 9999px);
		}

		@at-root :global(#{&}) {
			pointer-events: none;
		}

		@media (forced-colors: active) {
			border: thin solid buttontext;
		}

		&__background,
		&__fill {
			position: absolute;
			border-radius: inherit;
			transition: var(--origam-slider-field__track---transition, 0.3s cubic-bezier(0.25, 0.8, 0.5, 1));

			@media (forced-colors: active) {
				background-color: highlight;
			}
		}

		&__background {
			@at-root :global(#{&}) {
				background-color: var(--origam-slider-field__track---background-color, rgb(148, 148, 148));
			}
		}

		&__fill {
			@at-root :global(#{&}) {
				background-color: var(--origam-slider-field-track__fill---background-color, rgba(84, 84, 84, 1));
			}
		}

		&__ticks {
			@at-root :global(#{&}) {
				height: 100%;
				width: 100%;
				position: relative;
			}

			#{$this}--always-show {
				#{$this}__tick {
					opacity: 1;
				}
			}
		}

		&__tick {
			@at-root :global(#{&}) {
				background-color: var(--origam-slider-field__tick---background-color, rgba(66, 66, 66, 1));
				position: absolute;
				opacity: 0;
				transition: 0.2s opacity cubic-bezier(0.4, 0, 0.2, 1);
				// #595 — remplacement litteral : la valeur livree (`2px`) est
				// desormais lue depuis son token, dont la feuille a ete realignee
				// sur elle (elle annoncait `radius---full`, soit 9999px). Zero
				// pixel deplace, un canal de theme de plus.
				//
				// ⛔ `--origam-slider-field-track__tick---size` juste en dessous
				// reste NON declare a dessein : OrigamSliderFieldTrack l ecrit en
				// style INLINE par instance (`convertToUnit(props.tickSize)`,
				// ligne ~152). Le declarer a `:root` remplacerait le repli par une
				// valeur de feuille des que la prop est absente — un changement de
				// rendu, pas un canal.
				border-radius: var(--origam-slider-field__tick---border-radius, 2px);
				width: var(--origam-slider-field-track__tick---size, 2);
				height: var(--origam-slider-field-track__tick---size, 2);
				transform: translate(calc(var(--origam-slider-field-track__tick---size, 2) / -2), calc(var(--origam-slider-field-track__tick---size, 2) / -2));
			}

			&--filled {
				background-color: var(--origam-slider-field__tick---background-color-active, rgba(238, 238, 238, 1));
			}

			&--first {
				#{$this}__tick-label {
					transform: none;
				}
			}

			&--last {
				#{$this}__tick-label {
					transform: translateX(-100%);
				}
			}
		}

		&__tick-label {
			@at-root :global(#{&}) {
				position: absolute;
				user-select: none;
				white-space: nowrap;
			}
		}
	}
</style>
