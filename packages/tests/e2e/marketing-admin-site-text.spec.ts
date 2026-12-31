import { expect, test } from '@playwright/test'

import { waitForHydration } from './_support/hydration'

/**
 * #1544 — textes des pages éditoriales modifiables depuis /admin. Il faut la base (migrations appliquées) et le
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
    await page.locator('[data-cy="admin-nav-text-home"]').click()

    // Les champs sont montés à l'approche : le filtre amène celui du test à l'écran.
    await page.locator('[data-cy="site-text-filter"] input').fill(KEY)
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

test('une autre page : menu, filtre, texte rendu en public, /admin/home conservé', async ({ page }) => {
    const password = process.env.MARKETING_ADMIN_PASSWORD!
    const key = 'why_origam.hero.title_line1'
    const edited = 'Pourquoi origam, édité'

    await page.goto('/admin')
    await waitForHydration(page)
    await page.locator('input[type="password"]').fill(password)
    await page.locator('input[type="password"]').press('Enter')
    await page.locator('[data-cy="admin-nav-text-why-origam"]').click()

    const form = page.locator(`[data-cy="site-text-${ key }-fr"]`)
    await page.locator('[data-cy="site-text-filter"] input').fill('hero.title')
    await expect(form).toBeVisible()
    await expect(page.locator('[data-cy="site-text-why_origam.meta.title-fr"]')).toBeHidden()

    await form.getByRole('textbox').fill(edited)
    await form.locator('[data-cy="site-text-save"]').click()
    await expect(form.locator('.admin-site-text-field__status')).not.toBeEmpty()

    await page.goto('/fr/why-origam')
    await expect(page.getByRole('heading', { level: 1 })).toContainText(edited)

    expect((await page.request.put('/api/admin/site-text/why-origam', { data: { locale: 'fr', key, value: null } })).status()).toBe(200)

    expect((await page.request.get('/admin/home', { maxRedirects: 0 })).headers().location).toBe('/admin/texts/home')
})
