// Lot E (#1145, closes #1056) — the marketing site as a HOST of the
// playground engine, measured in a real browser against the Nuxt dev server.
//
// What this pins, each on what the page RENDERS rather than on its markup:
//
//   /components/{slug}
//   1. The full `Playground` mounts in the Playground section and renders the
//      documented component from its default snippet; the Code panel shows it.
//   2. An inspector edit reaches the rendered instance AND the generated code.
//   3. The toolbar's brand theme reaches the preview: a computed longhand of
//      the instance differs between two identities, and the theme / mode are
//      re-read on the playground root INSIDE the same evaluate (CLAUDE.md:
//      a probe must prove which identity it measured).
//   4. A sub-part renders where it lives — `window-item` inside the Window
//      snippet, `data-table-footer` inside the DataTable its parent renders —
//      and an overlay (`dialog`) renders IN the preview, not under <body>.
//   5. `spacer` renders between two neighbours in a toolbar (fixture, #1286).
//   6. The hero band's curated variants render through the engine.
//
//   /theming
//   7. The preview goes through the engine: components the former 23-slug
//      allowlist never previewed (`data-table`, `chart-axis`) now render.
//   8. A prop the theme sets reaches the preview through the defaults
//      provider — the channel the exported theme takes in an app.
//
//   #1173 — embedded chrome: no title; single-component mode (one root, no
//   child) hides Scene / Catalog / "Select in preview"; Light / Dark / Auto
//   group; no sideways overflow at 390 / 768 / 1024 / 1440 px.
//
// A/B: against the parent commit (`7c3f0b1fb`, the former
// `ComponentLivePreview` / `<component :is>` previews) every test fails at
// its first engine locator — measured, see the PR body.

import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

const ENGINE = '[data-cy="component-playground-engine"]'
const INSTANCE = '[data-cy="playground-preview-instance"]'

const openFiche = async (page: Page, slug: string) => {
    await page.goto(`/components/${slug}`, { waitUntil: 'load' })
    await expect(page.locator(ENGINE)).toBeVisible({ timeout: 30_000 })
}

const chooseOption = async (page: Page, field: Locator, label: string) => {
    await field.click()
    await page.getByRole('option', { name: label, exact: true }).click()
}

test.describe('/components/{slug} — playground engine (#1145)', () => {
    test('btn: the engine renders the button and its code', async ({ page }) => {
        await openFiche(page, 'btn')

        const instance = page.locator(`${ENGINE} .pg-preview__stage ${INSTANCE}`).first()
        await expect(instance).toBeVisible()
        await expect(instance).toHaveClass(/origam-btn/)

        await page.locator(`${ENGINE} [data-cy="playground-dock-handle"]`).click()
        await expect(page.locator(`${ENGINE} [data-cy="playground-code"] code`)).toContainText('<origam-btn')
    })

    test('btn: an inspector edit reaches the instance and the code', async ({ page }) => {
        await openFiche(page, 'btn')

        const instance = page.locator(`${ENGINE} .pg-preview__stage ${INSTANCE}`).first()
        await expect(instance).not.toHaveClass(/origam-btn--variant-tonal/)

        await chooseOption(page, page.locator(`${ENGINE} [data-cy="playground-control-input-variant"]`), 'tonal')
        await expect(instance).toHaveClass(/origam-btn--variant-tonal/)

        await page.locator(`${ENGINE} [data-cy="playground-dock-handle"]`).click()
        await expect(page.locator(`${ENGINE} [data-cy="playground-code"] code`)).toContainText('variant="tonal"')
    })

    test('btn: the toolbar theme reaches the preview, light and dark', async ({ page }) => {
        await openFiche(page, 'btn')

        // #1780 — l'instance transitionne ses couleurs et ses ombres quand le theme change : lire tout de
        // suite rend une valeur a mi-course (`0.115423px`). On force le calcul de style (c'est lui qui
        // demarre les transitions), puis on attend la FIN de celles de l'instance — un etat, pas un delai.
        const read = () => page.evaluate(async ({ engine, instance }) => {
            const root = document.querySelector(engine) as HTMLElement
            const el = root.querySelector(`.pg-preview__stage ${instance}`) as HTMLElement
            const style = getComputedStyle(el)
            void style.boxShadow
            await Promise.all(el.getAnimations({ subtree: true }).map(a => a.finished.catch(() => undefined)))

            return {
                theme: root.getAttribute('data-theme'),
                mode: root.getAttribute('data-mode'),
                look: [style.backgroundColor, style.borderTopWidth, style.borderTopLeftRadius, style.boxShadow, style.fontFamily].join(' | ')
            }
        }, { engine: ENGINE, instance: INSTANCE })

        const themeField = page.locator('[data-cy="component-playground-theme"]')

        await chooseOption(page, themeField, 'Origam')
        await expect.poll(async () => (await read()).theme).toBe('origam')
        const origam = await read()

        await chooseOption(page, themeField, 'Cartoon')
        await expect.poll(async () => (await read()).theme).toBe('cartoon')
        const cartoon = await read()

        expect(cartoon.mode).toBe(origam.mode)
        expect(cartoon.look).not.toBe(origam.look)

        /* #1173 / #1683 / #1696 — Light / Dark / Auto group; Auto resolves to the SITE's mode. A branded
           provider re-declares the whole token set (light), so an unpinned `data-mode` would stay light. */
        const siteMode = () => page.evaluate(() => document.documentElement.dataset.mode)
        expect(cartoon.mode).toBe(await siteMode())

        await page.locator('[data-cy="component-playground-mode-dark"]').click()
        await expect.poll(async () => (await read()).mode).toBe('dark')
        const dark = await read()
        expect(dark.theme).toBe('cartoon')

        await page.locator('[data-cy="component-playground-mode-light"]').click()
        await expect.poll(async () => (await read()).mode).toBe('light')
        const light = await read()
        expect(light.theme).toBe('cartoon')
        expect(light.look).not.toBe(dark.look)

        await page.locator('[data-cy="component-playground-mode-auto"]').click()
        await expect.poll(async () => (await read()).mode).toBe(await siteMode())
    })

    for (const mode of ['light', 'dark'] as const) {
        test(`btn: the preview in Auto follows the site mode — ${mode} (#1683, #1696)`, async ({ page, context, baseURL }) => {
            await context.addCookies([{ name: 'origam-mode', value: mode, url: baseURL! }])
            await openFiche(page, 'btn')

            const paint = async () => page.evaluate(() => {
                const root = document.querySelector('[data-cy="component-playground-engine"]') as HTMLElement
                const body = getComputedStyle(document.body).color
                return { siteMode: document.documentElement.dataset.mode, providerMode: root.dataset.mode, text: getComputedStyle(root).color, body }
            })

            await expect.poll(async () => (await paint()).providerMode).toBe(mode)
            const { siteMode, text, body } = await paint()
            expect(siteMode).toBe(mode)
            expect(text).toBe(body)
        })
    }

    test('window-item renders inside the Window snippet', async ({ page }) => {
        await openFiche(page, 'window-item')

        const stage = page.locator(`${ENGINE} .pg-preview__stage`)
        await expect(stage.locator('.origam-window')).toBeVisible()
        await expect(stage.locator('.origam-window-item').first()).toBeAttached()
        await expect(page.locator('[data-cy="preview-reason-window-item"]')).toHaveCount(0)
    })

    test('data-table-footer renders inside the DataTable that renders it, and says so', async ({ page }) => {
        await openFiche(page, 'data-table-footer')

        const stage = page.locator(`${ENGINE} .pg-preview__stage`)
        await expect(stage.locator('.origam-data-table').first()).toBeVisible()
        await expect(stage.locator('.origam-data-table-footer').first()).toBeVisible()
        await expect(page.locator('[data-cy="preview-reason-data-table-footer"]')).toContainText('DataTable')
    })

    test('dialog renders IN the preview, not under <body>', async ({ page }) => {
        await openFiche(page, 'dialog')

        const stage = page.locator(`${ENGINE} .pg-preview__stage`)
        await expect(stage.locator('.origam-dialog').first()).toBeVisible()

        const inside = await stage.evaluate(el => {
            const box = el.getBoundingClientRect()
            const content = el.querySelector('.origam-dialog') as HTMLElement
            const rect = content.getBoundingClientRect()

            return el.contains(content) && rect.top >= box.top - 1 && rect.bottom <= box.bottom + 1
        })
        expect(inside).toBe(true)
    })

    test('spacer renders between two neighbours in a toolbar, with no unavailable reason (#1286)', async ({ page }) => {
        await openFiche(page, 'spacer')

        const stage = page.locator(`${ENGINE} .pg-preview__stage`)
        await expect(stage.locator('.origam-toolbar').first()).toBeVisible()
        await expect(stage.locator('.origam-spacer').first()).toBeAttached()
        await expect(page.locator('[data-cy="preview-reason-spacer"]')).toHaveCount(0)
    })

    test('the hero variants render through the engine', async ({ page }) => {
        await openFiche(page, 'btn')

        const hero = page.locator(`[data-cy="component-preview-stage"] ${INSTANCE}`)
        await expect(hero.first()).toBeVisible()
        expect(await hero.count()).toBeGreaterThan(1)
    })
})

test.describe('/components/{slug} — embedded chrome (#1173)', () => {
    const cy = (page: Page, name: string) => page.locator(`${ENGINE} [data-cy="${name}"]`)

    test('btn (one root, no child): no title, no Catalog, no Scene, no "Select in preview", no counter', async ({ page }) => {
        await openFiche(page, 'btn')

        await expect(cy(page, 'playground-inspector')).toBeVisible()
        await expect(cy(page, 'playground-title')).toHaveCount(0)
        await expect(cy(page, 'playground-catalog-open')).toHaveCount(0)
        await expect(cy(page, 'playground-scene-tree')).toHaveCount(0)
        await expect(cy(page, 'playground-select-mode-toggle')).toHaveCount(0)
        await expect(cy(page, 'playground-prop-tally')).toHaveCount(0)
    })

    test('btn: the theme select stays, the mode is a Light / Dark / Auto group', async ({ page }) => {
        await openFiche(page, 'btn')

        await expect(page.locator('[data-cy="component-playground-theme"]')).toBeVisible()
        const group = page.locator('[data-cy="component-playground-mode"]')
        await expect(group).toHaveClass(/origam-btn-toggle/)
        for (const mode of ['light', 'dark', 'auto']) await expect(page.locator(`[data-cy="component-playground-mode-${mode}"]`)).toBeVisible()
    })

    test('btn-group (children): the Scene, the Catalog and "Select in preview" are back', async ({ page }) => {
        await openFiche(page, 'btn-group')

        await expect(cy(page, 'playground-scene-tree')).toBeVisible()
        await expect(cy(page, 'playground-catalog-open')).toBeVisible()
        await expect(cy(page, 'playground-select-mode-toggle')).toBeVisible()
        await expect(cy(page, 'playground-title')).toHaveCount(0)
    })

    for (const width of [390, 768, 1024, 1440]) {
        test(`${width} px: the page never scrolls sideways and the toolbar stays inside the playground`, async ({ page }) => {
            await page.setViewportSize({ width, height: 900 })
            await openFiche(page, 'btn-group')

            const result = await page.evaluate(engine => {
                const root = document.querySelector(engine) as HTMLElement
                const rect = root.getBoundingClientRect()
                const outside = [...root.querySelectorAll<HTMLElement>('.pg-topbar *')].filter(element => {
                    const own = element.getBoundingClientRect()

                    return own.width > 0 && (own.right > rect.right + 1 || own.left < rect.left - 1)
                }).length

                return { scrollX: document.documentElement.scrollWidth - document.documentElement.clientWidth, outside }
            }, ENGINE)

            expect(result).toEqual({ scrollX: 0, outside: 0 })
        })
    }
})

test.describe('/components/{slug} — layout measured on the real page (#1173, audit 2026-10-20)', () => {
    const cy = (page: Page, name: string) => page.locator(`${ENGINE} [data-cy="${name}"]`)

    /*
     * The playground lives in the page's content column: 700-736 px wide at 1440,
     * under the 760 px container threshold, so the STACKED layout is the one the
     * owner sees. The standalone host (`e2e-playground`) never reaches it.
     */
    for (const width of [1440, 1024, 768, 390]) {
        test(`${width} px: the open catalogue drawer lists its items, pushes the preview and leaves it centred`, async ({ page }) => {
            await page.setViewportSize({ width, height: 1000 })
            await openFiche(page, 'btn-group')
            await cy(page, 'playground-catalog-open').click()
            await expect(cy(page, 'playground-drawer')).toBeVisible()

            const result = await page.evaluate(engine => {
                const root = document.querySelector(engine) as HTMLElement
                const rect = (selector: string) => root.querySelector(selector)!.getBoundingClientRect()
                const drawer = rect('.pg-drawer')
                const list = rect('.pg-drawer__list')
                const stage = rect('.pg-preview__stage')
                const items = [...root.querySelectorAll('.pg-drawer__list [data-cy^="playground-drawer-item-"]')].slice(0, 2)
                    .map(item => item.getBoundingClientRect())

                return {
                    listHeight: Math.round(list.height),
                    firstItemsInside: items.length === 2 && items.every(item => item.bottom <= list.bottom + 1 && item.top >= list.top - 1),
                    pushed: drawer.bottom <= stage.top + 1 || drawer.right <= stage.left + 1,
                    scrollX: document.documentElement.scrollWidth - document.documentElement.clientWidth
                }
            }, ENGINE)

            /* Parent: 20 px for 3 items of 52 px — items 2 and 3 outside the drawer. */
            expect(result.listHeight).toBeGreaterThanOrEqual(104)
            expect(result.firstItemsInside).toBe(true)
            expect(result.pushed).toBe(true)
            expect(result.scrollX).toBe(0)
        })
    }

    test('390 px: a table wider than the stage scrolls INSIDE the stage and its last column is reachable', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 900 })
        await openFiche(page, 'data-table')

        const stage = page.locator(`${ENGINE} .pg-preview__stage`)
        const lastHeader = stage.getByRole('columnheader', { name: 'Actions' })
        await expect(lastHeader).toBeAttached()

        const scrolls = await stage.evaluate(element => {
            const overflows = element.scrollWidth > element.clientWidth
            element.scrollLeft = element.scrollWidth

            return overflows
        })
        const cell = await lastHeader.boundingBox()
        const box = await stage.boundingBox()

        /* Parent: scrollWidth == clientWidth == 356, the table scrolled in itself with no scrollbar to show it. */
        expect(scrolls).toBe(true)
        expect(cell!.x + cell!.width).toBeLessThanOrEqual(box!.x + box!.width + 1)
    })

    test('1440 px: what fits is centred in the preview, what has no width of its own still fills it', async ({ page }) => {
        await page.setViewportSize({ width: 1440, height: 900 })

        const measure = async (slug: string) => {
            await openFiche(page, slug)
            return page.locator(`${ENGINE} .pg-preview__stage`).evaluate(stage => {
                const box = stage.getBoundingClientRect()
                const instance = stage.querySelector('[data-cy="playground-preview-instance"]')!.getBoundingClientRect()

                return { left: Math.round(instance.left - box.left), right: Math.round(box.right - instance.right), width: Math.round(instance.width) }
            })
        }

        /* Parent: left 24, right 626 — the `safe center` of the stage only ever centred vertically. */
        const btn = await measure('btn')
        expect(Math.abs(btn.left - btn.right)).toBeLessThanOrEqual(1)
        expect(btn.left).toBeGreaterThan(100)

        const field = await measure('text-field')
        expect(Math.abs(field.left - field.right)).toBeLessThanOrEqual(1)
        expect(field.left).toBeGreaterThan(100)

        /* Centring must not shrink-wrap: no intrinsic width means fill, not 0 px. */
        const scroller = await measure('virtual-scroll')
        expect(scroller.width).toBeGreaterThan(300)
    })
})

test.describe('/components/{slug} — inspector en lignes et feuille mobile (#1683, §4.7 A)', () => {
    test('btn 1440: une prop = une ligne, nom à gauche et contrôle à droite, groupes comptés', async ({ page }) => {
        await openFiche(page, 'btn')

        const line = page.locator(`${ENGINE} [data-cy="playground-prop-color"] .pg-prop__line`)
        await expect(line).toBeVisible()
        const box = await line.boundingBox()
        // Une ligne tient sous 40 px (l'ancien bloc : ~110 px) ; le champ compact Origam plafonne à 36 px.
        expect(box!.height).toBeLessThanOrEqual(40)

        const [name, control] = await Promise.all([
            page.locator(`${ENGINE} [data-cy="playground-prop-name-color"]`).boundingBox(),
            page.locator(`${ENGINE} [data-cy="playground-control-color"]`).boundingBox()
        ])
        expect(name!.x + name!.width).toBeLessThanOrEqual(control!.x + 1)

        await expect(page.locator(`${ENGINE} [data-cy="playground-group-count-color"]`)).toHaveText(/^\d+ props?$/)
        expect(await page.locator(`${ENGINE} [data-cy="playground-inspector"] details`).count()).toBeGreaterThan(3)
    })

    test('btn 1440: une prop modifiée porte un point et un bouton de remise à zéro', async ({ page }) => {
        await openFiche(page, 'btn')
        const reset = page.locator(`${ENGINE} [data-cy="playground-control-reset-variant"]`)
        await expect(reset).toHaveCount(0)

        await chooseOption(page, page.locator(`${ENGINE} [data-cy="playground-control-input-variant"]`), 'tonal')
        await expect(reset).toBeVisible()
        await expect(page.locator(`${ENGINE} [data-cy="playground-prop-variant"] .pg-prop__dot`)).toBeVisible()

        await reset.click()
        await expect(reset).toHaveCount(0)
    })

    test('btn 390: les réglages montent du bas dans une feuille, et une édition atteint l\'aperçu', async ({ page }) => {
        await page.setViewportSize({ width: 390, height: 844 })
        await openFiche(page, 'btn')

        const open = page.locator(`${ENGINE} [data-cy="playground-sheet-open"]`)
        await open.scrollIntoViewIfNeeded()
        await expect(page.locator(`${ENGINE} [data-cy="playground-inspector-toggle"]`)).toHaveCount(0)

        const sheet = page.locator(`${ENGINE} [data-cy="playground-inspector-slot"]`)
        const before = await sheet.evaluate(el => el.getBoundingClientRect().height)
        expect(before).toBeLessThanOrEqual(2)

        await open.click()
        await expect.poll(() => sheet.evaluate(el => el.getBoundingClientRect().height)).toBeGreaterThan(200)
        const geometry = await page.evaluate(({ engine }) => {
            const root = document.querySelector(engine) as HTMLElement
            const sheetEl = root.querySelector('[data-cy="playground-inspector-slot"]') as HTMLElement
            const rootBox = root.getBoundingClientRect()
            const sheetBox = sheetEl.getBoundingClientRect()

            return { bottomGap: Math.round(rootBox.bottom - sheetBox.bottom), widthGap: Math.round(rootBox.width - sheetBox.width) }
        }, { engine: ENGINE })
        // Collée au bas du playground, sur toute sa largeur (bordures comprises).
        expect(geometry.bottomGap).toBeLessThanOrEqual(2)
        expect(geometry.widthGap).toBeLessThanOrEqual(2)

        const instance = page.locator(`${ENGINE} .pg-preview__stage ${INSTANCE}`).first()
        await chooseOption(page, page.locator(`${ENGINE} [data-cy="playground-control-input-variant"]`), 'tonal')
        await expect(instance).toHaveClass(/origam-btn--variant-tonal/)

        await page.locator(`${ENGINE} [data-cy="playground-sheet-scrim"]`).click({ position: { x: 20, y: 20 } })
        await expect.poll(() => sheet.evaluate(el => el.getBoundingClientRect().height)).toBeLessThanOrEqual(2)
    })
})

test.describe('/theming — previews on the engine (#1145, #1056)', () => {
    /*
     * Filter the nav, open every category still collapsed (the filter does not
     * expand them — measured, 5/5 « element is not visible »), then click.
     */
    const select = async (page: Page, slug: string, name: string) => {
        await page.locator('[data-cy="theming-nav-search"] input').fill(name)
        const toggles = page.locator('[data-cy^="theming-nav-cat-toggle-"][aria-expanded="false"]')
        while (await toggles.count() > 0) await toggles.first().click()
        await page.locator(`[data-cy="theming-nav-item-${slug}"]`).click()
    }

    test.beforeEach(async ({ page }) => {
        await page.goto('/theming', { waitUntil: 'load' })
        await page.locator('[data-cy="theming-nav-item-btn"]').waitFor({ state: 'attached', timeout: 30_000 })
        /* A click before hydration lands on a button Vue has not wired yet. */
        await page.waitForFunction(() => Boolean((document.querySelector('#__nuxt') as unknown as { __vue_app__?: unknown } | null)?.__vue_app__))
    })

    test('components outside the former 23-slug allowlist now preview', async ({ page }) => {
        for (const [slug, name] of [['data-table', 'DataTable'], ['chart-axis', 'ChartAxis'], ['tabs', 'Tabs'], ['window-item', 'WindowItem']]) {
            await select(page, slug!, name!)
            await expect(page.locator(`[data-cy="theming-live-${slug}-light"]`).first(), slug).toBeVisible({ timeout: 15_000 })
            await expect(page.locator('[data-cy="theming-unavailable-light"]'), slug).toHaveCount(0)
        }
    })

    test('a prop the theme sets reaches the preview through the defaults provider', async ({ page }) => {
        await select(page, 'btn', 'Btn')

        const live = page.locator('[data-cy="theming-live-btn-light"]')
        await expect(live).toBeVisible()
        await expect(live).not.toHaveClass(/origam-btn--variant-tonal/)

        const row = page.locator('[data-cy="theming-prop-variant"]').first()
        if (!(await row.isVisible())) await row.locator('xpath=ancestor::details[1]/summary').click()
        await chooseOption(page, row.locator('.origam-select').first(), 'tonal')
        await expect(live).toHaveClass(/origam-btn--variant-tonal/)
    })

    /*
     * An overlay is `position: fixed; inset: 0`. Attached in place it stays a
     * descendant of the pane while painting against the VIEWPORT unless an
     * ancestor is its containing block — then the scrim covers the whole page
     * and the nav and the search stop answering.
     */
    for (const [slug, name] of [['dialog', 'Dialog'], ['dialog-confirmation', 'DialogConfirmation'], ['overlay', 'Overlay'], ['snackbar', 'Snackbar']]) {
        test(`${slug}: the overlay stays inside its preview pane and the page stays usable`, async ({ page }) => {
            await select(page, slug!, name!)
            const pane = page.locator('[data-cy^="theming-preview-pane-"]').first()
            await expect(pane.locator('.origam-overlay').first()).toBeAttached({ timeout: 15_000 })

            const outside = await pane.evaluate(element => {
                const box = element.getBoundingClientRect()

                return [...element.querySelectorAll('.origam-overlay, .origam-scrim')].filter(overlay => {
                    const own = overlay.getBoundingClientRect()

                    return own.left < box.left - 1 || own.top < box.top - 1 || own.right > box.right + 1 || own.bottom > box.bottom + 1
                }).length
            })
            expect(outside).toBe(0)

            const search = page.locator('[data-cy="theming-nav-search"] input')
            await search.scrollIntoViewIfNeeded()
            expect(await search.evaluate(input => {
                const box = input.getBoundingClientRect()

                return document.elementFromPoint(box.left + 10, box.top + box.height / 2) === input
            })).toBe(true)
        })
    }

    /* #1285 — les 4 derniers portails : ouverts, dans le canvas, jamais dans <body>. */
    for (const [slug, name, surface] of [
        ['drawer', 'Drawer', '.origam-drawer'],
        ['command-palette', 'CommandPalette', '.origam-command-palette'],
        ['contextual-menu', 'ContextualMenu', '.origam-menu__content'],
        ['snackbar-group', 'SnackbarGroup', '.origam-snackbar-group']
    ]) {
        test(`${slug}: renders open inside the canvas, not in body (#1285)`, async ({ page }) => {
            await select(page, slug!, name!)
            const canvas = page.locator('[data-cy="theming-canvas-light"]')
            const shown = canvas.locator(surface!).first()
            await expect(shown).toBeVisible({ timeout: 15_000 })
            await expect(page.locator('[data-cy="theming-unavailable-light"]')).toHaveCount(0)

            const box = await shown.boundingBox()
            expect(box!.width).toBeGreaterThan(0)
            expect(box!.height).toBeGreaterThan(0)
            expect(await page.evaluate(selector => [...document.body.children].filter(child => child.matches(selector!)).length, surface)).toBe(0)
        })
    }
})
