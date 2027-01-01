import type { TColor } from '../../types/Commons/color.type'
import type {
    IBgColorProps,
    IColorProps
} from '../Commons/color.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type {
    ICommonsComponentProps,
    ITagProps
} from '../Commons/commons.interface'
import type { IDimensionProps } from '../Commons/dimension.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'
import type { ITypographyProps } from '../Commons/typography.interface'

import type { TCodeLangOpen, TShikiHighlighterLoader } from '../../types/Code/code.type'

/**
 * Props for `<OrigamCode>` — a shiki-powered code block with line numbers,
 * line highlighting, copy button and theme awareness.
 *
 * Backward-compat note: the v2.x `<OrigamCode>` was a thin `<pre>` wrapper
 * with a `code` prop only. Every new prop below is optional with a
 * conservative default so existing call sites keep their behaviour
 * (plain-text, no line numbers, copy button visible).
 */
export interface ICodeProps extends ICommonsComponentProps, ITagProps, IBorderProps, IRoundedProps, IElevationProps, IPaddingProps, IMarginProps, IDimensionProps, IColorProps, IBgColorProps, Pick<ITypographyProps, 'fontFamily' | 'fontSize' | 'lineHeight'> {
    /*********************************************************
     * headerBgColor
     *
     * @description
     * Background of the header bar only: an intent name or a CSS colour.
     *
     * @remarks
     * Unset, the component token keeps painting the header.
     ********************************************************/
    headerBgColor?: TColor
    /**
     * The code to highlight. When omitted, the default slot is used as the
     * source — useful for multi-line snippets that are nicer to read in
     * the template than as a JS string literal. When both are provided,
     * the prop wins.
     */
    code?: string
    /**
     * Language grammar to apply. Autocompletes the 14 values of
     * `SUPPORTED_LANGS` but accepts any string (#1180). Without a custom
     * `code.highlighter`, a value outside `SUPPORTED_LANGS` and outside
     * `createOrigam({ code: { langs } })` falls back to `plaintext` (one-shot
     * console warning). With a custom `code.highlighter`, the value is handed
     * to it as-is; if it cannot tokenise it, the block falls back to
     * `plaintext` (dev-only warning).
     */
    lang?: TCodeLangOpen
    /**
     * Show a left gutter with line numbers. Pure CSS — uses a CSS counter
     * incremented per `.origam-code__row`, no JS layout work.
     */
    lineNumbers?: boolean
    /**
     * Lines to highlight. Accepts either a pre-computed array of 1-based
     * line numbers (`[2, 5, 6, 7]`) or a comma/range string (`'2,5-7'`)
     * that the component parses via `parseHighlightLines()`. `null` /
     * empty disables the feature.
     */
    highlightLines?: number[] | string | null
    /**
     * Show the copy-to-clipboard button in the top-right corner. Defaults
     * to `true` — most code blocks benefit from it.
     */
    copyable?: boolean
    /**
     * Auto-format the code before highlighting. Reserved for v3 — prettier
     * is intentionally NOT bundled at runtime to keep the tarball small.
     * Currently a no-op; passing `true` warns once in dev and pre-formats
     * via a best-effort whitespace trim only.
     */
    format?: boolean
    /**
     * Wrap long lines instead of scrolling horizontally. Off by default so
     * the visual column matches the source file.
     */
    wrap?: boolean
    /**
     * Optional filename rendered in the header bar (e.g. `'App.vue'`).
     * When provided AND `copyable` is true, the header also hosts the copy
     * button; otherwise the copy button is absolutely positioned in the
     * top-right corner of the code surface.
     */
    filename?: string
    /**
     * Render the block as a single-line **pill** instead of a multi-line
     * surface — ideal for a copyable install command (`npm install origam`).
     * In compact mode the header, filename and line-numbers are suppressed,
     * vertical padding shrinks to one line, the surface keeps its themed
     * tokens, and the copy control collapses to a small icon button anchored
     * inline at the end of the row (not a floating text "Copy"). The `<figure>
     * <pre><code>` semantics are preserved.
     */
    compact?: boolean
    /**
     * Decorative prompt prefix rendered BEFORE the code (e.g. `'$'` for a
     * shell command). Purely visual: it is NOT part of the highlighted code
     * and is NEVER included in the clipboard copy (only `code` is copied).
     * Most useful paired with `compact` for an install-command pill.
     */
    prompt?: string
    /*********************************************************
     * hideHeader
     *
     * @description
     * Removes the header bar, whatever `filename`, `copyable` or the `header` slot
     * say.
     ********************************************************/
    hideHeader?: boolean
    /*********************************************************
     * flat
     *
     * @description
     * Removes the border, radius, elevation and outer margin of the block, so that its
     * container draws the surface.
     ********************************************************/
    flat?: boolean
    /*********************************************************
     * scrollerAriaLabel
     *
     * @description
     * Accessible name of the scrollable code region. Defaults to one built from
     * `filename`, then `lang`.
     ********************************************************/
    scrollerAriaLabel?: string
}

/*********************************************************
 * Embedding props (`hideHeader`, `flat`, `scrollerAriaLabel`)
 *
 * @description
 * `hideHeader` removes the header bar (filename / language badge / copy
 * button) whatever `filename`, `copyable` or the `header` slot say.
 * @description
 * `flat` flattens the block into its host: no border, no radius, no
 * elevation, no outer margin, so the host owns the one visible surface.
 * @description
 * `scrollerAriaLabel` is the accessible name of the scrollable region. Left
 * out, it is derived from `filename`, then `lang`; set it when several blocks
 * of the same language share a page.
 * @description
 * The three exist so a block can sit inside `<OrigamCodeGroup>`, a tab already
 * showing the label and the group owning the surface and the copy button.
 ********************************************************/

/*********************************************************
 * ICodeOptions
 *
 * @description
 * App-level options of `<OrigamCode>`, passed through `createOrigam({ code })`: a
 * custom shiki-compatible `highlighter` and the `langs` to load. Both are read once,
 * by the first code block that mounts.
 *
 * @remarks
 * Its own interface rather than a bare function on `IOrigamOptions`,
 * so another code-wide setting can be added without a breaking
 * change. With a `highlighter` supplied, the DS never imports
 * `shiki` itself. `useCode()` is a module-level singleton: the first
 * code block to mount decides for the whole page.
 ********************************************************/
export interface ICodeOptions {
    /*********************************************************
     * highlighter
     *
     * @description
     * Loader of a shiki-compatible module used instead of the default `shiki` import,
     * for example `shiki/core` with the JavaScript regex engine to reduce bundle size.
     ********************************************************/
    highlighter?: TShikiHighlighterLoader
    /*********************************************************
     * langs
     *
     * @description
     * Grammars handed to `createHighlighter({ langs })`. Default:
     * `SUPPORTED_LANGS` (the 14 bundled ones). Replaces the default list when
     * set — include `plaintext` if you rely on it.
     *
     * @description
     * With the built-in highlighter, a `lang` listed here is accepted instead
     * of being folded onto `plaintext`; with a custom `highlighter`, `lang` is
     * never filtered, and this only controls what is loaded up front.
     *
     * @description
     * Like `highlighter`, read once (first `<OrigamCode>` to mount wins).
     ********************************************************/
    langs?: ReadonlyArray<string>
}

/** Emits fired by `<OrigamCode>` — copy-to-clipboard confirmation. */
export interface ICodeEmits {
    /*********************************************************
     * copy
     *
     * @description
     * The code was copied to the clipboard; carries the copied text.
     ********************************************************/
    (e: 'copy', code: string): void
}

/** Slot signatures for `<OrigamCode>`. */
export interface ICodeSlots {
    /** Custom header content — receives the copy-button wiring so a
     *  consumer can rebuild the default filename/lang badge + copy button. */
    header?: (data: { filename: string | undefined, langName: TCodeLangOpen | undefined, copy: () => Promise<void>, copied: boolean }) => any
    /*********************************************************
     * footer
     *
     * @description
     * Content placed below the code.
     ********************************************************/
    footer?: () => any
    /** Source for the highlighted code when the `code` prop is omitted. */
    default?: () => any
}

/**
 * Public surface of the `useCode` composable. Lazily instantiates a shiki
 * highlighter on first call and reuses it across every `OrigamCode`
 * instance for the lifetime of the page.
 */
export interface IUseCodeReturn {
    /**
     * Render `code` to a pre-tokenised HTML string. Resolves once the
     * underlying shiki highlighter has loaded the requested language /
     * theme (lazy; ~200 ms cold, instant on subsequent calls).
     */
    highlight (code: string, lang: TCodeLangOpen): Promise<string>
    /**
     * Force the highlighter to load. Useful for stories / tests that want
     * to warm the cache before mounting consumers.
     */
    prime (): Promise<void>
    /**
     * Whether the singleton highlighter is ready. `false` on first paint,
     * flips to `true` once the dynamic import finishes.
     */
    isReady (): boolean
    /**
     * Wipe the LRU cache. Test-only — production code never needs this.
     */
    resetCacheForTesting (): void
}
