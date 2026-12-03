/**
 * marketing-component-type-links.spec.ts — every type chip that is a link on
 * a component page leads to a `/types/*` page that exists (#1681).
 *
 * ⛔ Targets the Nuxt site (`playwright.marketing.config.ts`), reads the
 * API-Reference DB.
 *
 * The 404 of `/types/[slug]` is SOFT: HTTP 200 with the
 * `type-not-found` block in the body. So the status code proves nothing and
 * the assertion is on the page content.
 *
 * Coverage: a representative sample of the catalogue (every 20th component,
 * sorted by slug, plus `btn`), whose link set is deduplicated before the
 * `/types/*` pages are visited. Sampling keeps the run short; raise
 * `TYPE_LINKS_STEP=1` to cover all of them.
 */

import { expect, test } from '@playwright/test'

import { requireMarketingDb } from './_support/require-marketing-db'

requireMarketingDb()

const STEP = Number(process.env.TYPE_LINKS_STEP ?? 20)

test('component type chips link to existing /types/* pages', async ({ page, request }) => {
    test.setTimeout(300_000)

    const list = await (await request.get('/api/reference/component')).json() as { slug: string }[]
    const slugs = [...new Set(['btn', ...list.map(c => c.slug).sort().filter((_, i) => i % STEP === 0)])]

    const hrefs = new Set<string>()
    for (const slug of slugs) {
        await page.goto(`/components/${slug}`, { waitUntil: 'load' })
        await expect(page.locator('[data-cy="component-props-table"], [data-cy="component-playground"]').first()).toBeAttached({ timeout: 30_000 })
        const found = await page.locator('a.prop-list__type-link').evaluateAll(
            as => as.map(a => a.getAttribute('href') ?? '')
        )
        found.forEach(h => hrefs.add(h))
    }

    expect(hrefs.size, 'the sample exposes at least one type link').toBeGreaterThan(0)
    for (const href of hrefs) {
        expect(href, 'a type link points to /types/*').toMatch(/\/types\/[^/]+$/)
    }

    const broken: string[] = []
    for (const href of hrefs) {
        await page.goto(href, { waitUntil: 'load' })
        await expect(page.locator('h1').first()).toBeVisible({ timeout: 30_000 })
        if (await page.locator('[data-cy="type-not-found"]').count() > 0) broken.push(href)
    }
    expect(broken, `type links leading to a 404 page (${hrefs.size} checked)`).toEqual([])
})
