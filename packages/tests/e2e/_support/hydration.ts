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
 * Marqueur : `app.mount()` pose `__vue_app__` sur le conteneur une fois la page hydratée, et l'hydratation
 * est synchrone — donc dès qu'il existe, les écouteurs sont attachés. Mesuré sur le build de production :
 * absent à `commit` (false), présent 83 ms à 1,3 s plus tard selon la page.
 */
export async function waitForHydration (page: Page, timeout = 15_000): Promise<void> {
    await page.waitForFunction(
        () => !!(document.getElementById('__nuxt') as (HTMLElement & { __vue_app__?: unknown }) | null)?.__vue_app__,
        undefined,
        { timeout }
    )
}
