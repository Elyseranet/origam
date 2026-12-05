import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartGauge — migrated from `e2e/chart-gauge.spec.ts` (#1727, L1).
 *
 * Ce spec mesure la GEOMETRIE REELLE de l'arc (`getBBox` du path de serie),
 * pas la presence d'un controle : `gaugeStartAngle` / `gaugeEndAngle` etaient
 * documentes mais sans sonde. `selectHstOption('Start Angle'…)` devient
 * `setProps` sur l'instance montee ; les angles sont en RADIANS (les libelles
 * Histoire n'en donnaient que l'equivalent en degres).
 */
const GAUGE = '[data-cy="origam-chart-gauge"]'
const SERIES = '[data-cy="origam-chart-gauge-series"]'

/** Variant « Design » (its init-state). Animation off: the arc box is read right after a prop change. */
const DESIGN = instance('OrigamChartGauge', {
    series: [{ name: 'Value', data: [62], color: 'primary' }],
    gaugeMin: 0, gaugeMax: 100, gaugeUnit: '%', gaugeThickness: 18,
    gaugeShowEndpoints: true, gaugeShowValue: true,
    gaugeStartAngle: -2.3561944901923448, gaugeEndAngle: 2.3561944901923448,
    title: 'Completion', height: 300, animated: false
}, { id: 'gauge' })

/** Boite englobante du path de serie, en unites utilisateur SVG. */
const seriesBox = (page: Page) =>
    page.locator(SERIES).first().evaluate((el) => {
        const { width, height } = (el as SVGGraphicsElement).getBBox()

        return { width: Math.round(width), height: Math.round(height) }
    })

test.describe('OrigamChartGauge — rendu de base', () => {
    test('rend la racine figure et un path de serie', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)

        await expect(sandbox.locator(GAUGE).first()).toBeVisible()
        await expect(sandbox.locator(SERIES).first()).toBeVisible()
    })

    test('affiche la valeur et les bornes', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)

        // Le libelle textuel est `gauge-label`, PAS `gauge-value` (le PATH de l'arc rempli).
        await expect(sandbox.locator('[data-cy="origam-chart-gauge-label"]').first()).toContainText('62')
        await expect(sandbox.locator('[data-cy="origam-chart-gauge-min"]').first()).toContainText('0')
        await expect(sandbox.locator('[data-cy="origam-chart-gauge-max"]').first()).toContainText('100')
    })
})

test.describe('OrigamChartGauge — gaugeStartAngle / gaugeEndAngle (C7)', () => {
    test('reduire la course a un quart de tour retrecit l\'arc', async ({ page }) => {
        await openBench(page, DESIGN)
        await expect(page.locator(SERIES).first()).toBeVisible()

        const before = await seriesBox(page)

        // -135°..135° (defaut, 270° de course) -> -90°..90° (180° de course).
        await setProps(page, 'gauge', { gaugeStartAngle: -Math.PI / 2, gaugeEndAngle: Math.PI / 2 })
        await expect.poll(async () => (await seriesBox(page)).height, { timeout: 6000 }).toBeLessThan(before.height)

        const after = await seriesBox(page)
        // Valeurs ABSOLUES des deux cotes : un arc de 270° descend sous le centre, un arc de 180° non.
        expect(before.height).toBeGreaterThan(after.height)
        expect(after.width).toBeGreaterThan(0)
        expect(after.height).toBeGreaterThan(0)
    })

    test('la course par defaut couvre 270° — l\'arc redescend sous le centre', async ({ page }) => {
        await openBench(page, DESIGN)
        await expect(page.locator(SERIES).first()).toBeVisible()

        const box = await seriesBox(page)

        // Un arc -135°..135° depasse le demi-cercle : sa hauteur vaut plus de la moitie de sa largeur.
        expect(box.height).toBeGreaterThan(box.width / 2)
    })
})
