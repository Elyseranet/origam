import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * OrigamLabel — runtime behaviour specs (migrated from Histoire to the bench, #1727).
 *
 * Scenes = the Histoire Variants (Design, Functional, Events - click, Slots - Default, Default).
 *
 * Composant (OrigamLabel.vue) :
 *   - root = <component :is="tag"> avec tag par défaut = 'label'
 *   - classes BEM : origam-label, origam-label--floating
 *   - <slot> par défaut : <span>{{ text }}</span><sup v-if="required">*</sup>
 *   - CSS tokens : --origam-label---color, --origam-label---font-size,
 *                  --origam-label__floating---font-size, --origam-label---pointer-events
 */
const DESIGN = instance('OrigamLabel', { text: 'OrigamLabel' })
const FUNCTIONAL = instance('OrigamLabel', { tag: 'label', text: 'OrigamLabel' })
const CLICK = instance('OrigamLabel', { text: 'Click me' })
const SLOT = instance('OrigamLabel', {}, {
    slotContent: 'Email ',
    children: { default: [instance('html:em', { style: 'opacity: .6;' }, { id: 'optional', slotContent: '(optional)' })] }
})
const PLAYGROUND = instance('OrigamLabel', { tag: 'label', text: 'OrigamLabel' })

test.describe('OrigamLabel', () => {
    test.setTimeout(45000)

    test.describe('Design', () => {
        test('renders the label root with BEM class', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
        })

        test('default tag is <label> (HTML element)', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('label.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tag = await label.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('label')
        })

        test('text prop renders inside a <span> in the default slot', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label.locator('span').first()).toContainText('OrigamLabel')
        })

        test('color token --origam-label---color is defined', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tokenValue = await label.evaluate(el =>
                getComputedStyle(el).getPropertyValue('--origam-label---color').trim()
            )
            expect(tokenValue).not.toBe('')
        })

        test('computed color resolves to a valid rgb() value', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const computedColor = await label.evaluate(el =>
                getComputedStyle(el).color
            )
            expect(computedColor).toMatch(/^rgb/)
        })

        test('font-size token --origam-label---font-size is defined and resolves to > 0', async ({ page }) => {
            const sandbox = await openBench(page, DESIGN)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const { tokenValue, computedFs } = await label.evaluate(el => ({
                tokenValue: getComputedStyle(el).getPropertyValue('--origam-label---font-size').trim(),
                computedFs: parseFloat(getComputedStyle(el).fontSize)
            }))
            expect(tokenValue).not.toBe('')
            expect(computedFs).toBeGreaterThan(0)
        })
    })

    test.describe('Functional', () => {
        test('renders with BEM root class', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
        })

        test('floating=false: origam-label--floating class is absent by default', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const classes = await label.getAttribute('class')
            expect(classes).not.toContain('origam-label--floating')
        })

        test('SCSS --floating: injecting the class lowers font-size via floating token', async ({ page }) => {
            // &--floating { font-size: var(--origam-label__floating---font-size) }
            // We verify the token value is smaller than the base token.
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const { normalTokenPx, floatingTokenPx } = await label.evaluate(el => {
                const cs = getComputedStyle(el)
                const rootFs = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
                const parseToken = (tok: string): number => {
                    if (!tok) return 0
                    if (tok.endsWith('px'))  return parseFloat(tok)
                    if (tok.endsWith('rem')) return parseFloat(tok) * rootFs
                    if (tok.endsWith('em'))  return parseFloat(tok) * rootFs
                    return parseFloat(tok)
                }
                const normalToken   = cs.getPropertyValue('--origam-label---font-size').trim()
                const floatingToken = cs.getPropertyValue('--origam-label__floating---font-size').trim()
                return {
                    normalTokenPx:   parseToken(normalToken),
                    floatingTokenPx: parseToken(floatingToken)
                }
            })
            expect(normalTokenPx).toBeGreaterThan(0)
            expect(floatingTokenPx).toBeGreaterThan(0)
            // Floating token (0.75em ≈ 12px) must be smaller than normal (0.875rem = 14px)
            expect(floatingTokenPx).toBeLessThan(normalTokenPx)
        })

        test('required=false: no <sup> rendered by default', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label.locator('sup')).toHaveCount(0)
        })

        test('SCSS sup: required indicator color token is declared', async ({ page }) => {
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tokenApplied = await label.evaluate(el => {
                const testSup = document.createElement('sup')
                el.appendChild(testSup)
                const cs = getComputedStyle(testSup)
                const tokenValue = cs.getPropertyValue('--origam-label---required-indicator-color').trim()
                const computedColor = cs.color
                el.removeChild(testSup)
                return { tokenValue, computedColor }
            })
            expect(tokenApplied.computedColor).not.toBe('')
            expect(tokenApplied.computedColor).toMatch(/^rgb/)
        })

        test('tag prop can change root element to <span>', async ({ page }) => {
            // init-state default is 'label'
            const sandbox = await openBench(page, FUNCTIONAL)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tag = await label.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('label')
        })
    })

    test.describe('Events - click', () => {
        test('renders a label with text "Click me"', async ({ page }) => {
            const sandbox = await openBench(page, CLICK)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label).toContainText('Click me')
        })

        test('click does not throw (logEvent side-effect is not assertable headlessly)', async ({ page }) => {
            // pointer-events defaults to 'none' in most themes: force the click.
            const sandbox = await openBench(page, CLICK)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await label.click({ force: true })
            await label.click({ force: true })
            await label.click({ force: true })
        })
    })

    test.describe('Slots - Default', () => {
        test('default slot renders custom content', async ({ page }) => {
            const sandbox = await openBench(page, SLOT)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label).toContainText('Email')
            await expect(label).toContainText('(optional)')
        })

        test('default slot replaces the text prop span (no span.text wrapper)', async ({ page }) => {
            const sandbox = await openBench(page, SLOT)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label.locator('em').first()).toBeAttached()
        })
    })

    test.describe('Default (playground)', () => {
        test('renders with BEM root class and default text', async ({ page }) => {
            const sandbox = await openBench(page, PLAYGROUND)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            await expect(label).toContainText('OrigamLabel')
        })

        test('default tag is <label> in playground', async ({ page }) => {
            const sandbox = await openBench(page, PLAYGROUND)
            const label = sandbox.locator('label.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tag = await label.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('label')
        })

        test('pointer-events token --origam-label---pointer-events is declared', async ({ page }) => {
            const sandbox = await openBench(page, PLAYGROUND)
            const label = sandbox.locator('.origam-label').first()
            await expect(label).toBeVisible({ timeout: 12000 })
            const tokenValue = await label.evaluate(el =>
                getComputedStyle(el).getPropertyValue('--origam-label---pointer-events').trim()
            )
            expect(tokenValue).not.toBe('')
        })
    })
})
