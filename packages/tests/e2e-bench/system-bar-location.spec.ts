import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * #550 (critere C1) — `OrigamSystemBar.location` etait DECLAREE (via
 * `ILayoutItemProps`) et lue nulle part : `useLayoutItem` recevait
 * `position: shallowRef('top')`, une constante.
 *
 * Mesure NAVIGATEUR : on compare la geometrie de la barre avant / apres le
 * changement de `location`. Aucune resolution de `var()` n'entre en jeu, mais
 * seul un vrai navigateur applique la cascade `#id{...}` / `.origam-system-bar`
 * qui produit ce placement.
 *
 * Migrated from `e2e/system-bar-location.spec.ts` (#1727, L7b): the `Location`
 * HstSelect of the `Functional` Variant becomes `setProps`.
 */
const openFunctional = async (page: Page) => {
    await openBench(page, instance('html:div', { style: 'height: 200px; border: 1px dashed #ccc; overflow: hidden' }, {
        id: 'wrapper',
        children: {
            default: [instance('OrigamLayout', {}, {
                id: 'layout',
                children: {
                    default: [
                        instance('OrigamSystemBar', { window: false, absolute: false, tag: 'div', name: 'systembar-functional', order: '0', location: 'top' }, {
                            id: 'bar',
                            slotContent: 'window=false — absolute=false — tag=div — location=top'
                        }),
                        instance('OrigamMain', {}, {
                            id: 'main',
                            children: { default: [instance('html:p', { style: 'padding: 12px' }, { id: 'content', slotContent: 'Main content (pushed by the bar)' })] }
                        })
                    ]
                }
            })]
        }
    }))
    const bar = page.locator('.origam-system-bar').first()
    await expect(bar).toBeVisible()
    return bar
}

test.describe('OrigamSystemBar — location (#550)', () => {
    test('`top` ancre la barre en haut, `bottom` en bas — deux geometries distinctes', async ({ page }) => {
        const bar = await openFunctional(page)

        const topBox = await bar.boundingBox()
        expect(topBox).not.toBeNull()

        await setProps(page, 'bar', { location: 'bottom' })
        // La barre a bouge vers le bas : son bord superieur est strictement plus bas qu'en ancrage `top`.
        await expect.poll(async () => (await bar.boundingBox())!.y).toBeGreaterThan(topBox!.y)
    })

    test('`left` bascule sur l\'axe horizontal — la barre devient une colonne', async ({ page }) => {
        const bar = await openFunctional(page)

        const horizontal = await bar.boundingBox()
        expect(horizontal).not.toBeNull()

        await setProps(page, 'bar', { location: 'left' })

        // Ancree a gauche, `useCreateLayout` ecrit `height: calc(100% - …)` et
        // `width: {elementSize}` — la barre est plus haute que large, l'inverse de
        // son ancrage horizontal par defaut.
        await expect.poll(async () => (await bar.boundingBox())!.height).toBeGreaterThan(horizontal!.height)
        const vertical = (await bar.boundingBox())!
        expect(vertical.width).toBeLessThan(horizontal!.width)
    })
})
