import { expect, test } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { n } from './_support/data-layout-scene'

/**
 * #1879 — one declaration per component token.
 *
 * Tab, TabPanels, Col, Container, Row and SnackbarGroup re-declared in their own
 * non-scoped `:root` block tokens the sheets (`light.css` / `dark.css`) already
 * declare. For the tokens below the literal and the sheet's `var()` resolve to the
 * SAME value, so removing the component line changes nothing: these are the values
 * measured on develop BEFORE the removal, pinned in light and dark.
 *
 * Honest note: this spec passes on the parent commit too (zero visual change is
 * the point), it is a non-regression pin, not a red-then-green proof.
 * The 6 tokens whose two declarations DIFFERED (tab item font-size / letter-spacing /
 * color / transition-duration, indicator color, snackbar-group transition-duration) were
 * resolved by the owner: the SHEET value stays, the component line is gone. They are
 * pinned per mode below; the rendered tab font-size (12px) and transition (0.1s) are the
 * values measured on develop before the removal.
 */
const PINNED: Record<string, string> = {
    '--origam-tabs__item---height': '48px',
    '--origam-tabs__item---padding-inline': '16px',
    '--origam-tabs__item---padding-block': '0px',
    '--origam-tabs__item---gap': '8px',
    '--origam-tabs__item---font-weight': '500',
    '--origam-tabs__item---line-height': '1',
    '--origam-tabs__item---text-transform': 'none',
    '--origam-tabs__item---background-color': 'rgba(0, 0, 0, 0)',
    '--origam-tabs__item---border-width': '0px',
    '--origam-tabs__item---border-radius': '0px',
    '--origam-tabs__item---transition-easing': 'cubic-bezier(0.4, 0, 0.2, 1)',
    '--origam-tabs__indicator---height': '2px',
    '--origam-tab-panels__panel---padding-block': '16px',
    '--origam-tab-panels__panel---padding-inline': '0px',
    '--origam-col---padding-block-start': '12px',
    '--origam-col---padding-block-end': '12px',
    '--origam-col---padding-inline-start': '12px',
    '--origam-col---padding-inline-end': '12px',
    '--origam-container---padding-inline-start': '16px',
    '--origam-container---padding-inline-end': '16px',
    '--origam-container---margin-inline-start': 'auto',
    '--origam-container---margin-inline-end': 'auto',
    '--origam-row---padding-block-start': '0px',
    '--origam-row---padding-block-end': '0px',
    '--origam-row---padding-inline-start': '0px',
    '--origam-row---padding-inline-end': '0px',
    '--origam-snackbar-group---gap': '12px',
    '--origam-snackbar-group---max-width': '420px',
    '--origam-snackbar-group---position-top': '16px',
    '--origam-snackbar-group---position-bottom': '16px',
    '--origam-snackbar-group---position-left': '16px',
    '--origam-snackbar-group---position-right': '16px',
    '--origam-tabs__item---font-size': '0.75rem',
    '--origam-tabs__item---letter-spacing': '0.0094em',
    '--origam-tabs__item---transition-duration': '100ms',
    '--origam-tabs__indicator---color': '#6a56f6',
    '--origam-snackbar-group---transition-duration': '100ms'
}

for (const mode of ['light', 'dark']) {
    test(`duplicated tokens keep their value (${mode})`, async ({ page }) => {
        await openBench(page, [
            instance('test:TabsDefault', {}, { id: 'tabs' }),
            n('OrigamContainer', {}, [n('OrigamRow', {}, [n('OrigamCol', {}, 'x')])]),
            instance('test:SnackbarGroupDefault', {}, { id: 'snack' })
        ])
        // The bench pins data-theme="light"; the brand axis governs, so both axes are set.
        await page.evaluate(m => {
            document.documentElement.setAttribute('data-theme', m)
            document.documentElement.setAttribute('data-mode', m)
        }, mode)
        await expect.poll(() => page.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--origam-tabs__item---color').trim()))
            .toBe(mode === 'dark' ? '#a3a3a3' : '#525252')
        const pinned = { ...PINNED, '--origam-tabs__item---color': mode === 'dark' ? '#a3a3a3' : '#525252' }
        const read = await page.evaluate(tokens => {
            const style = getComputedStyle(document.documentElement)
            return Object.fromEntries(tokens.map(t => [t, style.getPropertyValue(t).trim()]))
        }, Object.keys(pinned))
        expect(read).toEqual(pinned)

        // the same values, as rendered on the elements
        const tab = await page.locator('.origam-tab').nth(1).evaluate(e => { const c = getComputedStyle(e); return { h: c.height, fw: c.fontWeight, bg: c.backgroundColor, fs: c.fontSize, td: c.transitionDuration } })
        expect(tab).toEqual({ h: '48px', fw: '500', bg: 'rgba(0, 0, 0, 0)', fs: '12px', td: '0.1s' })
    })
}
