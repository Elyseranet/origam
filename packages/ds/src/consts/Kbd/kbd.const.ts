import type { IKbdProps } from '../../interfaces/Kbd/kbd.interface'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'
import type { TKbdVariant } from '../../types/Kbd/kbd.type'

/*********************************************************
 * KBD_VARIANT_PRESETS
 *
 * @description
 * Props applied by each `variant` of Kbd. A prop passed by you or by
 * a theme wins over the preset.
 *
 * @remarks
 * Precedence, strongest first: call-site prop, theme default, this
 * preset, `withDefaults`.
 *
 * Each value carries the literal `var()` chain, never a semantic
 * rung: `elevation: 'xs'` would emit `var(--origam-shadow---xs)` and
 * drop the `--origam-kbd--{variant}---*` channel a brand uses to
 * restyle keys. It also settles the cascade: a tokenised value takes
 * the class channel (0,1,0) and loses to the scoped `key-surface`
 * rule (0,2,0), while a `var()` string is routed by `isCssColor` to
 * the inline declaration, which wins.
 *
 * The fallbacks are unreachable while `light.css` and `dark.css`
 * declare the tokens; they back up a missing declaration, and the
 * `ts-token-refs` guard requires one when a name cannot be bounded
 * statically.
 *
 * No border color for `outlined` or `filled`: it equals the
 * `--origam-kbd---border-color` default, and an inline preset value
 * would stop a brand's redeclaration of that token from reaching
 * those variants.
 *
 * No border width: the variants have no width of their own. Also,
 * `IBorderProps` has no `borderWidth`, and a `var()` width with a
 * fallback contains a space, which the `border` shorthand splits on;
 * a preset needing one must use `borderLeft`, `borderBlock`, …
 * Adding `borderWidth` to `IBorderProps` was rejected: the
 * components declaring the interface would not consume it
 * (`unconsumed-props` guard).
 *
 * `elevation: 'none'` emits `var(--origam-shadow---none)`, a zero,
 * transparent shadow rather than the `none` keyword; it paints
 * nothing, and the `elevation` channel cannot emit the keyword.
 ********************************************************/
export const KBD_VARIANT_PRESETS: TVariantPresets<TKbdVariant, IKbdProps> = {
    /*********************************************************
     * outlined
     *
     * @description
     * Props for an outlined key: raised background and a key-like shadow.
     ********************************************************/
    outlined: {
        bgColor: 'var(--origam-kbd--outlined---background-color, var(--origam-color__surface---raised, #fff))',
        elevation: '0 1px 0 0 color-mix(in srgb, currentColor 12%, transparent), inset 0 1px 0 0 color-mix(in srgb, white 50%, transparent)'
    },
    /*********************************************************
     * filled
     *
     * @description
     * Props for a filled key: overlay background and a soft shadow.
     ********************************************************/
    filled: {
        bgColor: 'var(--origam-kbd__filled---background-color, var(--origam-color__surface---overlay, #f5f5f5))',
        elevation: '0 1px 2px 0 color-mix(in srgb, currentColor 18%, transparent), inset 0 1px 0 0 color-mix(in srgb, white 60%, transparent)'
    },
    /*********************************************************
     * tonal
     *
     * @description
     * Props for a tonal key: light tint, no border and no shadow.
     ********************************************************/
    tonal: {
        bgColor: 'var(--origam-kbd__tonal---background-color, color-mix(in srgb, currentColor 8%, transparent))',
        border: 'none',
        borderColor: 'transparent',
        elevation: 'none'
    }
}
