// @vitest-environment node
// #1818 — côté serveur (`window` absent), `useTheme()` ne doit abonner AUCUN effet au
// singleton module : aucun scope n'y est arrêté, chaque requête SSR y laissait son nuxtApp.

import { effectScope, toRaw } from 'vue'
import { describe, expect, it } from 'vitest'

import { _resetThemeForTesting, useTheme } from '@origam/composables/Commons/theme.composable'

// `ref.dep.subs` est la fin de la liste chaînée des abonnés (Vue 3.5, alien-signals).
function subscriberCount (ref: unknown): number {
    let n = 0
    for (let l = (ref as { dep: { subs?: { prevSub?: unknown } } }).dep.subs; l; l = (l as { prevSub?: never }).prevSub) n++
    return n
}

describe('useTheme — SSR : pas d\'abonné retenu par le singleton (#1818)', () => {
    it('window est absent dans cet environnement', () => {
        expect(typeof window).toBe('undefined')
    })

    it('N appels dans des scopes arrêtés ne laissent aucun abonné sur le ref du singleton', () => {
        _resetThemeForTesting()
        const themeRef = toRaw(useTheme().theme)

        for (let i = 0; i < 5; i++) {
            const scope = effectScope()
            scope.run(() => { useTheme() })
            scope.stop()
        }

        expect(subscriberCount(themeRef)).toBe(0)
    })

    it('un scope encore actif ne retient rien non plus (aucun watcher créé côté serveur)', () => {
        _resetThemeForTesting()
        const scope = effectScope()
        let themeRef: unknown
        scope.run(() => { themeRef = toRaw(useTheme().theme) })

        expect(subscriberCount(themeRef)).toBe(0)
        scope.stop()
    })
})
