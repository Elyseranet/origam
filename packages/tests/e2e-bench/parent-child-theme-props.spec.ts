import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'

import { instance, openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * #1660 — a prop resolved by the theme / a provider on a GROUP reaches its children
 * like one written in the template (`usePassedProps` also reads the resolver's channel).
 * `OrigamDefaultsProvider` feeds the very `defaults` ref a `theme.components` block feeds
 * (ADR-005 ranks 2/3), so it is the bench's stand-in for a theme.
 *
 * #1657 — `color` on a selection control tints the control, not its label.
 * #1601 — a static `role="list"` is not a tabstop.
 */
const panels = (props = {}) => n('OrigamExpansionPanels', props, [
    n('OrigamExpansionPanel', { title: 'Panel 1', content: 'one' }),
    n('OrigamExpansionPanel', { title: 'Panel 2', bgColor: 'danger', content: 'two' })
])
const themed = (name: string, props: Record<string, unknown>, child: ReturnType<typeof n>) =>
    n('OrigamDefaultsProvider', { defaults: { [name]: props } }, [child])

test.describe('#1660 — props résolues par le thème propagées aux enfants', () => {
    test('ExpansionPanels : bgColor du thème sur le groupe atteint les panneaux, la prop explicite de l\'enfant gagne', async ({ page }) => {
        await openBench(page, themed('origam-expansion-panels', { bgColor: 'success' }, panels()))
        const items = page.locator('.origam-expansion-panel')
        await expect(items).toHaveCount(2)
        await expect(items.nth(0)).toHaveClass(/origam--bg-success/)
        await expect(items.nth(1)).toHaveClass(/origam--bg-danger/)
        await expect(items.nth(1)).not.toHaveClass(/origam--bg-success/)
    })

    test('ExpansionPanels : référence — la même prop écrite en template', async ({ page }) => {
        await openBench(page, panels({ bgColor: 'success' }))
        await expect(page.locator('.origam-expansion-panel').nth(0)).toHaveClass(/origam--bg-success/)
    })

    test('BtnGroup : color du thème sur le groupe atteint les boutons, la prop explicite gagne', async ({ page }) => {
        const group = n('OrigamBtnGroup', {}, [
            n('OrigamBtn', { text: 'A' }),
            n('OrigamBtn', { text: 'B', color: 'warning' })
        ])
        await openBench(page, themed('origam-btn-group', { color: 'success' }, group))
        const btns = page.locator('.origam-btn')
        await expect(btns).toHaveCount(2)
        await expect(btns.nth(0)).toHaveClass(/origam--color-success/)
        await expect(btns.nth(1)).toHaveClass(/origam--color-warning/)
    })
})

test.describe('#1657 — color d\'un Checkbox ne teinte pas le libellé', () => {
    test('le libellé garde la couleur du texte, la case prend la couleur', async ({ page }) => {
        await openBench(page, n('OrigamCheckbox', { label: 'Accept', color: 'danger' }))
        const label = page.locator('.origam-selection-control__label .origam-label').first()
        await expect(label).toBeVisible()
        await expect(label).not.toHaveClass(/origam--color-/)
        await expect(page.locator('.origam-selection-control__input').first()).toHaveClass(/origam--color-danger/)
    })
})

test.describe('#1601 — tabindex de la racine d\'une liste', () => {
    test('liste statique : aucun tabindex, aucune violation axe', async ({ page }) => {
        // fixtures bind no `update:selected` listener, so the list stays role="list" (see list-roles-a11y.spec.ts)
        await openBench(page, instance('test:ListNoSelection'))
        const list = page.locator('.origam-list').first()
        await expect(list).toBeVisible()
        await expect(list).not.toHaveAttribute('tabindex', /.*/)
        const res = await new AxeBuilder({ page }).include('.origam-list').analyze()
        expect(res.violations).toEqual([])
    })

    test('liste interactive (items cliquables) : le tabstop reste posé', async ({ page }) => {
        await openBench(page, instance('test:ListLinkRows'))
        await expect(page.locator('.origam-list').first()).toHaveAttribute('tabindex', '0')
    })
})
