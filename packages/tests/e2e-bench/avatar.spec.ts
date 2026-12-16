import { expect, test } from '@playwright/test'
import { openBench } from './_support/bench'
import { h, n } from './_support/data-layout-scene'

/**
 * RECIPE — Pattern canonique origam / Histoire (réf. btn.spec.ts)
 *
 * Navigation directe avec variantId query param (index 0-based).
 * STORY_ID = 'components-stories-avatar-origamavatar-story-vue'
 *
 * Index → Titre (ordre dans le fichier story)
 *   0  → Design         (bgColor + color + size + density + shape + border + spacing)
 *   1  → State          (hover / active surface)
 *   2  → Functional     (tag prop)
 *   3  → Events - update:active
 *   4  → Events - update:hover
 *   5  → Slots - Default
 *   6  → Slots - Avatar
 *   7  → Slots - Icon
 *   8  → Slots - Text
 *   9  → Prop — content (text · image · icon)
 *  10  → Prop — size
 *  11  → Prop — density
 *  12  → Prop — rounded
 *  13  → Prop — elevation
 *  14  → Prop — border
 *  15  → Prop — tonal (matrix)   (#1744)
 *  16  → Default (playground)
 *
 * ⚠️  `variantId` vaut `<storyId>-<index>` et l'index est la POSITION du
 * <Variant> dans le fichier : insérer un Variant décale tous les suivants
 * sans casser la navigation. Table vérifiée par
 * `node e2e/_support/audit-variant-pins.mjs`.
 *
 * ⚠️  JAMAIS waitForLoadState('networkidle') : Histoire garde un websocket HMR
 * ouvert → networkidle ne résout JAMAIS → timeout garanti.
 * ⚠️  Pas de data-cy dans les stories canoniques Avatar → .origam-avatar BEM.
 * ⚠️  Chaque test a sa propre page Playwright. Pour éviter les problèmes de
 * timing liés au chargement d'Histoire (image externe pravatar.cc, init cold),
 * on regroupe toutes les assertions d'une variante dans un seul test avec
 * une seule navigation. C'est le pattern le plus robuste pour ce projet.
 */

// #1727 L5 — migrated from `e2e/avatar.spec.ts`: each Histoire Variant the spec opens is a scene.
// (`MDI_ICONS.ACCOUNT` / `HEART`, and the story's demo image, spelled out.)
const ACCOUNT = 'mdi:mdi-account'
const HEART = 'mdi:mdi-heart'
const DEMO_AVATAR_IMAGE = 'https://i.pravatar.cc/150?img=12'
const ROW = { style: 'display: flex; gap: 16px; align-items: center;' }
const COLUMN = { style: 'display: flex; flex-direction: column; gap: 12px; align-items: flex-start;' }
const DESIGN_PROPS = { bgColor: 'primary', color: 'white' }

const SCENES: Record<number, ReturnType<typeof n>> = {
    // Design: three avatars sharing the design props, only the content differs.
    0: h('div', ROW, [
        n('OrigamAvatar', { ...DESIGN_PROPS, text: 'AP' }),
        n('OrigamAvatar', { ...DESIGN_PROPS, image: DEMO_AVATAR_IMAGE }),
        n('OrigamAvatar', { ...DESIGN_PROPS, icon: ACCOUNT })
    ]),
    1: n('OrigamAvatar', { bgColor: 'primary', text: 'AP' }),
    2: n('OrigamAvatar', { tag: 'div', text: 'AP', bgColor: 'primary' }),
    3: h('div', COLUMN, [
        n('OrigamAvatar', { tag: 'button', text: 'AP', bgColor: 'primary' }),
        h('p', {}, 'Click — watch the Events panel.')
    ]),
    4: h('div', COLUMN, [
        n('OrigamAvatar', { tag: 'button', text: 'AP', bgColor: 'primary' }),
        h('p', {}, 'Hover — watch the Events panel.')
    ]),
    5: n('OrigamAvatar', { bgColor: 'primary' }, [h('span', {}, 'Custom slot content')]),
    6: n('OrigamAvatar', { text: 'AP', bgColor: 'primary' }, undefined, { slotTexts: { avatar: 'Custom avatar slot' } }),
    7: n('OrigamAvatar', { icon: ACCOUNT, bgColor: 'primary' }, { icon: [n('OrigamIcon', { icon: HEART })] }),
    8: n('OrigamAvatar', { text: 'AP' }, { text: [h('span', { style: 'font-style: italic;' }, 'Custom')] }),
    16: n('OrigamAvatar', { text: 'AP', bgColor: 'primary' }),
    // #1941 — scene 17: standalone avatars (default root) next to a `tag: 'div'` reference of
    // each, all sizes + image / icon / text. Scene 18: a chip with an avatar in a <p> vs outside.
    17: h('div', COLUMN, [
        ...['x-small', 'small', 'default', 'large', 'x-large'].flatMap(size => [
            n('OrigamAvatar', { id: `av-${size}`, size, text: 'AP', bgColor: 'primary' }),
            n('OrigamAvatar', { id: `ref-${size}`, size, text: 'AP', bgColor: 'primary', tag: 'div' })
        ]),
        n('OrigamAvatar', { id: 'av-image', image: DEMO_AVATAR_IMAGE, bgColor: 'primary' }),
        n('OrigamAvatar', { id: 'ref-image', image: DEMO_AVATAR_IMAGE, bgColor: 'primary', tag: 'div' }),
        n('OrigamAvatar', { id: 'av-icon', icon: ACCOUNT, bgColor: 'primary' }),
        n('OrigamAvatar', { id: 'ref-icon', icon: ACCOUNT, bgColor: 'primary', tag: 'div' }),
        n('OrigamAvatar', { id: 'av-text', text: 'AP', bgColor: 'primary' }),
        n('OrigamAvatar', { id: 'ref-text', text: 'AP', bgColor: 'primary', tag: 'div' })
    ]),
    18: h('div', {}, [
        h('p', { id: 'chip-av-in-p' }, [
            h('span', {}, 'before '),
            n('OrigamChip', { text: 'Chip', bgColor: 'primary', prependAvatar: DEMO_AVATAR_IMAGE, appendAvatar: DEMO_AVATAR_IMAGE }),
            h('span', {}, ' after')
        ]),
        h('div', { id: 'chip-av-ref' }, [n('OrigamChip', { text: 'Chip', bgColor: 'primary', prependAvatar: DEMO_AVATAR_IMAGE, appendAvatar: DEMO_AVATAR_IMAGE })])
    ])
}

test.describe('OrigamAvatar', () => {
    test.setTimeout(60000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { bgColor: 'primary', color: 'white' }                        //
    // Renders three avatars: text / image / icon                          //
    // ------------------------------------------------------------------ //

    test('Design — BEM class, bgColor token, size, text content, three avatars', async ({ page }) => {
        await openBench(page, SCENES[0])
        const sandbox = page
        const firstAvatar = sandbox.locator('.origam-avatar').first()

        // Wait for the root element (timeout covers Histoire cold-start + image fetch)
        await expect(firstAvatar).toBeVisible({ timeout: 20000 })

        // BEM root class
        await expect(firstAvatar).toHaveClass(/origam-avatar/)

        // bgColor=primary utility class
        await expect(firstAvatar).toHaveClass(/origam--bg-primary/)

        // bgColor=primary token produces a non-transparent, non-gray background
        const bg = await firstAvatar.evaluate(el => getComputedStyle(el).backgroundColor)
        expect(bg).not.toBe('rgba(0, 0, 0, 0)')
        expect(bg).not.toBe('transparent')
        expect(bg).not.toBe('rgb(230, 230, 230)')

        // size-default
        await expect(firstAvatar).toHaveClass(/origam-avatar--size-default/)

        // size-default CSS: 40×40px
        const dims = await firstAvatar.evaluate(el => ({
            w: getComputedStyle(el).width,
            h: getComputedStyle(el).height
        }))
        expect(dims.w).toBe('40px')
        expect(dims.h).toBe('40px')

        // Text avatar (first) renders "AP"
        await expect(firstAvatar.locator('.origam-avatar__text')).toContainText('AP')

        // Three avatars rendered (text / image / icon)
        await expect(sandbox.locator('.origam-avatar')).toHaveCount(3)

        // SCSS --rounded injects a non-zero border-radius
        const radius = await firstAvatar.evaluate(el => {
            el.classList.add('origam-avatar--rounded')
            return getComputedStyle(el).borderRadius
        })
        expect(radius).not.toBe('0px')
    })

    // ------------------------------------------------------------------ //
    // STATE (index 1)                                                      //
    // init: { bgColor: 'primary' }                                        //
    // ------------------------------------------------------------------ //

    test('State — resting: bgColor token, non-transparent bg, wrapper present', async ({ page }) => {
        await openBench(page, SCENES[1])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // bgColor=primary utility class
        await expect(avatar).toHaveClass(/origam--bg-primary/)

        // Non-transparent background
        const bg = await avatar.evaluate(el => getComputedStyle(el).backgroundColor)
        expect(bg).not.toBe('rgba(0, 0, 0, 0)')
        expect(bg).not.toBe('transparent')

        // Wrapper child present
        await expect(avatar.locator('.origam-avatar__wrapper')).toBeVisible()
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 2)                                                 //
    // init: { tag: 'div' }                                                 //
    // ------------------------------------------------------------------ //

    test('Functional — tag=div as root, text "AP" rendered', async ({ page }) => {
        await openBench(page, SCENES[2])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // tag=div renders a <div> as root
        const tag = await avatar.evaluate(el => el.tagName.toLowerCase())
        expect(tag).toBe('div')

        // text "AP" via the text prop
        await expect(avatar.locator('.origam-avatar__text')).toContainText('AP')
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:active (index 3)                                    //
    // ------------------------------------------------------------------ //

    test('Events - update:active — button-tagged, clickable without error', async ({ page }) => {
        await openBench(page, SCENES[3])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // tag="button" in this variant
        const tag = await avatar.evaluate(el => el.tagName.toLowerCase())
        expect(tag).toBe('button')

        // NOTE: update:active is fired by Histoire's logEvent — not assertable from
        // the outer page. We verify only that clicking does not throw.
        await avatar.click()
        await avatar.click()
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:hover (index 4)                                     //
    // ------------------------------------------------------------------ //

    test('Events - update:hover — button-tagged, hoverable without error', async ({ page }) => {
        await openBench(page, SCENES[4])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // tag="button" in this variant
        const tag = await avatar.evaluate(el => el.tagName.toLowerCase())
        expect(tag).toBe('button')

        // NOTE: update:hover fired via mouseenter/mouseleave — not assertable from outer page.
        await avatar.hover()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Default (index 5)                                            //
    // ------------------------------------------------------------------ //

    test('Slots - Default — custom content renders inside wrapper', async ({ page }) => {
        await openBench(page, SCENES[5])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // Story injects <span>Custom slot content</span> as the default slot.
        await expect(avatar).toContainText('Custom slot content')

        // Wrapper still present even when the default slot is overridden
        await expect(avatar.locator('.origam-avatar__wrapper')).toBeVisible()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Avatar (index 6)                                             //
    // ------------------------------------------------------------------ //

    test('Slots - Avatar — avatar renders with bg-color=primary, token resolves', async ({ page }) => {
        await openBench(page, SCENES[6])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // Story passes text="AP" (no image prop) so hasImage=false;
        // the #avatar named-slot is never entered in this case.
        // The avatar still renders correctly via the text fallback.
        await expect(avatar).toHaveClass(/origam--bg-primary/)

        // Background token resolves (non-transparent)
        const bg = await avatar.evaluate(el => getComputedStyle(el).backgroundColor)
        expect(bg).not.toBe('rgba(0, 0, 0, 0)')
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Icon (index 7)                                               //
    // ------------------------------------------------------------------ //

    test('Slots - Icon — __icon wrapper and origam-icon element present', async ({ page }) => {
        await openBench(page, SCENES[7])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // Story passes :icon="accountIcon" so hasIcon=true,
        // then overrides #icon with <origam-icon :icon="heartIcon"/>.
        await expect(avatar.locator('.origam-avatar__icon')).toBeVisible()
        await expect(avatar.locator('.origam-icon')).toBeVisible()
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Text (index 8)                                               //
    // ------------------------------------------------------------------ //

    test('Slots - Text — custom label "Custom" with italic font-style', async ({ page }) => {
        await openBench(page, SCENES[8])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // Story overrides #text with <span style="font-style: italic;">Custom</span>
        await expect(avatar.locator('.origam-avatar__text')).toContainText('Custom')

        const fontStyle = await avatar.locator('.origam-avatar__text span').evaluate(
            el => getComputedStyle(el).fontStyle
        )
        expect(fontStyle).toBe('italic')
    })

    // ------------------------------------------------------------------ //
    // DEFAULT / PLAYGROUND (index 16)                                     //
    // init: { text: 'AP', bgColor: 'primary' }                           //
    //                                                                     //
    // Historique de cet index, à garder en tête avant de le toucher :     //
    // il valait 9 à l'origine. Sept Variants « Prop — … » insérés avant   //
    // le playground l'ont poussé à 16, et le test a CONTINUÉ À PASSER en  //
    // visant 9 (« Prop — content »), dont le premier avatar affiche lui   //
    // aussi 'AP' en bg-color="primary" codé en dur — vert, sans jamais    //
    // observer le playground. Il est repassé à 15 avec la suppression du  //
    // Variant « Prop — tag », doublon exact du Variant canonique          //
    // « Functional » (même init-state, même template, même contrôle).     //
    // ------------------------------------------------------------------ //

    test('Default (playground) — text "AP", bgColor primary, hover wired', async ({ page }) => {
        await openBench(page, SCENES[16])
        const sandbox = page
        const avatar = sandbox.locator('.origam-avatar').first()
        await expect(avatar).toBeVisible({ timeout: 20000 })

        // Text "AP"
        await expect(avatar.locator('.origam-avatar__text')).toContainText('AP')

        // bgColor=primary
        await expect(avatar).toHaveClass(/origam--bg-primary/)

        // Both emits wired without throwing
        await avatar.hover()
    })

    // #1941 — the default root is a <span>: a standalone avatar keeps the box of the same avatar
    // rendered with `tag: 'div'` (relative measurement, no absolute pixels).
    test('Standalone: span root default, same box as the div reference, no <div> inside', async ({ page }) => {
        await openBench(page, SCENES[17])
        await expect(page.locator('#av-image .origam-img img').first()).toBeVisible({ timeout: 30000 })
        const ids = ['x-small', 'small', 'default', 'large', 'x-large', 'image', 'icon', 'text']
        const measure = (id: string) => page.evaluate(i => {
            const el = document.getElementById(i) as HTMLElement
            const r = el.getBoundingClientRect()
            const w = el.querySelector('.origam-avatar__wrapper')!.getBoundingClientRect()
            return { tag: el.tagName, w: r.width, h: r.height, ww: w.width, wh: w.height, display: getComputedStyle(el).display, divs: el.querySelectorAll('div').length }
        }, id)
        const boxes = await Promise.all(ids.map(async id => ({ id, a: await measure(`av-${id}`), b: await measure(`ref-${id}`) })))
        console.log('AVATAR_BOX', JSON.stringify(boxes.map(({ id, a, b }) => `${id}: ${a.tag} ${a.w}x${a.h} wrapper ${a.ww}x${a.wh} divs=${a.divs} | ref ${b.w}x${b.h} wrapper ${b.ww}x${b.wh}`)))
        for (const { a, b } of boxes) {
            expect(a.tag).toBe('SPAN')
            expect(b.tag).toBe('DIV')
            expect(a.divs).toBe(0)
            expect(Math.abs(a.w - b.w)).toBeLessThanOrEqual(0.5)
            expect(Math.abs(a.h - b.h)).toBeLessThanOrEqual(0.5)
            expect(Math.abs(a.ww - b.ww)).toBeLessThanOrEqual(0.5)
            expect(Math.abs(a.wh - b.wh)).toBeLessThanOrEqual(0.5)
            expect(a.display).toBe(b.display)
        }
    })

    // #1941 — a chip with avatars inside a <p>: nothing leaves the paragraph, box = reference.
    test('Chip avatar inside a <p>: no <div> in the subtree, box unchanged', async ({ page }) => {
        await openBench(page, SCENES[18])
        const chip = page.locator('#chip-av-in-p .origam-chip')
        await expect(chip).toBeVisible({ timeout: 30000 })
        expect(await chip.evaluate(el => el.parentElement?.id)).toBe('chip-av-in-p')
        const measure = (loc: typeof chip) => loc.evaluate(el => {
            const r = el.getBoundingClientRect()
            return { w: r.width, h: r.height, display: getComputedStyle(el).display }
        })
        const box = await measure(chip)
        const ref = await measure(page.locator('#chip-av-ref .origam-chip'))
        console.log('CHIP_AVATAR_BOX', JSON.stringify({ box, ref }))
        expect(Math.abs(box.w - ref.w)).toBeLessThanOrEqual(0.5)
        expect(Math.abs(box.h - ref.h)).toBeLessThanOrEqual(0.5)
        expect(box.display).toBe(ref.display)
        expect(await chip.locator('div').count()).toBe(0)
    })
})
