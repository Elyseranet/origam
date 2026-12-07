import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * Lot A — surfaces de thème et jetons (#1014, #1753, #1098). Verdicts navigateur : jsdom ne résout pas `var()`.
 */
test('#1014 — le filet du variant blockquote `minimal` suit le jeton __minimal---accent-width', async ({ page }) => {
    await openBench(page, instance('OrigamBlockquote', { variant: 'minimal', text: 'Citation' }, { id: 'bq' }))
    const bq = page.locator('.origam-blockquote').first()
    const width = (): Promise<string> => bq.evaluate(el => getComputedStyle(el).borderInlineStartWidth)
    expect(await width()).toBe('2px')
    // Une marque redeclare le jeton : le filet suit (avant le correctif, le nom lu n'etait declare nulle part).
    await bq.evaluate(el => el.style.setProperty('--origam-blockquote__minimal---accent-width', '7px'))
    expect(await width()).toBe('7px')
})

test('#1753 — BottomNav : elevation "none" supprime l\'ombre', async ({ page }) => {
    await openBench(page, instance('OrigamBottomNav', { elevation: 'none', modelValue: true }, { id: 'bn' }))
    const nav = page.locator('.origam-bottom-nav').first()
    await expect(nav).toBeVisible()
    expect(await nav.evaluate(el => getComputedStyle(el).boxShadow)).toMatch(/^(none|rgba\(0, 0, 0, 0\) 0px 0px 0px 0px)$/) // l'échelon `none` est une ombre d'étendue et d'alpha nuls
})

test('#1098 — Btn ghost : couleur par défaut inchangée, jeton --origam-btn--ghost---color thémable', async ({ page }) => {
    await openBench(page, [
        instance('OrigamBtn', { variant: 'ghost', text: 'Ghost' }, { id: 'g' }),
        instance('OrigamBtn', { variant: 'flat', text: 'Flat' }, { id: 'f' })
    ])
    const color = (sel: string) => page.locator(sel).first().evaluate(el => getComputedStyle(el).color)
    const ghost = '.origam-btn--variant-ghost'
    const flat = '.origam-btn--variant-flat'
    const before = { ghost: await color(ghost), flat: await color(flat) }
    expect(before.ghost).toBe('rgb(23, 23, 23)') // mesuré sur le parent (develop), avant câblage du jeton
    await page.evaluate(() => document.documentElement.style.setProperty('--origam-btn--ghost---color', 'rgb(250, 0, 128)'))
    expect(await color(ghost)).toBe('rgb(250, 0, 128)')
    expect(await color(flat), 'les autres variants ne bougent pas').toBe(before.flat)
})
