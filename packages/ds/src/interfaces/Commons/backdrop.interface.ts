import type { TBackdropBlur } from '../../types/Commons/backdrop.type'

/*********************************************************
 * IBackdropProps
 *
 * @description
 * Backdrop filter of a surface, for a frosted-glass effect: a blur step or any free
 * `backdrop-filter` value.
 *
 * @remarks
 * Consumed with `useBackdrop(props)`. The blur steps are the
 * `--origam-blur---{xs,sm,md,lg,xl}` primitives.
 ********************************************************/
export interface IBackdropProps {
    /*********************************************************
     * backdropBlur
     *
     * @description
     * Blur radius applied to what sits BEHIND the element. A rung name
     * (`'md'`) resolves to `blur(var(--origam-blur---md))`; `true` means
     * the default rung; a number is read as `px`; any other string is
     * emitted inside `blur(...)` verbatim.
     *
     * @description
     * Emits `-webkit-backdrop-filter` alongside the standard property —
     * Safari still needs the prefix. No `@supports` gate: an unsupported
     * browser drops an unknown declaration on its own, and the
     * `@supports not (...)` blocks in the DS today exist to thicken the
     * BACKGROUND when blur is unavailable, which is a `bgColor` concern
     * and not this one.
     ********************************************************/
    backdropBlur?: TBackdropBlur

    /*********************************************************
     * backdropFilter
     *
     * @description
     * Any other `backdrop-filter` value, emitted as is, such as `saturate(180%)
     * blur(20px)`. `backdropBlur` wins when both are set.
     ********************************************************/
    backdropFilter?: string
}
