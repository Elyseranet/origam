import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartCartesian — le libelle traduit du bouton « Reset zoom » tient-il
 * dans sa boite ? (#764). Migrated from
 * `e2e/chart-cartesian-zoom-reset-label-fit.spec.ts` (#1727, L1); the long
 * rationale (jsdom cannot measure text, positive control, #477 raw-string
 * contract) is in the Histoire original, and the assertions below are unchanged.
 *
 * Histoire → bench: `toggleHstCheckbox('Zoomable')` and `fillHstText('Zoom
 * Reset Label …')` become `setProps`; `page.frame({url:/__sandbox/})` becomes
 * `page.evaluate` (the chart is in the top document).
 */
const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]

const RESET_GROUP = '[data-cy="origam-chart-zoom-reset"]'

/** Valeur exacte de `fr.json` pour `origam.chart.zoom.reset_aria_label`. */
const FR_LABEL = 'Réinitialiser le zoom'
const EN_LABEL = 'Reset zoom'

/** Variant « Functional » (its init-state). */
const FUNCTIONAL = instance('OrigamChartCartesian', {
    type: 'line', stacked: false, stacking: 'normal', smoothing: 'none', animated: true,
    showGrid: true, showAxis: true, showLegend: true, showTooltip: true, zoomable: false,
    zoomResetLabel: 'origam.chart.zoom.reset_aria_label',
    series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS, height: '360'
}, { id: 'cart' })

/** Largeur typographique du `<text>` (getBBox) et de son `<rect>` frere, lue dans le DOM. */
async function measureFit (page: Page) {
    return page.evaluate((sel) => {
        const group = document.querySelector(sel)
        if (!group) return null

        const text = group.querySelector('text') as SVGTextElement | null
        const rect = group.querySelector('rect') as SVGRectElement | null
        if (!text || !rect) return null

        const svg = group.ownerSVGElement
        const groupBox = (group as SVGGElement).getBBox()
        const ctm = (group as SVGGElement).getCTM()
        const svgBox = svg ? svg.getBoundingClientRect() : null
        const groupRect = (group as SVGGElement).getBoundingClientRect()

        return {
            label: text.textContent?.trim() ?? '',
            textWidth: text.getBBox().width,
            rectWidth: rect.getBBox().width,
            groupWidth: groupBox.width,
            hasCtm: Boolean(ctm),
            spillLeft: svgBox ? svgBox.left - groupRect.left : null,
            spillRight: svgBox ? groupRect.right - svgBox.right : null
        }
    }, RESET_GROUP)
}

/** Le bouton n'existe qu'une fois le graphe zoome : shift + molette, que `onSvgWheel` ecoute. */
async function zoomIn (page: Page) {
    const chart = page.locator('[data-cy="origam-chart-cartesian"] svg').first()
    const box = await chart.boundingBox()
    if (!box) throw new Error('svg du graphe introuvable')

    await page.mouse.move(box.x + box.width * 0.5, box.y + box.height * 0.5)
    await page.keyboard.down('Shift')
    await page.mouse.wheel(0, -300)
    await page.keyboard.up('Shift')
}

test.describe('OrigamChartCartesian — le libelle traduit du bouton de zoom tient dans sa boite (#764)', () => {
    test('mesure navigateur : « Reset zoom » vs « Réinitialiser le zoom »', async ({ page }) => {
        await openBench(page, FUNCTIONAL)
        await setProps(page, 'cart', { zoomable: true })
        await expect(page.locator('[data-cy="origam-chart-cartesian"] svg').first()).toBeVisible({ timeout: 8000 })

        await zoomIn(page)
        await expect(page.locator(RESET_GROUP)).toBeVisible({ timeout: 8000 })

        // Mesure 1 : l'anglais, tel que le bouton l'affichait AVANT #764
        const en = await measureFit(page)
        expect(en, 'le bouton de reset doit etre rendu').not.toBeNull()

        // Mesure 2 : le francais, injecte par le contrat #477 (chaine brute sans cle)
        await setProps(page, 'cart', { zoomResetLabel: FR_LABEL })
        await expect.poll(async () => (await measureFit(page))?.label, { timeout: 6000 }).toBe(FR_LABEL)

        const fr = await measureFit(page)
        expect(fr, 'le bouton de reset doit encore etre rendu').not.toBeNull()

        // CONTROLE POSITIF : deux chaines de longueurs tres differentes DOIVENT donner deux largeurs tres differentes.
        expect(en!.label).toBe(EN_LABEL)
        expect(fr!.label).toBe(FR_LABEL)
        expect(en!.textWidth).toBeGreaterThan(0)
        expect(fr!.textWidth).toBeGreaterThan(en!.textWidth * 1.4)

        // LE VERDICT : la boite contient son texte, dans les deux langues.
        expect(en!.textWidth).toBeLessThanOrEqual(en!.rectWidth)
        expect(fr!.textWidth).toBeLessThanOrEqual(fr!.rectWidth)

        // LE RISQUE QUE LA CORRECTION CREE : la pilule, ancree a droite, ne sort pas du cadre du SVG.
        for (const m of [en!, fr!]) {
            expect(m.spillLeft, `« ${ m.label } » deborde a gauche du SVG`).toBeLessThanOrEqual(0)
            expect(m.spillRight, `« ${ m.label } » deborde a droite du SVG`).toBeLessThanOrEqual(0)
        }
    })
})
