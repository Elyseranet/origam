import type { InjectionKey } from 'vue'
import type { IBenchContext } from '../../interfaces/Commons/bench-context.interface'

/*********************************************************
 * Bench-only scene vocabulary (#1727, lot L0)
 *
 * @description
 * Two kinds of instance a Histoire Variant needs and the public catalogue
 * does not carry. Both exist ONLY when the host provides `BENCH_CONTEXT_KEY`
 * (`?bench=1`): in the public playground the same names are "unknown
 * component", so a shared `?scene=` URL can never reach them.
 *
 * - `html:<tag>` — a native element from `NATIVE_ELEMENTS`, props = attributes
 *   (G1: the `div`/`button`/`input` wrappers 1 065 Variants are built from);
 * - `test:<Name>` — a bench-side test component (G3/G4: a scoped slot or a
 *   function prop cannot travel in a JSON scene).
 ********************************************************/
export const NATIVE_ELEMENT_PREFIX = 'html:'

export const TEST_COMPONENT_PREFIX = 'test:'

/**
 * Measured over the `<Variant>` bodies of the former `packages/stories` (controls excluded):
 * every element used by 3 or more Variants, plus the table/definition-list
 * families. ⛔ Left out on purpose: `a` (a `href` is a navigation vector),
 * `audio`, `svg` and its children (another XML namespace — the scene would
 * need `createElementNS`), `iframe`, `script`, `style`.
 */
export const NATIVE_ELEMENTS: readonly string[] = [
    'div', 'span', 'p', 'strong', 'em', 'small', 'code', 'pre', 'cite', 'output',
    'button', 'input', 'label', 'select', 'option',
    'ul', 'ol', 'li', 'dl', 'dt', 'dd',
    'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td', 'colgroup', 'col',
    'figure', 'figcaption', 'article', 'header', 'hr', 'h1', 'h2', 'h3', 'h4'
]

/** Void elements: they cannot take a slot. */
export const NATIVE_VOID_ELEMENTS: readonly string[] = ['input', 'hr', 'col']

/** Marks the stand-in element rendered for a root that cannot carry `data-playground-instance` (G2). */
export const PLAYGROUND_MARKER_ATTRIBUTE = 'data-playground-marker'

export const BENCH_CONTEXT_KEY: InjectionKey<IBenchContext> = Symbol('origam-bench-context')
