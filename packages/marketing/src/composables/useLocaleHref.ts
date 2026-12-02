import type { INavLink } from '../interfaces/nav.interface'

/**
 * Localises an INTERNAL site path, fragment included.
 *
 * The i18n strategy is `prefix_except_default` (nuxt.config.ts): a path
 * without a locale prefix resolves to the DEFAULT locale, whatever the
 * current one. So a raw `to="/support"` rendered on `/fr/roadmap` sends a
 * French visitor to the ENGLISH page — measured on the footer, 19 links,
 * see #760 (and #759 for the same defect on /contact).
 *
 * `localePath()` alone does not cover the two footer entries that carry a
 * fragment (`/components#charts`, `/#themes`): it is a route resolver, and
 * the fragment is not part of the route. The hash is therefore split off
 * before resolution and re-appended after.
 *
 * ⛔ Only for paths that are real Nuxt pages. A link that leaves the app
 * (a separate static site, an absolute URL) must not be localised: it is
 * flagged `external: true` and keeps a plain `<a>`. Since #1679 no entry of
 * NAV_SECTIONS carries the flag; `navLinkHref()` still honours it.
 *
 * `navLinkHref()` below is that boundary expressed once, for the callers that
 * iterate a list mixing both kinds (the header menus of #809). It is the ONLY
 * place the `external` flag has to be read before localising — a v-if/v-else
 * pair in a template duplicates six attributes to express the same thing.
 */
export function useLocaleHref () {
    const localePath = useLocalePath()

    const localeHref = (href: string): string => {
        const hashIndex = href.indexOf('#')

        if (hashIndex < 0) return localePath(href)

        const path = href.slice(0, hashIndex)
        const hash = href.slice(hashIndex)

        // `/#themes` — the fragment targets the home route.
        return `${ localePath(path || '/') }${ hash }`
    }

    /**
     * A nav entry's final href: localised when it is an app route, left
     * strictly untouched when it points at a neighbouring static site.
     */
    const navLinkHref = (link: INavLink): string => (
        link.external ? link.href : localeHref(link.href)
    )

    return { localeHref, navLinkHref }
}
