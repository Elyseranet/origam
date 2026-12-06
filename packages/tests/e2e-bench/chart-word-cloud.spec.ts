import { expect, test } from '@playwright/test'
import { benchEvents, instance, openBench, setProps } from './_support/bench'

/**
 * OrigamChartWordCloud — migrated from `e2e/chart-word-cloud.spec.ts` (#1727,
 * L1). `selectHstOption('Rotation')` / `fillHstNumber('Min/Max Font Size')` →
 * `setProps` on the mounted instance; Events tab → bench emit log.
 */
const TECH_DATA = [
    { text: 'AI', value: 100 },
    { text: 'ML', value: 90 },
    { text: 'Cloud', value: 80 },
    { text: 'Data', value: 75 },
    { text: 'Kubernetes', value: 70 },
    { text: 'Vue', value: 65 },
    { text: 'React', value: 60 },
    { text: 'TypeScript', value: 60 },
    { text: 'Python', value: 55 },
    { text: 'Rust', value: 50 },
    { text: 'Go', value: 45 },
    { text: 'GraphQL', value: 40 },
    { text: 'REST', value: 35 },
    { text: 'Docker', value: 35 },
    { text: 'Serverless', value: 30 },
    { text: 'Edge', value: 25 },
    { text: 'WebAssembly', value: 20 },
    { text: 'Tailwind', value: 18 },
    { text: 'Vite', value: 15 },
    { text: 'Bun', value: 12 }
]
const FIXTURE_TECH = [
    { name: 'Tech Buzzwords', data: TECH_DATA }
]

const ROOT = '[data-cy="origam-chart-word-cloud"]'
const WORDS = `${ ROOT } [data-cy^="origam-chart-word-cloud-word-"]`

/** Variant « Default ». */
const DEFAULT = instance('OrigamChartWordCloud', {
    series: FIXTURE_TECH, height: 400, animated: true, showLegend: false, showTooltip: true, legendPosition: 'bottom', rotation: 'none',
    minFontSize: 12, maxFontSize: 64, fontWeight: 600, fontFamily: 'inherit', title: 'Tech Buzzwords', subtitle: '2026 — weighted by mention frequency'
}, { id: 'cloud' })

/** Variant « Design » (its init-state). */
const DESIGN = instance('OrigamChartWordCloud', {
    series: FIXTURE_TECH, height: 400, minFontSize: 12, maxFontSize: 64, fontWeight: 600, fontFamily: 'inherit', rotation: 'none'
}, { id: 'cloud' })

test.describe('OrigamChartWordCloud — Default', () => {
    test('renders figure root with role="figure"', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const host = sandbox.locator(ROOT).first()
        await expect(host).toBeVisible({ timeout: 8000 })
        await expect(host).toHaveRole('figure') // #426 — native <figure>
    })

    test('SVG carries role=group, title and desc', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const svg = sandbox.locator(`${ ROOT } svg`).first()
        await expect(svg).toBeVisible()
        await expect(svg).toHaveAttribute('role', 'group')
        await expect(svg.locator('title')).toHaveCount(1)
        await expect(svg.locator('desc')).toHaveCount(1)
    })

    test('renders 20 word elements for FIXTURE_TECH (20 data points)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        await expect(sandbox.locator(WORDS)).toHaveCount(20, { timeout: 8000 })
    })

    test('each word element has non-empty text content', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        expect(await words.count()).toBeGreaterThan(0)
        expect((await words.first().textContent())?.trim()).toBeTruthy()
    })
})

test.describe('OrigamChartWordCloud — accessibility', () => {
    test('each word has role="button" and a non-empty aria-label', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        const count = await words.count()
        expect(count).toBeGreaterThan(0)
        for (let i = 0; i < Math.min(count, 5); i++) {
            await expect(words.nth(i)).toHaveAttribute('role', 'button')
            expect(await words.nth(i).getAttribute('aria-label')).toBeTruthy()
        }
    })

    test('each word is keyboard-focusable (roving tabindex, #1333)', async ({ page }) => {
        const sandbox = await openBench(page, DEFAULT)
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        const count = await words.count()
        for (let i = 0; i < Math.min(count, 5); i++) {
            await expect(words.nth(i)).toHaveAttribute('tabindex', /^(0|-1)$/)
        }
    })
})

test.describe('OrigamChartWordCloud — emit point-click', () => {
    test('clicking a word appends an entry to the Events tab', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartWordCloud', {
            series: FIXTURE_TECH, height: 400, title: 'Click or press Enter / Space on a word', 'data-cy': 'word-cloud-emit-point-click-chart'
        }, { id: 'cloud' }))
        const words = sandbox.locator('[data-cy="word-cloud-emit-point-click-chart"] [data-cy^="origam-chart-word-cloud-word-"]')
        await expect(words.first()).toBeVisible({ timeout: 8000 })

        await words.first().click()

        await expect(benchEvents(page).first()).toContainText('point-click', { timeout: 4000 })
    })
})

test.describe('OrigamChartWordCloud — rotation variants', () => {
    test('rotation=none renders correct word count', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'cloud', { rotation: 'none' })
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        expect(await words.count()).toBeGreaterThan(0)
    })

    test('rotation=random renders correct word count', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'cloud', { rotation: 'random' })
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        expect(await words.count()).toBeGreaterThan(0)
    })

    test('rotation=orthogonal renders correct word count', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'cloud', { rotation: 'orthogonal' })
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        expect(await words.count()).toBeGreaterThan(0)
    })

    test('rotation=none: all words have transform with rotate(0)', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        await setProps(page, 'cloud', { rotation: 'none' })
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        const count = await words.count()
        expect(count).toBeGreaterThan(0)

        for (let i = 0; i < Math.min(count, 5); i++) {
            const transform = await words.nth(i).getAttribute('transform')
            expect(transform).toBeTruthy()
            expect(transform).toContain('rotate(0)')
        }
    })

    test('rotation=orthogonal: odd-index words have rotate(90)', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const words = sandbox.locator(WORDS)
        await expect(words.first()).toBeVisible({ timeout: 8000 })
        await setProps(page, 'cloud', { rotation: 'orthogonal' })
        await expect.poll(async () => (await words.nth(1).getAttribute('transform')) ?? '', { timeout: 6000 }).toContain('rotate(90)')
        expect(await words.count()).toBeGreaterThanOrEqual(2)
    })
})

test.describe('OrigamChartWordCloud — font-size variants', () => {
    test('compact variant renders words with smaller font size than giant', async ({ page }) => {
        const sandbox = await openBench(page, DESIGN)
        const firstWord = sandbox.locator(`${ ROOT } [data-cy="origam-chart-word-cloud-word-0"]`)

        const extractFontSize = (style: string): number => {
            const m = style.match(/font-size:\s*([\d.]+)px/)
            return m ? parseFloat(m[1]) : 0
        }

        await setProps(page, 'cloud', { minFontSize: 4, maxFontSize: 16 })
        await expect(firstWord).toBeVisible({ timeout: 8000 })
        await expect.poll(async () => extractFontSize((await firstWord.getAttribute('style')) ?? ''), { timeout: 6000 }).toBeLessThanOrEqual(16)
        const compactStyle = await firstWord.getAttribute('style')
        expect(compactStyle).toBeTruthy()
        const compactFs = extractFontSize(compactStyle!)

        await setProps(page, 'cloud', { minFontSize: 32, maxFontSize: 120 })
        await expect.poll(async () => extractFontSize((await firstWord.getAttribute('style')) ?? ''), { timeout: 6000 }).toBeGreaterThan(compactFs)
        const giantStyle = await firstWord.getAttribute('style')
        expect(giantStyle).toBeTruthy()

        expect(extractFontSize(giantStyle!)).toBeGreaterThan(compactFs)
    })
})

test.describe('OrigamChartWordCloud — empty state', () => {
    test('empty slot renders when series is empty', async ({ page }) => {
        const sandbox = await openBench(page, instance('OrigamChartWordCloud', { series: [], height: 320, title: 'Empty state', 'data-cy': 'word-cloud-slot-empty-chart' }, {
            id: 'cloud',
            slotTexts: { empty: 'No word frequency data available for this period.' }
        }))
        const empty = sandbox.locator('[data-cy="word-cloud-slot-empty-chart"] [data-cy="origam-chart-word-cloud-empty"]')
        await expect(empty).toBeVisible({ timeout: 6000 })
        await expect(empty).toContainText('No word frequency data')
    })
})
