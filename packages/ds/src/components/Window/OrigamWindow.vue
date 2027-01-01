<template>
	<component
			:is="tag"
			:id="id"
			ref="rootRef"
			v-touch="touchOptions"
			:class="windowClasses"
			:style="windowStyles"
			v-bind="landmarkAttrs"
	>
		<output
				class="origam-window__live-region"
				aria-atomic="true"
				aria-live="polite"
		>
			{{ slideAnnouncement }}
		</output>

		<div
				:style="windowContainerStyles"
				class="origam-window__container"
		>
			<slot
					name="default"
					v-bind="group"
			/>

			<div
					v-if="showArrows !== false"
					class="origam-window__controls"
			>
				<slot
						name="arrows"
						v-bind="{prevProps, nextProps, canMoveBack, canMoveForward}"
				>
					<slot
							name="prev"
							v-bind="{ props: prevProps, canMove: canMoveBack }"
					>
						<origam-btn
								v-if="canMoveBack"
								v-bind="prevProps"
								:bg-color="bgColor || undefined"
								:hover="hover"
								:active="active"
								:hover-class="hoverClass"
								:active-class="activeClass"
						/>
					</slot>

					<origam-spacer v-if="!canMoveBack"/>

					<slot
							name="next"
							v-bind="{ props: nextProps, canMove: canMoveForward }"
					>
						<origam-btn
								v-if="canMoveForward"
								v-bind="nextProps"
								:bg-color="bgColor || undefined"
								:hover="hover"
								:active="active"
								:hover-class="hoverClass"
								:active-class="activeClass"
						/>
					</slot>
				</slot>
			</div>
		</div>

		<slot
				name="additional"
				v-bind="group"
		/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, provide, ref, shallowRef, StyleValue, useAttrs, watch } from 'vue'
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamSpacer from '../Grids/OrigamSpacer.vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useGroup } from '../../composables/Commons/group.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useStyle } from '../../composables/Commons/style.composable'

	import {
		ORIGAM_WINDOW_GROUP_KEY,
		ORIGAM_WINDOW_KEY,
		WINDOW_CHEVRON_LEFT_ICON,
		WINDOW_CHEVRON_RIGHT_ICON
	} from '../../consts/Window/window.const'

	import { warnMissingLandmarkName } from '../../utils/Commons/a11y.util'

	import vTouch from '../../directives/Touch/touch.directive'

	import { AXIS } from '../../enums/Commons/drag.enum'
	import { DIRECTION } from '../../enums/Commons/direction.enum'
	import { SIZES } from '../../enums/Commons/size.enum'

	import type { ITouchHandlers } from '../../interfaces/Commons/touch.interface'
	import type { IWindowProps, IWindowEmits, IWindowSlots } from '../../interfaces/Window/window.interface'


	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props with defaults, emits, filterProps utility, and
	 * locale helper for ARIA labels on navigation buttons.
	 ********************************************************/
	const props = withDefaults(defineProps<IWindowProps>(), {
		/*********************************************************
		 * prevIcon
		 *
		 * @description
		 * Affix icons were swapped: prev pointed right, next pointed left.
		 * Reversed so the chevrons match the scroll/navigation direction.
		 ********************************************************/
		prevIcon: WINDOW_CHEVRON_LEFT_ICON,
		nextIcon: WINDOW_CHEVRON_RIGHT_ICON,
		touch: undefined,
		direction: DIRECTION.HORIZONTAL,
		selectedClass: 'origam-window-item--active',
		mandatory: true,
		tag: 'div',
		/*********************************************************
		 * showArrows
		 *
		 * @description
		 * Vue 3 coerces unset Boolean-union props to `false` at runtime,
		 * which made `showArrows !== false` evaluate false on every variant
		 * that didn't explicitly opt-in — the entire `__controls` block
		 * was collapsed to a `<!--v-if-->` placeholder and there was no
		 * way to navigate. Default to `true` so navigation works out of
		 * the box; consumers can still pass `:show-arrows="false"` to hide.
		 ********************************************************/
		showArrows: true
	})

	defineEmits<IWindowEmits>()

	defineSlots<IWindowSlots>()

	const {filterProps} = useProps<IWindowProps>(props)

	const {t} = useLocale()

	/*********************************************************
	 * landmarkAttrs — ⛔ #781
	 *
	 * @description
	 * Le DS n'émet plus un rôle ARIA qu'il ne peut pas nommer (principe acté
	 * par 9637961f, #747 / #660 / #653). `region` est l'un des rares rôles
	 * dont la définition WAI-ARIA 1.2 marque le nom accessible comme REQUIS
	 * (« Name Required: True ») ; HTML-AAM le dit dans l'autre sens, un
	 * `<section>` ne devient une `region` QUE s'il est nommé. Mesuré sur
	 * `develop`, la racine rendue portait `role="region"` +
	 * `aria-roledescription="carousel"` et AUCUN nom : un repère anonyme
	 * dans la liste des repères, et une roledescription accrochée à rien.
	 *
	 * @description
	 * Aucun libellé n'est inventé. Un défaut « Carousel » nommerait à
	 * l'identique tous les carrousels d'une page — exactement le défaut
	 * corrigé sur la zone défilante d'`OrigamCode` (cinq régions homonymes
	 * dans la même liste). Seul le consommateur détient la chaîne qui
	 * distingue.
	 *
	 * @description
	 * Le nom est lu dans `$attrs` plutôt que dans une nouvelle prop : c'est
	 * le canal que la doc annonce déjà (« pass an aria-label, it falls
	 * through automatically »), et `useIconAccessibility` fait le même choix
	 * pour la même raison — aucune surface de props n'est ajoutée.
	 *
	 * @description
	 * `aria-roledescription` est LU TEL QUEL par un lecteur d'écran : c'est
	 * du texte destiné à l'utilisateur, il passe donc par la locale, comme
	 * `origam.carousel.slide` côté `OrigamCarouselItem`. Il était en dur en
	 * anglais dans le gabarit.
	 *
	 * @description
	 * ⛔ Piège mesuré en écrivant ceci : un commentaire HTML placé AVANT
	 * l'élément racine du gabarit le transforme en fragment multi-racines.
	 * `$attrs` cesse alors de descendre sur la racine et `wrapper.classes()`
	 * lit le nœud commentaire — cinq tests de `window-surface-props.spec.ts`
	 * (rounded / border / elevation / padding / margin) sont passés au rouge
	 * pour cette seule raison. L'explication vit donc ici, pas au-dessus du
	 * `<component>`.
	 *
	 * @description
	 * ADR-005 : la lecture se fait DANS le `computed`, jamais dans le corps
	 * de `setup()`.
	 ********************************************************/
	const attrs = useAttrs()

	const hasAccessibleName = computed(() => {
		const label = attrs['aria-label']
		const labelledBy = attrs['aria-labelledby']

		return !!(typeof label === 'string' ? label.trim() : label) ||
			!!(typeof labelledBy === 'string' ? labelledBy.trim() : labelledBy)
	})

	const landmarkAttrs = computed(() => {
		const roleDescription = t('origam.carousel.role_description')
		const attributes: Record<string, string> = {}

		if (!hasAccessibleName.value) {
			warnMissingLandmarkName('OrigamWindow', 'region', roleDescription)

			return attributes
		}

		attributes.role = 'region'
		attributes['aria-roledescription'] = roleDescription

		return attributes
	})

	/*********************************************************
	 * Group & window state
	 *
	 * @description
	 * useGroup manages the selected-item registry. isReversed
	 * tracks swipe / arrow direction for choosing the correct
	 * CSS transition class. transition, transitionCount, and
	 * transitionHeight are provided to child WindowItems so
	 * they can coordinate enter/leave height animations.
	 ********************************************************/
	const group = useGroup(props, ORIGAM_WINDOW_GROUP_KEY)

	const rootRef = ref()
	const isReversed = shallowRef(false)
	const transition = computed(() => {
		const axis = props.direction === DIRECTION.VERTICAL ? AXIS.Y : AXIS.X
		const reverse = props.reverse ? !isReversed.value : isReversed.value
		const direction = reverse ? '-reverse' : ''

		return `origam-window-item--${axis}${direction}-transition`
	})
	const transitionCount = shallowRef(0)
	const transitionHeight = ref<undefined | string>(undefined)

	const activeIndex = computed(() => {
		return group.items.value.findIndex(item => group.selected.value.includes(item.id))
	})

	/*********************************************************
	 * slideAnnouncement
	 *
	 * @description
	 * #474 — the `origam.carousel.aria_label.delimiter` locale string
	 * ("Carousel slide {0} of {1}") was translated but never read anywhere
	 * in this component. A visually-hidden `role="status"` live region now
	 * renders it with the 1-based current slide / total substituted in, so
	 * assistive tech is told the slide changed after prev()/next()/swipe —
	 * not just that the (correctly labelled) nav buttons exist.
	 ********************************************************/
	const slideAnnouncement = computed(() => {
		const total = group.items.value.length
		if (total === 0 || activeIndex.value < 0) return ''

		return t('origam.carousel.aria_label.delimiter', activeIndex.value + 1, total)
	})

	watch(activeIndex, (newVal, oldVal) => {
		const itemsLength = group.items.value.length
		const lastIndex = itemsLength - 1

		if (itemsLength <= 2) {
			isReversed.value = newVal < oldVal
		} else if (newVal === lastIndex && oldVal === 0) {
			isReversed.value = true
		} else if (newVal === 0 && oldVal === lastIndex) {
			isReversed.value = false
		} else {
			isReversed.value = newVal < oldVal
		}
	})

	provide(ORIGAM_WINDOW_KEY, {
		transition,
		isReversed,
		transitionCount,
		transitionHeight,
		rootRef
	})

	/*********************************************************
	 * Navigation controls
	 *
	 * @description
	 * canMoveBack / canMoveForward guard continuous wrapping.
	 * prevProps / nextProps are spread onto OrigamBtn slots.
	 * prev() / next() set isReversed before calling group nav
	 * so the transition class matches the movement direction.
	 ********************************************************/
	const canMoveBack = computed(() => props.continuous || activeIndex.value !== 0)
	const canMoveForward = computed(() => props.continuous || activeIndex.value !== group.items.value.length - 1)

	const prevProps = computed(() => ({
		icon: props.prevIcon,
		size: SIZES.SMALL,
		...(props.color ? {color: props.color} : {}),
		rounded: 'var(--origam-btn---border-radius-icon, 50%)',
		class: 'origam-window__prev',
		onClick: group.prev,
		'aria-label': t('origam.carousel.prev')
	}))

	const prev = () => {
		if (canMoveBack.value) {
			isReversed.value = true
			group.prev()
		}
	}

	const nextProps = computed(() => ({
		icon: props.nextIcon,
		size: SIZES.SMALL,
		...(props.color ? {color: props.color} : {}),
		rounded: 'var(--origam-btn---border-radius-icon, 50%)',
		class: 'origam-window__next',
		onClick: group.next,
		'aria-label': t('origam.carousel.next')
	}))

	const next = () => {
		if (canMoveForward.value) {
			isReversed.value = false
			group.next()
		}
	}

	/*********************************************************
	 * Touch / swipe
	 *
	 * @description
	 * vTouch directive options wired to prev / next helpers.
	 * When props.touch is false the directive is disabled;
	 * when it is an object, caller overrides are merged in.
	 ********************************************************/
	const touchOptions = computed(() => {
		if (props.touch === false) return undefined

		const options: ITouchHandlers = {
			left: () => {
				next()
			},
			right: () => {
				prev()
			},
			start: ({originalEvent}) => {
				originalEvent.stopPropagation()
			}
		}

		return {
			...options,
			...(props.touch === true ? {} : props.touch)
		}
	})

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * Root, container, and show-arrows-on-hover modifier
	 * classes and styles for the window shell.
	 ********************************************************/
	/*********************************************************
	 * const
	 *
	 * @description
	 * Cross-cutting SURFACE props (rounded / border / elevation / padding /
	 * margin) are consumed here so they actually paint the window shell —
	 * previously they were declared on the interface but silently ignored.
	 * color / bgColor / hover / active intentionally stay OUT (they're
	 * forwarded to the nav buttons, not the container).
	 ********************************************************/
	const {roundedClasses, roundedStyles} = useRounded(props)
	const {borderClasses, borderStyles} = useBorder(props)
	const {elevationClasses, elevationStyles} = useElevation(props)
	const {paddingClasses, paddingStyles} = usePadding(props)
	const {marginClasses, marginStyles} = useMargin(props)

	const windowStyles = computed(() => {
		return [
			roundedStyles.value,
			borderStyles.value,
			elevationStyles.value,
			paddingStyles.value,
			marginStyles.value,
			props.style
		] as StyleValue
	})
	const windowClasses = computed(() => {
		return [
			'origam-window',
			{
				'origam-window--show-arrows-on-hover': props.showArrows === 'hover'
			},
			roundedClasses.value,
			borderClasses.value,
			elevationClasses.value,
			paddingClasses.value,
			marginClasses.value,
			props.class
		]
	})
	const windowContainerStyles = computed(() => {
		return [
			{
				height: transitionHeight
			},
			props.style
		] as StyleValue
	})
	const {id, css, load, isLoaded, unload} = useStyle(windowStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Public API surface exposed to parent refs.
	 ********************************************************/
	defineExpose({
		filterProps,
		group,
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
	.origam-window {
		$this: &;

		@at-root :global(#{&}) {
			overflow: var(--origam-window---overflow, hidden);
		}

		&__live-region {
			@at-root :global(#{&}) {
				position: absolute;
				width: 1px;
				height: 1px;
				padding: 0;
				margin: -1px;
				overflow: hidden;
				clip: rect(0, 0, 0, 0);
				white-space: nowrap;
				border: 0;
			}
		}

		&__container {
			@at-root :global(#{&}) {
				display: var(--origam-window__container---display, flex);
				flex-direction: var(--origam-window__container---flex-direction, column);
				height: var(--origam-window__container---height, inherit);
				position: var(--origam-window__container---position, relative);
				transition:
					var(--origam-window---transition-duration, 0.3s)
					var(--origam-window---transition-easing, cubic-bezier(0.25, 0.8, 0.5, 1));
			}
		}

		&__controls {
			@at-root :global(#{&}) {
				box-sizing: border-box;
				position: var(--origam-window__controls---position, absolute);
				left: var(--origam-window__controls---position-left, 0);
				top: var(--origam-window__controls---position-top, 0);
				width: var(--origam-window__controls---width, 100%);
				height: var(--origam-window__controls---height, 100%);
				display: flex;
				align-items: center;
				justify-content: space-between;
				padding: 0 var(--origam-window__controls---padding-inline, 16px);
				pointer-events: none;
				color: var(--origam-window__controls---color, inherit);
			}

			> * {
				pointer-events: auto;
			}
		}

		&--show-arrows-on-hover {
			overflow: hidden;

			#{$this}__prev {
				transform: var(--origam-window--show-arrows-on-hover---prev-transform, translateX(-200%));
			}

			#{$this}__next {
				transform: var(--origam-window--show-arrows-on-hover---next-transform, translateX(200%));
			}

			&:hover {
				#{$this}__prev,
				#{$this}__next {
					transform: var(--origam-window--show-arrows-on-hover---hover-transform, translateX(0));
				}
			}
		}
	}
</style>
