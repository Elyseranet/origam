import type { InjectionKey } from 'vue'

import type { ISsrStyleCollector } from '../../interfaces/Commons/style.interface'

/*********************************************************
 * ORIGAM_SSR_STYLES_KEY / SSR_STYLE_TAG_PREFIX (#1092)
 *
 * @description
 * Provide/inject key for the per-app collector the server render fills with
 * every `useStyle()` rule. Global symbol, like the other origam keys, so two
 * bundles of the library interoperate. `createOrigam()` provides it ONLY when
 * there is no `document`: on the client `inject()` returns `null` and
 * `useStyle` takes the DOM path.
 *
 * @description
 * Prefix of the `id` of the `<style>` tag a `useStyle()` instance owns,
 * followed by the instance's `useId()` value, so the tag the server renders
 * and the tag the client looks up at mount carry the SAME id.
 ********************************************************/
export const ORIGAM_SSR_STYLES_KEY: InjectionKey<ISsrStyleCollector> = Symbol.for('origam:ssr-styles')

export const SSR_STYLE_TAG_PREFIX = 'origam-style-'

/*********************************************************
 * SHARED_STYLE_TAG_ID (#1904)
 *
 * @description
 * Id of the one `<style>` that holds every `useStyle()` rule of a document on
 * the client. Starts with `SSR_STYLE_TAG_PREFIX` so a lookup of the origam
 * style tags keeps finding it.
 ********************************************************/
export const SHARED_STYLE_TAG_ID = `${SSR_STYLE_TAG_PREFIX}shared`

/*********************************************************
 * SSR_ADOPTED_STYLE_TAG_ID (#1904)
 *
 * @description
 * The server renders ONE `<style id="origam-style-shared">` holding every
 * rule. The client renames it to this id when it adopts it, so the sheet it
 * writes itself can take `SHARED_STYLE_TAG_ID`.
 ********************************************************/
export const SSR_ADOPTED_STYLE_TAG_ID = `${SSR_STYLE_TAG_PREFIX}server`

/*********************************************************
 * SSR_STYLE_MAX_SELECTORS (#2081)
 *
 * @description
 * Ids one server rule may list. Hydration rewrites the list each time an
 * instance leaves it, so an unbounded one would cost n² on a large page.
 ********************************************************/
export const SSR_STYLE_MAX_SELECTORS = 50
