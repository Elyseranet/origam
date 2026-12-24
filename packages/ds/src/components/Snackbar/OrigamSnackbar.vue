<template>
  <origam-overlay
    :id="id"
    ref="origamOverlayRef"
    v-model="isActive"
    class="origam-snackbar"
    :content-props="contentProps"
    :scrim="false"
    :scroll-strategy="SCROLL_STRATEGIES.NONE"
    disable-global-stack
    no-click-animation
    persistent
    v-bind="{ ...overlayProps, ...scopeId }"
    @touchend="handleTouchend"
    @touchstart-passive="handleTouchstart"
  >
    <template #default>
      <span
        key="underlay"
        class="origam-snackbar__underlay"
      />

      <div
        v-if="timer"
        :key="`timer-${timerKey}`"
        :class="snackbarTimerClasses"
        :style="{ '--origam-snackbar__timer---duration': `${timeout}ms` }"
      >
        <div class="origam-snackbar__timer-bar"/>
      </div>

      <origam-snackbar-item
        :dismissible="false"
        :icon="icon || undefined"
        :intent="snackbarIntent"
        :message="text"
        :class="snackbarItemExtraClasses"
      >
        <template
          v-if="slots['prepend']"
          #prepend
        >
          <slot name="prepend"/>
        </template>

        <template
          v-if="slots['title']"
          #title
        >
          <slot name="title"/>
        </template>

        <template
          v-if="slots['text'] || slots['message']"
          #message
        >
          <slot name="text"/>
          <slot name="message"/>
        </template>

        <slot/>

        <template
          v-if="slots['action']"
          #actions
        >
          <slot
            name="action"
            v-bind="actionSlotProps"
          />
        </template>
      </origam-snackbar-item>
    </template>
  </origam-overlay>
</template>

<script
  lang="ts"
  setup
>
  import {
    computed,
    inject,
    mergeProps,
    onBeforeUnmount,
    onMounted,
    ref,
    shallowRef,
    StyleValue,
    toHandlers,
    useSlots,
    watch,
    watchEffect
  } from 'vue'
  import OrigamOverlay from '../Overlay/OrigamOverlay.vue'
  import OrigamSnack from '../Transition/OrigamSnack.vue'
  import OrigamSnackbarItem from './OrigamSnackbarItem.vue'

  import { useLayoutMain } from '../../composables/Commons/layout.composable'
  import { usePosition } from '../../composables/Commons/position.composable'
  import { usePassedProps } from '../../composables/Commons/passedProps.composable'
  import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
  import { useScopeId } from '../../composables/Commons/scopeId.composable'
  import { useSnackbarHold } from '../../composables/Snackbar/snackbarHold.composable'
  import { useStateEffect } from '../../composables/Commons/stateEffect.composable'
  import { useStatus } from '../../composables/Commons/status.composable'
  import { useStyle } from '../../composables/Commons/style.composable'
  import { useToggleScope } from '../../composables/Commons/toggleScope.composable'
  import { useVModel } from '../../composables/Commons/vModel.composable'

  import { ORIGAM_LAYOUT_KEY } from '../../consts/Commons/layout.const'

  import { SCROLL_STRATEGIES } from '../../enums/Commons/scroll.enum'

  import type { ISnackbarEmits, ISnackbarProps, ISnackbarSlots } from '../../interfaces/Snackbar/snackbar.interface'

  import type { TIntent } from '../../types/Commons/intent.type'
  import type { TOrigamOverlay } from '../../types/Overlay/overlay.type'
  import type { TTransitionProps } from '../../types/Transition/transition.type'

  import { forwardRefs } from '../../utils/Commons/forwardRefs.util'

  /*********************************************************
   * Global
   *
   * @description
   * Props with defaults and filterProps utility.
   ********************************************************/
  const props = withDefaults(defineProps<ISnackbarProps>(), {
    timeout: 5000,
    location: 'bottom',
    border: true,
    rounded: true,
    elevation: 1,
    transition: () => ({
      component: OrigamSnack
    }) as unknown as TTransitionProps
  })

  defineSlots<ISnackbarSlots>()

  defineEmits<ISnackbarEmits>()

  const { filterProps } = useProps<ISnackbarProps>(props)

  const slots = useSlots()

  /*********************************************************
   * Value & Countdown
   *
   * @description
   * v-model active state, countdown timer, and auto-dismiss
   * timeout management.
   ********************************************************/

  const isActive = useVModel(props, 'modelValue')
  /*********************************************************
   * Action slot props
   *
   * @description
   * A plain object keeps the ref: `{ isActive }` in the template would hand the slot a boolean.
   ********************************************************/
  const actionSlotProps = { isActive }

  /*********************************************************
   * Composables
   ********************************************************/

  const { positionClasses } = usePosition(props)
  const { scopeId } = useScopeId()

  /*********************************************************
   * Icon / Status
   ********************************************************/

  const { icon, statusClasses } = useStatus(props)

  const origamOverlayRef = ref<TOrigamOverlay>()
  const startY = shallowRef(0)
  const mainStyles = ref()
  const hasLayout = inject(ORIGAM_LAYOUT_KEY, undefined)

  const timerKey = shallowRef(0)

  useToggleScope(() => !!hasLayout, () => {
    const layout = useLayoutMain()

    watchEffect(() => {
      mainStyles.value = layout.mainStyles.value
    })
  })

  let activeTimeout = -1
  let remaining = 0
  let startedAt = 0

  const clearTimeout = () => {
    window.clearTimeout(activeTimeout)
  }
  const resumeTimeout = () => {
    if (!isActive.value || Number(props.timeout) === -1) return

    startedAt = Date.now()
    activeTimeout = window.setTimeout(() => {
      isActive.value = false
    }, remaining)
  }
  const pauseTimeout = () => {
    clearTimeout()
    if (startedAt) remaining -= Date.now() - startedAt
    startedAt = 0
  }

  const { isHeld, listeners: holdListeners, release, restoreFocus } = useSnackbarHold(pauseTimeout, resumeTimeout)

  const startTimeout = () => {
    clearTimeout()
    remaining = Number(props.timeout)
    startedAt = 0

    if (!isActive.value || remaining === -1) return

    timerKey.value++

    if (!isHeld.value) resumeTimeout()
  }

  watch(isActive, (active) => {
    if (!active) {
      restoreFocus()
      release()
    }

    startTimeout()
  })
  watch(() => props.timeout, startTimeout)

  onMounted(() => {
    if (isActive.value) startTimeout()
  })

  /*********************************************************
   * Teardown (#706)
   *
   * @description
   * `startTimeout` arms a `window.setTimeout` for the whole snackbar
   * duration (seconds), and nothing used to cancel it on unmount — only
   * hovering did. The timer therefore outlived the component, and under
   * Vitest it could fire after the jsdom environment was torn down,
   * where `window` no longer exists: an unhandled error that fails the
   * entire run without a single red test.
   ********************************************************/
  onBeforeUnmount(clearTimeout)

  /*********************************************************
   * Interaction
   *
   * @description
   * Swipe-to-dismiss touch handling.
   ********************************************************/

  const handleTouchstart = (event: TouchEvent) => {
    startY.value = event.touches[0].clientY
  }
  const handleTouchend = (event: TouchEvent) => {
    if (Math.abs(startY.value - event.changedTouches[0].clientY) > 50) {
      isActive.value = false
    }
  }

  /*********************************************************
   * Intent bridge
   *
   * @description
   * OrigamSnackbarItem uses `intent` (TIntent). OrigamSnackbar
   * uses `status` (TStatus). The `status` values map 1-to-1 to
   * intent token names in the DS, so we cast directly.
   ********************************************************/
  const snackbarIntent = computed<TIntent | undefined>(() => {
    if (!props.status) return undefined

    return props.status as unknown as TIntent
  })

  /*********************************************************
   * Color & state effects
   ********************************************************/

  /*********************************************************
   * @description
   * #1744 — `statusForcesIntent` is off (like Alert, #1654): `status` stops
   * painting an inline intent over the status tokens
   * `--origam-snackbar--{status}---bg/fg/border`, and an explicit `bgColor` /
   * `color` wins. The status surface comes from the wrapper's status class.
   ********************************************************/
  const {
    colorClasses, colorStyles,
    roundedClasses, roundedStyles,
    borderClasses, borderStyles,
    paddingClasses, paddingStyles,
    marginClasses, marginStyles,
    elevationClasses
  } = useStateEffect(props, undefined, undefined, undefined, undefined, undefined, {statusForcesIntent: false})

  const wasPropPassed = usePassedProps(props)

  /*********************************************************
   * Forwarded props
   ********************************************************/

  const overlayProps = computed(() => {
    return pickPassed(filterPropsOf(OrigamOverlay, props, [ 'class', 'style', 'id', 'contentProps', 'modelValue', 'disableGlobalStack', 'noClickAnimation', 'persistent', 'scrim', 'scrollStrategy' ]), wasPropPassed, OrigamOverlay)
  })

  const contentProps = computed(() => {
    return mergeProps({
      class: [
        'origam-snackbar__wrapper',
        statusClasses.value,
        colorClasses.value
      ],
      style: [
        colorStyles.value,
        roundedStyles.value,
        borderStyles.value,
        paddingStyles.value,
        marginStyles.value
      ],
      ...toHandlers(holdListeners)
    }, props.contentProps)
  })

  /*********************************************************
   * Class & Style
   *
   * @description
   * Root element location/position classes.
   * Extra classes forwarded to OrigamSnackbarItem to honour
   * border-radius, border, elevation, status theming applied
   * at the snackbar level.
   ********************************************************/
  const locationClasses = computed(() => {
    return props.location.split(' ').reduce((acc, loc) => {
      acc[`origam-snackbar--${ loc }`] = true

      return acc
    }, {} as Record<string, any>)
  })

  const snackbarStyles = computed(() => {
    return [
      mainStyles.value,
      props.style
    ] as StyleValue
  })

  const snackbarTimerClasses = computed(() => {
    return [
      'origam-snackbar__timer',
      { 'origam-snackbar__timer--paused': isHeld.value }
    ]
  })

  // Extra modifier classes forwarded to OrigamSnackbarItem so that
  // BEM modifiers (multi-line, vertical, status) still live on the
  // visible item element. These do NOT carry the full item class set —
  // OrigamSnackbarItem owns its own root classes.
  const snackbarItemExtraClasses = computed(() => {
    return [
      {
        'origam-snackbar__item--multi-line': props.multiLine && !props.vertical,
        'origam-snackbar__item--timer': !!props.timer,
        'origam-snackbar__item--vertical': props.vertical
      },
      locationClasses.value,
      positionClasses.value,
      roundedClasses.value,
      borderClasses.value,
      paddingClasses.value,
      marginClasses.value,
      elevationClasses.value,
      statusClasses.value,
      props.class
    ]
  })

  /*********************************************************
   * useStyle
   *
   * @description
   * #381 — the `id` returned by useStyle is a GENERATED identifier,
   * only meant for the scoped stylesheet selector. Without
   * `() => props.id` here, it shadowed the `id` PROP of the same
   * name: the template's `:id="id"` on <origam-overlay> rendered
   * the generated id, never the consumer's.
   ********************************************************/
  const { id, css, load, isLoaded, unload } = useStyle(snackbarStyles, () => props.id)

  /*********************************************************
   * Undeclared CSS variables (#598)
   *
   * @description
   * `--origam-snackbar__timer---duration` is written per instance;
   * `--origam-snackbar__timer-bar---background-color` falls back to
   * `currentColor`.
   ********************************************************/

  /*********************************************************
   * Expose
   ********************************************************/
  defineExpose(forwardRefs({
    filterProps,
    css,
    id,
    load,
    unload,
    isLoaded
  }, origamOverlayRef))
</script>

<style
  lang="scss"
  scoped
>
  .origam-snackbar {
    $this: &;

    justify-content: center;
    z-index: var(--origam-snackbar---z-index, var(--origam-zIndex---toast, 1060));
    margin: var(--origam-snackbar---margin, 8px);
    margin-inline-end: calc(var(--origam-snackbar---margin, 8px) + 0px);

    &:not(#{$this}--center) {
      &:not(#{$this}--top) {
        align-items: flex-end;
      }
    }

    :deep(#{$this}__wrapper) {
      align-items: center;
      display: flex;
      max-width: var(--origam-snackbar__wrapper---max-width, 672px);
      min-height: var(--origam-snackbar__wrapper---min-height, 48px);
      min-width: var(--origam-snackbar__wrapper---min-width, 344px);
      overflow: hidden;
      padding: 0;
    }

    &__underlay {
      @at-root :global(#{&}) {
      	position: absolute;
      }
    }

    :deep(.origam-snackbar-item) {
      flex-grow: 1;
      min-width: unset;
      max-width: unset;
      border-radius: 0;
      box-shadow: none;
      // The wrapper owns the surface and the text colour (status, tonal, bgColor).
      background-color: transparent;
      color: inherit;
    }

    &__timer {
      @at-root :global(#{&}) {
      	width: 100%;
	      height: var(--origam-snackbar__timer---height, 3px);
	      position: absolute;
	      top: 0;
	      left: 0;
	      overflow: hidden;
	      pointer-events: none;
      }

      &-bar {
        @at-root :global(#{&}) {
        	width: 100%;
	        height: 100%;
	        background-color: var(--origam-snackbar__timer-bar---background-color, currentColor);
	        opacity: var(--origam-snackbar__timer-bar---opacity, 0.5);
	        transform-origin: left center;
	        animation: origam-snackbar__timer-shrink var(--origam-snackbar__timer---duration, 5000ms) linear forwards;
	        will-change: transform;
        }
      }

      &--paused &-bar {
        animation-play-state: paused;
      }
    }

    @keyframes origam-snackbar__timer-shrink {
      from {
        transform: scaleX(1);
      }
      to {
        transform: scaleX(0);
      }
    }

    &--border {
      :deep(#{$this}__wrapper) {
        border-width: var(--origam-snackbar__wrapper---border-width, thin);
        border-style: var(--origam-snackbar__wrapper---border-style, solid);
      }
    }

    // #1744 — the wrapper owns the status surface. It carries the status class
    // (`origam-snackbar--{status}`), and reads the status tokens, which a theme
    // can redeclare; an explicit `bgColor` / `color` / `tonal` is inline and wins.
    @each $status, $token in (success: success, info: info, warning: warning, error: danger) {
      :deep(#{$this}__wrapper#{$this}--#{$status}) {
        background-color: var(--origam-snackbar--#{$token}---bg, var(--origam-color__feedback--#{$token}---bg));
        border-color: var(--origam-snackbar--#{$token}---border, var(--origam-color__feedback--#{$token}---border));
        color: var(--origam-snackbar--#{$token}---fg, var(--origam-color__feedback--#{$token}---fg));

        #{$this}__timer-bar {
          background-color: var(--origam-snackbar--#{$token}---border, var(--origam-color__feedback--#{$token}---border));
          opacity: var(--origam-snackbar__timer-bar---opacity-status, 0.7);
        }
      }
    }

    &--rounded {
      :deep(#{$this}__wrapper) {
        border-radius: var(--origam-snackbar__wrapper---border-radius, 4px);
      }
    }

    &--absolute {
      position: absolute;
      z-index: var(--origam-snackbar--absolute---z-index, var(--origam-zIndex---raised, 1));
    }

    &__item--multi-line {
      :deep(#{$this}__wrapper) {
        min-height: var(--origam-snackbar--multi-line---wrapper-min-height, 68px);
      }
    }

    &__item--vertical {
      :deep(#{$this}__wrapper) {
        flex-direction: column;

        .origam-snackbar-item__actions {
          align-self: flex-end;
          margin-bottom: var(--origam-snackbar--vertical---actions-margin-bottom, 8px);
        }
      }
    }

    &--center {
      align-items: center;
      justify-content: center;
    }

    &--top {
      align-items: flex-start;
    }

    &--bottom {
      align-items: flex-end;
    }

    &--left,
    &--start {
      justify-content: flex-start;
    }

    &--right, &--end {
      justify-content: flex-end;
    }
  }
</style>
