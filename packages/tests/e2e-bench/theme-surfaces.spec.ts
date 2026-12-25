import { expect, test, type Locator, type Page } from '@playwright/test'
import { ROUND_ROBIN_4, SINGLE_ELIM_4 } from './_support/bracket-data'
import { instance, openBench } from './_support/bench'
import { openFixture } from './_support/fixture'

/**
 * #598 — surfaces read from the theme colours, in light AND dark. The names these
 * rules used to read (`surface---subtle` / `---elevated`) are declared by no sheet,
 * so a fixed light literal painted in both modes.
 */
const SURFACE = {
    light: { sunken: 'rgb(233, 224, 255)', raised: 'rgb(255, 250, 247)', dangerBg: 'rgba(220, 38, 38, 0.08)' },
    dark: { sunken: 'rgb(20, 13, 29)', raised: 'rgb(36, 27, 48)', dangerBg: 'rgba(220, 38, 38, 0.12)' }
} as const

const setMode = async (page: Page, mode: string) => {
    await page.addStyleTag({ content: '*,*::before,*::after{transition-duration:0s!important}' })
    await page.evaluate((m) => {
        document.documentElement.setAttribute('data-theme', m)
        document.documentElement.setAttribute('data-mode', m)
    }, mode)
}

/** Text contrast against what really paints behind it: translucent layers are composited. */
const contrast = (el: Locator) => el.evaluate((node) => {
    const parse = (c: string) => {
        const n = c.match(/[\d.]+/g)!.map(Number)
        return { rgb: n.slice(0, 3), a: n[3] ?? 1 }
    }
    const layers: ReturnType<typeof parse>[] = []
    for (let e: Element | null = node; e; e = e.parentElement) {
        const layer = parse(getComputedStyle(e).backgroundColor)
        if (layer.a) layers.push(layer)
        if (layer.a === 1) break
    }
    const over = (top: ReturnType<typeof parse>, under: number[]) => under.map((u, i) => top.rgb[i] * top.a + u * (1 - top.a))
    const bg = layers.reverse().reduce((acc, l) => over(l, acc), [255, 255, 255])
    const fg = over(parse(getComputedStyle(node).color), bg)
    const lum = (rgb: number[]) => rgb.map((v) => v / 255).map((v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)
        .reduce((s, v, i) => s + v * [0.2126, 0.7152, 0.0722][i], 0)
    const [hi, lo] = [lum(fg), lum(bg)].sort((x, y) => y - x)
    return (hi + 0.05) / (lo + 0.05)
})

const bracket = (variant: string, rounds: unknown) => instance('OrigamBracket', { variant, rounds, interactive: true })

for (const mode of ['light', 'dark'] as const) {
    test.describe(`surfaces du thème — ${mode}`, () => {
        test('round-robin : en-têtes et diagonale lisibles, survol de cellule', async ({ page }) => {
            await openBench(page, bracket('round-robin', ROUND_ROBIN_4))
            await setMode(page, mode)
            for (const selector of ['.origam-bracket__rr-corner', '.origam-bracket__rr-head', '.origam-bracket__rr-cell--diag']) {
                const el = page.locator(selector).first()
                await expect(el).toHaveCSS('background-color', SURFACE[mode].sunken)
                if (selector !== '.origam-bracket__rr-corner') expect(await contrast(el)).toBeGreaterThanOrEqual(4.5)
            }
            expect(await contrast(page.locator('.origam-bracket__rr-cell--winner').first())).toBeGreaterThanOrEqual(4.5)
            const cell = page.locator('.origam-bracket__rr-cell--clickable').first()
            await cell.hover()
            await expect(cell).toHaveCSS('background-color', SURFACE[mode].raised)
        })

        test('survol d\'un match cliquable', async ({ page }) => {
            await openBench(page, bracket('single-elimination', SINGLE_ELIM_4))
            await setMode(page, mode)
            const match = page.locator('.origam-bracket-match').first()
            await match.hover()
            await expect(match).toHaveCSS('background-color', SURFACE[mode].raised)
        })

        test('InlineEdit : message d\'erreur lisible sur sa teinte', async ({ page }) => {
            await openFixture(page, 'InlineEditStory', { scene: 'eventsValidateError' })
            await setMode(page, mode)
            const host = page.locator('[data-cy="inline-edit-event-validate-error"]').first()
            await host.locator('[data-cy="origam-inline-edit-display"]').click()
            const input = host.locator('[data-cy="origam-inline-edit-input"] input')
            await input.fill('ab')
            await input.press('Enter')
            const error = host.locator('[data-cy="origam-inline-edit-error"]')
            await expect(error).toHaveCSS('background-color', SURFACE[mode].dangerBg)
            expect(await contrast(error)).toBeGreaterThanOrEqual(4.5)
        })
    })
}
