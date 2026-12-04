import { expect, test, type Page } from '@playwright/test'
import { openFixture } from './_support/fixture'

const VARIANTS: Record<number, string> = { 0: 'MenuDesign', 1: 'MenuFunctional', 2: 'MenuEventsUpdateModelValue', 3: 'MenuEventsContextmenu', 4: 'MenuEventsSelect', 5: 'MenuSlotsActivator', 6: 'MenuSlotsDefault', 7: 'MenuDefault', 8: 'MenuNestedSubmenu' }

const openVariant = (page: Page, idx: number) => openFixture(page, VARIANTS[idx])


/**
 * OrigamMenu — suite e2e calée sur la story réelle.
 *
 * ## STORY_ID & Variants (0-based index)
 *
 *   STORY_ID = 'components-stories-menu-origammenu-story-vue'
 *   Navigation : ?variantId=<STORY_ID>-<index>
 *
 *   Index → Titre
 *     0  → Design          init: bgColor/color/rounded/elevation/border/…
 *     1  → Functional      init: openOnClick=true, openOnHover=false, …
 *     2  → Events - update:modelValue  items=defaultItems, @update:model-value
 *     3  → Events - contextmenu        items=defaultItems, @contextmenu
 *     4  → Events - select             items=defaultItems, @select
 *     5  → Slots - Activator           items=defaultItems, #activator custom btn
 *     6  → Slots - Default             #default custom <ul> markup
 *     7  → Default (playground)        openOnClick=true, items=defaultItems
 *     8  → Nested submenu              items porteurs d'itemChildren
 *
 *   ⚠️ Les index sont POSITIONNELS : insérer un Variant dans la story décale
 *   tous les suivants. L'ajout de « Events - select » (index 4) a décalé 4→5,
 *   5→6, 6→7, 7→8 ici. Toute nouvelle Variant impose la même relecture.
 *
 * ## DOM / floating
 *
 *   OrigamMenu passe `absolute` sur OrigamOverlay. Avec `absolute`,
 *   `teleportTarget` est null → le Teleport est disabled → le contenu
 *   reste dans le DOM de la sandbox iframe. On peut donc localiser
 *   `.origam-menu__content` directement dans le frameLocator sandbox.
 *
 *   `.origam-menu` est le root transparent (overlay racine, toujours
 *   présent dans le DOM une fois monté) — ne jamais l'utiliser pour
 *   asserter la visibilité (faux positif). Toujours asserter sur
 *   `.origam-menu__content`.
 *
 * ## Pattern click
 *
 *   1. Localiser `.origam-btn` (l'activateur dans chaque story).
 *   2. `await expect(activator).toBeVisible({ timeout: 35000 })`.
 *   3. `await activator.click()`.
 *   4. `await expect(sandbox.locator('.origam-menu__content')).toBeVisible({ timeout: 12000 })`.
 *
 *   Pas de `waitForLoadState('networkidle')` (Histoire garde un WS HMR
 *   ouvert → networkidle ne résout jamais). Pas de `data-cy` dans les
 *   stories canoniques. Le bouton activateur est `.origam-btn` dans
 *   chaque sandbox.
 *
 * ## Wrapper transparency
 *
 *   La régression "wrapper-bg" (box-shadow + bg sur le root `.origam-menu`
 *   au lieu du corps `.origam-menu__content`) a été réparée dans la même
 *   famille de bug que OrigamTooltip. Les tests assertent que le root
 *   est transparent ET que le corps porte la surface visible.
 */

/**
 * Clic sur l'activateur dans la sandbox et attente que le menu
 * soit visible. Retourne les locators activator + menu content.
 *
 * Timeout 35s sur l'activateur : Histoire applique `.htw-sandbox-hidden`
 * (display:none) pendant le chargement initial du composant. Le premier
 * test qui touche une story "froide" peut mettre 25-30s avant que le
 * rendu soit révélé.
 */
const openMenu = async (sandbox: Page) => {
    const activator = sandbox.locator('.origam-btn').first()
    await expect(activator).toBeVisible({ timeout: 35000 })
    await activator.click()
    const content = sandbox.locator('.origam-menu__content')
    await expect(content).toBeVisible({ timeout: 12000 })
    return { activator, content }
}

test.describe('OrigamMenu', () => {
    test.setTimeout(60000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: bgColor/color/rounded/elevation/border/offset=8               //
    // ------------------------------------------------------------------ //

    test.describe('Design (index 0)', () => {
        test('activateur .origam-btn visible dans la sandbox', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            await expect(sandbox.locator('.origam-btn').first()).toBeVisible({ timeout: 35000 })
        })

        test('menu root .origam-menu porte la classe BEM (attaché quand le menu est ouvert)', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            // Ouvrir le menu — l'overlay monte son wrapper au premier rendu
            await openMenu(sandbox)
            await expect(sandbox.locator('.origam-menu').first()).toBeAttached()
        })

        test('wrapper .origam-menu est transparent (pas de rectangle plein-iframe)', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { activator: _activator } = await openMenu(sandbox)
            const wrapperBg = await sandbox.locator('.origam-menu').first()
                .evaluate(el => getComputedStyle(el).backgroundColor)
            expect(wrapperBg).toBe('rgba(0, 0, 0, 0)')
        })

        test('corps .origam-menu__content apparaît au clic et porte une surface non transparente', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { content } = await openMenu(sandbox)
            const bg = await content.evaluate(el => getComputedStyle(el).backgroundColor)
            expect(bg).not.toBe('rgba(0, 0, 0, 0)')
        })

        test('corps porte le border-radius par défaut (10px, radius.md — #1514)', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { content } = await openMenu(sandbox)
            const borderRadius = await content.evaluate(el => getComputedStyle(el).borderRadius)
            expect(borderRadius).toBe('10px')
        })

        test('corps porte une box-shadow (elevation token)', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { content } = await openMenu(sandbox)
            const boxShadow = await content.evaluate(el => getComputedStyle(el).boxShadow)
            expect(boxShadow).not.toBe('none')
        })

        // #742 — le corps était `display: inline-block`. Depuis que
        // `.origam-overlay__content` est un conteneur flex (c'est ce qui rend
        // son plafond opposable au corps, donc ce qui permet à la liste de
        // défiler), le corps est un item flex et Chromium le BLOCKIFIE.
        // Le rétrécissement au contenu n'en dépendait pas : il vient de
        // `width: max-content`. Vérifié par A/B geométrique sur 8 panneaux
        // (menu, select, contextual-menu, date-picker-field,
        // color-picker-field, media-controller) — rectangle identique au
        // pixel avant et après.
        test('corps est display:block et rétrécit au contenu (width: max-content)', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { content } = await openMenu(sandbox)
            const box = await content.evaluate(el => ({
                display: getComputedStyle(el).display,
                width: getComputedStyle(el).width,
                // Le corps ne remplit PAS son parent : il s'arrête au contenu.
                fillsParent: el.getBoundingClientRect().width
                    >= (el.parentElement?.getBoundingClientRect().width ?? 0)
            }))
            expect(box.display).toBe('block')
            expect(box.fillsParent).toBe(false)
        })

        test('items par défaut (Edit / Duplicate / Delete) s affichent dans .origam-menu__items', async ({ page }) => {
            const sandbox = await openVariant(page, 0)
            const { content } = await openMenu(sandbox)
            const items = content.locator('.origam-menu__items')
            await expect(items).toBeVisible({ timeout: 5000 })
            await expect(items).toContainText('Edit')
            await expect(items).toContainText('Duplicate')
            await expect(items).toContainText('Delete')
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 1)                                                 //
    // init: openOnClick=true, closeOnContentClick=true, …                 //
    // ------------------------------------------------------------------ //

    test.describe('Functional (index 1)', () => {
        test('menu s ouvre au clic sur l activateur (openOnClick=true)', async ({ page }) => {
            const sandbox = await openVariant(page, 1)
            const { content } = await openMenu(sandbox)
            await expect(content).toBeVisible()
        })

        test('menu affiche la liste des items (Edit / Duplicate / Delete)', async ({ page }) => {
            const sandbox = await openVariant(page, 1)
            const { content } = await openMenu(sandbox)
            await expect(content).toContainText('Edit')
            await expect(content).toContainText('Duplicate')
            await expect(content).toContainText('Delete')
        })

        test('closeOnContentClick=true — clic sur un item ferme le menu', async ({ page }) => {
            const sandbox = await openVariant(page, 1)
            const { content } = await openMenu(sandbox)
            // Clic sur le premier item de la liste
            const firstItem = content.locator('.origam-menu__item').first()
            await expect(firstItem).toBeVisible({ timeout: 5000 })
            await firstItem.click()
            await expect(content).not.toBeVisible({ timeout: 5000 })
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - update:modelValue (index 2)                                 //
    // items=defaultItems, @update:model-value="logEvent"                  //
    // ------------------------------------------------------------------ //

    test.describe('Events - update:modelValue (index 2)', () => {
        test('menu s ouvre au clic (proxy de l emit update:modelValue)', async ({ page }) => {
            const sandbox = await openVariant(page, 2)
            const { content } = await openMenu(sandbox)
            await expect(content).toBeVisible()
        })

        test('activateur porte aria-expanded="true" quand le menu est ouvert', async ({ page }) => {
            const sandbox = await openVariant(page, 2)
            const { activator } = await openMenu(sandbox)
            const ariaExpanded = await activator.evaluate(el => el.getAttribute('aria-expanded'))
            expect(ariaExpanded).toBe('true')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - contextmenu (index 3)                                       //
    // items=defaultItems, @contextmenu="logEvent"                         //
    // ------------------------------------------------------------------ //

    // ⛔ Ce bloc regardait la MAUVAISE interaction (#430/#416). Il ne
    // contenait qu'un test « le menu s'ouvre au CLIC GAUCHE » — c'est-à-dire
    // une assertion sur `openOnClick`, déjà couverte par les Variants 1 et 7,
    // et rigoureusement muette sur `contextmenu`. Il est donc resté vert
    // pendant toute la période où l'emit ne partait jamais : déclaré dans
    // `IMenuEmits`, jamais émis, et — parce que le déclarer retire
    // `onContextmenu` de `$attrs` — sans même le repli du fallthrough natif.
    // Les trois filets (doc, story, e2e) confirmaient un comportement absent.
    //
    // On observe l'emit lui-même, dans le journal du fixture.
    test.describe('Events - contextmenu (index 3)', () => {
        // The fixture's `logEvent` writes each emit to `[data-cy="fixture-events"]`.
        const firedContextmenu = (page: Page) =>
            page.locator('[data-cy="fixture-events"] li').filter({ hasText: 'contextmenu' }).count()

        test('activateur .origam-btn visible', async ({ page }) => {
            const sandbox = await openVariant(page, 3)
            await expect(sandbox.locator('.origam-btn').first()).toBeVisible({ timeout: 35000 })
        })

        test('un CLIC DROIT sur l activateur fait reellement partir l emit contextmenu', async ({ page }) => {
            const sandbox = await openVariant(page, 3)
            const activator = sandbox.locator('.origam-btn').first()
            await expect(activator).toBeVisible({ timeout: 35000 })

            await activator.click({ button: 'right' })

            await expect
                .poll(() => firedContextmenu(page), { timeout: 12000 })
                .toBeGreaterThan(0)
        })

        test('un clic GAUCHE ne fait PAS partir contextmenu (le filet distingue les deux boutons)', async ({ page }) => {
            const sandbox = await openVariant(page, 3)
            const { content } = await openMenu(sandbox)

            // Garde : le clic gauche a bien fait quelque chose (le menu s'est
            // ouvert). Sans ça, ce test passerait aussi sur une page morte.
            await expect(content).toBeVisible()

            expect(await firedContextmenu(page)).toBe(0)
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - SELECT (index 4)                                            //
    // items=defaultItems, @select                                         //
    // ------------------------------------------------------------------ //

    test.describe('Events - select (index 4)', () => {
        test('activateur .origam-btn visible', async ({ page }) => {
            const sandbox = await openVariant(page, 4)
            await expect(sandbox.locator('.origam-btn').first()).toBeVisible({ timeout: 35000 })
        })

        // Proxy observable dans la sandbox : le panneau Events de Histoire vit
        // HORS de l'iframe, on ne peut donc pas y asserter l'emit lui-même. Ce
        // qu'on vérifie ici, c'est que la ligne reste bien une cible de clic et
        // que le handler `select` ne casse pas le cycle de fermeture
        // (closeOnContentClick par défaut) — la régression qu'un emit branché
        // sur le mauvais élément produirait.
        test('un clic sur une ligne feuille ferme le menu (handler select branché sans casser closeOnContentClick)', async ({ page }) => {
            const sandbox = await openVariant(page, 4)
            const { content } = await openMenu(sandbox)

            await content.locator('.origam-menu__item').first().click()

            await expect(content).toBeHidden({ timeout: 12000 })
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - ACTIVATOR (index 5)                                          //
    // #activator custom : origam-btn bg-color="primary" color="white"     //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Activator (index 5)', () => {
        test('le slot #activator rend un bouton personnalisé', async ({ page }) => {
            const sandbox = await openVariant(page, 5)
            const btn = sandbox.locator('.origam-btn').first()
            await expect(btn).toBeVisible({ timeout: 35000 })
            await expect(btn.locator('.origam-btn__content')).toContainText('Custom activator slot')
        })

        test('menu s ouvre au clic de l activateur custom', async ({ page }) => {
            const sandbox = await openVariant(page, 5)
            const { content } = await openMenu(sandbox)
            await expect(content).toContainText('Edit')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - DEFAULT (index 5)                                            //
    // #default custom <ul> markup (pas d items prop)                      //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default (index 6)', () => {
        test('le slot #default rend du markup personnalisé dans le corps du menu', async ({ page }) => {
            const sandbox = await openVariant(page, 6)
            const { content } = await openMenu(sandbox)
            // La variant Slots - Default contient :
            //   <li>Custom slot</li> + <li>Any markup goes here.</li>
            await expect(content).toContainText('Custom slot')
            await expect(content).toContainText('Any markup goes here.')
        })

        test('le slot #default n utilise pas origam-menu__items (pas de prop items)', async ({ page }) => {
            const sandbox = await openVariant(page, 6)
            const { content } = await openMenu(sandbox)
            // Aucun <ul class="origam-list-group origam-menu__items"> quand le
            // slot par défaut est utilisé — le contenu est du markup libre.
            const itemsList = content.locator('.origam-menu__items')
            await expect(itemsList).toHaveCount(0)
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT / PLAYGROUND (index 6)                                       //
    // init: openOnClick=true, closeOnContentClick=true, offset=8          //
    // ------------------------------------------------------------------ //

    test.describe('Default / Playground (index 7)', () => {
        test('menu s ouvre au clic avec l état seedé du playground', async ({ page }) => {
            const sandbox = await openVariant(page, 7)
            const { content } = await openMenu(sandbox)
            await expect(content).toBeVisible()
        })

        test('offset=8 — l overlay content a des coordonnées pixel calculées', async ({ page }) => {
            const sandbox = await openVariant(page, 7)
            await openMenu(sandbox)

            // L'overlay content doit avoir des coordonnées calculées (top/left en px)
            // — preuve que la location strategy a tourné avec l'offset.
            const overlayContent = sandbox.locator('.origam-overlay__content').first()
            await expect(overlayContent).toBeAttached()
            const styles = await overlayContent.evaluate(el => {
                const cs = getComputedStyle(el)
                return { top: cs.top, left: cs.left }
            })
            expect(styles.top).toMatch(/\d+px/)
            expect(styles.left).toMatch(/\d+px/)
        })

        test('activateur porte aria-haspopup="menu"', async ({ page }) => {
            const sandbox = await openVariant(page, 7)
            const activator = sandbox.locator('.origam-btn').first()
            await expect(activator).toBeVisible({ timeout: 35000 })
            const ariaHasPopup = await activator.evaluate(el => el.getAttribute('aria-haspopup'))
            expect(ariaHasPopup).toBe('menu')
        })

        test('activateur porte aria-expanded="false" à l état initial fermé', async ({ page }) => {
            const sandbox = await openVariant(page, 7)
            const activator = sandbox.locator('.origam-btn').first()
            await expect(activator).toBeVisible({ timeout: 35000 })
            const ariaExpanded = await activator.evaluate(el => el.getAttribute('aria-expanded'))
            expect(ariaExpanded).toBe('false')
        })
    })

    // ------------------------------------------------------------------ //
    // NESTED SUBMENU (index 7)                                             //
    // items=nestedItems — a "File" row with `children` (New / Open) plus a //
    // flat "Settings" row. Regression coverage for BUG 4.                 //
    // ------------------------------------------------------------------ //
    //
    // ⛔ REAL BUG — FIXED (packages/ds/src/components/Menu/OrigamMenu.vue).
    // `hasChilds(item)` hardcoded `item?.items`, ignoring `props.itemChildren`
    // (declared on `IItemProps`, never defaulted by `OrigamMenu` either) — a
    // row nesting its children under `children` (the DS-wide default,
    // matching `OrigamList`'s own `itemChildren: 'children'` default, and
    // what `OrigamMediaController`'s real config menu uses) was NEVER
    // detected as having children. No nested `<origam-menu>` ever rendered
    // for that row, so a click on it fell through to the PARENT menu's
    // ordinary `closeOnContentClick` handling and closed the WHOLE menu
    // instead of opening a submenu.
    //
    // Fix: `OrigamMenu` now defaults `itemChildren: 'children'` and resolves
    // a row's children through `getPropertyFromItem(item, props.itemChildren)`
    // (the same helper `transformListItem` already uses for `<origam-list>`)
    // via a `childItems(item)` helper, bound explicitly as `:items=
    // "childItems(item)"` on the recursive `<origam-menu>`. A second,
    // related defect surfaced while proving this fix empirically: spreading
    // the raw item object (`v-bind="item"`) leaked the `children` key as a
    // fallthrough DOM attribute, colliding with the browser's own read-only
    // `Element.children` (`TypeError: Cannot set property children of
    // #<Element> which has only a getter`) — fixed via a `menuItemProps`
    // helper that omits the resolved `itemChildren` key before spreading.
    //
    // No test in this file (nor in `packages/tests/e2e/audio.spec.ts`, the
    // only other place that exercised a real children-bearing OrigamMenu
    // row before this pass) previously covered a nested-menu open/click
    // path at all — this describe block, and the "Nested submenu" Variant
    // it drives, are new.

    test.describe('Nested submenu (index 8)', () => {
        test('clicking a children-bearing row OPENS the nested submenu — the parent menu stays open', async ({ page }) => {
            const sandbox = await openVariant(page, 8)
            const { content: rawContent } = await openMenu(sandbox)
            // Pinned to `.first()` up front: once the submenu opens below,
            // `.origam-menu__content` resolves to TWO elements and an
            // unpinned locator becomes ambiguous ("strict mode violation")
            // for any assertion made after that point.
            const parentContent = rawContent.first()

            // Baseline: only the parent menu is open, showing its own two
            // rows ("File" — the parent row with children — and "Settings").
            await expect(parentContent).toContainText('File')
            await expect(parentContent).toContainText('Settings')
            await expect(sandbox.locator('.origam-menu__content')).toHaveCount(1)

            // Click the "File" row — scoped to the parent content so this
            // never matches the outer activator button (also visible on
            // screen, and NOT text-identical here, but scoping is the
            // robust pattern regardless of copy).
            const fileRow = parentContent.getByText('File', { exact: true }).first()
            await expect(fileRow).toBeVisible({ timeout: 5000 })
            await fileRow.click()

            // The regression: pre-fix, this click closed the ENTIRE tree —
            // `.origam-menu__content` count dropped to 0. Post-fix, a SECOND
            // menu (the submenu) opens while the parent stays open.
            await expect(sandbox.locator('.origam-menu__content')).toHaveCount(2, { timeout: 5000 })

            const submenu = sandbox.locator('.origam-menu__content').last()
            await expect(submenu).toContainText('New')
            await expect(submenu).toContainText('Open')

            // The parent is still there too — not just "a menu somewhere".
            await expect(parentContent).toBeVisible()
            await expect(parentContent).toContainText('Settings')
        })

        test('a leaf row inside the opened submenu is reachable and clickable (closeOnContentClick default closes on selection)', async ({ page }) => {
            const sandbox = await openVariant(page, 8)
            const { content: parentContent } = await openMenu(sandbox)

            const fileRow = parentContent.getByText('File', { exact: true }).first()
            await fileRow.click()

            const submenu = sandbox.locator('.origam-menu__content').last()
            await expect(submenu).toBeVisible({ timeout: 5000 })

            const newRow = submenu.getByText('New', { exact: true }).first()
            await expect(newRow).toBeVisible({ timeout: 5000 })
            await newRow.click()

            // Default `closeOnContentClick` behaviour closes the tree once a
            // real (non-parent) row is actually selected.
            await expect(sandbox.locator('.origam-menu__content')).toHaveCount(0, { timeout: 5000 })
        })

        test('no stray "children" attribute reaches the DOM (fallthrough-attr regression)', async ({ page }) => {
            const pageErrors: Array<string> = []
            page.on('pageerror', (err) => pageErrors.push(err.message))

            const sandbox = await openVariant(page, 8)
            const { content: parentContent } = await openMenu(sandbox)

            const fileRow = parentContent.getByText('File', { exact: true }).first()
            await fileRow.click()
            await expect(sandbox.locator('.origam-menu__content')).toHaveCount(2, { timeout: 5000 })

            expect(pageErrors.join('\n')).not.toContain('children')
        })
    })
})
