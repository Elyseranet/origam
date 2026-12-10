import { SUPPORTS_INTERSECTION } from '../../consts/Commons/commons.const'
import type { IIntersectDirectiveBinding, IIntersectHtmlElement } from '../../interfaces/Commons/intersect.interface'
import { unmountIntersect, warnIntersectTupleBinding } from '../../utils/Commons/intersect.util'

/*********************************************************
 * sharedObserver — un seul IntersectionObserver par jeu d'options (#1725)
 *
 * @description
 * Un observer par element coutait N observers pour N images. Les elements
 * partageant les memes `options` partagent l'observer ; chaque element garde
 * son callback dans un WeakMap, et ne recoit que ses propres entrees.
 * @description
 * Un `root` (element) n'est pas serialisable en cle : cet element garde son
 * propre observer. `ctor` invalide le cache si IntersectionObserver est remplace
 * (polyfill, doublure de test).
 *
 * @description
 * shortcut: l'observer d'un jeu d'options n'est jamais deconnecte (une poignee
 * de jeux distincts au plus) ; a revoir si `options` devient dynamique.
 ********************************************************/
const pools = new Map<string, { ctor: typeof IntersectionObserver, observer: IntersectionObserver, callbacks: WeakMap<Element, (entries: Array<IntersectionObserverEntry>, observer: IntersectionObserver) => void> }>()

function sharedObserver (options: IntersectionObserverInit, el: Element, callback: (entries: Array<IntersectionObserverEntry>, observer: IntersectionObserver) => void) {
    if (options.root) return new IntersectionObserver(callback, options)

    const key = JSON.stringify(options)
    let pool = pools.get(key)

    if (!pool || pool.ctor !== IntersectionObserver) {
        const callbacks = new WeakMap<Element, (entries: Array<IntersectionObserverEntry>, observer: IntersectionObserver) => void>()
        const observer = new IntersectionObserver((entries, obs) => {
            for (const entry of entries) callbacks.get(entry.target)?.([entry], obs)
        }, options)

        pool = { ctor: IntersectionObserver, observer, callbacks }
        pools.set(key, pool)
    }

    pool.callbacks.set(el, callback)

    return pool.observer
}

export const Intersect = {
    mounted (el: IIntersectHtmlElement, binding: IIntersectDirectiveBinding) {
        if (!SUPPORTS_INTERSECTION) return

        warnIntersectTupleBinding(el, binding.value)

        /*********************************************************
         * ⛔ `handler` et `modifiers` sont relus a CHAQUE intersection,
         * jamais captures au montage (classeur, critere C3).
         *
         * @description
         * Vue construit un NOUVEL objet binding a chaque mise a jour. Une
         * closure qui retient celui du montage appelle indefiniment le
         * premier handler : changer la valeur liee n'avait aucun effet. Le
         * hook `updated` plus bas rafraichit l'entree, et `read()` la relit.
         *
         * @description
         * ⚠️ `options` fait EXCEPTION et reste fige : il est passe au
         * constructeur de l'IntersectionObserver. Le changer exigerait de
         * detruire et recreer l'observer — un cout et un risque de perte
         * d'evenement que ce correctif n'engage pas. Documenter la limite
         * vaut mieux que la masquer.
         ********************************************************/
        const read = () => {
            const b = el._observe?.[binding.instance!.$.uid]?.binding ?? binding
            const v = b.value

            return typeof v === 'object'
                ? { handler: v.handler, modifiers: b.modifiers || {} }
                : { handler: v, modifiers: b.modifiers || {} }
        }

        const value = binding.value
        const {options = {threshold: 0.1}} = typeof value === 'object'
            ? value
            : {options: {threshold: 0.1}}

        const observer = sharedObserver(options, el, (
            initialEntries: Array<IntersectionObserverEntry> | undefined,
            observer: IntersectionObserver
        ) => {
            const entries = initialEntries ?? []
            const _observe = el._observe?.[binding.instance!.$.uid]
            if (!_observe) return // Just in case, should never fire

            const isIntersecting = entries.some(entry => entry.isIntersecting)
            const {handler, modifiers} = read()

            // If is not quiet or has already been
            // initted, invoke the user callback
            if (
                handler && (
                    !modifiers.quiet ||
                    _observe.init
                ) && (
                    !modifiers.once ||
                    isIntersecting ||
                    _observe.init
                )
            ) {
                handler(isIntersecting, entries, observer)
            }

            if (isIntersecting && modifiers.once) unmountIntersect(el, binding)
            else _observe.init = true
        })

        el._observe = Object(el._observe)
        el._observe![binding.instance!.$.uid] = {init: false, observer, binding}

        observer.observe(el)
    },
    /*********************************************************
     * updated — rafraichit le binding relu par `read()`.
     *
     * @description
     * Le hook manquait entierement. On ne touche NI a l'observer NI a
     * l'element observe : seule la reference relue a chaque intersection
     * change.
     ********************************************************/
    updated (el: IIntersectHtmlElement, binding: IIntersectDirectiveBinding) {
        const entry = el._observe?.[binding.instance!.$.uid]

        if (entry) entry.binding = binding
    },
    unmounted (el: HTMLElement, binding: IIntersectDirectiveBinding) {
        unmountIntersect(el, binding)
    }
}

export default Intersect
