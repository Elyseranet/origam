import { expect, test } from '@playwright/test'

import { waitForHydration } from './_support/hydration'

/**
 * #1544 — textes de la page d'accueil modifiables depuis /admin. Il faut la base (migrations appliquées) et le
 * mot de passe posé par playwright.marketing.config.ts.
 */

const API = '/api/admin/site-text/home'
const KEY = 'home.hero.tagline'
const FIELD = `${ KEY } (FR)`
const EN = 'Props first, CSS second.'
const EDITED = 'Édité : a@b.com | {pas une variable} <b>gras</b>'

test('sans session : lecture et écriture refusées', async ({ request }) => {
    expect((await request.get(API)).status()).toBe(401)
    expect((await request.put(API, { data: { locale: 'fr', key: KEY, value: 'x' } })).status()).toBe(401)
})

test('un texte modifié est rendu au SSR en texte brut, puis réinitialisé', async ({ page, request }) => {
    const password = process.env.MARKETING_ADMIN_PASSWORD!

    await page.goto('/admin')
    expect((await page.request.post('/api/admin/login', { data: { password } })).status()).toBe(200)

    for (const [data, code] of [
        [{ locale: 'de', key: KEY, value: 'x' }, 'unknown_locale'],
        [{ locale: 'fr', key: 'nav.home', value: 'x' }, 'unknown_key'],
        [{ locale: 'fr', key: KEY, value: '   ' }, 'empty'],
        [{ locale: 'fr', key: KEY, value: 'x'.repeat(1001) }, 'too_long'],
        [{ locale: 'fr', key: 'home.library.charts_hint', value: 'sans variable' }, 'placeholder_missing']
    ] as const) {
        const response = await page.request.put(API, { data })
        expect(response.status(), code).toBe(400)
        expect((await response.json()).data.code).toBe(code)
    }

    const original = (await (await page.request.get(API)).json())
        .find((item: { key: string }) => item.key === KEY).locales.fr.original as string
    await page.request.put(API, { data: { locale: 'fr', key: KEY, value: null } })
    // Met le cache des surcharges en place : l'enregistrement doit le purger.
    expect(await (await page.request.get('/fr')).text()).toContain(original.replaceAll("'", '&#39;'))

    // La session admin côté client ne survit pas à un rechargement : on passe par le formulaire.
    await page.goto('/admin')
    await waitForHydration(page)
    await page.locator('input[type="password"]').fill(password)
    await page.locator('input[type="password"]').press('Enter')
    await page.locator('[data-cy="admin-nav-home-text"]').click()

    const field = page.getByRole('textbox', { name: FIELD })
    const form = page.locator(`[data-cy="site-text-${ KEY }-fr"]`)
    await expect(field).toHaveValue(original)
    await field.fill('')
    await form.locator('[data-cy="site-text-save"]').click()
    await expect(form.getByText(/cannot be empty|ne peut pas être vide/)).toBeVisible()

    await field.fill(EDITED)
    await form.locator('[data-cy="site-text-save"]').click()
    await expect(form.locator('.admin-site-text-field__status')).not.toBeEmpty()

    const errors: string[] = []
    page.on('console', message => { if (/hydrat/i.test(message.text())) errors.push(message.text()) })

    const ssr = await (await page.request.get('/fr')).text()
    expect(ssr).toContain('a@b.com | {pas une variable} &lt;b&gt;gras&lt;/b&gt;')
    await page.goto('/fr')
    await expect(page.locator('.home-hero__tagline')).toHaveText(EDITED)
    // `request` sans cookie de langue : `/` ne redirige pas vers /fr.
    expect(await (await request.get('/')).text()).toContain(EN)
    expect(errors).toEqual([])

    expect((await page.request.put(API, { data: { locale: 'fr', key: KEY, value: null } })).status()).toBe(200)
    await page.goto('/fr')
    await expect(page.locator('.home-hero__tagline')).toHaveText(original)
})
