import { expect, test } from '@playwright/test'

/**
 * #1659 — le rayon du bouton vient du DS (`--origam-btn---border-radius`, 12px), plus d'un
 * re-pointage de `_shared.css` vers `--origam-radius---btn` (10px).
 *
 * Le token du site `--origam-radius---btn` sert encore ailleurs (déclencheur de recherche,
 * page des directives) : on le fausse sur `<html>` et le bouton ne doit pas bouger.
 */
for (const mode of ['light', 'dark'] as const) {
    test(`le bouton garde le rayon du DS quand --origam-radius---btn change — ${mode} (#1659)`, async ({ page, context, baseURL }) => {
        await context.addCookies([{ name: 'origam-mode', value: mode, url: baseURL! }])
        await page.goto('/installation', { waitUntil: 'load' })

        const btn = page.locator('main .origam-btn').first()
        const radius = () => btn.evaluate(el => getComputedStyle(el).borderTopLeftRadius)

        await expect(btn).toBeVisible({ timeout: 30_000 })
        expect(await page.evaluate(() => document.documentElement.dataset.mode)).toBe(mode)
        await expect.poll(radius).toBe('12px')

        await page.evaluate(() => document.documentElement.style.setProperty('--origam-radius---btn', '3px'))

        // Un descendant relit `var()` après le recalcul de style : on laisse passer deux images avant de mesurer.
        await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))))
        expect(await radius()).toBe('12px')
    })
}
