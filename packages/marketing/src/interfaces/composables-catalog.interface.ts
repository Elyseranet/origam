import type { IReferenceRow } from '~/interfaces/reference-row.interface'
import type { ICatalogImportable } from './catalog-import.interface'
import type { IInterfaceUsedByEntry } from './interfaces-catalog.interface'

/**
 * Composable catalog entry — one row in the flat composable list displayed on /composables.
 * Grouped by domain (Commons, Theme, CssSupport, …) on the index page.
 */
export interface IComposableEntry {
    /** kebab-case slug used as the URL segment: /composables/{slug}
     *  Convention: `use-` prefix to avoid collisions with component slugs
     *  e.g. useColor → use-color, useDimension → use-dimension
     */
    slug: string
    /** Composable function name, e.g. "useColor" */
    name: string
    /** MDI icon name for the catalog card */
    icon: string
    /** i18n key for the short description */
    descriptionKey: string
    /** Inline fallback description (English) */
    descriptionFallback: string
    /** Domain / folder grouping, e.g. "Commons", "Theme", "CssSupport" */
    domain: string
    /** Related composable slugs (other composables it delegates to or pairs with) */
    related: string[]
}

/**
 * A runnable code snippet shown in the Examples section.
 */
export interface IComposableExample {
    titleKey: string
    titleFallback: string
    code: string
    lang: string
}

/**
 * One exported symbol of a composable file, other than the primary `use…` one (#602 #603 #604):
 * its install / provide twin (`createX`, `provideX`) or a helper exported beside it.
 * The page lists each as its own section; the key of a symbol is (file, name).
 */
export interface IComposableSymbol {
    /** Exported name, unique within the file. Anchor of the section: `#symbol-{name}`. */
    name: string
    /** Real signature, read from the TypeScript declaration. */
    signature: string
    /** First paragraph of the JSDoc banner (the code is the source of truth). */
    description: string
    params: IReferenceRow[]
    returns: IReferenceRow[]
    /** The JSDoc `@example` blocks. */
    examples: IComposableExample[]
    /** Components and composables of the DS that call this very symbol, computed from the code. */
    usedBy: IInterfaceUsedByEntry[]
}

/**
 * Full documentation object for one composable.
 * Consumed by /composables/[slug].vue.
 */
export interface IComposableDoc extends ICatalogImportable {
    /** Must match the catalog entry slug exactly */
    slug: string
    /** Composable function name, e.g. "useColor" */
    name: string
    /** Domain / folder, e.g. "Commons" */
    domain: string
    /** MDI icon name */
    icon: string
    /** i18n key for the hero description */
    descriptionKey: string
    descriptionFallback: string
    /**
     * Full TypeScript signature as a code snippet.
     * Sourced from the composable's function signature in the real file.
     */
    signature: string
    /**
     * Parameters accepted by the composable.
     * Maps to the real function parameters (destructured or named).
     */
    params: IReferenceRow[]
    /**
     * Return value members.
     * Maps to the real return object keys.
     */
    returns: IReferenceRow[]
    /** Repo-relative path of the source file, as extracted from the DS — absent for a composable whose file no longer exists. */
    sourceFile?: string
    /** 2-3 runnable usage examples */
    examples: IComposableExample[]
    /**
     * Related composable slugs (cross-references).
     * Rendered as "Related composables" section.
     */
    related: string[]
    /**
     * Interface(s) this composable consumes.
     * E.g. ["IDimensionProps", "IMarginProps"]
     */
    consumedInterfaces?: string[]
    /** Components and composables of the DS that call this composable — computed from the code (#602), never hand-written. */
    usedBy?: IInterfaceUsedByEntry[]
    /** The other exported symbols of the same file, one section each. */
    symbols?: IComposableSymbol[]
    /**
     * Note rendered as an info callout below the signature.
     * Use for deprecation warnings, phase notes, or important caveats.
     */
    noteKey?: string
    noteFallback?: string
}
