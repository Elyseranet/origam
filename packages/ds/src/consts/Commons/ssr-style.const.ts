import type { InjectionKey } from 'vue'

import type { ISsrStyleCollector } from '../../interfaces/Commons/style.interface'

/*********************************************************
 * ORIGAM_SSR_STYLES_KEY
 *
 * @description
 * Injection key of the collector that gathers component styles
 * during server rendering.
 *
 * @remarks
 * A global symbol so two bundles of the library interoperate. Provided only
 * when there is no `document`: on the client `inject()` returns `null` and
 * `useStyle` takes the DOM path.
 ********************************************************/
export const ORIGAM_SSR_STYLES_KEY: InjectionKey<ISsrStyleCollector> = Symbol.for('origam:ssr-styles')

/*********************************************************
 * SSR_STYLE_TAG_PREFIX
 *
 * @description
 * Prefix of the `id` of the `<style>` tags created by the library.
 ********************************************************/
export const SSR_STYLE_TAG_PREFIX = 'origam-style-'

/*********************************************************
 * SHARED_STYLE_TAG_ID
 *
 * @description
 * Id of the single `<style>` tag holding the component style rules
 * of a document.
 *
 * @remarks
 * Starts with `SSR_STYLE_TAG_PREFIX` so a lookup of origam style tags still
 * finds it.
 ********************************************************/
export const SHARED_STYLE_TAG_ID = `${SSR_STYLE_TAG_PREFIX}shared`

/*********************************************************
 * SSR_ADOPTED_STYLE_TAG_ID
 *
 * @description
 * Id given on the client to the `<style>` tag rendered by the
 * server.
 *
 * @remarks
 * The client renames the server tag when it adopts it, freeing
 * `SHARED_STYLE_TAG_ID` for the sheet it writes itself.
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
