import type { Page } from '@playwright/test'

/**
 * Attend que Nuxt ait HYDRATÉ la page — la barrière à mettre à la place de
 * `waitForLoadState('networkidle')` sur les specs marketing (#1491).
 *
 * `networkidle` est un pari sur le réseau : sous `nuxt dev`, la liaison HMR de Vite reste ouverte et
 * l'état n'arrive jamais (expiration à 30 s qui ressemble à un défaut produit) ; sur le build de
 * production il arrive, mais il ne dit rien de ce qui compte — que Vue ait attaché ses écouteurs. Un clic
 * donné avant ce moment réussit pour Playwright (le bouton est peint et « actionable ») et ne fait rien.
 *
 * Marqueur : `useNuxtApp().isHydrating === false`. `app.mount()` pose `__vue_app__` sur le conteneur AVANT la fin
 * de l'hydratation (mesure, build de production : ~110 ms plus tôt, `isHydrating` encore `true`) — un clic
 * donné dans cet intervalle est perdu, d'où des « clic sans effet » intermittents. On exige donc les deux.
 */
export async function waitForHydration (page: Page, timeout = 15_000): Promise<void> {
    await page.waitForFunction(
        () => {
            const mounted = !!(document.getElementById('__nuxt') as (HTMLElement & { __vue_app__?: unknown }) | null)?.__vue_app__
            const nuxt = (window as unknown as { useNuxtApp?: () => { isHydrating?: boolean } }).useNuxtApp?.()
            return mounted && nuxt?.isHydrating === false
        },
        undefined,
        { timeout }
    )
}
