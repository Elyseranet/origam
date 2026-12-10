import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import { SINGLE_ELIM_4 } from './_support/bracket-data'

/**
 * #1021 — the Bracket surface honours logical borders / corners in LTR AND RTL.
 *
 * Real browser only: jsdom has no writing-mode mapping and never resolves `var()`.
 * Each probe reads the FIRST match card; widths are distinct per edge so a swapped
 * edge is visible. Physical props keep their PHYSICAL meaning in both directions.
 */
const scene = (dir: 'ltr' | 'rtl', props: Record<string, unknown>) => instance('html:div', { dir, style: 'padding: 16px' }, {
    id: 'shell',
    children: { default: [instance('OrigamBracket', { rounds: SINGLE_ELIM_4, ...props }, { id: 'bracket' })] }
})

const card = (page: Page) => page.locator('.origam-bracket-match').first().evaluate(el => {
    const cs = getComputedStyle(el)

    return {
        l: cs.borderLeftWidth, r: cs.borderRightWidth, t: cs.borderTopWidth, b: cs.borderBottomWidth,
        lc: cs.borderLeftColor, rc: cs.borderRightColor,
        tl: cs.borderTopLeftRadius, tr: cs.borderTopRightRadius, bl: cs.borderBottomLeftRadius, br: cs.borderBottomRightRadius
    }
})

const INLINE = { borderInlineStart: '4px', borderInlineEnd: '2px' }
const CORNERS = { roundedStartStart: '10px', roundedStartEnd: '20px', roundedEndStart: '30px', roundedEndEnd: '40px' }

test.describe('OrigamBracket — logical surface, LTR and RTL (#1021)', () => {
    test('borderInlineStart / End follow the direction', async ({ page }) => {
        await openBench(page, scene('ltr', INLINE))
        expect(await card(page)).toMatchObject({ l: '4px', r: '2px' })

        await openBench(page, scene('rtl', INLINE))
        expect(await card(page)).toMatchObject({ l: '2px', r: '4px' })
    })

    test('borderInlineStartColor / EndColor follow the direction', async ({ page }) => {
        const colors = { borderInline: '3px', borderInlineStartColor: '#ff0000', borderInlineEndColor: '#0000ff' }

        await openBench(page, scene('ltr', colors))
        expect(await card(page)).toMatchObject({ lc: 'rgb(255, 0, 0)', rc: 'rgb(0, 0, 255)' })

        await openBench(page, scene('rtl', colors))
        expect(await card(page)).toMatchObject({ lc: 'rgb(0, 0, 255)', rc: 'rgb(255, 0, 0)' })
    })

    test('the four logical corners follow the direction', async ({ page }) => {
        await openBench(page, scene('ltr', CORNERS))
        expect(await card(page)).toMatchObject({ tl: '10px', tr: '20px', bl: '30px', br: '40px' })

        await openBench(page, scene('rtl', CORNERS))
        expect(await card(page)).toMatchObject({ tl: '20px', tr: '10px', bl: '40px', br: '30px' })
    })

    test('physical props keep their physical meaning in RTL', async ({ page }) => {
        const physical = { borderLeft: '4px', borderRight: '2px', roundedTopLeft: '10px', roundedBottomRight: '40px' }

        for (const dir of ['ltr', 'rtl'] as const) {
            await openBench(page, scene(dir, physical))
            expect(await card(page), dir).toMatchObject({ l: '4px', r: '2px', tl: '10px', br: '40px' })
        }
    })

    test('a physical prop beats the logical one on the same edge, in both directions', async ({ page }) => {
        const both = { borderLeft: '5px', borderInlineStart: '1px', borderInlineEnd: '3px' }

        await openBench(page, scene('ltr', both))
        expect(await card(page)).toMatchObject({ l: '5px', r: '3px' })

        // RTL: left is inline-END, so borderLeft wins there and inline-start (1px) paints the right edge
        await openBench(page, scene('rtl', both))
        expect(await card(page)).toMatchObject({ l: '5px', r: '1px' })
    })

    test('block-axis edges are direction-invariant', async ({ page }) => {
        const block = { borderBlockStart: '4px', borderBlockEnd: '2px' }

        for (const dir of ['ltr', 'rtl'] as const) {
            await openBench(page, scene(dir, block))
            expect(await card(page), dir).toMatchObject({ t: '4px', b: '2px' })
        }
    })
})
