import type { IBorderProps } from '../Commons/border.interface'
import type { IBox } from '../Commons/box.interface'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { IParallaxLayerRegistry } from './parallax-layer.interface'
import type { IUseAudioProps } from '../Commons/audio.interface'

import type {
    TParallaxDirection,
    TParallaxEasing,
    TParallaxEvent,
    TParallaxOrigin
} from '../../types/Parallax/parallax.type'
import type { TPoint } from '../../types/Commons/point.type'

import type { Ref } from 'vue'
import type { TAnyString } from '../../types/Commons/commons.type'

// `IColorProps` exposes `color` / `bgColor` hooks. The Parallax SCSS
// already reads `var(--origam-parallax---background-color)` and
// `--color` from the design tokens (added in 2931d43); declaring the
// props here lets the consumer override them per-instance via inline
// styles, matching every other coloured component.
/*********************************************************
 * IParallaxProps
 *
 * @description
 * ⛔ Cette interface etendait `IAudioProps`, la surface COMPLETE
 * d'`<OrigamAudio>` : `playlist`, `tracks`, `waveform`, `controls`, `cover`,
 * `artist`, `album`, `playbackRates`… **29 props declarees et jamais lues**,
 * a elles seules un quart de la baseline `unconsumed-props` du depot.
 *
 * @description
 * `<OrigamParallax>` a bien un `<audio>`, mais minimal : une bande-son de
 * fond, pilotee par la seule URL `audio` et le booleen `playAudio`. C'est
 * exactement ce que `IUseAudioProps` declare, et c'est tout ce que
 * `useAudio(props)` lit — verifie : le composable ne touche que `props.audio`
 * et `props.playAudio`.
 *
 * @description
 * L'`extends IAudioProps` est donc retire. Rupture de type pour qui passait
 * une de ces 29 props — mais elle ne faisait deja rien, silencieusement.
 * Issue #550, critere C1.
 ********************************************************/
export interface IParallaxProps extends ICommonsComponentProps, ITagProps, IColorProps, IBgColorProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps, IDimensionProps, IUseAudioProps {
    /*********************************************************
     * animationDuration
     *
     * @description
     * Deprecated alias of `duration` (ms), removed in v3.0.0. It wins over
     * `duration` when both are set.
     * @deprecated Use `duration` instead.
     *
     * @remarks
     * A one-shot console warning is emitted when it is used.
     ********************************************************/
    animationDuration?: number
    /**
     * Easing curve. Accepts either:
     *  - a TParallaxEasing keyword (`'linear' | 'ease-out' | 'spring'`),
     *    routed through the scroll-driven multi-layer code path,
     *  - or any raw CSS timing-function string (legacy mouse / scroll
     *    transition path, e.g. `'cubic-bezier(...)'`).
     *
     * The keyword form is preferred for new code; the raw string form is
     * kept for backwards compatibility with v2.x.
     */
    easing?: TParallaxEasing | string
    perspective?: number
    event?: TParallaxEvent
    active?: boolean
    duration?: number

    // Phase 4 — multi-layer parallax.

    /**
     * Direction of the parallax effect.
     *  - `'vertical'` (default) → translateY based on vertical scroll progress.
     *  - `'horizontal'`         → translateX based on vertical scroll progress.
     *  - `'both'`               → translate on both axes; on `event="move"`
     *                            this maps to a 2D mouse ratio.
     */
    direction?: TParallaxDirection

    /*********************************************************
     * origin (#1603)
     *
     * @description
     * Where the scroll offset is measured from.
     *  - `'viewport'` (default): relative to the host's centre in the window. A
     *    layer is at offset 0 only when the host is centred, so at rest
     *    (`scrollY = 0`) it is shifted by an amount that depends on the window
     *    height.
     *  - `'page-top'`: relative to the host's position at `scrollY = 0`. Every
     *    layer sits at its static offset at rest, in a window of any height, and
     *    the server render matches (no jump after hydration). Uses the JS path
     *    (the CSS `view()` timeline has no page-top geometry), so
     *    `easing="linear"` no longer selects the CSS path with this value.
     ********************************************************/
    origin?: TParallaxOrigin

    /**
     * Global parallax speed multiplier when no `<OrigamParallaxLayer>` is
     * provided (single-layer mode). Equivalent to wrapping the slot in a
     * single layer with this speed. Default `0.5`.
     */
    speed?: number

    /**
     * Force the parallax effect OFF (translate stays at 0 regardless of
     * scroll / events). Distinct from `active` which only freezes the
     * mouse-driven mode. Useful for SSR, snapshot tests, or `prefers-
     * reduced-motion` integrations.
     */
    disabled?: boolean

    /**
     * Proportion (0 → 1) of the host that must enter the viewport before
     * the parallax effect activates. `0` (default) starts the effect the
     * moment the host's top edge crosses the bottom of the viewport;
     * `0.3` waits until 30% of the host is visible.
     */
    threshold?: number
}

/** Emits fired by `<OrigamParallax>` — mouse/scroll movement lifecycle
 *  and live scroll-progress reporting. */
export interface IParallaxEmits {
    /*********************************************************
     * enter
     *
     * @description
     * Fired when the mouse enters the parallax area (move mode).
     ********************************************************/
    (e: 'enter'): void
    /*********************************************************
     * leave
     *
     * @description
     * Fired when the mouse leaves the parallax area (move mode).
     ********************************************************/
    (e: 'leave'): void
    /*********************************************************
     * scroll-progress
     *
     * @description
     * Fired on scroll with the normalised progress value (0–1).
     ********************************************************/
    (e: 'scroll-progress', progress: number): void
}

/** Slot signatures for `<OrigamParallax>`. */
export interface IParallaxSlots {
    /*********************************************************
     * default
     *
     * @description
     * Layers or elements of the scene, or plain content moved as a single layer.
     ********************************************************/
    default?: () => any
}

export interface IParallaxProvide {
    audioData: Ref<any>
    eventData: Ref<TPoint>
    movement: Ref<{ x: number, y: number, target?: IBox | DOMRect }>
    isMoving: Ref<boolean>
    /*********************************************************
     * attach (#1603)
     *
     * @description
     * A legacy `<OrigamParallaxElement>` announces itself here. The host's
     * `mousemove` / measure handler only does work for those. Returns the detach
     * function.
     ********************************************************/
    attach?: () => () => void
    event: Ref<TParallaxEvent>
    duration: Ref<number>
    easing: Ref<string>
    shape: Ref<IBox | null>
}

/**
 * Provide context exposed by the enriched OrigamParallax to its
 * `<OrigamParallaxLayer>` children. Distinct from the legacy
 * `IParallaxProvide` consumed by `<OrigamParallaxElement>` (kept
 * separate to avoid coupling the two APIs).
 */
export interface IParallaxLayerProvide {
    /*********************************************************
     * direction
     *
     * @description
     * Direction of the movement set on the host.
     ********************************************************/
    direction: Ref<TParallaxDirection>
    /*********************************************************
     * easing
     *
     * @description
     * Easing set on the host.
     ********************************************************/
    easing: Ref<TParallaxEasing | TAnyString>
    /*********************************************************
     * disabled
     *
     * @description
     * Whether the effect is turned off on the host.
     ********************************************************/
    disabled: Ref<boolean>
    /*********************************************************
     * progress
     *
     * @description
     * Scroll progress from 0 (host entering the viewport) to 1 (host leaving
     * it).
     ********************************************************/
    progress: Ref<number>
    /*********************************************************
     * mouseRatio
     *
     * @description
     * Pointer position over the host, each axis from 0 to 1.
     ********************************************************/
    mouseRatio: Ref<{ x: number, y: number }>
    /*********************************************************
     * cssScrollDriven
     *
     * @description
     * Whether the CSS scroll-driven path is running instead of the JavaScript
     * loop.
     *
     * @remarks
     * Layers may skip their JavaScript work while it is true.
     ********************************************************/
    cssScrollDriven: Ref<boolean>
    /*********************************************************
     * cssEligible (#1603)
     *
     * @description
     * Props-only half of the CSS-path decision (linear easing, viewport origin,
     * no scroll-container ancestor): identical on server and client, it is what
     * the `--css-driven` classes reflect. The stylesheet's `@supports` does the
     * browser feature test.
     ********************************************************/
    cssEligible: Ref<boolean>
    /*********************************************************
     * reducedMotion
     *
     * @description
     * Whether the user prefers reduced motion; layers then stay still.
     ********************************************************/
    reducedMotion: Ref<boolean>
    /*********************************************************
     * register
     *
     * @description
     * Adds a layer to the host.
     ********************************************************/
    register: (layer: IParallaxLayerRegistry) => void
    /*********************************************************
     * unregister
     *
     * @description
     * Removes a layer from the host.
     ********************************************************/
    unregister: (id: symbol) => void
    /*********************************************************
     * update
     *
     * @description
     * Updates the speed, offsets and pointer amplitudes of a registered layer in
     * place.
     *
     * @remarks
     * `register()` runs only once, at mount, and the rAF loop and CSS
     * animation read the registry entry directly, not through Vue
     * reactivity: without `update()` a later prop change would never reach
     * them.
     ********************************************************/
    update: (id: symbol, patch: Pick<IParallaxLayerRegistry, 'speed' | 'offsetX' | 'offsetY' | 'mouseX' | 'mouseY'>) => void
}

/*********************************************************
 * Options consumed by `useParallaxRuntime`.
 ********************************************************/
export interface IUseParallaxRuntimeOptions {
    /*********************************************************
     * target
     *
     * @description
     * Host element being observed.
     ********************************************************/
    target: Ref<HTMLElement | undefined>
    /*********************************************************
     * direction
     *
     * @description
     * Direction of the movement.
     ********************************************************/
    direction: Ref<TParallaxDirection>
    /*********************************************************
     * easing
     *
     * @description
     * Easing of the movement.
     ********************************************************/
    easing: Ref<TParallaxEasing | TAnyString>
    /*********************************************************
     * threshold
     *
     * @description
     * Share of the host (0 to 1) that must be visible before the effect starts.
     ********************************************************/
    threshold: Ref<number>
    /*********************************************************
     * disabled
     *
     * @description
     * Turns the effect off.
     ********************************************************/
    disabled: Ref<boolean>
    /*********************************************************
     * origin
     *
     * @description
     * Point the scroll offset is measured from. Defaults to `viewport`.
     ********************************************************/
    origin?: Ref<TParallaxOrigin>
    /*********************************************************
     * wantsProgress
     *
     * @description
     * Tells whether a `@scroll-progress` listener is attached, which keeps the
     * scroll listeners active under reduced motion.
     ********************************************************/
    wantsProgress?: () => boolean
    /**
     * Fallback speed used when `slot=default` carries raw content (no
     * `<OrigamParallaxLayer>`). Mirrors `IParallaxProps.speed`.
     */
    speed: Ref<number>
    /*********************************************************
     * onEnter
     *
     * @description
     * Called when the host enters the viewport.
     ********************************************************/
    onEnter?: () => void
    /*********************************************************
     * onLeave
     *
     * @description
     * Called when the host leaves the viewport.
     ********************************************************/
    onLeave?: () => void
    /*********************************************************
     * onProgress
     *
     * @description
     * Called with the scroll progress, from 0 to 1.
     ********************************************************/
    onProgress?: (progress: number) => void
}
