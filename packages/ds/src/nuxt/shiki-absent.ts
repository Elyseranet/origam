/*********************************************************
 * shiki-absent
 *
 * @description
 * `#origam-shiki` target when the app does not install `shiki` (optional peer). `createHighlighter` rejects (typed as a `TShikiModule`, #1826) → `loadHighlighter()` rejects → plain-code fallback and the usual warning (#1580).
 ********************************************************/
export const createHighlighter = (): Promise<never> =>
    Promise.reject(new Error('shiki is not installed'))
