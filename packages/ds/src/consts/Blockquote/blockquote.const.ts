import { BLOCKQUOTE_LANG, BLOCKQUOTE_VARIANT } from '../../enums/Blockquote/blockquote.enum'

import type { IBlockquoteProps } from '../../interfaces/Blockquote/blockquote.interface'

import type { TBlockquoteAlign, TBlockquoteLang, TBlockquoteVariant } from '../../types/Blockquote/blockquote.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/**
 * Closed list of valid `variant` values for `<OrigamBlockquote>`.
 * Exposed so stories / consumers can iterate the matrix without
 * re-typing the literals.
 */
export const BLOCKQUOTE_VARIANTS: ReadonlyArray<TBlockquoteVariant> = Object.values(BLOCKQUOTE_VARIANT)

/**
 * Closed list of valid `lang` values.
 */
export const BLOCKQUOTE_LANGS: ReadonlyArray<TBlockquoteLang> = Object.values(BLOCKQUOTE_LANG)

/**
 * Closed list of valid `align` values.
 */
export const BLOCKQUOTE_ALIGNS: ReadonlyArray<TBlockquoteAlign> = [
    'left',
    'center',
    'right'
]

/**
 * Locale → decorative quote glyphs pair (open + close).
 *
 * The `'auto'` entry is filled at runtime by inspecting
 * `document.documentElement.lang`; if that yields nothing, the
 * component falls back to the `'en'` pair. The map is intentionally a
 * plain object (not an enum) so consumers can extend it via a defaults
 * provider in the future without touching the type.
 */
export const QUOTE_MARKS_BY_LANG: Record<Exclude<TBlockquoteLang, 'auto'>, { open: string, close: string }> = {
    fr: { open: '« ', close: ' »' },
    en: { open: '“', close: '”' },
    es: { open: '« ', close: ' »' },
    de: { open: '„', close: '“' }
}

/**
 * Default prop values for `<OrigamBlockquote>`. Centralised so
 * consumers can reference them when authoring their own wrappers.
 */
export const BLOCKQUOTE_DEFAULTS = {
    /*********************************************************
     * variant
     *
     * @description
     * Default visual variant: default.
     ********************************************************/
    variant: 'default' as TBlockquoteVariant,
    /*********************************************************
     * lang
     *
     * @description
     * Default quote language: auto, detected from the document.
     ********************************************************/
    lang: 'auto' as TBlockquoteLang,
    /*********************************************************
     * align
     *
     * @description
     * Default text alignment: left.
     ********************************************************/
    align: 'left' as TBlockquoteAlign,
    tag: 'blockquote'
} as const

/*********************************************************
 * BLOCKQUOTE_VARIANT_PRESETS
 *
 * @description
 * Props applied by each `variant` of Blockquote. A prop passed by
 * you or by a theme wins over the preset.
 *
 * @remarks
 * Precedence, strongest first: call-site prop, theme default, this
 * preset, `withDefaults`. A preset rather than SCSS so that the
 * typography props stay effective on every variant.
 *
 * Values carry the literal `var()` chain, calc() and widths
 * included, so the theme override channel survives.
 *
 * `pull` sets no `paddingInline`: it would repeat the base rule, and
 * as an inline declaration it would beat the utility class of a
 * consumer `padding`.
 *
 * Public tokens are named rather than the component's
 * `---resolved-*` variables, except `---resolved-accent-color`: the
 * `--accent-{intent}` modifiers redeclare it, so naming the
 * underlying token would break `accentColor`. Its fallback stays a
 * flat `currentColor`: the `color` group of `BORDER_REGEX` stops at
 * the first `)`, so a nested fallback matches nothing.
 *
 * `--origam-blockquote__minimal---accent-width` is declared in the
 * sheets, so a brand can change that rule width.
 ********************************************************/
export const BLOCKQUOTE_VARIANT_PRESETS: TVariantPresets<TBlockquoteVariant, IBlockquoteProps> = {
    /*********************************************************
     * default
     *
     * @description
     * Props for the default variant: accent rule on the inline start and matching padding.
     ********************************************************/
    default: {
        borderInlineStart: 'var(--origam-blockquote__accent---width, 4px) solid var(--origam-blockquote---resolved-accent-color, currentColor)',
        paddingInlineStart: 'calc(var(--origam-blockquote---padding-inline, 24px) + var(--origam-blockquote__accent---width, 4px))'
    },
    /*********************************************************
     * elegant
     *
     * @description
     * Props for the elegant variant: italic serif in a large size, loose line height and accent rule.
     ********************************************************/
    elegant: {
        fontFamily: 'serif',
        fontSize: 'xl',
        fontStyle: 'var(--origam-blockquote__elegant---font-style, italic)',
        lineHeight: 'loose',
        paddingBlock: 'var(--origam-blockquote__elegant---padding-block, 24px)',
        borderInlineStart: 'var(--origam-blockquote__accent---width, 4px) solid var(--origam-blockquote---resolved-accent-color, currentColor)',
        paddingInlineStart: 'calc(var(--origam-blockquote---padding-inline, 24px) + var(--origam-blockquote__accent---width, 4px))'
    },
    /*********************************************************
     * quoted
     *
     * @description
     * Props for the quoted variant: shows the quote mark and adds top padding for the glyph.
     ********************************************************/
    quoted: {
        quoteMark: true,
        paddingTop: 'calc(var(--origam-blockquote---padding-block, 16px) + var(--origam-blockquote--quoted---glyph-padding-extra, 1rem))'
    },
    /*********************************************************
     * minimal
     *
     * @description
     * Props for the minimal variant: medium italic text with a thin accent rule and tight padding.
     ********************************************************/
    minimal: {
        fontSize: 'md',
        fontStyle: 'var(--origam-blockquote__minimal---font-style, italic)',
        paddingBlock: 0,
        paddingInline: 'var(--origam-blockquote__minimal---padding-inline, 12px)',
        borderInlineStart: 'var(--origam-blockquote__minimal---accent-width, 2px) solid var(--origam-blockquote---resolved-accent-color, currentColor)',
        paddingInlineStart: 'calc(var(--origam-blockquote__minimal---padding-inline, 12px) + var(--origam-blockquote__minimal---accent-width, 2px))'
    },
    /*********************************************************
     * pull
     *
     * @description
     * Props for the pull variant: large centered serif text between two horizontal rules.
     ********************************************************/
    pull: {
        fontFamily: 'serif',
        fontSize: '3xl',
        fontWeight: 'medium',
        lineHeight: 'snug',
        align: 'center',
        paddingBlock: 'var(--origam-blockquote__pull---padding-block, 24px)',
        borderBlock: 'var(--origam-blockquote__pull---rule-width, 2px) solid var(--origam-blockquote---resolved-accent-color, currentColor)'
    }
}
