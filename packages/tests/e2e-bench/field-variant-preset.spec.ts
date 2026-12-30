import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/*********************************************************
 * #1011 — the root surface of `OrigamField`'s `variant` is a props preset
 * (ADR-005, family C). The zero-change claim over every brand is carried by
 * `npm run audit:field-preset`; this spec pins the precedence.
 ********************************************************/

const TRANSPARENT = 'rgba(0, 0, 0, 0)'

const field = (id: string, props: Record<string, unknown>) =>
    instance('test:FieldNativeInput', { label: id, 'data-cy': id, ...props }, { id })

const read = (page: Page, cy: string) => page.locator(`[data-cy="${cy}"]`).evaluate((el) => {
    const cs = getComputedStyle(el)

    return {
        background: cs.backgroundColor,
        shadow: cs.boxShadow,
        radius: [cs.borderTopLeftRadius, cs.borderTopRightRadius, cs.borderBottomRightRadius, cs.borderBottomLeftRadius].join(' '),
        preset: cs.getPropertyValue('--origam-field---preset-background-color')
    }
})

test.describe('OrigamField variant preset (#1011)', () => {
    test('each preset paints the root', async ({ page }) => {
        await openBench(page, ['outlined', 'filled', 'solo', 'underlined', 'plain'].map((variant) => field(variant, { variant })))
        await expect(page.locator('[data-cy="plain"]')).toBeVisible()

        const filled = await read(page, 'filled')
        const [topLeft, topRight, bottomRight, bottomLeft] = filled.radius.split(' ')

        expect(filled.background).not.toBe(TRANSPARENT)
        expect(filled.shadow).toBe('none')
        expect(parseFloat(topLeft)).toBeGreaterThan(0)
        expect(topRight).toBe(topLeft)
        expect([bottomRight, bottomLeft]).toEqual(['0px', '0px'])

        const solo = await read(page, 'solo')
        expect(solo.shadow).not.toBe('none')
        expect(solo.background).toBe(TRANSPARENT)

        for (const variant of ['outlined', 'underlined', 'plain']) {
            const bare = await read(page, variant)

            expect(bare.background, variant).toBe(TRANSPARENT)
            expect(bare.shadow, variant).toBe('none')
            expect(bare.radius.split(' ')[2], variant).toBe(topLeft)
        }
    })

    test('swapping `variant` on a mounted field swaps the preset', async ({ page }) => {
        await openBench(page, field('swap', { variant: 'filled' }))
        await expect(page.locator('[data-cy="swap"]')).toBeVisible()
        expect((await read(page, 'swap')).background).not.toBe(TRANSPARENT)

        await setProps(page, 'swap', { variant: 'solo' })

        await expect(page.locator('[data-cy="swap"]')).toHaveCSS('background-color', TRANSPARENT)
        await expect(page.locator('[data-cy="swap"]')).not.toHaveCSS('box-shadow', 'none')
    })

    test('an explicit prop beats the preset, on the field and through a descendant', async ({ page }) => {
        await openBench(page, [
            field('bg', { variant: 'filled', bgColor: 'rgb(1, 2, 3)', rounded: '12px' }),
            field('elevation', { variant: 'solo', elevation: 'none' }),
            field('solo', { variant: 'solo' }),
            instance('OrigamTextField', { variant: 'filled', label: 'T', bgColor: 'rgb(4, 5, 6)', 'data-cy': 'text' }, { id: 'text' })
        ])
        await expect(page.locator('[data-cy="solo"]')).toBeVisible()

        const bg = await read(page, 'bg')
        expect(bg.background).toBe('rgb(1, 2, 3)')
        expect(bg.radius).toBe('12px 12px 12px 12px')
        expect((await read(page, 'elevation')).shadow).not.toBe((await read(page, 'solo')).shadow)
        await expect(page.locator('.origam-text-field .origam-field')).toHaveCSS('background-color', 'rgb(4, 5, 6)')
    })

    test('focus, error, disabled and readonly keep their own paint over the preset', async ({ page }) => {
        const leg = (cy: string) => page.locator(`[data-cy="${cy}"] .origam-field__outline--end`)

        await openBench(page, [
            field('rest', { variant: 'filled' }),
            field('focused', { variant: 'filled', focused: true, dirty: true, active: { bgColor: 'rgb(7, 8, 9)' } }),
            field('error', { variant: 'filled', error: true }),
            field('disabled', { variant: 'filled', disabled: true }),
            instance('OrigamTextField', { variant: 'filled', label: 'R', readonly: true }, { id: 'readonly' })
        ])
        await expect(page.locator('[data-cy="rest"]')).toBeVisible()

        const color = (cy: string) => leg(cy).evaluate((el) => getComputedStyle(el).borderBottomColor)
        const rest = await color('rest')

        await expect(page.locator('[data-cy="focused"]')).toHaveCSS('background-color', 'rgb(7, 8, 9)')
        expect(await color('focused')).not.toBe(rest)
        expect(await color('error')).not.toBe(rest)
        expect(await color('error')).not.toBe(await color('focused'))
        await expect(page.locator('[data-cy="disabled"]')).toHaveCSS('opacity', '0.5')
        await expect(page.locator('.origam-text-field .origam-field')).toHaveCSS('background-color', (await read(page, 'rest')).background)
    })

    test('a consumer class still restyles a preset field', async ({ page }) => {
        await openBench(page, field('css', { variant: 'filled', class: 'app-field' }))
        await expect(page.locator('[data-cy="css"]')).toBeVisible()
        await page.addStyleTag({ content: 'body .app-field { background-color: rgb(1, 2, 3); }' })

        await expect(page.locator('[data-cy="css"]')).toHaveCSS('background-color', 'rgb(1, 2, 3)')
    })

    test('a theme redefines the preset through `variants`, the rest of it stays', async ({ page }) => {
        await openBench(page, instance('test:FieldThemedVariant', {}, { id: 'host' }))

        const themed = page.locator('.origam-field--variant-filled')
        await expect(themed).toHaveCSS('background-color', 'rgb(0, 128, 0)')
        await expect(themed).toHaveCSS('border-bottom-left-radius', '0px')
    })
})
