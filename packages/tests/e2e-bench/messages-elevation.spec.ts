import { expect, test } from '@playwright/test'
import { readSettledStyle } from './_support/settled-style'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #550 (critere C1) — `OrigamMessages.elevation` etait DECLAREE, EXPOSEE par
 * le controle « Elevation » de la Variant « Design », et lue nulle part :
 * taper une valeur dans ce champ ne posait aucune ombre.
 *
 * Mesure NAVIGATEUR (`getComputedStyle`) : la declaration emise est
 * `box-shadow: var(--origam-shadow---{echelon})`, invisible a jsdom (cf.
 * CLAUDE.md racine, #398). Le spec unitaire jumeau
 * (`TU/components/Messages/messages-elevation.spec.ts`) verifie l'emission
 * de la classe et de la declaration ; celui-ci verifie qu'elle PEINT.
 */

// Variant 0 (Design) of `OrigamMessages.story.vue`
const SCENE = instance('OrigamMessages', { messages: ['Hint message.'], active: true })

const sandboxOf = (page: import('@playwright/test').Page) => page

const openVariant = (page: import('@playwright/test').Page) => openBench(page, SCENE)

test.describe('OrigamMessages — elevation (#550)', () => {
    test.setTimeout(45000)

    test('aucune ombre tant que `elevation` n\'est pas passee', async ({ page }) => {
        await openVariant(page)
        const root = sandboxOf(page).locator('.origam-messages').first()
        await expect(root).toBeVisible({ timeout: 8000 })

        const shadow = await root.evaluate(el => getComputedStyle(el).boxShadow)
        expect(shadow).toBe('none')
    })

    test('un echelon token pose une ombre, et deux echelons donnent deux ombres', async ({ page }) => {
        await openVariant(page)
        const root = sandboxOf(page).locator('.origam-messages').first()
        await expect(root).toBeVisible({ timeout: 8000 })

        await setProps(page, 'OrigamMessages', { elevation: 'md' })
        const md = await readSettledStyle(() => root.evaluate(el => getComputedStyle(el).boxShadow))

        await setProps(page, 'OrigamMessages', { elevation: 'xl' })
        const xl = await readSettledStyle(() => root.evaluate(el => getComputedStyle(el).boxShadow))

        expect(md).not.toBe('none')
        expect(xl).not.toBe('none')
        expect(md).not.toBe(xl)
    })

    test('la classe d\'etat et l\'utilitaire accompagnent la declaration', async ({ page }) => {
        await openVariant(page)
        const root = sandboxOf(page).locator('.origam-messages').first()
        await expect(root).toBeVisible({ timeout: 8000 })

        await setProps(page, 'OrigamMessages', { elevation: 'md' })
        await page.waitForTimeout(400)

        const cls = await root.evaluate(el => el.className)
        expect(cls).toContain('origam-messages--elevated')
        expect(cls).toContain('origam--shadow-md')
    })
})
