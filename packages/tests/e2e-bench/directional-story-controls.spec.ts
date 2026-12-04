import { expect, test, type Locator, type Page } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { loadScenes } from './_support/scenes'

/**
 * Migrated from `e2e/directional-story-controls.spec.ts` (Histoire, #1727 L6). The Design Variant is a scene and each Histoire control the spec drove (`Padding Top`, `Rounded Top Left`…) is the same prop set with `setProps` on the mounted instance. What is dropped: the proof that a STORY exposes a control for the prop — a story no longer exists to expose it; the DS half (the prop moves the computed style) is unchanged.
 */

/**
 * Story-side counterpart to `TU/components/directional-props.per-component.spec.ts`.
 *
 * That unit spec proves the 13 components wired in 249ac7d1 CONSUME the 16
 * directional surface props. It says nothing about whether a user can reach
 * them: a prop can be perfectly consumed while the story exposes no control
 * for it, which is exactly the state those stories were left in — the axes
 * worked and nobody could see it.
 *
 * This spec closes that half. For each story it drives the newly added
 * control in the right-hand panel and asserts the SANDBOXED component's
 * computed style actually moved. A control that renders but changes nothing
 * fails here — which is the defect the wiring commit removed and the one a
 * story edit could silently reintroduce.
 *
 * Values are deliberately unusual lengths ('37px', '19px') so no theme
 * default or inherited token can coincidentally match them.
 *
 * NOT covered here, and why:
 *   - OrigamMediaScrubber has NO story anywhere in packages/stories, so its
 *     four rounded corners have no control to drive. Reported rather than
 *     faked.
 *   - `padding` / `margin` / `rounded` SHORTHANDS were already exposed and
 *     are already covered by each component's own spec — only the rungs
 *     added by this change are asserted.
 */

const TIMEOUT = 40000
const scene = loadScenes('directional-story-controls')

/**
 * Open the Design scene and wait for the component root to paint.
 *
 * `state` is 'visible' by default because an element that never paints is
 * usually the sign of a scene that did not render. It drops to 'attached' for
 * roots that legitimately have no box of their own — see the
 * OrigamSliderFieldTrack case for the one instance.
 */
async function open (page: Page, key: string, rootSelector: string, state: 'visible' | 'attached' = 'visible') {
    await openBench(page, scene(key))
    await page.locator(rootSelector).first().waitFor({ state, timeout: TIMEOUT })

    return page.locator(rootSelector).first()
}

/** Read one resolved CSS property off an element. */
async function css (locator: Locator, prop: string): Promise<string> {
    return locator.evaluate(
        (el, p) => getComputedStyle(el as HTMLElement).getPropertyValue(p).trim(),
        prop
    )
}

interface ICase {
    /** Scene key — the story's Design Variant. */
    slug: string
    /** Id of the instance the prop is set on. */
    id: string
    /** Selector of the element that paints the axis, inside the sandbox. */
    root: string
    /** Control label in the Histoire panel → the prop it drove → CSS property it must move. */
    checks: Array<{ label: string; prop: string; cssProp: string; value: string }>
    /** Override the readiness state when the root has no box of its own. */
    waitState?: 'visible' | 'attached'
}

/**
 * One representative rung per axis per component. Asserting all 16 on all 12
 * stories would be ~190 navigations for no extra information: the rungs share
 * one code path per axis (`usePadding` / `useMargin` / `useRounded`), so a
 * second rung on the same axis re-tests the same branch. What differs
 * per-component — and is therefore what this table varies — is whether the
 * story BINDS the axis at all.
 */
const CASES: ICase[] = [
    {
        slug: 'OrigamCardHeader::#0',
        id: 'OrigamCardHeader',
        root: '.origam-card-header',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamCardText::#0',
        id: 'OrigamCardText',
        root: '.origam-card-text',
        // This story predates the shared "Rounded Top Left" wording and
        // labels its corners with a hyphen. Renaming them would be a
        // gratuitous churn of a control users already know — the spec
        // follows the story, not the other way round.
        checks: [
            { label: 'Rounded Bottom-Right', prop: 'roundedBottomRight', cssProp: 'border-bottom-right-radius', value: '23px' }
        ]
    },
    {
        // OrigamChart is a pure dispatcher: it renders no root of its own and
        // delegates to the family matching `type`. The Design variant pins
        // `type: 'line'`, which resolves to the cartesian family.
        slug: 'OrigamChart::#0',
        id: 'OrigamChart',
        root: '.origam-chart-cartesian',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamClassIcon::#0',
        id: 'OrigamClassIcon',
        root: '.origam-icon',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamComponentIcon::#0',
        id: 'OrigamComponentIcon',
        root: '.origam-icon',
        checks: [
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamLigatureIcon::#0',
        id: 'OrigamLigatureIcon',
        root: '.origam-icon',
        checks: [
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamSvgIcon::#0',
        id: 'OrigamSvgIcon',
        root: '.origam-icon',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamCounter::#0',
        id: 'OrigamCounter',
        root: '.origam-counter',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamInput::#0',
        id: 'OrigamInput',
        root: '.origam-input',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' },
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    },
    {
        slug: 'OrigamPagination::#0',
        id: 'OrigamPagination',
        root: '.origam-pagination',
        checks: [
            { label: 'Padding Top', prop: 'paddingTop', cssProp: 'padding-top', value: '37px' },
            { label: 'Margin Left', prop: 'marginLeft', cssProp: 'margin-left', value: '19px' }
        ]
    },
    {
        // The track root is `position: relative` with absolutely-positioned
        // children, so standalone it has no intrinsic box and Playwright
        // reports it hidden. That is structural, not a defect — the corner
        // radius still resolves on it, which is what this asserts.
        slug: 'OrigamSliderFieldTrack::#0',
        id: 'OrigamSliderFieldTrack',
        root: '.origam-slider-field-track',
        waitState: 'attached',
        checks: [
            { label: 'Rounded Top Left', prop: 'roundedTopLeft', cssProp: 'border-top-left-radius', value: '23px' }
        ]
    }
]

test.describe('Story controls for the directional surface props', () => {
    test.setTimeout(90000)

    for (const { slug, id, root, checks, waitState } of CASES) {
        test(`${slug} — new controls move the rendered surface`, async ({ page }) => {
            const el = await open(page, slug, root, waitState)

            for (const { label, prop, cssProp, value } of checks) {
                const before = await css(el, cssProp)
                await setProps(page, id, { [prop]: value })
                await expect
                    .poll(() => css(el, cssProp), { timeout: 10000 })
                    .toBe(value)
                expect(before, `${label} was already ${value} — the check proves nothing`).not.toBe(value)
            }
        })
    }

    // OrigamBracket paints its surface onto the MATCH CARD via custom
    // properties, not onto its own root — see bracket-surface.util.ts. The
    // honest assertion is on the emitted custom property, mirroring what the
    // TU spec does. Border widths take NUMBERS (HstNumber): the bracket's
    // width grammar rejects free-form CSS strings, which is why the story
    // exposes a spinbutton rather than the shared BORDER_OPTIONS select.
    test('bracket-origambracket — corners and per-side widths reach the match-card vars', async ({ page }) => {
        const el = await open(page, 'OrigamBracket::#0', '.origam-bracket')

        await setProps(page, 'OrigamBracket', { roundedTopLeft: '23px' })
        await expect
            .poll(() => css(el, '--origam-bracket-match---border-top-left-radius'), { timeout: 10000 })
            .toBe('23px')

        await setProps(page, 'OrigamBracket', { borderTop: 7 })
        await expect
            .poll(() => css(el, '--origam-bracket-match---border-top-width'), { timeout: 10000 })
            .toBe('7px')

        await setProps(page, 'OrigamBracket', { borderLeftColor: 'primary' })
        await expect
            .poll(() => css(el, '--origam-bracket-match---border-left-color'), { timeout: 10000 })
            .not.toBe('')
    })
})
