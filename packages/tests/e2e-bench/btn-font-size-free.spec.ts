import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * #1104 — `fontSize` accepte une longueur libre hors echelle (0.9375rem), en plus
 * des marches. Une marche passe par `var(--origam-font__size---*)`, le reste sort
 * verbatim : avant, `0.9375rem` produisait un `var()` non declare (declaration
 * invalide, la taille de variante gagnait). Mesure en vrai navigateur.
 */
const read = (page: import('@playwright/test').Page) =>
    page.locator('.origam-btn').first().evaluate(el => getComputedStyle(el).fontSize)

test.describe('OrigamBtn fontSize hors echelle (#1104)', () => {
    test('0.9375rem est peint tel quel (15px)', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', { text: 'Button', fontSize: '0.9375rem' }))
        await expect.poll(() => read(page)).toBe('15px')
    })

    test('une marche reste resolue par son jeton (lg = 1rem = 16px)', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', { text: 'Button', fontSize: 'lg' }))
        await expect.poll(() => read(page)).toBe('16px')
    })
})
