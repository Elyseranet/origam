/**
 * Theme Builder (/theming) — v2 (UI validée).
 *
 * Layout 3 colonnes sous le header marketing existant :
 *   - nav composants (gauche) groupés par catégorie, repliables + recherche
 *   - preview (centre) : barre avec toggle Light|Dark + Split + nom composant,
 *     code IOrigamTheme[] généré dessous
 *   - controls (droite) : onglets Props / CSS Tokens, props groupées par type
 *
 * Couvre : export IOrigamTheme[] dual-mode, persistance localStorage, import
 * (JSON unique + tableau), seed preset DS, toggle Light/Dark, Split (qui MASQUE
 * le toggle), édition token par mode, nav (catégories + recherche + sélection).
 *
 * Prérequis : serveur marketing :3000 (reuseExistingServer dans la config).
 * Run : cd packages/tests && node_modules/.bin/playwright test \
 *         --config=playwright.marketing.config.ts marketing-theme-builder
 */

import { readFileSync } from 'node:fs'
import { expect, test, type Page } from '@playwright/test'
import { requireMarketingDb } from './_support/require-marketing-db'
import { readGeneratedTheme } from './_support/theming-code'

// #835 — cette suite dépend de la base API-Reference (composants/tokens réels
// via /theming). Échoue vite et clairement si elle manque, plutôt que chaque
// test un par un contre un catalogue vide. Voir _support/require-marketing-db.ts.
requireMarketingDb()

const STORAGE_KEY = 'origam_theme_builder_state'

/**
 * Attend que `/theming` soit à la fois RENDU et HYDRATÉ avant qu'un test ne
 * clique quoi que ce soit.
 *
 * ⛔ PAS `networkidle` — #835 : le serveur Nuxt de dev garde la liaison HMR de
 * Vite ouverte et compile à la demande, donc le réseau n'est jamais « au
 * repos ». Mesuré sur cette suite : l'attente peut consommer les 30 s du
 * test AVANT même qu'il agisse (`Test timeout of 30000ms exceeded`, aucune
 * assertion évaluée), exactement la famille déjà réparée sur 13 autres sites
 * par #783/#848 et documentée dans `marketing-no-third-party.spec.ts`
 * (`load` + `document.fonts.ready`) et `nav-link-availability.spec.ts`
 * (attente explicite de `__vue_app__`).
 *
 * Deux conditions, pas une : le premier composant du catalogue (Btn) est
 * VISIBLE — la preuve que le `useFetch` du catalogue (SSR, #741) a résolu —
 * ET l'app Vue est MONTÉE. La seconde est nécessaire même quand la première
 * est déjà vraie : `[data-cy="theming-nav-item-btn"]` fait partie du HTML
 * SSR et peut donc être visible AVANT que Vue n'attache le moindre handler
 * — même mécanisme, mesuré ailleurs sur ce site, que `.primary-nav` visible
 * ne valant pas hydratation (#836). Sans cette seconde attente, le tout
 * premier clic d'un test est perdu.
 */
async function waitForThemeBuilderReady (page: Page): Promise<void> {
    await page.locator('[data-cy="theming-nav-item-btn"]').waitFor({ state: 'visible', timeout: 15_000 })

    await page.waitForFunction(
        // `isHydrating === false` : l'app est montée ET l'hydratation est finie (sinon un clic / un fill posé trop tôt est perdu, #889).
        () => {
            const app = (document.querySelector('#__nuxt') as unknown as { __vue_app__?: { config: { globalProperties: { $nuxt?: { isHydrating?: boolean } } } } } | null)?.__vue_app__
            return app?.config.globalProperties.$nuxt?.isHydrating === false
        },
        undefined,
        { timeout: 15_000 }
    )
}

/** Lit le texte du bloc de code généré (OrigamCode rend un <pre><code>). */
async function generatedCode (page: Page): Promise<string> {
    return readGeneratedTheme(page)
}

/** Évalue le tableau `[...]` du module généré → IOrigamTheme[]. */
function parseExportedArray (code: string): Record<string, unknown>[] {
    const start = code.indexOf('[')
    const end = code.lastIndexOf(']')
    if (start === -1 || end === -1 || end <= start) {
        throw new Error(`No array literal found in generated code: ${code.slice(0, 120)}`)
    }
    const literal = code.slice(start, end + 1)
    return new Function(`"use strict"; return (${literal});`)() as Record<string, unknown>[]
}

/**
 * Édite le premier token couleur du panneau CSS Tokens (mode actif) en TAPANT dans le champ, comme un humain (#859 est corrigé :
 * la frappe atteint le state). Retourne le nom de la variable CSS éditée.
 */
async function editFirstTokenColor (page: Page, value: string): Promise<string> {
    await page.locator('[data-cy="theming-tab-tokens"]').click()
    const row = page.locator('[data-cy^="theming-token---"]').first()
    await row.waitFor({ state: 'attached', timeout: 10_000 })
    // Les groupes de tokens sont repliés : on ouvre celui de la ligne (un <details> dont le résumé alterne l'état).
    const group = row.locator('xpath=ancestor::details[1]')
    if (!(await group.evaluate(el => el.hasAttribute('open')))) await group.locator('summary').first().click()
    await expect(row).toBeVisible()
    const cssVar = (await row.getAttribute('data-cy'))!.replace('theming-token-', '')
    const field = row.locator('input').first()
    await field.fill(value)
    await field.press('Tab')
    await expect(row).toHaveClass(/tb-row--edited/)
    return cssVar
}

test.describe('Theme Builder · structure (UI validée)', () => {
    test('ouvre sur Btn avec preview live + 3 colonnes', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await expect(page.locator('[data-cy="theming-topbar"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-nav"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-preview"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-controls-panel"]')).toBeVisible()

        await expect(page.locator('[data-cy="theming-nav-item-btn"]')).toHaveAttribute('aria-current', 'true')
        await expect(page.locator('[data-cy="theming-live-btn-light"]')).toBeVisible()
    })

    test('la nav liste les catégories canoniques avec compteurs', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        for (const cat of ['Layout & Structure', 'Navigation', 'Form & Input', 'Data Display']) {
            await expect(page.locator(`[data-cy="theming-nav-cat-toggle-${cat}"]`)).toBeVisible()
        }
    })

    test('la recherche filtre les composants', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-nav-search"] input').fill('switch')
        await page.waitForTimeout(300)
        await expect(page.locator('[data-cy="theming-nav-item-switch"]')).toBeVisible()
        expect(await page.locator('[data-cy="theming-nav-item-btn"]').count()).toBe(0)
    })

    test('le panneau de contrôles a les onglets Props et Jetons, sans chiffre nu (§6.1)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const props = page.locator('[data-cy="theming-tab-props"]')
        const tokens = page.locator('[data-cy="theming-tab-tokens"]')
        await expect(props).toBeVisible()
        await expect(tokens).toBeVisible()
        await expect(props).toHaveText(/Props\s*\d+ props/)
        await expect(tokens).toHaveText(/Tokens\s*\d+ tokens?/)
    })

    test('§6.1 — le résumé est dans la barre, avec « Télécharger .ts » en action principale, sans doublon', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const topbar = page.locator('[data-cy="theming-topbar"]')
        await expect(topbar.locator('[data-cy="theming-mods"]')).toContainText('No changes yet')
        await expect(topbar.locator('[data-cy="theming-export-ts"]')).toContainText('my-theme.ts')
        await expect(topbar.locator('[data-cy="theming-view-code"]')).toBeVisible()
        // Les actions du bas ont disparu : il n'y en a plus qu'un jeu.
        await expect(page.locator('[data-cy="theming-export-ts"]')).toHaveCount(1)
        await expect(page.locator('[data-cy="theming-output"]')).toHaveCount(0)
    })

    test('§6.2 — le panneau Thème a des groupes aux libellés humains, pas des clés de code', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-scope-theme"]').click()
        const nav = page.locator('[data-cy="theming-theme-nav"]')
        await expect(nav).toContainText('Surfaces')
        await expect(nav).toContainText('Status feedback')
        expect(await nav.innerText()).not.toMatch(/COLOR\.|TYPO\.|MOTION\./i)
    })

    test('§6.2 — une variable globale éditée repeint la scène d’aperçu ET part dans `vars` (.ts et JSON)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-scope-theme"]').click()
        await page.locator('[data-cy="theming-theme-nav-color.action"]').click()

        const sceneBtn = page.locator('[data-cy="theming-scene"] .origam-btn--variant-flat').first()
        await expect(sceneBtn).toBeVisible()
        const before = await sceneBtn.evaluate(el => getComputedStyle(el).backgroundColor)

        const field = page.locator('[data-cy="theming-theme-var-color.action.primary.bg"] input').first()
        await field.fill('#ff0000')
        await field.press('Tab')

        await expect.poll(() => sceneBtn.evaluate(el => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 0, 0)')
        expect(before).not.toBe('rgb(255, 0, 0)')

        const light = parseExportedArray(await generatedCode(page)).find(e => !e.mode) as { vars?: { color?: { action?: { primary?: { bg?: string } } } } }
        expect(light.vars?.color?.action?.primary?.bg).toBe('#ff0000')

        const [download] = await Promise.all([page.waitForEvent('download'), page.locator('[data-cy="theming-export-json"]').click()])
        const json = JSON.parse(readFileSync(await download.path(), 'utf8')) as Array<{ mode: string, vars?: { color?: { action?: { primary?: { bg?: string } } } } }>
        expect(json.find(e => !e.mode)?.vars?.color?.action?.primary?.bg).toBe('#ff0000')
    })

    test('§6.2 — chaque jeton : chemin en titre, signification dessous, variable CSS en infobulle', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-scope-theme"]').click()
        const row = page.locator('[data-cy="theming-theme-var-color.surface.default"] .tb-row__var')
        await expect(row.locator('.tb-row__path')).toContainText('color.surface.')
        await expect(row.locator('.tb-row__meaning')).toHaveText('default')
        await expect(row).toHaveAttribute('title', '--origam-color__surface---default')
    })

    test('§6.1 — la modale du code montre un mode à la fois (Clair / Sombre)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-view-code"]').click()
        const block = page.locator('[data-cy="theming-generated-code"]')
        // #1769 : le mode clair est l'entrée de base, sans `mode` ; seule l'entrée sombre porte `mode: "dark"`.
        await expect(block).toContainText('name: "my-theme"')
        await expect(block).not.toContainText('"dark"')
        await page.locator('[data-cy="theming-code-mode-dark"]').click()
        await expect(block).toContainText('"dark"')
        await expect(block).not.toContainText('"light"')
    })

    test('§6.2 — une variable du thème éditée repart dans `vars` à l’export', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-scope-theme"]').click()
        await page.locator('[data-cy="theming-theme-nav-rounded"]').click()
        const field = page.locator('[data-cy="theming-theme-var-rounded.md"] input').first()
        await field.fill('3px')
        await field.press('Tab')

        const arr = parseExportedArray(await generatedCode(page))
        const light = arr.find(e => !e.mode) as { vars?: { rounded?: Record<string, string> }, cssVars?: Record<string, string> }
        expect(light.vars?.rounded?.md).toBe('3px')
        expect(Object.keys(light.cssVars ?? {})).not.toContain('--origam-radius---md')
    })
})

test.describe('Theme Builder · export IOrigamTheme[] (dual-mode)', () => {
    type TExported = { mode?: string, cssVars?: Record<string, string> }
    const readExport = async (page: Page): Promise<{ light: TExported, dark: TExported }> => {
        const arr = parseExportedArray(await generatedCode(page)) as TExported[]
        return { light: arr.find(e => !e.mode)!, dark: arr.find(e => e.mode === 'dark')! }
    }

    test('le code généré est un IOrigamTheme[] light + dark', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        const cssVar = await editFirstTokenColor(page, '#123456')

        const { light, dark } = await readExport(page)
        expect(light, 'entrée de base (light)').toBeTruthy()
        expect(dark, 'entrée dark').toBeTruthy()
        expect(light.cssVars?.[cssVar]).toBe('#123456')
    })

    test('un token édité en light n\'apparaît pas dans l\'entrée dark', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        const cssVar = await editFirstTokenColor(page, '#123456')

        const { light, dark } = await readExport(page)
        expect(light.cssVars?.[cssVar]).toBe('#123456')
        expect(dark.cssVars?.[cssVar]).not.toBe('#123456')
    })
})

test.describe('Theme Builder · persistance localStorage', () => {
    test('le state survit au reload', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        const cssVar = await editFirstTokenColor(page, '#123456')

        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        const light = (parseExportedArray(await generatedCode(page)) as { mode?: string, cssVars?: Record<string, string> }[]).find(e => !e.mode)
        expect(light?.cssVars?.[cssVar]).toBe('#123456')
    })

    /**
     * Style discriminant du bouton preview (mode light) — assez pour distinguer
     * "défaut DS" de "preset Cartoon".
     *
     * ⚠️ Une tentative d'envelopper cette lecture dans `readSettledStyle`
     * (#783 — `boxShadow` transitionne sur `OrigamBtn`, 0,28s) a été essayée
     * puis RETIRÉE : mesuré sur ce fichier, elle fait « readSettledStyle:
     * value never settled within 6000ms » sur la toute première lecture, page
     * tout juste chargée, AVANT toute interaction preset — donc pas un
     * échantillon pris pendant une transition déclenchée par ce test. Cause
     * non identifiée (piste : le panneau NuxtDevTools de ce serveur de dev
     * réaffiche en continu ; non confirmé). Hors périmètre de #835 (qui porte
     * sur `networkidle`, pas sur cette lecture) : signalé tel quel plutôt que
     * de merger un correctif non prouvé qui casse des tests auparavant verts.
     */
    async function readBtnStyle (page: Page): Promise<string> {
        return page.locator('[data-cy="theming-live-btn-light"]').evaluate((el) => {
            const cs = getComputedStyle(el)
            return JSON.stringify({ borderWidth: cs.borderWidth, boxShadow: cs.boxShadow, borderRadius: cs.borderRadius })
        })
    }

    /** Libellé actuellement affiché par le select Preset (pas l'input natif — la sélection est un span). */
    async function readPresetLabel (page: Page): Promise<string> {
        return page.locator('[data-cy="theming-preset"] .origam-select__selection-text').innerText()
    }

    async function selectPreset (page: Page, label: string): Promise<void> {
        await page.locator('[data-cy="theming-preset"]').click()
        await page.waitForTimeout(300)
        await page.getByText(label, { exact: true }).click()
        await page.waitForTimeout(400)
    }

    // Régression #25 — sujet 1 : au reload avec le sélecteur de preset à
    // « none », la preview restait sur les valeurs du dernier preset choisi
    // (ex. Cartoon) au lieu du thème par défaut. Root cause : le sélecteur de
    // preset était un ref local jamais persisté/restauré, découplé du state
    // (defaults/cssVars) qui, lui, survit au reload par design (continuité de
    // brouillon). Choisir explicitement « — none — » ne faisait rien non plus
    // (no-op) — même désync, sans même passer par un reload.
    test('sélectionner « — none — » après un preset revient IMMÉDIATEMENT au défaut (#25)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const defaultStyle = await readBtnStyle(page)

        await selectPreset(page, 'Cartoon')
        expect(await readBtnStyle(page)).not.toBe(defaultStyle)

        await selectPreset(page, '— none —')
        expect(await readBtnStyle(page), 'sélectionner "none" doit effacer les overrides du preset').toBe(defaultStyle)
    })

    test('le preset choisi ET son rendu survivent au reload (continuité de brouillon)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await selectPreset(page, 'Cartoon')
        const styleAfterSelect = await readBtnStyle(page)

        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.waitForTimeout(400)

        expect(await readPresetLabel(page), 'le sélecteur doit refléter le vrai state persisté, pas retomber sur "none"').toBe('Cartoon')
        expect(await readBtnStyle(page)).toBe(styleAfterSelect)
    })

    test('reload avec preset=none rend le thème par défaut, même après avoir eu un preset actif (#25)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const defaultStyle = await readBtnStyle(page)

        await selectPreset(page, 'Cartoon')
        await selectPreset(page, '— none —')

        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.waitForTimeout(400)

        expect(await readPresetLabel(page)).toBe('— none —')
        expect(await readBtnStyle(page)).toBe(defaultStyle)
    })

    test('un payload localStorage pré-#25 (sans marqueur de version) est traité comme ambigu et ignoré au reload', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const defaultStyle = await readBtnStyle(page)

        // Simule une session écrite par le code AVANT #25 : des overrides
        // "cartoon-like" persistés, sans `__v` ni `preset` — impossible à
        // rejouer sans réintroduire le bug (le sélecteur afficherait "none"
        // pendant que ces overrides repeignent la preview).
        await page.evaluate((key) => {
            window.localStorage.setItem(key, JSON.stringify({
                name: 'my-theme',
                label: 'My theme',
                mode: 'light',
                defaults: { 'origam-btn': { variant: 'outlined', rounded: 'lg', border: true, elevation: 2 } },
                cssVars: { light: { '--origam-btn---border-width-outlined': '3px' }, dark: {} }
            }))
        }, STORAGE_KEY)

        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.waitForTimeout(400)

        expect(await readPresetLabel(page)).toBe('— none —')
        expect(await readBtnStyle(page), 'un payload ambigu ne doit jamais repeindre la preview').toBe(defaultStyle)
    })

    test('reset global vide le storage', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-name"] input').fill('to-be-reset')
        await page.waitForTimeout(200)
        await page.locator('[data-cy="theming-reset"]').click()
        await page.waitForTimeout(300)

        const stored = await page.evaluate(k => window.localStorage.getItem(k), STORAGE_KEY)
        if (stored) expect(stored).not.toContain('to-be-reset')
        await expect(page.locator('[data-cy="theming-name"] input')).not.toHaveValue('to-be-reset')
    })
})

test.describe('Theme Builder · import / seed', () => {
    test('ouvrir Import ouvre une dialog (pas un panneau inline)', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-import-toggle"]').click()
        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="theming-import-dialog"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-import-text"]')).toBeVisible()
    })

    test('importer un JSON IOrigamTheme unique (mode dark) réhydrate le state + ferme la dialog', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-import-toggle"]').click()
        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="theming-import-dialog"]')).toBeVisible()

        const payload = JSON.stringify({
            name: 'imported',
            label: 'Imported theme',
            mode: 'dark',
            cssVars: { '--origam-btn---background-color': '#ff0080' }
        })
        await page.locator('[data-cy="theming-import-text"] textarea').fill(payload)
        await page.locator('[data-cy="theming-import-btn"]').click()
        await page.waitForTimeout(400)

        await expect(page.locator('[data-cy="theming-import-dialog"]')).not.toBeVisible()
        await expect(page.locator('[data-cy="theming-name"] input')).toHaveValue('imported')

        const arr = parseExportedArray(await generatedCode(page))
        const darkVars = (arr.find(e => e.mode === 'dark')?.cssVars ?? {}) as Record<string, string>
        expect(darkVars['--origam-btn---background-color']).toBe('#ff0080')
    })

    test('importer un tableau IOrigamTheme[] réhydrate les deux modes', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-import-toggle"]').click()
        await page.waitForTimeout(300)

        const payload = JSON.stringify([
            { name: 'dual-light', label: 'Dual (light)', mode: 'light', cssVars: { '--origam-btn---background-color': '#001122' } },
            { name: 'dual-dark', label: 'Dual (dark)', mode: 'dark', cssVars: { '--origam-btn---background-color': '#334455' } }
        ])
        await page.locator('[data-cy="theming-import-text"] textarea').fill(payload)
        await page.locator('[data-cy="theming-import-btn"]').click()
        await page.waitForTimeout(400)

        const arr = parseExportedArray(await generatedCode(page))
        const lightVars = (arr.find(e => !e.mode)?.cssVars ?? {}) as Record<string, string>
        const darkVars = (arr.find(e => e.mode === 'dark')?.cssVars ?? {}) as Record<string, string>
        expect(lightVars['--origam-btn---background-color']).toBe('#001122')
        expect(darkVars['--origam-btn---background-color']).toBe('#334455')
    })

    test('un import invalide affiche une erreur dans la dialog sans crash', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-import-toggle"]').click()
        await page.waitForTimeout(300)

        await page.locator('[data-cy="theming-import-text"] textarea').fill('this is not a theme {{{')
        await page.locator('[data-cy="theming-import-btn"]').click()
        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="theming-import-error"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-import-dialog"]')).toBeVisible()
        await expect(page.locator('[data-cy="page-theming"]')).toBeVisible()
    })

    test('seed depuis un preset DS injecte des tokens réels dans light + dark', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)
        await page.evaluate(k => window.localStorage.removeItem(k), STORAGE_KEY)
        await page.reload({ waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-preset"]').click()
        await page.waitForTimeout(300)

        const origamOption = page.locator('[role="option"]').filter({ hasText: 'Origam' }).first()
        await origamOption.waitFor({ state: 'visible', timeout: 3000 })
        await origamOption.click()
        await page.waitForTimeout(400)

        const arr = parseExportedArray(await generatedCode(page))
        const lightVars = (arr.find(e => !e.mode)?.cssVars ?? {}) as Record<string, string>
        const darkVars = (arr.find(e => e.mode === 'dark')?.cssVars ?? {}) as Record<string, string>
        expect(Object.keys(lightVars).length, 'seed n\'a injecté aucun token dans le mode light').toBeGreaterThan(10)
        expect(Object.keys(darkVars).length, 'seed n\'a injecté aucun token dans le mode dark').toBeGreaterThan(10)
    })
})

test.describe('Theme Builder · modes Light/Dark + Split', () => {
    test('le toggle Light|Dark est visible hors Split', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await expect(page.locator('[data-cy="theming-mode-toggle"]')).toBeVisible()
    })

    test('Split MASQUE le toggle Light|Dark et affiche les deux panes', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        // Un clic posé avant la fin de l'hydratation est perdu : on ne re-clique que tant que le toggle est là.
        const toggle = page.locator('[data-cy="theming-mode-toggle"]')
        await expect(async () => {
            if (await toggle.count()) await page.locator('[data-cy="theming-split-btn"]').click()
            await expect(toggle).toHaveCount(0, { timeout: 1_000 })
        }).toPass({ timeout: 15_000 })
        await expect(page.locator('[data-cy="theming-preview-pane-light"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-preview-pane-dark"]')).toBeVisible()
    })

    test('désactiver Split réaffiche le toggle', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const splitBtn = page.locator('[data-cy="theming-split-btn"]')
        await splitBtn.click()
        await page.waitForTimeout(200)
        await splitBtn.click()
        await page.waitForTimeout(200)

        await expect(page.locator('[data-cy="theming-mode-toggle"]')).toBeVisible()
    })

    test('chaque pane Split porte un OrigamThemeProvider scopé sur son mode', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-split-btn"]').click()
        await page.waitForTimeout(300)

        const lightProvider = page.locator('[data-cy="theming-preview-pane-light"] .tb-preview__provider')
        const darkProvider = page.locator('[data-cy="theming-preview-pane-dark"] .tb-preview__provider')
        await expect(lightProvider).toHaveAttribute('data-mode', 'light')
        await expect(darkProvider).toHaveAttribute('data-mode', 'dark')
    })
})

// Régression #25 — sujet 2 : le catalogue du playground ne listait que les
// composants DS "top-level" (98 doc_entry sans parent_slug), excluant 96
// family members légitimement configurables en standalone (btn-group,
// btn-toggle, progress-linear, progress-circular, radio-group, chip-group,
// tabs, expansion-panels…). `THEME_BUILDER_PREVIEWABLE_SLUGS` référençait déjà
// `progress-linear` — mort depuis le début car ce slug ne pouvait jamais
// atteindre `entries`. Le fix (useThemeBuilderCatalog.ts) arrête de filtrer
// sur `parentSlug` : chaque `doc_entry` de kind `component` devient une entrée
// du playground, avec repli "preview unavailable" (déjà existant) pour les
// sous-parties non curatées en previewable — configurable n'implique pas
// nécessairement un rendu live.
test.describe('Theme Builder · catalogue complet (#25)', () => {
    test('le catalogue expose largement plus que les seuls composants top-level', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        const toggles = page.locator('[data-cy^="theming-nav-cat-toggle-"]')
        const toggleCount = await toggles.count()
        for (let i = 0; i < toggleCount; i++) {
            const t = toggles.nth(i)
            if ((await t.getAttribute('aria-expanded')) !== 'true') await t.click()
        }
        await page.waitForTimeout(300)

        const navCount = await page.locator('[data-cy^="theming-nav-item-"]').count()
        // Avant #25 : 98 (top-level uniquement). Seuil large pour ne pas
        // sur-coupler le test au nombre exact de doc_entry en DB (qui évolue).
        expect(navCount, 'le catalogue doit couvrir les family members, pas seulement les top-level').toBeGreaterThan(150)
    })

    test('un family member curaté en previewable (progress-linear) rend une preview live', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        // `__vue_app__` existe avant la fin de l'hydratation : un `fill` posé trop tôt est
        // écrasé par le rendu SSR. On le rejoue jusqu'à ce que le filtre tienne.
        const item = page.locator('[data-cy="theming-nav-item-progress-linear"]')
        await expect(async () => {
            await page.locator('[data-cy="theming-nav-search"] input').fill('ProgressLinear')
            await expect(item).toBeVisible({ timeout: 1_000 })
        }).toPass({ timeout: 15_000 })
        await item.click()

        await expect(page.locator('[data-cy="theming-live-progress-linear-light"]')).toBeVisible()
    })

    test('un family member non curaté (btn-group) reste sélectionnable et configurable sans crash', async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await waitForThemeBuilderReady(page)

        await page.locator('[data-cy="theming-nav-search"] input').fill('BtnGroup')
        await page.waitForTimeout(300)
        await page.locator('[data-cy="theming-nav-item-btn-group"]').click()
        await page.waitForTimeout(300)

        await expect(page.locator('[data-cy="theming-preview-stage"]')).toBeVisible()
        await expect(page.locator('[data-cy="theming-controls-panel"]')).toBeVisible()
    })
})
