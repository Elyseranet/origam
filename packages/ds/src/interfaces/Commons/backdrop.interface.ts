import type { TBackdropBlur } from '../../types/Commons/backdrop.type'

/*********************************************************
 * IBackdropProps
 *
 * @description
 * Backdrop-filter surface — the "frosted glass" channel: a blur rung, or a
 * free-form filter for what a rung cannot say.
 *
 * @description
 * ⚠️ ADR-005 D6 recorded "no prop, no token group, no utility class" for
 * this axis. Remeasured for this lot: the PROP and the UTILITY CLASS were
 * indeed absent, but the per-component `---backdrop-filter` token channel
 * above already existed. What was genuinely missing was a PRIMITIVE blur
 * ladder, which this lot adds as `--origam-blur---{xs,sm,md,lg,xl}`.
 *
 * @description
 * Consumed via `useBackdrop(props)` -> `{ backdropClasses, backdropStyles }`.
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
     * Any other `backdrop-filter`, emitted verbatim (#1027):
     * `saturate(180%) blur(20px)`, or a component token holding one.
     * `backdropBlur` wins when both are set.
     ********************************************************/
    backdropFilter?: string
}
