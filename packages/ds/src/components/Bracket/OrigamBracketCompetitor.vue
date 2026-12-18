<template>
	<component
			:is="tag"
			:id="id"
			:aria-description="ariaDescription"
			:class="rowClasses"
			:role="interactive ? 'button' : undefined"
			:style="rowStyles"
			:tabindex="interactive ? 0 : undefined"
			@click="handleClick"
			@keydown="handleKeydown"
			@mouseenter="onMouseenter"
			@mouseleave="onMouseleave"
	>
		<span
				v-if="showSeed && competitor?.seed != null"
				:style="seedTypographyStyles"
				class="origam-bracket-competitor__seed"
		>
			{{ competitor.seed }}
		</span>

		<img
				v-if="competitor?.avatar"
				:alt="avatarAltText"
				:src="competitor.avatar"
				class="origam-bracket-competitor__avatar"
		>

		<span class="origam-bracket-competitor__name">
			{{ displayName }}
		</span>

		<span
				v-if="forfeit"
				class="origam-bracket-competitor__forfeit"
		>
			{{ forfeitLabel }}
		</span>

		<span
				v-if="hasAdvantage"
				:aria-label="advantageAriaLabel"
				:style="advantageTypographyStyles"
				:title="advantageAriaLabel"
				class="origam-bracket-competitor__advantage"
		>
			{{ advantageLabel }}
		</span>

		<span
				v-if="showScore"
				:style="scoreTypographyStyles"
				class="origam-bracket-competitor__score"
		>
			{{ displayScore }}
		</span>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, ComputedRef, StyleValue } from 'vue'

	import { useDensity } from '../../composables/Commons/density.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useProps } from '../../composables/Commons/props.composable'
	import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
	import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import { isIntent, tokenForegroundForIntent } from '../../utils/Commons/color.util'

	import type { IBracketCompetitorEmits, IBracketCompetitorProps, IBracketCompetitorSlots } from '../../interfaces/Bracket/bracket-competitor-component.interface'

	import type { TIntent } from '../../types/Commons/intent.type'

	const props = withDefaults(defineProps<IBracketCompetitorProps>(), {
		tag: 'div',
		isWinner: false,
		isLoser: false,
		showScore: true,
		showSeed: false,
		interactive: true
	})

	const emit = defineEmits<IBracketCompetitorEmits>()

	defineSlots<IBracketCompetitorSlots>()

	const {filterProps} = useProps<IBracketCompetitorProps>(props)

	const {typographyStyles: competitorTypographyStyles} = useTypography(props, 'bracket-competitor')
	const {typographyStyles: seedTypographyStyles} = useTypography(props, 'bracket-seed')
	const {typographyStyles: scoreTypographyStyles} = useTypography(props, 'bracket-score')
	const {typographyStyles: advantageTypographyStyles} = useTypography(props, 'bracket-advantage')

	/*********************************************************
	 * #513 — opacity-based de-emphasis destroyed contrast
	 *
	 * @description
	 * `__seed`, `--loser`, `--tbd` (its CSS vars are named `--pending`, the
	 * class is `--tbd`) and `--forfeit .__name` used to de-emphasise their
	 * text via `opacity` on top of `currentColor`. Contrast is a property
	 * of the COMPOSITED color, not the declared one: opacity multiplies
	 * whatever hue `currentColor` carries (any `TIntent` the row is given)
	 * against the surface behind it.
	 * @description
	 * Measured live (Playwright, Histoire, resolved `getComputedStyle`):
	 * with `color="primary"` the `__name` text sits at 7.10:1 unstyled but
	 * composites to 3.84:1 once dimmed to opacity 0.7 (fails AA 4.5:1); the
	 * same 0.7/0.85 opacities are harmless only against the undyed default
	 * (near-black) text.
	 * @description
	 * Since the row accepts any intent, no single opacity constant is safe
	 * for all of them — the four rules now paint a fixed, pre-vetted
	 * neutral (`--origam-color__text---secondary`, 7.81:1 on white,
	 * independently verified) instead of dimming whatever color was
	 * already there.
	 ********************************************************/
	const isTbd = computed<boolean>(() => props.competitor === null)

	/*********************************************************
	 * Libelles — critere C8
	 *
	 * @description
	 * « TBD », « forfeit », « To be determined », « winner » et le suffixe
	 * de score etaient ecrits en dur en anglais. Ils sont lus par des
	 * lecteurs d'ecran (`aria-label`) ou affiches tels quels : ce sont des
	 * chaines destinees a l'utilisateur, elles passent par la locale.
	 ********************************************************/
	const {t} = useLocale()

	const displayName = computed<string>(() => {
		if (isTbd.value) return t('origam.bracket.tbd')

		return props.competitor!.name
	})

	const displayScore = computed<string>(() => {
		if (props.score == null) return '—'
		if (typeof props.score === 'number') return String(props.score)

		return props.score
	})

	const forfeitLabel = computed(() => t('origam.bracket.forfeit_label'))

	const avatarAltText = computed<string>(() => t('origam.bracket.avatar_alt', props.competitor?.name ?? ''))

	const hasAdvantage = computed<boolean>(() => (props.advantageRounds ?? 0) > 0)

	const advantageLabel = computed<string>(() => `+${props.advantageRounds ?? 0}`)

	const advantageAriaLabel = computed<string>(() => {
		const rounds = props.advantageRounds ?? 0

		return t('origam.bracket.advantage_aria_label', rounds)
	})

	const ariaDescription = computed<string | undefined>(() => {
		if (isTbd.value) return t('origam.bracket.tbd_long')

		return props.isWinner ? t('origam.bracket.winner_aria_suffix').replace(/^,\s*/, '') : undefined
	})

	const handleClick = (event: MouseEvent) => {
		if (!props.interactive) return

		onActive()
		emit('click', event)
	}

	const handleKeydown = (event: KeyboardEvent) => {
		if (!props.interactive) return
		if (event.key !== 'Enter' && event.key !== ' ') return

		event.preventDefault()
		emit('click', event)
	}

	// Interaction + cross-cutting surface — same pattern as every other
	// component: useHover / useActive drive useStateEffect, which paints the
	// resting AND hover / active surface (color, bgColor, border, rounded,
	// elevation, padding, margin) from the props and the hover / active
	// state objects. `bgColor` unset → transparent row inheriting the
	// bracket's auto-contrast colour through `currentColor`.
	const {classes: hoverClasses, isOn: isHover, config: hoverState, set: onMouseenter, unset: onMouseleave} = useStateFlag(props, {state: 'hover'})
	const {classes: activeClasses, isOn: isActive, config: activeState, toggle: onActive} = useStateFlag(props, {state: 'active'})

	// Hover wins over active: while hovering, suppress the active flag so the
	// hover surface takes precedence (active → hover cascade).
	const activeNotHover = computed<boolean>(() => Boolean((isActive as unknown as { value: boolean }).value) && !isHover.value)

	const {
		colorClasses, colorStyles,
		borderClasses, borderStyles,
		roundedClasses, roundedStyles,
		elevationClasses, elevationStyles,
		paddingClasses, paddingStyles,
		marginClasses, marginStyles
	} = useStateEffect(props, isHover, activeNotHover as unknown as ComputedRef<boolean>, hoverState, activeState)

	const {dimensionStyles} = useDimension(props)
	const {densityClasses} = useDensity(props, 'origam-bracket-competitor')

	// `useBorder` (via useStateEffect) emits the raw `borderColor` value,
	// invalid for an intent keyword — resolve intents to their token here.
	const borderColorStyle = computed<string[]>(() => {
		const value = props.borderColor

		return value && isIntent(value as string) ? [`border-color: ${tokenForegroundForIntent(value as TIntent)}`] : []
	})

	const rowStyles = computed<StyleValue>(() => {
		return [
			colorStyles.value,
			borderStyles.value,
			borderColorStyle.value,
			roundedStyles.value,
			elevationStyles.value,
			paddingStyles.value,
			marginStyles.value,
			dimensionStyles.value,
			competitorTypographyStyles.value,
			props.style
		] as StyleValue
	})

	const rowClasses = computed(() => {
		return [
			'origam-bracket-competitor',
			{
				'origam-bracket-competitor--winner': props.isWinner,
				'origam-bracket-competitor--loser': props.isLoser,
				'origam-bracket-competitor--tbd': isTbd.value,
				'origam-bracket-competitor--forfeit': props.forfeit,
				'origam-bracket-competitor--interactive': props.interactive
			},
			colorClasses.value,
			hoverClasses.value,
			activeClasses.value,
			borderClasses.value,
			roundedClasses.value,
			elevationClasses.value,
			paddingClasses.value,
			marginClasses.value,
			densityClasses.value,
			props.class
		]
	})

	defineExpose({
		filterProps
	})
</script>

<style
		lang="scss"
		scoped
>
	.origam-bracket-competitor {
		@at-root :global(#{&}) {
			display: flex;
			flex-direction: row;
			align-items: center;
			gap: var(--origam-bracket-competitor---gap, 8px);
			min-height: var(--origam-bracket-competitor---height, 36px);
		}

		// #C2 — zero-specificity default so a scale-driven utility class
		// (`.origam--p-4` from `padding="4"`) wins the cascade. Without
		// `:where()`, this scoped rule's [data-v-hash] pushes it to (0,2,0),
		// beating the utility's (0,1,0), and the `padding` prop's scale
		// form goes silently inert.
		:where(&) {
			padding-block: var(--origam-bracket-competitor---padding-block, 4px);
			padding-inline: var(--origam-bracket-competitor---padding-inline, 12px);
		}

		@at-root :global(#{&}) {
			font-size: var(--origam-bracket-competitor---font-size, 0.875rem);
			font-weight: var(--origam-bracket-competitor---font-weight, 400);
			color: var(--origam-bracket-competitor---color, currentColor);
			background-color: var(--origam-bracket-competitor---background-color, transparent);
			appearance: none;
			transition: background-color 120ms ease, color 120ms ease;
			user-select: none;
		}

		&__seed {
			@at-root :global(#{&}) {
				min-width: var(--origam-bracket-seed---min-width, 20px);
				font-size: var(--origam-bracket-seed---font-size, 0.75rem);
				font-weight: var(--origam-bracket-seed---font-weight, 500);
				color: var(--origam-bracket-seed---color, var(--origam-color__text---secondary));
				text-align: end;
				flex: 0 0 auto;
			}
		}

		&__avatar {
			@at-root :global(#{&}) {
				width: var(--origam-bracket-avatar---size, 20px);
				height: var(--origam-bracket-avatar---size, 20px);
				border-radius: var(--origam-bracket-avatar---border-radius, 9999px);
				object-fit: cover;
				flex: 0 0 auto;
			}
		}

		&__name {
			@at-root :global(#{&}) {
				flex: 1 1 auto;
				min-width: 0;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
			}
		}

		&__advantage {
			@at-root :global(#{&}) {
				flex: 0 0 auto;
				padding-block: var(--origam-bracket-advantage---padding-block, 1px);
				padding-inline: var(--origam-bracket-advantage---padding-inline, 6px);
				font-size: var(--origam-bracket-advantage---font-size, 0.6875rem);
				font-weight: var(--origam-bracket-advantage---font-weight, 700);
				line-height: 1.4;
				color: var(--origam-bracket-advantage---color, var(--origam-color__action--primary---fg, #fff));
				background-color: var(--origam-bracket-advantage---background-color, var(--origam-color__action--primary---bg, #1976d2));
				border-radius: var(--origam-bracket-advantage---border-radius, 9999px);
			}
		}

		&__forfeit {
			@at-root :global(#{&}) {
				flex: 0 0 auto;
				padding-block: 1px;
				padding-inline: 6px;
				font-size: 0.625rem;
				font-weight: 700;
				text-transform: uppercase;
				letter-spacing: 0.04em;
				color: var(--origam-color__feedback--warning---fgSubtle, #b45309);
				border: 1px solid currentColor;
				border-radius: 4px;
			}
		}

		&--forfeit {
			.origam-bracket-competitor__name {
				color: var(--origam-bracket-competitor--forfeit---color, var(--origam-color__text---secondary));
				text-decoration: line-through;
			}
		}

		&__score {
			@at-root :global(#{&}) {
				min-width: var(--origam-bracket-score---min-width, 28px);
				text-align: end;
				font-size: var(--origam-bracket-score---font-size, 0.875rem);
				font-weight: var(--origam-bracket-score---font-weight, 600);
				color: var(--origam-bracket-score---color, currentColor);
				flex: 0 0 auto;
			}
		}

		&--interactive {
			cursor: pointer;

			&:hover {
				background-color: var(--origam-bracket-competitor--hover---background-color, rgba(0, 0, 0, 0.04));
			}

			&:focus-visible {
				outline: 2px solid var(--origam-color__action--primary---bg, #1976d2);
				outline-offset: -2px;
			}
		}

		&--winner {
			color: var(--origam-bracket-competitor--winner---color, currentColor);
			background-color: var(--origam-bracket-competitor--winner---background-color, rgba(25, 118, 210, 0.08));
			font-weight: var(--origam-bracket-competitor--winner---font-weight, 600);

			.origam-bracket-competitor__score {
				color: var(--origam-bracket-competitor--winner---color, currentColor);
			}
		}

		&--loser {
			color: var(--origam-bracket-competitor--loser---color, var(--origam-color__text---secondary));
		}

		&--tbd {
			color: var(--origam-bracket-competitor--pending---color, var(--origam-color__text---secondary));
			font-style: var(--origam-bracket-competitor--pending---font-style, italic);
		}

		&--density-compact {
			--origam-bracket-competitor---height: 28px;
			--origam-bracket-competitor---padding-block: 2px;
			--origam-bracket-competitor---font-size: 0.8125rem;
		}

		&--density-comfortable {
			--origam-bracket-competitor---height: 44px;
			--origam-bracket-competitor---padding-block: 8px;
		}
	}
</style>

<style>
	:root {
		--origam-bracket-competitor---height: 36px;
		--origam-bracket-competitor---padding-block: 4px;
		--origam-bracket-competitor---padding-inline: 12px;
		--origam-bracket-competitor---gap: 8px;
		--origam-bracket-competitor---font-size: 0.875rem;
		--origam-bracket-competitor---font-weight: 400;
		--origam-bracket-avatar---size: 20px;
		--origam-bracket-avatar---border-radius: 9999px;
		--origam-bracket-score---min-width: 28px;
		--origam-bracket-score---font-size: 0.875rem;
		--origam-bracket-score---font-weight: 600;
		--origam-bracket-seed---min-width: 20px;
		--origam-bracket-seed---font-size: 0.75rem;
		--origam-bracket-seed---font-weight: 500;
	}
</style>
