import { writeFileSync } from 'node:fs'
import { expect, test } from '@playwright/test'
import { benchUrl, instance } from './_support/bench'

/**
 * #1638 — le cout de v-contrast ne doit pas croitre avec le nombre d'elements.
 * 1 000 cartes (fonds opaques, translucides, clairs et sombres) dans une carte racine :
 * on compte les appels a getComputedStyle (enveloppe posee avant le chargement), on
 * releve la sortie du contraste (drapeau force + couleur calculee) de CHAQUE carte,
 * et on mesure a CPU x4 (CDP).
 * CONTRAST_DUMP=<fichier> ecrit la sortie pour la comparer avant/apres.
 */
const COUNT = 1000
// ~1 appel par element + les ancetres une fois : ne tient pas si le cout reste lineaire en profondeur d'arbre
const CEILING_PER_ELEMENT = 3

test(`v-contrast : cout plafonne sur ${COUNT} cartes, sortie inchangee (#1638)`, async ({ page, context }) => {
    test.setTimeout(240_000)
    await page.addInitScript(() => {
        const w = window as unknown as { __gcs: number, __raf: number }
        w.__gcs = 0
        w.__raf = 0
        // v-contrast est le seul a demander des frames : leur duree cumulee = son cout
        const origRaf = window.requestAnimationFrame.bind(window)
        window.requestAnimationFrame = (cb) => origRaf((t) => { const s = performance.now(); cb(t); w.__raf += performance.now() - s })
        const orig = window.getComputedStyle.bind(window)
        window.getComputedStyle = ((...a: Parameters<typeof orig>) => { w.__gcs += 1; return orig(...a) }) as typeof orig
    })
    const cdp = await context.newCDPSession(page)
    await cdp.send('Performance.enable')
    await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })

    // pas openBench : son attente de 20 s ne tient pas 1 000 cartes a CPU x4
    await page.goto(benchUrl([instance('test:ContrastCost', { count: COUNT })]), { waitUntil: 'domcontentloaded' })
    await expect(page.locator('html')).toHaveAttribute('data-playground-ready', 'true', { timeout: 90_000 })
    await expect(page.locator('.origam-card')).toHaveCount(COUNT + 1, { timeout: 90_000 })
    // laisser la directive vider sa file (rAF + transitions)
    await page.waitForTimeout(4000)

    // les appels de la directive, relevés AVANT que la lecture ci-dessous n'en ajoute
    const cost = await page.evaluate(() => { const w = window as unknown as { __gcs: number, __raf: number }; return { __gcs: w.__gcs, __raf: w.__raf } })
    const r = await page.evaluate(() => ({
        out: [...document.querySelectorAll<HTMLElement>('.origam-card')].map(el =>
            `${el.dataset.origamContrastFixed ?? '-'}|${el.style.color}|${getComputedStyle(el).color}`)
    }))
    const metrics = await cdp.send('Performance.getMetrics').catch(() => ({ metrics: [] }))
    const script = metrics.metrics.find(m => m.name === 'ScriptDuration')?.value
    console.log(`CONTRAST-COST elements=${COUNT + 1} getComputedStyle=${cost.__gcs} rafMsAtCpu4=${Math.round(cost.__raf)} scriptDurationS=${script}`)
    if (process.env.CONTRAST_DUMP) writeFileSync(process.env.CONTRAST_DUMP, JSON.stringify(r.out, null, 1))

    expect(r.out.some(o => o.startsWith('true'))).toBe(true) // le correctif a bien joue sur la scene
    expect(cost.__gcs).toBeLessThanOrEqual((COUNT + 1) * CEILING_PER_ELEMENT)
})
