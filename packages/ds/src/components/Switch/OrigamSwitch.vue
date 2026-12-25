<template>
  <origam-input
    :id="id"
    ref="origamInputRef"
    v-model="model"
    :class="switchClasses"
    :focused="isFocused"
    :style="switchStyles"
    v-bind="{ ...rootAttrs, ...inputProps }"
  >
    <template #default="{id, messagesId, isDisabled, isReadonly, isValid}">
      <origam-selection-control
        :id="id"
        ref="origamSelectionControlRef"
        v-model="model"
        :aria-checked="indeterminate ? 'mixed' : undefined"
        :aria-describedby="messagesId"
        :disabled="isDisabled"
        :readonly="isReadonly"
        type="checkbox"
        v-bind="{ ...controlProps, ...controlAttrs }"
        @blur="handleBlur"
        @click:label="handleClickLabel"
        @focus="handleFocus"
        @update:model-value="handleChange"
      >
        <template #default="{bgColor: scBgColor, color: scColor}">
          <origam-switch-track
            ref="origamSwitchTrackRef"
            :bg-color="resolveTrackColor(scBgColor, scColor)"
            :disabled="isDisabled"
            :error="isValid === false"
            :inset="inset"
            :is-valid="isValid"
            :model-value="model"
            :readonly="isReadonly"
            v-bind="{ ...trackProps }"
            @click="handleTrackClick"
          >
            <template
              v-if="slots['track.true']"
              #track.true="slotProps"
            >
              <slot
                name="track.true"
                v-bind="slotProps"
              />
            </template>

            <template
              v-if="slots['track.false']"
              #track.false="slotProps"
            >
              <slot
                name="track.false"
                v-bind="slotProps"
              />
            </template>

            <template
              v-if="isLineLoading"
              #overlay
            >
              <origam-progress
                :active="loaderConfig.isActive"
                :color="color"
                :indeterminate="loaderConfig.indeterminate"
                :label="loadingText"
                :model-value="loaderConfig.modelValue"
                :type="PROGRESS_TYPE.LINEAR"
                class="origam-switch__progress origam-switch__progress--linear"
                data-cy="origam-switch-progress-linear"
                v-bind="loaderConfig.overrides"
              />
            </template>
          </origam-switch-track>
        </template>

        <template #input="{model, icon, props: selectionControlProps}">
          <input
            ref="input"
            :aria-checked="selectionControlProps.type === 'checkbox' ? model : undefined"
            :aria-disabled="selectionControlProps.disabled"
            :aria-label="selectionControlProps.label"
            :checked="model"
            v-bind="selectionControlProps"
          />
          <div
            :class="getSwitchThumbClasses(icon)"
            :style="switchThumbStyles"
          >
            <origam-translate-scale>
              <div
                v-if="hasCircularLoading"
                class="origam-switch__loader"
              >
                <slot name="loader">
                  <origam-progress
                    :active="loaderConfig.isActive"
                    :color="color"
                    :indeterminate="loaderConfig.indeterminate"
                    :label="loadingText"
                    :model-value="loaderConfig.modelValue"
                    :size="SIZES.X_SMALL"
                    :type="PROGRESS_TYPE.CIRCULAR"
                    class="origam-switch__progress origam-switch__progress--circular"
                    thickness="2"
                    v-bind="loaderConfig.overrides"
                  />
                </slot>
              </div>

              <origam-icon
                v-else-if="icon"
                :icon="icon"
                size="x-small"
              />
            </origam-translate-scale>
          </div>
        </template>
      </origam-selection-control>
    </template>
  </origam-input>
</template>

<script
  lang="ts"
  setup
>
  import { computed, ref, StyleValue, useAttrs, useSlots } from 'vue'
  import OrigamIcon from '../Icon/OrigamIcon.vue'
  import OrigamInput from '../Input/OrigamInput.vue'
  import OrigamProgress from '../Progress/OrigamProgress.vue'
  import OrigamSelectionControl from '../SelectionControl/OrigamSelectionControl.vue'
  import OrigamSwitchTrack from './OrigamSwitchTrack.vue'
  import OrigamTranslateScale from '../Transition/OrigamTranslateScale.vue'

  import { useLoader } from '../../composables/Commons/loader.composable'
  import { usePassedProps } from '../../composables/Commons/passedProps.composable'
  import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
  import { useRounded } from '../../composables/Commons/rounded.composable'
  import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
  import { useStateFlag } from '../../composables/Commons/stateFlag.composable'
  import { useStyle } from '../../composables/Commons/style.composable'
  import { useVModel } from '../../composables/Commons/vModel.composable'

  import { DENSITY } from '../../enums/Commons/density.enum'
  import { LOADER_KIND } from '../../enums/Commons/loader.enum'
  import { PROGRESS_TYPE } from '../../enums/Progress/progress.enum'
  import { SIZES } from '../../enums/Commons/size.enum'

  import type { ISwitchProps, ISwitchEmits, ISwitchSlots } from '../../interfaces/Switch/switch.interface'


  import type { TOrigamInput } from '../../types/Input/input.type'
  import type { TOrigamSelectionControl } from '../../types/SelectionControl/selection-control.type'
  import type { TOrigamSwitchTrack } from '../../types/Switch/switch-track.type'

  import { filterInputAttrs } from '../../utils/Input/input.util'
  import { getUid } from '../../utils/Commons/getCurrentInstance.util'
  import { intentTokenBase, isIntent } from '../../utils/Commons/color.util'

  /*********************************************************
   * Global
   *
   * @description
   * Props, emits and composables.
   ********************************************************/

  const props = withDefaults(defineProps<ISwitchProps>(), {
    density: DENSITY.DEFAULT,
    centerAffix: true
  })

  const emits = defineEmits<ISwitchEmits>()

  defineSlots<ISwitchSlots>()


  const { isOn: isHover, config: hoverState } = useStateFlag(props, {state: 'hover'})
  useStateEffect(props, isHover, undefined, hoverState, undefined)
  const { filterProps } = useProps<ISwitchProps>(props)

  const origamSelectionControlRef = ref<TOrigamSelectionControl>()
  const origamInputRef = ref<TOrigamInput>()
  const origamSwitchTrackRef = ref<TOrigamSwitchTrack>()

  /*********************************************************
   * Value
   *
   * @description
   * Model binding, indeterminate state and focus handling.
   ********************************************************/

  const indeterminate = useVModel(props, 'indeterminate')
  const model = useVModel(props, 'modelValue')

  /*********************************************************
   * Track fill (#925 / #1661)
   *
   * @description
   * `color` colore le RAIL a l'etat coche. Un `bgColor` explicite reste prioritaire. Une intention
   * se resout sur `---fgSubtle` (la teinte pensee pour contraster avec la SURFACE, >= 4.5:1) et non
   * sur `---bg` : le `bg` de certaines marques est un voile ou un pastel (cartoon, glass) qui ne tient
   * pas 3:1 contre la page. `neutral` / `secondary` / `ghost` n'ont pas de `fgSubtle` : leur `---fg`.
   ********************************************************/
  const resolveTrackColor = (scBgColor?: unknown, scColor?: unknown) => {
    if (scBgColor) return scBgColor as string
    if (!model.value || !scColor) return undefined
    if (!isIntent(scColor as string)) return scColor as string
    const intent = scColor as Parameters<typeof intentTokenBase>[0]
    const slot = ['neutral', 'secondary', 'ghost'].includes(intent) ? 'fg' : 'fgSubtle'
    return `var(--origam-color__${intentTokenBase(intent)}---${slot}, var(--origam-switch__track---background-color))`
  }

  /*********************************************************
   * Effect
   ********************************************************/

  const { isOn: isFocused, set: handleFocus, unset: handleBlur } = useStateFlag(props, {state: 'focus', source: 'focused'})
  const attrs = useAttrs()
  const slots = useSlots()

  const { loaderClasses, loaderConfig } = useLoader(props, LOADER_KIND.CIRCULAR)

  const uid = getUid()
  const id = computed(() => {
    return props.id || `switch-${ uid }`
  })

  /*********************************************************
   * Event handlers
   *
   * @description
   * Change and track-click handlers.
   ********************************************************/

  const handleChange = () => {
    if (indeterminate.value) {
      indeterminate.value = false
    }
  }
  /*********************************************************
   * Label click forwarded up — mirrors OrigamRadioBtn/OrigamRadio.
   *
   * @description
   * `ISwitchEmits` extends `IClickLabelEmits`, but nothing ever wired
   * `<origam-selection-control>`'s own `click:label` (fired from the
   * native `<label>` click, see `OrigamSelectionControl.vue`) up to this
   * component — the declaration was dead: consumers binding
   * `@click:label` on `<origam-switch>` never received anything (LOT 3,
   * unemitted-declarations guard).
   ********************************************************/
  const handleClickLabel = (e: MouseEvent) => {
    emits('click:label', e)
  }
  const handleTrackClick = (_e: MouseEvent) => {
    // `OrigamSwitchTrack` already calls `stopPropagation` /
    // `preventDefault` on the native event before emitting — we just
    // need to forward the click to the hidden `<input>` so the
    // SelectionControl picks it up and toggles `model`.
    ;(origamSelectionControlRef.value as any)?.inputRef?.click()
  }

  /*********************************************************
   * Props forwarding
   *
   * @description
   * Filtered attrs and props passed down to inner components.
   * `color` and `bgColor` are STRICTLY scoped to the SelectionControl
   * (track / thumb / label). Stripping them from `inputProps` prevents
   * `OrigamInput` (the outer row wrapper) from also applying them as
   * `background-color` on its root — pre-fix the consumer's
   * `bg-color="success"` painted the entire switch row green
   * (including the label area), instead of just the track.
   ********************************************************/

  /*********************************************************
   * Attrs distribution — REACTIVE, not a setup snapshot — #1905
   *
   * @description
   * A one-shot destructure of `filterInputAttrs(attrs)` froze the
   * distribution at mount. Same fix as OrigamTextField (#938).
   ********************************************************/
  const filteredAttrs = computed(() => filterInputAttrs(attrs))
  const rootAttrs = computed(() => filteredAttrs.value[0])
  const controlAttrs = computed(() => filteredAttrs.value[1])

  const wasPropPassed = usePassedProps(props)

  /*********************************************************
   * Forwarded props
   ********************************************************/

  const inputProps = computed(() => {
    return pickPassed(filterPropsOf(OrigamInput, props, [ 'modelValue', 'class', 'focused', 'id', 'style', 'color', 'bgColor' ]), wasPropPassed, OrigamInput)
  })
  const controlProps = computed(() => {
    return pickPassed(filterPropsOf(OrigamSelectionControl, props, [ 'modelValue', 'type', 'disabled', 'readonly', 'class', 'style', 'id' ]), wasPropPassed, OrigamSelectionControl)
  })

  // Props-first (lot 4 theming fix) — `border`/`rounded`/`elevation` are
  // declared on `ISwitchProps` (Commons interfaces) AND now on
  // `ISwitchTrackProps`; `filterProps` auto-forwards only the prop names
  // the track actually declares, so this stays in sync automatically as
  // the track's surface grows. Everything already bound explicitly above
  // (`bgColor`, `disabled`, `readonly`, `error`, `inset`, `isValid`,
  // `modelValue`) is excluded here so this generic forward can never
  // clobber those computed (`isDisabled`/`isReadonly`) values.
  const trackProps = computed(() => {
    return pickPassed(filterPropsOf(OrigamSwitchTrack, props, [ 'modelValue', 'disabled', 'readonly', 'error', 'inset', 'isValid', 'bgColor', 'color', 'class', 'style', 'id' ]), wasPropPassed, OrigamSwitchTrack)
  })

  /*********************************************************
   * Loader
   *
   * @description
   * Derived flags combining slot and prop loading states.
   ********************************************************/

  /**
   * True when the active loader kind is `'line'` — a thin linear
   * progress that overlays the track at the switch's full width
   * (52 × 32 footprint). The value and the label always stay
   * rendered — a save in flight never replaces the control:
   *   - `'circular'`  → spinning circle INSIDE the thumb (default).
   *   - `'line'`      → indeterminate line ACROSS the track.
   */
  const isLineLoading = computed(() => {
    return loaderConfig.value.isActive && loaderConfig.value.kind === 'line'
  })

  /**
   * True when the thumb itself should host the spinner — i.e. any
   * active loader EXCEPT the line variant (which lives on the
   * track).
   */
  const hasCircularLoading = computed(() => {
    if (slots.loader) return true
    const cfg = loaderConfig.value
    return cfg.isActive && cfg.kind !== 'line'
  })

  /*********************************************************
   * Class & Style
   *
   * @description
   * Root element classes and inline styles.
   ********************************************************/

  const switchStyles = computed(() => {
    return [
      props.style
    ] as StyleValue
  })

  // The thumb follows the SAME `rounded` config as the track (lot 4
  // fix) — a themed switch with a low-rounded track (e.g. geek's
  // `rounded: 'sm'`) previously kept a perfect circle thumb regardless,
  // reading as visually inconsistent ("track is square-ish, thumb is
  // still a dot"). Reuses `useRounded` directly against `props` (the
  // exact same source value forwarded to the track via `trackProps`),
  // so track and thumb can never drift out of sync. Emits an inline
  // `border-radius` declaration only when `rounded` is actually set —
  // unset/default falls through to the existing CSS fallback
  // (`var(--origam-switch__thumb---border-radius, 50%)`, a full
  // circle), so this is additive and changes nothing for switches that
  // don't configure `rounded`. Bound on the thumb's OWN `:style`, not
  // the wrapper's — the documented Switch-thumb v2.0→v2.1 regression
  // was about `[style*="color:"]` on `.origam-selection-control__wrapper`
  // specifically, unaffected by an unrelated attribute on a different
  // element.
  const { roundedStyles: thumbRoundedStyles } = useRounded(props, 'origam-switch__thumb')
  const switchThumbStyles = computed(() => {
    return [
      thumbRoundedStyles.value
    ] as StyleValue
  })
  const getSwitchThumbClasses = (icon: unknown) => {
    return [
      'origam-switch__thumb',
      { 'origam-switch__thumb--filled': !!icon || loaderConfig.value.isActive }
    ]
  }
  const switchClasses = computed(() => {
    return [
      'origam-switch',
      {
        'origam-switch--inset': props.inset,
        'origam-switch--indeterminate': indeterminate.value
      },
      loaderClasses.value,
      props.class
    ]
  })
  const { id: styleId, css, load, isLoaded, unload } = useStyle(switchStyles)


  /*********************************************************
   * Undeclared CSS variables (#598)
   *
   * @description
   * `--origam-input---density`: written per instance by the density
   * modifier classes (see OrigamField); it is instance data, not a
   * theme default.
   ********************************************************/

  /*********************************************************
   * Expose
   *
   * @description
   * Public API surface exposed to parent components.
   ********************************************************/

  defineExpose({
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
  .origam-switch {
    $this: &;

    :deep(.origam-label) {
      padding-inline-start: 10px;
    }

    &__progress--linear {
      position: absolute !important;
      inset: 0 !important;
      width: 100% !important;
      height: 100% !important;
      line-height: 1 !important;
      border-radius: inherit;
      pointer-events: none;
      z-index: 0;
      overflow: hidden;

      :deep(.origam-progress__background),
      :deep(.origam-progress__loader),
      :deep(.origam-progress__bar) {
        height: 100% !important;
      }
    }

    &__loader {
      @at-root :global(#{&}) {
      	display: flex;
      }

      .origam-progress {
        color: currentColor;
      }
    }

    .origam-selection-control {
      min-height: calc(var(--origam-switch__selection-control---min-height, 56px) + var(--origam-input---density, 0px));

      :deep(.origam-selection-control__wrapper) {
        width: max-content;
        height: max-content;
        min-width: calc(40px + 1.5 * var(--origam-selection-control---density, 0px));
        min-height: calc(40px + 1.5 * var(--origam-selection-control---density, 0px));
      }

      :deep(.origam-selection-control__input) {
        border-radius: 50%;
        transition: 0.2s transform cubic-bezier(0.4, 0, 0.2, 1);
        position: absolute;
        transform: translateX(-10px);

        .origam-icon {
          position: absolute;
        }
      }

      &--dirty {
        :deep(.origam-selection-control__input) {
          transform: translateX(10px);
        }
      }

      &--error {
        &:not(.origam-selection-control--disabled) {
          #{$this}__thumb {
            background-color: var(--origam-switch__thumb---background-color-error, rgba(255, 0, 0, 1));
            color: var(--origam-switch__thumb---color-error, rgba(255, 255, 255, 1));
          }
        }
      }

      /*
       * ⛔ MEASURED (Chromium, /why-origam demo, all 8 marketing identities,
       * light + dark, checked + unchecked): `OrigamSelectionControl`'s shared
       * `&--focus-visible` rule draws its outline on
       * `.origam-selection-control__input` — a ~28px square hit-area that is
       * a SIBLING of `.origam-switch-track` (rendered via the `default`
       * slot), never a descendant. The track's `overflow: hidden` therefore
       * can never clip that outline, and because the square hit-area is
       * already taller than the track (24px default / 32px inset) and offset
       * by the thumb's hardcoded ±10px `translateX`, the ring visibly
       * detaches from the track: 8px past its top/bottom edge and 8px past
       * whichever side the thumb isn't currently near (right when ON, left
       * when OFF) on every identity, `material` included — its own
       * screenshot simply wasn't captured while focused.
       *
       * For Checkbox/Radio the square hit-area IS the visible control, so
       * the shared rule is correct there and stays untouched
       * (`OrigamSelectionControl.vue` is not modified). For Switch the
       * visible control is the elongated track, so the ring is moved onto
       * `.origam-switch-track` instead — same two tokens the shared rule
       * already reads (`--origam-border__width---2`,
       * `--origam-color__border---focus`), just retargeted to the shape a
       * switch actually is. Native `outline` already follows an element's
       * own `border-radius` in every supported browser, so the ring traces
       * the track's real shape (pill / rounded / square per `rounded` prop)
       * with no extra CSS.
       */
      &--focus-visible {
        :deep(.origam-selection-control__input) {
          outline: none;
        }

        :deep(.origam-switch-track) {
          outline: var(--origam-border__width---2, 2px) solid var(--origam-color__border---focus, currentColor);
          outline-offset: var(--origam-space---1, 2px);
        }
      }
    }

    &.origam-input {
      flex: 0 1 auto;

      &--vertical {
        :deep(.origam-label) {
          min-width: max-content;
        }

        :deep(.origam-selection-control__wrapper) {
          transform: rotate(-90deg);
        }
      }
    }

    /*
     * #925 / #1661 — `color` colore le RAIL a l'etat coche (via `bgColor` sur le track, voir le
     * template) ; le pouce reste TOUJOURS clair. Avant : le pouce prenait `currentColor` (la teinte
     * de l'intention) sur un rail neutre, soit 1.14:1 (WCAG 1.4.11) sur 12 des 16 configurations.
     * Les anciennes regles `:has(.origam--color-*)` qui peignaient le pouce ont ete supprimees.
     */
    /*
     * ⛔ #595 — DOUZE tokens `--origam-switch__*` que les feuilles declarent
     * et que ce SCSS ne lit PAS. Mesure du 2026-09-27 : dans les douze cas la
     * feuille decrit une intention de design que le SCSS n a jamais
     * implementee, et la cabler DEPLACERAIT le rendu. Ils restent donc en
     * baseline `token-var-channels-dormant.json`, ici est la raison :
     *
     *   · (#925 : `__thumb---background-color-checked` est desormais LU, voir la regle `--dirty`) ;
     *   · `__thumb---background-color-disabled` (surface---overlay),
     *     `__thumb---box-shadow` (shadow---sm) — aucune declaration
     *     correspondante n existe sur le pouce (ni fond desactive, ni ombre) :
     *     les ajouter serait ajouter une propriete ABSENTE du rendu, ce que la
     *     regle de securite de #550 interdit apres un revert ;
     *   · `__thumb---transition-duration` (motion---medium) — la transition du
     *     pouce est un raccourci multi-proprietes ecrit en dur a 0.15s/0.2s ;
     *   · `__thumb---translate-distance` (20px) — le deplacement est pose en
     *     `translateX(±10px)` sur `.origam-selection-control__input`, soit la
     *     MOITIE du token. Cabler par le nom exigerait un `calc()` derive ;
     *   · `__track---background-color-checked` (action--primary---bg) — le rail
     *     coche est peint par `bgColor` / la classe utilitaire, pas par une
     *     regle `--dirty` ;
     *   · `__input---opacity` (0) — aucune classe `.origam-switch__input` :
     *     l input natif appartient a `OrigamSelectionControl` ;
     *   · les cinq `__label---*` (color, color-disabled, color-error,
     *     font-size, padding-inline) — le libelle est rendu par `OrigamLabel`,
     *     qui lit `--origam-label---*`. La seule regle que Switch pose sur lui
     *     est `padding-inline-start: 10px`, quand le token vaut `space---2`
     *     (8px) : cabler decalerait chaque libelle de 2px, et le nom
     *     `padding-inline` mentirait sur une regle qui ne touche que `-start`.
     */
    &__thumb {
      @at-root :global(#{&}) {
      	align-items: center;
	      background-color: var(--origam-switch__thumb---background-color, rgb(255, 255, 255));
	      color: var(--origam-switch__thumb---color, currentColor);
	      border: 1px solid var(--origam-switch__thumb---border-color, rgba(0, 0, 0, 0.18));
	      border-radius: var(--origam-switch__thumb---border-radius, 50%);
	      display: flex;
	      font-size: 0.75rem;
	      height: var(--origam-switch__thumb---size, 20px);
	      justify-content: center;
	      width: var(--origam-switch__thumb---size, 20px);
	      pointer-events: none;
	      transition: 0.15s 0.05s transform cubic-bezier(0, 0, 0.2, 1), 0.2s color cubic-bezier(0.4, 0, 0.2, 1), 0.2s background-color cubic-bezier(0.4, 0, 0.2, 1), 0.2s border-color cubic-bezier(0.4, 0, 0.2, 1);
	      position: relative;
	      overflow: hidden;
      }

      @media (forced-colors: active) {
        background-color: buttontext;
      }
    }

    // #925 — pouce COCHE : lit son jeton (`surface---default`, dormant jusque-la). Il suit donc le mode : clair
    // sur rail sombre, sombre sur rail clair — ce que `__thumb---background-color` (fige par les marques) ne fait pas.
    .origam-selection-control--dirty #{$this}__thumb {
      background-color: var(--origam-switch__thumb---background-color-checked, var(--origam-switch__thumb---background-color, rgb(255, 255, 255)));
      // #277 — `initial` in the sheet: unset, the checked thumb keeps the unchecked size. `--inset` keeps its own.
      height: var(--origam-switch__thumb---size-checked, var(--origam-switch__thumb---size, 20px));
      width: var(--origam-switch__thumb---size-checked, var(--origam-switch__thumb---size, 20px));
    }

    &#{$this}--inset {

      #{$this}__thumb {
        height: 24px;
        width: 24px;
        transform: scale(0.6666666667);

        &--filled {
          transform: none;
        }
      }

      .origam-selection-control {
        &--dirty {
          #{$this}__thumb {
            transform: none;
            transition: 0.15s 0.05s transform cubic-bezier(0, 0, 0.2, 1);
          }
        }

      }

      :deep(.origam-selection-control__wrapper) {
        width: auto;
      }

      &:not(#{$this}--loading) {
        &:not(.origam-input--disabled) {
          .origam-selection-control--dirty {
            #{$this}__thumb {
              @media (forced-colors: active) {
                background-color: highlighttext;
                color: highlighttext;
              }
            }
          }
        }
      }
    }

    &#{$this}--indeterminate {
      :deep(.origam-selection-control__input) {
        transform: scale(0.8);
      }

      #{$this}__thumb {
        transform: scale(0.75);
      }
    }

    &#{$this}--disabled {
      #{$this}__thumb {
        @media (forced-colors: active) {
          background-color: graytext;
          color: graytext;
        }
      }
    }

    &#{$this}--loading {
      #{$this}__thumb {
        @media (forced-colors: active) {
          background-color: canvas;
        }
      }

      &#{$this}--inset,
      &#{$this}--indeterminate {
        #{$this}__thumb {
          @media (forced-colors: active) {
            border-width: 0;
          }
        }
      }
    }

    &:not(.origam-input--loading) {
      &:not(.origam-input--disabled) {
        .origam-selection-control--dirty {
          #{$this}__thumb {
            @media (forced-colors: active) {
              background-color: highlight;
            }
          }
        }
      }
    }

    &:not(.origam-input--disabled) {
      .origam-selection-control--dirty {
        #{$this}__thumb {
          @media (forced-colors: active) {
            color: highlight;
          }
        }
      }
    }
  }
</style>

