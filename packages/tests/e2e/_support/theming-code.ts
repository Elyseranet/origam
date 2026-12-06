import { expect, type Page } from '@playwright/test'

const inner = (code: string): string => code.slice(code.indexOf('= [') + 3, code.lastIndexOf(']'))

/**
 * §6.1 — ouvre la modale du code généré, lit le mode Clair puis le mode Sombre
 * (un seul à la fois y est affiché), la referme, et rend un module complet
 * `[base, dark]` comme l'export `.ts`.
 */
export async function readGeneratedTheme (page: Page): Promise<string> {
    await page.locator('[data-cy="theming-view-code"]').click()
    const block = page.locator('[data-cy="theming-generated-code"]')
    await expect(block).toBeVisible()

    // #1769 — l'entrée de base n'a pas de `mode` ; seule l'entrée sombre porte `mode: "dark"`.
    await page.locator('[data-cy="theming-code-mode-light"]').click()
    await expect(block).not.toContainText('mode: "dark"')
    const light = (await block.innerText()).trim()

    await page.locator('[data-cy="theming-code-mode-dark"]').click()
    await expect(block).toContainText('mode: "dark"')
    const dark = (await block.innerText()).trim()

    await page.keyboard.press('Escape')
    await expect(block).toBeHidden()

    return `export const theme = [${ inner(light) },${ inner(dark) }]`
}
