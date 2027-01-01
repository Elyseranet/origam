import type { App } from 'vue'

import { SHARED_STYLE_TAG_ID, SSR_STYLE_MAX_SELECTORS } from '../../consts/Commons/ssr-style.const'
import type { ISsrStyleCollector, ISsrStyleEntry } from '../../interfaces/Commons/style.interface'
import { toSafeCssDeclarations } from './style.util'

/*********************************************************
 * ssr-styles
 *
 * @description
 * `useStyle()` writes its `#id { … }` rule into `<head>` from `onMounted`,
 * which never runs on the server: the rule did not exist in the served HTML,
 * so a component that paints only through it (Btn, Avatar, Stepper…) was
 * unstyled until hydration (#1092). On the server `useStyle()` now registers
 * the rule in a collector instead, and this module is how the host gets it
 * out of the render.
 *
 * @description
 * The collector is keyed by the Vue APP, not by a module global: a persistent
 * server process renders many requests, and a shared registry would hand one
 * request's rules to another. `createOrigam()` installs one per `app.use()`.
 *
 * @description
 * `escapeStyleText`: a `<style>` element ends at the first `</style`, whatever
 * the CSS says, so a style value that contains it (a colour prop forwarded
 * from user input) would close the tag and inject markup. `<\/style` is the
 * same CSS (`\/` is an escaped `/`) and is not an end tag.
 *
 * @description
 * `getSsrStyles(app)` returns the rules of a finished server render, one entry
 * per component instance whose rule has a declaration (empty when the app was never installed on the
 * server), for hosts that assemble their own head: Nuxt feeds it to `useHead`.
 *
 * @description
 * `renderSsrStyles(app)` returns the same rules as ready-to-insert `<style>`
 * tags, for plain Vue SSR (no Nuxt):
 * `const html = await renderToString(app)`, then put
 * `renderSsrStyles(app)` inside `<head>`. Each tag keeps its `id`, which is
 * what lets the client reuse it at mount instead of stacking a second one.
 ********************************************************/
const collectors = new WeakMap<App, ISsrStyleCollector>()

function escapeStyleText (css: string): string {
    return css.replace(/<\/(style)/gi, '<\\/$1')
}

/*********************************************************
 * createSsrStyleCollector
 *
 * @description
 * Creates the collector that gathers style rules during a server
 * render.
 *
 * @returns A new collector.
 ********************************************************/
export function createSsrStyleCollector (): ISsrStyleCollector {
    const getters = new Map<string, () => string>()

    return {
        add (id, css) {
            getters.set(id, css)
        },
        entries () {
            return [...getters]
                .map(([id, css]) => ({ id, css: escapeStyleText(css()) }))
                .filter(({ css }) => css.length > 0)
        }
    }
}

/*********************************************************
 * registerSsrStyleCollector
 *
 * @description
 * Creates a style collector and attaches it to the app.
 *
 * @param app Application instance.
 * @returns The collector.
 ********************************************************/
export function registerSsrStyleCollector (app: App): ISsrStyleCollector {
    const collector = createSsrStyleCollector()

    collectors.set(app, collector)

    return collector
}

/*********************************************************
 * getSsrStyles
 *
 * @description
 * Style rules collected during the server render of an app.
 *
 * @param app Application instance.
 * @returns One entry per style id, or an empty array.
 ********************************************************/
export function getSsrStyles (app: App): ISsrStyleEntry[] {
    return collectors.get(app)?.entries() ?? []
}

/*********************************************************
 * groupSsrRules (#2081)
 *
 * @description
 * Writes a declaration block carried by several instances ONCE, under the
 * list of their ids: ten `outlined` buttons used to repeat the same preset
 * variables ten times. The specificity of each id is unchanged.
 *
 * @description
 * When the whole block differs but its custom properties are the same as a
 * neighbour's, only those are shared; they never depend on the order of the
 * plain declarations. An id targeted by several rules keeps them untouched,
 * in order: between those, the last one wins.
 ********************************************************/
function groupSsrRules (rules: string[]): string[] {
    const count = new Map<string, number>()
    const bump = (key: string) => count.set(key, (count.get(key) ?? 0) + 1)

    const parsed = rules.map((css) => {
        const start = css.indexOf(' {')
        const selector = css.slice(0, start)
        const body = css.slice(start + 2, -1)
        const declarations = toSafeCssDeclarations(body)
        const custom = declarations.filter((declaration) => declaration.startsWith('--')).join(';')
        const plain = declarations.filter((declaration) => !declaration.startsWith('--')).join(';')

        bump(selector)
        bump(body)
        if (custom && custom !== body) bump(custom)

        return { css, selector, body, custom, plain }
    })

    const selectors = new Map<string, string[]>()
    const alone: string[] = []

    for (const { css, selector, body, custom, plain } of parsed) {
        if (count.get(selector)! > 1) {
            alone.push(css)
            continue
        }

        const isSplit = custom && count.get(custom)! > count.get(body)!

        for (const block of isSplit ? [custom, plain] : [body]) {
            if (!block) continue

            const list = selectors.get(block)

            if (list) list.push(selector)
            else selectors.set(block, [selector])
        }
    }

    const grouped = [...selectors].flatMap(([block, list]) => {
        const chunks: string[] = []

        for (let i = 0; i < list.length; i += SSR_STYLE_MAX_SELECTORS) {
            chunks.push(`${list.slice(i, i + SSR_STYLE_MAX_SELECTORS).join(', ')} {${block}}`)
        }

        return chunks
    })

    return [...grouped, ...alone]
}

/*********************************************************
 * getSsrSharedCss
 *
 * @description
 * All server-rendered style rules of an app as one deduplicated
 * stylesheet text.
 *
 * @param app Application instance.
 * @returns The stylesheet text.
 *
 * @remarks
 * One tag instead of one per instance. Deduplicated by rule text, the key
 * the client's shared sheet uses; blocks shared by several instances are
 * written once.
 ********************************************************/
export function getSsrSharedCss (app: App): string {
    return groupSsrRules([...new Set(getSsrStyles(app).map(({ css }) => css))]).join('\n')
}

/*********************************************************
 * renderSsrStyles
 *
 * @description
 * The `<style>` tag to put in the server-rendered `<head>`, or an
 * empty string when there are no rules.
 *
 * @param app Application instance.
 * @returns The `<style>` tag, or an empty string.
 ********************************************************/
export function renderSsrStyles (app: App): string {
    const css = getSsrSharedCss(app)

    return css ? `<style id="${SHARED_STYLE_TAG_ID}">${css}</style>` : ''
}
