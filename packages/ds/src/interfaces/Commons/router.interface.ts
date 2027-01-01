import type { ComputedRef, Ref } from 'vue'
import type { RouteLocationRaw, useLink as _useLink } from 'vue-router'

export interface ILinkProps {
    /*********************************************************
     * href
     *
     * @description
     * URL of the link; renders an anchor.
     ********************************************************/
    href?: string
    /*********************************************************
     * replace
     *
     * @description
     * Replaces the current history entry instead of adding one, for `to` links.
     ********************************************************/
    replace?: boolean
    /*********************************************************
     * to
     *
     * @description
     * Vue Router destination.
     ********************************************************/
    to?: RouteLocationRaw
    /*********************************************************
     * exact
     *
     * @description
     * Marks the link active only on an exact route match.
     ********************************************************/
    exact?: boolean
}

export interface ILink extends Omit<Partial<ReturnType<typeof _useLink>>, 'href'> {
    tag: ComputedRef<string>
    isLink: ComputedRef<boolean>
    isClickable: ComputedRef<boolean>
    href: Ref<string | undefined>
}
