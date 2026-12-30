import { expect, test } from '@playwright/test'
import { readSettledStyle } from './_support/settled-style'
import type { Page } from '@playwright/test'
import { openBench, setProps } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * OrigamCard — spec e2e (pattern canonique btn.spec.ts)
 *
 * Navigation directe : page.goto(STORY_PATH + '?variantId=' + STORY_ID + '-' + index)
 * Index 0-based = position du <Variant> dans OrigamCard.story.vue.
 *
 * Variants (ordre dans le fichier story) :
 *   0  → Design        { title, subtitle, text, bgColor: 'primary' }
 *   1  → State         { bgColor: 'primary' }
 *   2  → Functional    { title, text, enabled: false, kind: 'bool', … }
 *   3  → Events - click:prepend
 *   4  → Events - click:append
 *   5  → Events - update:active
 *   6  → Events - update:hover
 *   7  → Slots - Default
 *   8  → Slots - Header
 *   9  → Slots - Footer
 *  10  → Slots - Loader
 *  11  → Slots - Asset
 *  12  → Slots - Wrapper
 *  13  → Slots - Header.prepend
 *  14  → Slots - Header.append
 *  15  → Slots - Header.title
 *  16  → Slots - Header.subtitle
 *  17  → Slots - Header.content
 *  18  → Slots - Text
 *  19  → Prop — elevation custom (static demo of the free-form box-shadow escape hatch)
 *  20  → Prop — border per-side (static demo of borderTop/Right/Bottom/Left + *Color, issue #215)
 *  21  → Prop — loadingText (static demo: default 'origam.loading' key vs a custom one)
 *  22  → Prop — loading skeleton (fixed Variant, lot 2b of #1073)
 *  23  → Prop — contentDisplay (#1100)
 *  24  → Prop — hover object (#1100)
 *  25  → Default (playground)
 *
 * NE PAS utiliser waitForLoadState('networkidle') — Histoire garde un websocket
 * HMR ouvert → networkidle ne résout jamais → timeout garanti.
 *
 * Pas de data-cy dans les stories canoniques : localiser via .origam-card.
 *
 * ## Cold-start Vite / Histoire
 *
 * À la première navigation sur une story Card, Vite compile la story à la
 * demande (log : "hot updated: /__resolved__virtual:$histoire-stories"). Cette
 * compilation prend 15-30s à froid. Les navigations suivantes sont rapides
 * (code mis en cache). On résout cela avec un `beforeAll` qui fait un
 * warm-up sur le Variant 0 avant le premier test.
 *
 * Le timeout global est 60s pour absorber le cold-start + le temps de rendu.
 * Les assertions individuelles utilisent 30s (warm-up déjà fait).
 *
 * Comportements NON testables headless :
 *   - hover CSS (:hover pseudo-class) : transitions dépendent d'une vraie souris.
 *   - Ripple animation : rendu via canvas, non assertable via DOM.
 *   - update:active / update:hover emit values : capturés dans la console
 *     Histoire, non exposés au test.
 */

// #1727 L5b — migrated from `e2e/card.spec.ts`: each Histoire Variant the spec opens (the index map above) is
// a scene. Nothing here needs a fixture: none of the Card slots the spec opens receives data. The bench relays
// every declared emit (Histoire's `logEvent` on the Events / playground Variants).
const ACCOUNT = 'mdi:mdi-account'
const DOTS_VERTICAL = 'mdi:mdi-dots-vertical'
const card = (props: Record<string, unknown>, content?: Parameters<typeof n>[2]) => n('OrigamCard', props, content)
const row = (testId: string, children: ReturnType<typeof n>[], gap = 16, align = '') =>
    h('div', { 'data-cy': testId, style: `display: flex; gap: ${gap}px;${align}` }, children)
const GRID_CARD = 'display: grid; grid-template-columns: 1fr 1fr; width: 320px;'

const SCENES: Record<number, ReturnType<typeof n>> = {
    0: card({ title: 'Card title', subtitle: 'Subtitle', text: 'Body text.', bgColor: 'primary' }),
    1: card({ bgColor: 'primary', title: 'Card', text: 'Interact with this card.' }),
    2: card({ title: 'Card', text: 'Body text.', loading: false }),
    3: card({ title: 'Prepend click', prependIcon: ACCOUNT, prependAriaLabel: 'Open details' }),
    4: card({ title: 'Append click', appendIcon: DOTS_VERTICAL, appendAriaLabel: 'Show options' }),
    5: card({ title: 'Active state', text: 'Click and hold to trigger active.' }),
    6: card({ title: 'Hover state', text: 'Hover over this card.' }),
    7: card({}, [h('p', {}, 'Custom slot content — any markup goes here.')]),
    8: card({}, { header: [h('strong', {}, 'Custom header slot')], default: [h('p', {}, 'Body content.')] }),
    9: card({ title: 'Footer card', text: 'Card with footer.' }, {
        footer: [n('OrigamBtn', { text: 'Cancel' }), n('OrigamBtn', { bgColor: 'primary', text: 'Confirm' })]
    }),
    10: card({ loading: true, title: 'Custom loader' }, { loader: [h('span', {}, 'Loading...')] }),
    11: card({ title: 'Asset slot' }, {
        asset: [h('figure', { style: 'margin: 0; height: 120px; display: flex; align-items: center; justify-content: center; background: var(--origam-color__surface---raised);' }, [h('figcaption', {}, 'Custom asset placeholder')])]
    }),
    12: card({}, {
        wrapper: [h('div', { style: 'padding: 24px; border: 2px dashed var(--origam-color__border---subtle);' }, [h('span', {}, 'Custom wrapper content')])]
    }),
    13: card({ title: 'Header prepend slot' }, { 'header.prepend': [n('OrigamIcon', { icon: ACCOUNT })] }),
    14: card({ title: 'Header append slot' }, { 'header.append': [n('OrigamIcon', { icon: DOTS_VERTICAL })] }),
    15: card({}, { 'header.title': [h('strong', {}, 'Custom title')] }),
    16: card({ title: 'With subtitle slot' }, { 'header.subtitle': [h('em', {}, 'Custom subtitle text')] }),
    17: card({}, { 'header.content': [h('span', {}, 'Custom header content')] }),
    18: card({ title: 'Text slot' }, { text: [h('span', {}, 'Custom text slot content')] }),
    19: card({
        elevation: '0 4px 12px rgba(0,0,0,.24)',
        title: 'Custom elevation',
        text: 'elevation accepts a free-form box-shadow value (var(...), calc(...), multiple comma-separated layers, inset, …) — emitted verbatim instead of being bucketised onto the origam shadow ladder.',
        style: 'width: 280px;'
    }),
    20: card({
        borderTop: 4, borderRight: 2, borderBottom: 4, borderLeft: 2,
        borderTopColor: 'danger', borderRightColor: 'primary', borderBottomColor: 'success', borderLeftColor: 'info',
        title: 'Per-side border',
        text: 'Each side reads its own width (borderTop/Right/Bottom/Left) and color (borderTopColor/…) — issue #215. Specific per-side props win over the global border/borderColor shorthand for the physical side they target.',
        style: 'width: 280px;'
    }),
    22: row('card-loading-skeleton', [
        card({ 'data-cy': 'card-skeleton-full', loading: { type: 'skeleton' }, title: 'Hidden while loading', image: 'placeholder', style: 'width: 280px;' }, { footer: [h('span', {}, 'Actions')] }),
        card({ 'data-cy': 'card-skeleton-minimal', loading: { type: 'skeleton', animation: 'none' }, title: 'Hidden while loading', style: 'width: 280px;' })
    ], 16, ' align-items: flex-start;'),
    23: row('card-content-display', [
        card({ 'data-cy': 'card-content-default', flat: false, style: GRID_CARD }, [
            h('span', { 'data-cy': 'card-content-default-a' }, 'A'), h('span', { 'data-cy': 'card-content-default-b' }, 'B')
        ]),
        card({ 'data-cy': 'card-content-contents', flat: false, contentDisplay: 'contents', style: GRID_CARD }, [
            h('span', { 'data-cy': 'card-content-contents-a' }, 'A'), h('span', { 'data-cy': 'card-content-contents-b' }, 'B')
        ]),
        card({ 'data-cy': 'card-content-gap', flat: false, contentDisplay: 'grid', contentGap: '24px', style: 'width: 320px;' }, [
            h('span', { 'data-cy': 'card-content-gap-a' }, 'A'), h('span', { 'data-cy': 'card-content-gap-b' }, 'B')
        ])
    ], 16, ' align-items: flex-start;'),
    24: card({
        'data-cy': 'card-hover-object', flat: false, border: 'thin', borderColor: 'var(--origam-color__border---subtle)',
        hover: { borderColor: 'var(--origam-color__border---strong)' }, title: 'Hover me', style: 'width: 280px;'
    }),
    25: n('OrigamCard', { title: 'Card title', subtitle: 'Subtitle', text: 'Body text.', bgColor: 'primary', prependAriaLabel: 'Open details', appendAriaLabel: 'Show options' }, undefined, { id: 'card' })
}
/**
 * Attend que la card soit visible dans le sandbox iframe.
 * Encapsule le frameLocator + toBeVisible pour mutualiser le timeout.
 * Avec /stories/story/... → Histoire monte le composant en ~1-2s.
 */
async function expectCardVisible(page: Page, timeout = 12000) {
    const sandbox = page
    await expect(sandbox.locator('.origam-card').first()).toBeVisible({ timeout })
    return sandbox
}

test.describe('OrigamCard', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { title: 'Card title', subtitle: 'Subtitle',                  //
    //         text: 'Body text.', bgColor: 'primary' }                    //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders the card root with BEM class origam-card', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card/)
        })

        test('bgColor=primary applies the utility class origam--bg-primary', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam--bg-primary/)
        })

        test('bgColor=primary produces a non-transparent background from the token', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()
            const bg = await card.evaluate(el => getComputedStyle(el).backgroundColor)
            expect(bg).not.toBe('rgba(0, 0, 0, 0)')
            expect(bg).not.toBe('transparent')
            expect(bg).not.toBe('rgb(230, 230, 230)')
        })

        test('title prop renders text inside origam-card__header', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card__header')).toContainText('Card title')
        })

        test('text prop renders inside origam-card__text', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__text')).toContainText('Body text.')
        })

        test('default density class is applied (density-default)', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card--density-default/)
        })

        test('no rounded modifier class in default init-state', async ({ page }) => {
            // Verifying absence guards against spurious class emission.
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--rounded ')
        })

        test('flat modifier class is ABSENT in default init-state (#641 — theme no longer forces flat)', async ({ page }) => {
            // The Design variant leaves `flat` unset in init-state. Until
            // #641, this resolved through the ADR-005 theme-props resolver
            // against the origam theme, which pinned `'origam-card': { ...,
            // flat: true }` (packages/ds/src/themes/origam.theme.ts, since
            // commit 9a082b90) — making EVERY default card flat, and with it
            // silently killing `update:hover` / `origam-card--hover` for
            // every consumer (`isHoverable = !disabled && !flat`, see
            // OrigamCard.hover-gating.spec.ts). The theme no longer sets
            // `flat`, so a card with no explicit `flat` prop now falls back
            // to OrigamCard's own component-level default, which is
            // `undefined` — i.e. NOT flat, and hoverable.
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--flat')
        })
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { bgColor: 'primary' }                                        //
    // ------------------------------------------------------------------ //

    test.describe('State', () => {
        test('renders card root with bgColor=primary utility class', async ({ page }) => {
            await openBench(page, SCENES[1])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam--bg-primary/)
        })

        test('resting state: no active modifier class', async ({ page }) => {
            await openBench(page, SCENES[1])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--active')
        })

        test('card underlay is always rendered as a span', async ({ page }) => {
            await openBench(page, SCENES[1])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__underlay')).toBeAttached()
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { title: 'Card', text: 'Body text.',                          //
    //         enabled: false, kind: 'bool', progress: 42 }                //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('renders card with title in functional variant', async ({ page }) => {
            await openBench(page, SCENES[2])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toContainText('Card')
        })

        test('enabled=false: no loading class in initial state', async ({ page }) => {
            await openBench(page, SCENES[2])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--loading')
        })

        test('disabled=false: no disabled class in initial state', async ({ page }) => {
            await openBench(page, SCENES[2])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--disabled')
        })

        test('disabled=false: pointer-events are not blocked', async ({ page }) => {
            await openBench(page, SCENES[2])
            const sandbox = await expectCardVisible(page)
            const pe = await sandbox.locator('.origam-card').first().evaluate(el => getComputedStyle(el).pointerEvents)
            expect(pe).not.toBe('none')
        })

        test('default tag renders as div element', async ({ page }) => {
            await openBench(page, SCENES[2])
            const sandbox = await expectCardVisible(page)
            const tag = await sandbox.locator('.origam-card').first().evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('div')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS (index 3-6)                                                   //
    // ------------------------------------------------------------------ //

    test.describe('Events - click:prepend', () => {
        test('card with prepend icon is visible', async ({ page }) => {
            await openBench(page, SCENES[3])
            await expectCardVisible(page)
        })

        test('prepend area is rendered inside card header', async ({ page }) => {
            await openBench(page, SCENES[3])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card__header .origam-card-header__prepend')).toBeVisible({ timeout: 5000 })
        })
    })

    test.describe('Events - click:append', () => {
        test('card with append icon is visible', async ({ page }) => {
            await openBench(page, SCENES[4])
            await expectCardVisible(page)
        })

        test('append area is rendered inside card header', async ({ page }) => {
            await openBench(page, SCENES[4])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header .origam-card-header__append')).toBeVisible({ timeout: 5000 })
        })
    })

    test.describe('Events - update:active', () => {
        test('card for active event is visible', async ({ page }) => {
            await openBench(page, SCENES[5])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card/)
        })
    })

    test.describe('Events - update:hover', () => {
        test('card for hover event is visible', async ({ page }) => {
            await openBench(page, SCENES[6])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card/)
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS (index 7-18)                                                   //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('custom default slot content renders inside origam-card__content', async ({ page }) => {
            await openBench(page, SCENES[7])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__content')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card__content')).toContainText('Custom slot content')
        })
    })

    test.describe('Slots - Header', () => {
        test('custom header slot content renders inside card', async ({ page }) => {
            await openBench(page, SCENES[8])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card')).toContainText('Custom header slot')
        })
    })

    test.describe('Slots - Footer', () => {
        test('footer slot renders origam-card__footer element', async ({ page }) => {
            await openBench(page, SCENES[9])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__footer')).toBeVisible({ timeout: 5000 })
        })

        test('footer slot renders action buttons inside card', async ({ page }) => {
            await openBench(page, SCENES[9])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__footer .origam-btn').first()).toBeVisible({ timeout: 5000 })
        })
    })

    test.describe('Slots - Loader', () => {
        test('custom loader slot renders when loading=true', async ({ page }) => {
            await openBench(page, SCENES[10])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card--loading')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card')).toContainText('Loading...')
        })
    })

    test.describe('Slots - Asset', () => {
        test('asset slot renders origam-card__asset element', async ({ page }) => {
            await openBench(page, SCENES[11])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__asset')).toBeVisible({ timeout: 5000 })
        })

        test('asset slot renders custom content', async ({ page }) => {
            await openBench(page, SCENES[11])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__asset')).toContainText('Custom asset placeholder')
        })
    })

    test.describe('Slots - Wrapper', () => {
        test('custom wrapper slot replaces default card inner structure', async ({ page }) => {
            await openBench(page, SCENES[12])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card')).toContainText('Custom wrapper content')
        })

        test('when wrapper slot is used, origam-card__content is absent', async ({ page }) => {
            // The #wrapper slot replaces the entire inner structure including __content.
            await openBench(page, SCENES[12])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__content')).not.toBeAttached()
        })
    })

    test.describe('Slots - Header.prepend', () => {
        test('header.prepend slot renders a custom icon in the header', async ({ page }) => {
            await openBench(page, SCENES[13])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card__header .origam-icon')).toBeVisible({ timeout: 5000 })
        })
    })

    test.describe('Slots - Header.append', () => {
        test('header.append slot renders a custom icon in the header', async ({ page }) => {
            await openBench(page, SCENES[14])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toBeVisible({ timeout: 5000 })
            await expect(sandbox.locator('.origam-card__header .origam-icon')).toBeVisible({ timeout: 5000 })
        })
    })

    test.describe('Slots - Header.title', () => {
        test('header.title slot renders custom title markup', async ({ page }) => {
            await openBench(page, SCENES[15])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toContainText('Custom title')
        })
    })

    test.describe('Slots - Header.subtitle', () => {
        test('header.subtitle slot renders custom subtitle markup', async ({ page }) => {
            await openBench(page, SCENES[16])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toContainText('Custom subtitle text')
        })
    })

    test.describe('Slots - Header.content', () => {
        test('header.content slot: card root is rendered (slot requires hasHeader=true to display)', async ({ page }) => {
            // Variant 17: card has NO title/subtitle/text props — only #header.content slot.
            // KNOWN LIMITATION: the #header.content slot maps to the default slot of
            // <origam-card-header>. However, hasHeader is computed from
            // (slots.header || title || subtitle || prependIcon/Avatar || appendIcon/Avatar).
            // The #header.content slot alone does NOT set hasHeader=true, so the header
            // section is never mounted and the slot content is silently ignored.
            // The card root itself is still rendered (origam-card class present).
            // Asserting on the card's existence guards against structural regression.
            await openBench(page, SCENES[17])
            const sandbox = page
            await expect(sandbox.locator('.origam-card').first()).toBeAttached({ timeout: 12000 })
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card/)
        })
    })

    test.describe('Slots - Text', () => {
        test('text slot renders custom text content in card', async ({ page }) => {
            // Variant 18: the #text slot replaces the internal <origam-card-text> component.
            // When using the slot, the .origam-card__text class is NOT emitted (it lives on
            // the replaced component). Assert on the card container containing the text.
            await openBench(page, SCENES[18])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card')).toContainText('Custom text slot content')
        })
    })

    // ------------------------------------------------------------------ //
    // PROP — ELEVATION CUSTOM (index 19)                                   //
    // Static demo: elevation="0 4px 12px rgba(0,0,0,.24)" — DS #14, free-  //
    // form box-shadow escape hatch (Theme Builder "Autre" configuration).  //
    // ------------------------------------------------------------------ //

    test.describe('Prop — elevation custom', () => {
        test('custom box-shadow string is emitted verbatim on the card root', async ({ page }) => {
            await openBench(page, SCENES[19])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()
            await expect(card).toBeVisible({ timeout: 8000 })

            const boxShadow = await card.evaluate(el => getComputedStyle(el).boxShadow)

            // Computed box-shadow serializes rgba(0,0,0,.24) as "rgba(0, 0, 0, 0.24)"
            // and lengths as "0px 4px 12px" — assert on the individually meaningful
            // tokens rather than a brittle full-string match.
            expect(boxShadow).not.toBe('none')
            expect(boxShadow).toContain('4px')
            expect(boxShadow).toContain('12px')
            expect(boxShadow).toMatch(/rgba\(0,\s*0,\s*0,\s*0\.24\)/)
        })

        test('custom box-shadow does NOT resolve to a --origam-shadow-* token (regression guard)', async ({ page }) => {
            // Before the fix, `parseInt('0 4px 12px rgba(...)', 10)` read the
            // leading `0` and silently resolved to the `none` rung — no shadow.
            await openBench(page, SCENES[19])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()
            const styleAttr = await card.getAttribute('style')
            expect(styleAttr ?? '').not.toContain('--origam-shadow---')
        })
    })

    // ------------------------------------------------------------------ //
    // PROP — BORDER PER-SIDE (index 20)                                    //
    // Static demo: borderTop=4/borderRight=2/borderBottom=4/borderLeft=2 + //
    // per-side *Color props — DS #215.                                    //
    // ------------------------------------------------------------------ //

    test.describe('Prop — border per-side', () => {
        test('emits independent border-{side}-width declarations per side', async ({ page }) => {
            await openBench(page, SCENES[20])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()
            await expect(card).toBeVisible({ timeout: 8000 })

            const style = await card.evaluate(el => {
                const computed = getComputedStyle(el)
                return {
                    top: computed.borderTopWidth,
                    right: computed.borderRightWidth,
                    bottom: computed.borderBottomWidth,
                    left: computed.borderLeftWidth,
                }
            })

            expect(style.top).toBe('4px')
            expect(style.right).toBe('2px')
            expect(style.bottom).toBe('4px')
            expect(style.left).toBe('2px')
        })

        test('resolves a distinct border-{side}-color per side from semantic intents', async ({ page }) => {
            await openBench(page, SCENES[20])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()

            const colors = await card.evaluate(el => {
                const computed = getComputedStyle(el)
                return {
                    top: computed.borderTopColor,
                    right: computed.borderRightColor,
                    bottom: computed.borderBottomColor,
                    left: computed.borderLeftColor,
                }
            })

            // 4 distinct intents (danger/primary/success/info) → 4 distinct resolved colors.
            const distinct = new Set(Object.values(colors))
            expect(distinct.size).toBe(4)
        })

        test('inline style attribute carries physical (not logical) border-{side}-color declarations', async ({ page }) => {
            // Widths are asserted via computed style above (browsers are free to
            // collapse equal-pair longhands like border-{top,right,bottom,left}-width
            // back into the `border-width: <v> <h>` shorthand when serializing the
            // `style` attribute string — that's a harmless DOM quirk, not a bug).
            // The four per-side colors are all distinct, so they cannot collapse
            // into a shorthand: their presence as literal physical longhands proves
            // useBorder emits `border-{side}-color`, never a logical property.
            await openBench(page, SCENES[20])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('.origam-card').first()
            const styleAttr = await card.getAttribute('style')

            expect(styleAttr ?? '').toContain('border-top-color')
            expect(styleAttr ?? '').toContain('border-right-color')
            expect(styleAttr ?? '').toContain('border-bottom-color')
            expect(styleAttr ?? '').toContain('border-left-color')
            expect(styleAttr ?? '').not.toContain('border-block')
            expect(styleAttr ?? '').not.toContain('border-inline')
        })
    })

    // ------------------------------------------------------------------ //
    // contentDisplay (index 23) + hover object (index 24) — #1100         //
    // ------------------------------------------------------------------ //

    test.describe('contentDisplay (#1100)', () => {
        const measure = (card: Element, key: string) => {
            const content = card.querySelector('.origam-card__content') as HTMLElement
            const c = card.getBoundingClientRect()
            const b = (card.querySelector(`[data-cy="${key}"]`) as HTMLElement).getBoundingClientRect()
            return { display: getComputedStyle(content).display, bLeft: b.left - c.left, width: c.width }
        }

        test('default keeps the wrapper a block: both children share the first grid cell', async ({ page }) => {
            await openBench(page, SCENES[23])
            const sandbox = await expectCardVisible(page)
            const m = await sandbox.locator('[data-cy="card-content-default"]')
                .evaluate(measure, 'card-content-default-b')
            expect(m.display).toBe('block')
            expect(m.bLeft).toBeLessThan(m.width / 4)
        })

        test('contentDisplay="contents" flattens the wrapper: children become grid items', async ({ page }) => {
            await openBench(page, SCENES[23])
            const sandbox = await expectCardVisible(page)
            const m = await sandbox.locator('[data-cy="card-content-contents"]')
                .evaluate(measure, 'card-content-contents-b')
            expect(m.display).toBe('contents')
            expect(m.bLeft).toBeGreaterThan(m.width / 4)
        })

        test('the token --origam-card__content---display is read by the wrapper', async ({ page }) => {
            await openBench(page, SCENES[23])
            const sandbox = await expectCardVisible(page)
            const display = await sandbox.locator('[data-cy="card-content-default"]').evaluate((card) => {
                const content = card.querySelector('.origam-card__content') as HTMLElement
                card.ownerDocument.documentElement.style.setProperty('--origam-card__content---display', 'contents')
                return getComputedStyle(content).display
            })
            expect(display).toBe('contents')
        })
    })

    test.describe('contentGap', () => {
        test('contentGap="24px" on a grid wrapper spaces the blocks by 24px', async ({ page }) => {
            await openBench(page, SCENES[23])
            const sandbox = await expectCardVisible(page)
            const m = await sandbox.locator('[data-cy="card-content-gap"]').evaluate((card) => {
                const content = card.querySelector('.origam-card__content') as HTMLElement
                const a = (card.querySelector('[data-cy="card-content-gap-a"]') as HTMLElement).getBoundingClientRect()
                const b = (card.querySelector('[data-cy="card-content-gap-b"]') as HTMLElement).getBoundingClientRect()
                return { rowGap: getComputedStyle(content).rowGap, space: b.top - a.bottom }
            })
            expect(m.rowGap).toBe('24px')
            expect(m.space).toBeCloseTo(24, 0)
        })

        test('the token --origam-card__content---gap is read by the wrapper', async ({ page }) => {
            await openBench(page, SCENES[23])
            const sandbox = await expectCardVisible(page)
            const rowGap = await sandbox.locator('[data-cy="card-content-default"]').evaluate((card) => {
                const content = card.querySelector('.origam-card__content') as HTMLElement
                content.style.display = 'grid'
                card.ownerDocument.documentElement.style.setProperty('--origam-card__content---gap', '10px')
                return getComputedStyle(content).rowGap
            })
            expect(rowGap).toBe('10px')
        })
    })

    test.describe('hover as an object (#1100)', () => {
        test('hover={ borderColor } repaints the border on pointer-over only', async ({ page }) => {
            await openBench(page, SCENES[24])
            const sandbox = await expectCardVisible(page)
            const card = sandbox.locator('[data-cy="card-hover-object"]')
            const color = () => card.evaluate(el => getComputedStyle(el).borderTopColor)
            const rest = await color()
            await card.hover()
            await expect.poll(color, { timeout: 5000 }).not.toBe(rest)
            await page.mouse.move(0, 0)
            await expect.poll(color, { timeout: 5000 }).toBe(rest)
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT / PLAYGROUND (index 25)                                     //
    // init: { title: 'Card title', subtitle: 'Subtitle',                  //
    //         text: 'Body text.', bgColor: 'primary' }                    //
    // ------------------------------------------------------------------ //

    test.describe('Default (Playground)', () => {
        test('playground renders card root with origam-card class', async ({ page }) => {
            await openBench(page, SCENES[25])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card/)
        })

        test('playground bgColor=primary applies utility class', async ({ page }) => {
            await openBench(page, SCENES[25])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam--bg-primary/)
        })

        test('playground renders title and text', async ({ page }) => {
            await openBench(page, SCENES[25])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card__header')).toContainText('Card title')
            await expect(sandbox.locator('.origam-card__text')).toContainText('Body text.')
        })

        test('playground has density-default modifier class', async ({ page }) => {
            await openBench(page, SCENES[25])
            const sandbox = await expectCardVisible(page)
            await expect(sandbox.locator('.origam-card').first()).toHaveClass(/origam-card--density-default/)
        })
    })

    // ------------------------------------------------------------------ //
    // NON-REGRESSION — rounded modifier classes                           //
    // ------------------------------------------------------------------ //

    test.describe('Non-regression — rounded BEM modifiers (Design variant)', () => {
        test('origam-card--rounded-shaped absent from default init-state', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--rounded-shaped')
        })

        test('origam-card--rounded-shaped-invert absent from default init-state', async ({ page }) => {
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--rounded-shaped-invert')
        })
    })

    // ------------------------------------------------------------------ //
    // NON-REGRESSION — border modifier classes                            //
    // ------------------------------------------------------------------ //

    test.describe('Non-regression — directional border modifiers (Design variant)', () => {
        test('default card has no directional border modifier class', async ({ page }) => {
            // Pre-fix border rungs were read via a singular shorthand; the fix
            // (per-side reads) is guarded by verifying the default init-state
            // produces no border class spuriously.
            await openBench(page, SCENES[0])
            const sandbox = await expectCardVisible(page)
            const classes = await sandbox.locator('.origam-card').first().getAttribute('class') ?? ''
            expect(classes).not.toContain('origam-card--border-top')
            expect(classes).not.toContain('origam-card--border-right')
            expect(classes).not.toContain('origam-card--border-bottom')
            expect(classes).not.toContain('origam-card--border-left')
        })
    })
})

test.describe('OrigamCard — loading skeleton (#1073 lot 2b, Variant 22)', () => {
    test.setTimeout(45000)

    test('draws its own anatomy as light primitives inside ONE group — one announcement', async ({ page }) => {
        await openBench(page, SCENES[22])
        const sandbox = await expectCardVisible(page)
        const full = sandbox.locator('[data-cy="card-skeleton-full"]')

        await expect(full.locator('.origam-skeleton-group')).toHaveCount(1)
        // ONE live region for the whole card (it was one per `variant="card"` wrapper)
        await expect(full.locator('[role="status"]')).toHaveCount(1)
        // media + title + subtitle + 2 lines + 2 actions
        await expect(full.locator('.origam-skeleton')).toHaveCount(7)
        await expect(full.locator('.origam-skeleton--shape-rectangular')).toHaveCount(1)
        await expect(full.locator('.origam-skeleton--shape-pill')).toHaveCount(2)
        // every primitive is out of the accessibility tree
        const hidden = await full.locator('.origam-skeleton').evaluateAll(
            (els) => els.every((el) => el.getAttribute('aria-hidden') === 'true')
        )
        expect(hidden).toBe(true)
    })

    test('no fixed template left: no __loader wrapper', async ({ page }) => {
        await openBench(page, SCENES[22])
        const sandbox = await expectCardVisible(page)

        await expect(sandbox.locator('.origam-card__loader')).toHaveCount(0)
    })

    test('draws only the parts the card has: no media, no actions without image / footer', async ({ page }) => {
        await openBench(page, SCENES[22])
        const sandbox = await expectCardVisible(page)
        const minimal = sandbox.locator('[data-cy="card-skeleton-minimal"]')

        await expect(minimal.locator('.origam-skeleton')).toHaveCount(4)
        await expect(minimal.locator('.origam-skeleton--shape-rectangular')).toHaveCount(0)
        await expect(minimal.locator('.origam-skeleton--shape-pill')).toHaveCount(0)
        await expect(minimal.locator('[role="status"]')).toHaveCount(1)
    })

    test('the real content is not rendered while the skeleton shows', async ({ page }) => {
        await openBench(page, SCENES[22])
        const sandbox = await expectCardVisible(page)

        await expect(sandbox.locator('[data-cy="card-skeleton-full"]')).not.toContainText('Hidden while loading')
    })

    test('pulse is one finite clock on the group; reduced-motion switches it off', async ({ page }) => {
        await openBench(page, SCENES[22])
        let sandbox = await expectCardVisible(page)
        const motion = await sandbox.locator('[data-cy="card-skeleton-full"] .origam-skeleton-group').evaluate((el) => {
            const cs = getComputedStyle(el)
            return { name: cs.animationName, count: cs.animationIterationCount }
        })
        expect(motion.name).toBe('origam-skeleton-pulse')
        expect(Number.isFinite(Number(motion.count))).toBe(true)

        await page.emulateMedia({ reducedMotion: 'reduce' })
        await openBench(page, SCENES[22])
        sandbox = await expectCardVisible(page)
        const reduced = await sandbox.locator('[data-cy="card-skeleton-full"] .origam-skeleton-group').evaluate(
            (el) => getComputedStyle(el).animationName
        )
        expect(reduced).toBe('none')
    })
})

// #1276 — `.origam-card > *` overwrote the overlay's own opacity, so a clickable
// card was painted black at rest. Real browser only: jsdom never resolves var().
test.describe('OrigamCard — overlay opacity (#1276, Playground)', () => {
    test.setTimeout(45000)

    async function measure(page: Page, disabled: boolean) {
        await openBench(page, SCENES[25])
        await setProps(page, 'card', { link: true })
        if (disabled) await setProps(page, 'card', { disabled: true })
        const sandbox = await expectCardVisible(page)
        return sandbox.locator('.origam-card').first().evaluate((el) => {
            const o = el.querySelector('.origam-card__overlay')
            return {
                overlay: o ? getComputedStyle(o).opacity : null,
                content: getComputedStyle(el.querySelector(':scope > :not(.origam-card__overlay):not(.origam-card__underlay)')!).opacity
            }
        })
    }

    test('clickable card: overlay is transparent at rest', async ({ page }) => {
        const m = await measure(page, false)
        expect(m.overlay).toBe('0')
        expect(m.content).toBe('1')
    })

    test('clickable card: overlay darkens to 0.12 on hover', async ({ page }) => {
        await openBench(page, SCENES[25])
        await setProps(page, 'card', { link: true })
        const card = (await expectCardVisible(page)).locator('.origam-card').first()
        await card.hover()
        await expect.poll(() => card.evaluate((el) => getComputedStyle(el.querySelector('.origam-card__overlay')!).opacity)).toBe('0.12')
    })

    test('disabled card keeps 0.6 on its content', async ({ page }) => {
        const m = await measure(page, true)
        expect(m.overlay).toBeNull()
        expect(m.content).toBe('0.6')
    })
})

// #1765 — a decorative card takes no active state, and a click handled by an interactive child
// (panel header, button…) never activates the card. Measured as the card's painted background.
test.describe('Card - active state (#1765)', () => {
    test.setTimeout(45000)

    test('a non-flat non-clickable card does not darken on hover; a clickable one still does', async ({ page }) => {
        const paint = (p: Page) => readSettledStyle(() => p.locator('.origam-card').first().evaluate((el) => getComputedStyle(el).backgroundColor))
        const hoverBody = async (p: Page) => { await p.locator('[data-cy="body"]').hover() }
        const body = [h('div', { 'data-cy': 'body', style: 'padding: 24px' }, 'Body')]

        await openBench(page, card({ bgColor: 'primary' }, body))
        await expect(page.locator('.origam-card').first()).toBeVisible({ timeout: 12000 })
        const rest = await paint(page)
        await hoverBody(page)
        expect(await paint(page), 'decorative card').toBe(rest)

        await openBench(page, card({ bgColor: 'primary', link: true }, body))
        await expect(page.locator('.origam-card').first()).toBeVisible({ timeout: 12000 })
        await hoverBody(page)
        expect(await paint(page), 'clickable card').not.toBe(rest)
    })

    const BTN = h('button', { 'data-cy': 'inner-btn', type: 'button' }, 'Inner')
    const bg = (page: Page, sel = '.origam-card') => page.locator(sel).first().evaluate((el) => getComputedStyle(el).backgroundColor)

    test('a click on a non-clickable card or on its child button does not change its background', async ({ page }) => {
        await openBench(page, card({ bgColor: 'primary', flat: true }, [h('div', { 'data-cy': 'body', style: 'padding: 24px' }, 'Body'), BTN]))
        await expect(page.locator('.origam-card').first()).toBeVisible({ timeout: 12000 })
        const before = await bg(page)

        // `active` toggles: one click per target, each measured on its own
        await page.locator('[data-cy="body"]').click()
        await page.waitForTimeout(400)
        expect(await bg(page), 'click on the card body').toBe(before)

        await page.locator('[data-cy="inner-btn"]').click()
        await page.mouse.move(0, 0)
        await page.waitForTimeout(400)
        expect(await bg(page), 'click on the child button').toBe(before)
    })

    test('a clickable card activates on its own click, not on its child button', async ({ page }) => {
        await openBench(page, card({ bgColor: 'primary', link: true, flat: true }, [h('div', { 'data-cy': 'body', style: 'padding: 24px' }, 'Body'), BTN]))
        await expect(page.locator('.origam-card').first()).toBeVisible({ timeout: 12000 })
        const before = await bg(page)

        await page.locator('[data-cy="inner-btn"]').click()
        await page.mouse.move(0, 0)
        await page.waitForTimeout(400)
        expect(await bg(page), 'child click must not activate the card').toBe(before)

        await page.locator('[data-cy="body"]').click()
        await page.mouse.move(0, 0)
        await expect.poll(() => bg(page)).not.toBe(before)
    })

    test.describe('stretchedLink (#1735)', () => {
        const scene = [h('div', { 'data-cy': 'body', style: 'padding: 24px; height: 80px' }, 'Body'), BTN]
        const open = async (page: Page, stretchedLink: boolean) => {
            await openBench(page, card({ title: 'Titre', href: '#stretched', stretchedLink, flat: true, style: 'width: 320px' }, scene))
            await expect(page.locator('.origam-card').first()).toBeVisible({ timeout: 12000 })
        }

        test('a click on the empty card area follows the link, a click on the inner button does not', async ({ page }) => {
            await open(page, true)
            expect(await page.locator('.origam-card').first().evaluate((el) => el.tagName), 'root is not an <a>').not.toBe('A')
            expect(await page.locator('.origam-card a[href]').count(), 'one link').toBe(1)

            await page.locator('[data-cy="inner-btn"]').click()
            expect(await page.evaluate(() => location.hash), 'inner button').toBe('')

            await page.locator('[data-cy="body"]').click({ force: true })
            await expect.poll(() => page.evaluate(() => location.hash)).toBe('#stretched')
        })

        test('hover paints no veil over the card and the link shows a focus ring on the stretched area', async ({ page }) => {
            await open(page, true)
            const card0 = page.locator('.origam-card').first()
            const rest = await card0.evaluate((el) => getComputedStyle(el).backgroundColor)
            await page.locator('[data-cy="body"]').hover({ force: true })
            await page.waitForTimeout(400)
            expect(await page.locator('.origam-card__overlay').count(), 'no overlay element').toBe(0)
            expect(await card0.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe(rest)

            await page.keyboard.press('Tab')
            await expect(page.locator('.origam-card__link')).toBeFocused()
            const ring = await page.locator('.origam-card__link').evaluate((el) => getComputedStyle(el, '::after').outlineStyle)
            expect(ring, 'focus ring on the stretched area').toBe('solid')
        })

        test('without the prop the card is a plain <a> (control)', async ({ page }) => {
            await open(page, false)
            expect(await page.locator('.origam-card').first().evaluate((el) => el.tagName)).toBe('A')
            expect(await page.locator('.origam-card__link').count()).toBe(0)
        })
    })
})
