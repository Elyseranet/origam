import { expect, test, type Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/** Histoire variant position -> `variant` of the `CodeScenes` bench fixture (same markup, same data-cy). */
const VARIANTS = ['design', 'functional', 'functional-open-lang-outside-the-bundled-set', 'functional-no-filename-lang-badge-header', 'functional-compact-install-pill', 'functional-empty-lines-1216', 'events-copy', 'slots-default', 'slots-header', 'slots-footer', 'default', 'subtree-mode']

/**
 * OrigamCode — runtime behaviour specs.
 *
 * Pattern canonique : btn.spec.ts (navigation directe variantId, sandbox iframe, BEM class).
 *
 * ## Variants (index → title)
 *   0 → Design                               init: { lang: 'ts', …, filename: 'design.ts', line-numbers }
 *   1 → Functional                           init: { lang: 'ts', lineNumbers: true, copyable: true, filename: 'App.ts' }
 *   2 → Functional - Open lang (outside the bundled set)   (#1180, init: { lang: 'dockerfile' })
 *   3 → Functional - No filename (lang badge header)   (no filename → lang badge)
 *   4 → Functional - Compact (install pill)  init: { lang: 'bash', prompt: '$', copyable: true }
 *   5 → Functional - Empty lines (#1216)  blank rows + trailing newline, lineNumbers
 *   6 → Events - copy
 *   7 → Slots - Default
 *   8 → Slots - Header
 *   9 → Slots - Footer
 *   10 → Default                              playground init: { lang: 'ts', lineNumbers: true, highlightLines: '2', copyable: true, filename: 'App.ts' }
 *
 * ## BEM root
 *   .origam-code  (rendered as <figure> by default, tag prop overridable)
 *
 * ## Non-testable headless
 *   - Chargement de la font monospace (async WebFont)
 *   - navigator.clipboard dans certains contextes headless stricts
 *
 * ## Bugs DS connus (ne pas faire échouer la CI sur ceux-là)
 *   #30 — OrigamCode ne propage pas l'attribut `class` posé par le consommateur sur <figure> racine.
 *
 * ## #535 — contraste syntaxique (voir describe dédié en fin de fichier)
 *   ⛔ Le "#29" qui figurait ici avant renvoyait en réalité à un PR
 *   dependabot sans rapport (`gh issue view 29`, vérifié) — probablement une
 *   référence à un système de suivi interne distinct, jamais confirmée
 *   équivalente à #535. Ne pas la reprendre sans re-vérifier `gh issue view`.
 *   Les deux themes shiki sont desormais `github-*-high-contrast` (etaient
 *   `github-light`/`github-dark`) et `--origam-code---background-color`
 *   resout `surface---raised` (etait `surface---sunken`) — voir
 *   `code.const.ts` et `light.css`/`dark.css` pour la justification chiffree.
 *   Le describe "Syntax contrast (#535)" ci-dessous mesure le ratio WCAG reel
 *   (getComputedStyle, vrai Chromium) pour CHAQUE couleur shiki distincte
 *   rendue par les échantillons TS + Vue déjà présents dans les Variants
 *   Design/Slots-Header, en light ET dark, et échoue sous 4.5:1.
 */



/** Open a Variant of the fixture; `openBench` already waits for the scene to render. */
async function gotoVariant (page: Page, idx: number) {
    await openBench(page, instance('test:CodeScenes', { variant: VARIANTS[idx] }))
}

test.describe('OrigamCode', () => {
    test.setTimeout(45000)

    // ------------------------------------------------------------------ //
    // DESIGN (index 0)                                                     //
    // init: { lang: 'ts', filename: 'design.ts', line-numbers }           //
    // ------------------------------------------------------------------ //

    test.describe('Design', () => {
        test('renders the code root with BEM class origam-code', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
        })

        test('default tag renders as <figure>', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const tag = await code.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('figure')
        })

        test('header bar is rendered as <figcaption> when tag=figure', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const header = code.locator('.origam-code__header').first()
            await expect(header).toBeVisible()
            const headerTag = await header.evaluate(el => el.tagName.toLowerCase())
            expect(headerTag).toBe('figcaption')
        })

        test('filename prop renders inside the header with data-cy', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const filename = code.locator('[data-cy="origam-code-filename"]')
            await expect(filename).toBeVisible()
            await expect(filename).toHaveText('design.ts')
        })

        test('lang=ts adds origam-code--lang-ts modifier class', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code).toHaveClass(/origam-code--lang-ts/)
        })

        test('line-numbers prop adds origam-code--line-numbers modifier class', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code).toHaveClass(/origam-code--line-numbers/)
        })

        test('shiki pipeline runs — code__row elements are painted into the DOM', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            // Wait for at least one row — proves the async shiki highlight finished.
            const firstRow = sandbox.locator('.origam-code__row').first()
            await expect(firstRow).toBeVisible({ timeout: 16000 })
            const rowCount = await sandbox.locator('.origam-code__row').count()
            expect(rowCount).toBeGreaterThanOrEqual(2)
        })

        test('rows carry sequential data-line attributes starting at 1', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })
            const lines = await sandbox.locator('.origam-code__row').evaluateAll(
                els => els.map(el => el.getAttribute('data-line'))
            )
            expect(lines[0]).toBe('1')
            expect(lines[1]).toBe('2')
            expect(lines[2]).toBe('3')
        })

        test('shiki emits dual-theme token spans (--shiki-light + --shiki-dark)', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })
            const code = sandbox.locator('.origam-code__code').first()
            const dualThemeCount = await code.evaluate(el => {
                return Array.from(el.querySelectorAll('span[style]')).filter(s => {
                    const raw = (s as HTMLElement).getAttribute('style') ?? ''
                    return raw.includes('--shiki-light') && raw.includes('--shiki-dark')
                }).length
            })
            // `shiki` is an optional peer dep: when it can't load (e.g. the static
            // Histoire build served to a bare browser), OrigamCode degrades to
            // plain, un-highlighted rows — the token-span assertions don't apply.
            test.skip(dualThemeCount === 0, 'shiki highlighting unavailable (plain fallback) — no token spans to assert')
            expect(dualThemeCount).toBeGreaterThan(0)
        })

        test('copy button is visible inside the header (not floating) when filename set', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const headerCopy = code.locator('.origam-code__header [data-cy="origam-code-copy"]')
            await expect(headerCopy).toBeVisible()
            // No floating overlay when header is present
            await expect(code.locator('.origam-code__copy--floating')).toHaveCount(0)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL (index 1)                                                 //
    // init: { lineNumbers: true, copyable: true, filename: 'App.ts' }     //
    // ------------------------------------------------------------------ //

    test.describe('Functional', () => {
        test('origam-code--copyable class applied when copyable=true', async ({ page }) => {
            await gotoVariant(page, 1)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code).toHaveClass(/origam-code--copyable/)
        })

        test('origam-code--has-header applied when showHeader=true', async ({ page }) => {
            await gotoVariant(page, 1)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code).toHaveClass(/origam-code--has-header/)
        })

        test('pre + code elements are present in the DOM structure', async ({ page }) => {
            await gotoVariant(page, 1)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code.locator('pre.origam-code__pre')).toHaveCount(1)
            await expect(code.locator('code.origam-code__code')).toHaveCount(1)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL - No filename (index 3)                                  //
    // lang badge replaces filename in the header                          //
    // ------------------------------------------------------------------ //

    test.describe('Functional - No filename (lang badge header)', () => {
        test('lang badge is rendered when no filename', async ({ page }) => {
            await gotoVariant(page, 3)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const langBadge = code.locator('[data-cy="origam-code-lang"]')
            await expect(langBadge).toBeVisible()
            await expect(langBadge).toHaveText('bash')
        })

        test('copy button lives in header when no filename (copyable=true)', async ({ page }) => {
            await gotoVariant(page, 3)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code.locator('.origam-code__header [data-cy="origam-code-copy"]')).toBeVisible()
            await expect(code.locator('.origam-code__copy--floating')).toHaveCount(0)
        })
    })

    // ------------------------------------------------------------------ //
    // FUNCTIONAL - Compact (index 4)                                      //
    // init: { lang: 'bash', prompt: '$', copyable: true }                //
    // ------------------------------------------------------------------ //

    test.describe('Functional - Compact (install pill)', () => {
        test('compact renders origam-code--compact modifier', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
        })

        test('compact is inline-flex (single-line pill layout)', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const display = await code.evaluate(el => getComputedStyle(el).display)
            expect(display).toBe('inline-flex')
        })

        test('compact preserves <figure> semantics', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const tag = await code.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('figure')
        })

        test('compact has no header element', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code.locator('.origam-code__header')).toHaveCount(0)
        })

        test('prompt prefix renders as aria-hidden', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const prompt = code.locator('[data-cy="origam-code-prompt"]')
            await expect(prompt).toHaveText('$')
            await expect(prompt).toHaveAttribute('aria-hidden', 'true')
        })

        test('prompt is positioned before the code in document order', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const promptLeft = await code.locator('[data-cy="origam-code-prompt"]').evaluate(
                el => el.getBoundingClientRect().left
            )
            const codeLeft = await code.locator('.origam-code__code').evaluate(
                el => el.getBoundingClientRect().left
            )
            expect(promptLeft).toBeLessThan(codeLeft)
        })

        test('compact copy is an icon button (not labeled "Copy")', async ({ page }) => {
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const compactCopy = code.locator('.origam-code__copy--compact')
            await expect(compactCopy).toBeVisible()
            await expect(compactCopy).not.toContainText('Copy')
        })

        test('compact copy button writes only the code (prompt excluded) to clipboard', async ({ page, context }) => {
            await context.grantPermissions(['clipboard-read', 'clipboard-write'])
            await gotoVariant(page, 4)
            const sandbox = page
            const code = sandbox.locator('.origam-code--compact').first()
            await expect(code).toBeVisible({ timeout: 12000 })

            // Intercept clipboard writes in the sandbox frame.
            await sandbox.locator('body').evaluate(() => {
                (window as unknown as { __clip: string[] }).__clip = []
                Object.defineProperty(navigator, 'clipboard', {
                    configurable: true,
                    value: {
                        writeText: async (text: string) => {
                            (window as unknown as { __clip: string[] }).__clip.push(text)
                        }
                    }
                })
            })

            await code.locator('[data-cy="origam-code-copy"]').click()
            await page.waitForTimeout(300)

            const clips = await sandbox.locator('body').evaluate(
                () => (window as unknown as { __clip: string[] }).__clip
            )
            expect(clips.length).toBe(1)
            expect(clips[0]).toBe('npm install origam')
            expect(clips[0]).not.toContain('$')
        })
    })

    // ------------------------------------------------------------------ //
    // EVENTS - copy (index 5)                                             //
    // ------------------------------------------------------------------ //

    test.describe('Events - copy', () => {
        test('copy button is visible and has accessible aria-label', async ({ page }) => {
            await gotoVariant(page, 6)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const copyBtn = code.locator('[data-cy="origam-code-copy"]').first()
            await expect(copyBtn).toBeVisible()
            await expect(copyBtn).toHaveAttribute('aria-label', /.+/)
        })

        test('clicking copy toggles aria-label to "copied" feedback', async ({ page, context }) => {
            await context.grantPermissions(['clipboard-read', 'clipboard-write'])
            await gotoVariant(page, 6)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })

            // Intercept clipboard
            await sandbox.locator('body').evaluate(() => {
                (window as unknown as { __clip: string[] }).__clip = []
                Object.defineProperty(navigator, 'clipboard', {
                    configurable: true,
                    value: {
                        writeText: async (text: string) => {
                            (window as unknown as { __clip: string[] }).__clip.push(text)
                        }
                    }
                })
            })

            const copyBtn = code.locator('[data-cy="origam-code-copy"]').first()
            await copyBtn.click()
            await page.waitForTimeout(300)
            await expect(copyBtn).toHaveAttribute('aria-label', /copied/i)
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Default (index 6)                                           //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Default', () => {
        test('default slot renders the code block (figure + pre + code)', async ({ page }) => {
            await gotoVariant(page, 7)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code.locator('pre.origam-code__pre code.origam-code__code')).toHaveCount(1)
        })

        test('default slot variant has no footer element', async ({ page }) => {
            await gotoVariant(page, 7)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            await expect(code.locator('footer.origam-code__footer')).toHaveCount(0)
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Header (index 7)                                            //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Header', () => {
        test('custom header slot content is rendered inside the header zone', async ({ page }) => {
            await gotoVariant(page, 8)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            // The custom #header slot renders a <span> with the filename text + a <select>
            const header = code.locator('.origam-code__header').first()
            await expect(header).toBeVisible()
            // The slot injects "App.vue" as bold text
            await expect(header.locator('span').first()).toContainText('App.vue')
        })
    })

    // ------------------------------------------------------------------ //
    // SLOTS - Footer (index 8)                                            //
    // ------------------------------------------------------------------ //

    test.describe('Slots - Footer', () => {
        test('footer slot renders as a <footer> element with class origam-code__footer', async ({ page }) => {
            await gotoVariant(page, 9)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const footer = code.locator('footer.origam-code__footer')
            await expect(footer).toBeVisible()
            const tag = await footer.evaluate(el => el.tagName.toLowerCase())
            expect(tag).toBe('footer')
        })

        test('footer slot content is rendered inside the footer element', async ({ page }) => {
            await gotoVariant(page, 9)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
            const footer = code.locator('footer.origam-code__footer')
            await expect(footer.locator('cite')).toHaveText('origam design system')
        })
    })

    // ------------------------------------------------------------------ //
    // DEFAULT playground (index 9)                                        //
    // init: { lang: 'ts', lineNumbers: true, highlightLines: '2',        //
    //          copyable: true, filename: 'App.ts' }                       //
    // ------------------------------------------------------------------ //

    test.describe('Default (playground)', () => {
        test('renders the code root', async ({ page }) => {
            await gotoVariant(page, 10)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })
        })

        test('highlightLines="2" → row 2 carries origam-code__row--highlighted', async ({ page }) => {
            await gotoVariant(page, 10)
            const sandbox = page
            // Wait for shiki to paint the rows first.
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })

            const highlighted = await sandbox
                .locator('.origam-code__row--highlighted')
                .evaluateAll(els => els.map(el => el.getAttribute('data-line')))
            expect(highlighted).toEqual(['2'])
        })

        test('copy button writes the playground snippet to clipboard', async ({ page, context }) => {
            await context.grantPermissions(['clipboard-read', 'clipboard-write'])
            await gotoVariant(page, 10)
            const sandbox = page
            const code = sandbox.locator('.origam-code').first()
            await expect(code).toBeVisible({ timeout: 12000 })

            await sandbox.locator('body').evaluate(() => {
                (window as unknown as { __clip: string[] }).__clip = []
                Object.defineProperty(navigator, 'clipboard', {
                    configurable: true,
                    value: {
                        writeText: async (text: string) => {
                            (window as unknown as { __clip: string[] }).__clip.push(text)
                        }
                    }
                })
            })

            const copyBtn = code.locator('[data-cy="origam-code-copy"]').first()
            await expect(copyBtn).toBeVisible()
            await copyBtn.click()
            await page.waitForTimeout(300)

            const clips = await sandbox.locator('body').evaluate(
                () => (window as unknown as { __clip: string[] }).__clip
            )
            expect(clips.length).toBe(1)
            // The playground snippet contains the word "greet"
            expect(clips[0]).toContain('greet')
        })

        test('dual-theme shiki — no bare color: inline style (only --shiki-* vars)', async ({ page }) => {
            await gotoVariant(page, 10)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })
            const code = sandbox.locator('.origam-code__code').first()

            const hasBareColor = await code.evaluate(el => {
                return Array.from(el.querySelectorAll('span[style]')).some(s => {
                    const raw = (s as HTMLElement).getAttribute('style') ?? ''
                    return raw.includes('color:') && !raw.includes('--shiki-')
                })
            })
            expect(hasBareColor).toBe(false)
        })

        test('theme switch light→dark changes token span computed colour (CSS cascade, no JS re-render)', async ({ page }) => {
            await gotoVariant(page, 10)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })

            // Optional-peer guard: skip when shiki couldn't load → plain fallback,
            // no `--shiki-*` token spans to compare across themes.
            const shikiSpanCount = await sandbox.locator('.origam-code__code span[style*="--shiki-light"]').count()
            test.skip(shikiSpanCount === 0, 'shiki highlighting unavailable (plain fallback) — no token spans to compare')

            // Dual-theme: shiki emits --shiki-light / --shiki-dark as inline custom props.
            // The SCSS maps color: var(--shiki-light) for light and
            // color: var(--shiki-dark) when html[data-mode="dark"].
            // We toggle data-mode on the sandbox <html> — purely a CSS operation.
            const lightColor = await sandbox.locator('html').evaluate(html => {
                html.removeAttribute('data-mode')
                const span = html.querySelector('.origam-code__code span[style*="--shiki-light"]') as HTMLElement | null
                return span ? window.getComputedStyle(span).color : null
            })

            const darkColor = await sandbox.locator('html').evaluate(html => {
                html.setAttribute('data-mode', 'dark')
                const span = html.querySelector('.origam-code__code span[style*="--shiki-light"]') as HTMLElement | null
                return span ? window.getComputedStyle(span).color : null
            })

            expect(lightColor).not.toBeNull()
            expect(darkColor).not.toBeNull()
            // Light and dark must resolve to distinct colours.
            expect(lightColor).not.toBe(darkColor)
        })
    })

    // ------------------------------------------------------------------ //
    // SYNTAX CONTRAST (#535)                                              //
    //                                                                      //
    // Real WCAG 2.x ratio, computed in-browser (getComputedStyle never    //
    // resolves var() under jsdom — CLAUDE.md #398 — this is the reason    //
    // this measurement can only run here). For every DISTINCT shiki       //
    // colour rendered by the already-shipped Design (ts) and Slots-Header //
    // (vue) samples, in both `data-mode`s, we assert ratio >= 4.5:1       //
    // against the composited `.origam-code` background. Distinct colours, //
    // not named categories on purpose: this stays correct even if a       //
    // future shiki bump changes exactly which hex a given token type      //
    // gets, as long as the DS's own background token keeps clearing AA.   //
    // ------------------------------------------------------------------ //

    test.describe('Syntax contrast (#535)', () => {
        test.setTimeout(45000)

        /**
         * Runs entirely inside the sandbox `<html>` evaluate — mutating
         * `data-mode` and reading `getComputedStyle` in the SAME call, the
         * shape CLAUDE.md documents as correct for a class/attribute-driven
         * CSS-cascade change inside Histoire's `__sandbox` iframe (same
         * pattern as the "theme switch" test above, which already passes).
         */
        async function contrastReport (
            sandboxHtml: ReturnType<import('@playwright/test').Page['locator']>,
            mode: 'light' | 'dark'
        ) {
            return sandboxHtml.evaluate((html: HTMLElement, mode: string) => {
                // The bench host pins `data-theme="light"`, and the brand axis wins over `data-mode`
                // (#807): flip BOTH, or the tokens go dark on a light surface (measured 1.07:1).
                if (mode === 'dark') {
                    html.setAttribute('data-theme', 'dark')
                    html.setAttribute('data-mode', 'dark')
                } else {
                    html.setAttribute('data-theme', 'light')
                    html.removeAttribute('data-mode')
                }

                function parseRgb (str: string) {
                    const m = str.match(/rgba?\(([^)]+)\)/i)
                    if (!m) return null
                    const p = m[1].split(',').map((x) => parseFloat(x.trim()))
                    if (p.length < 3 || p.slice(0, 3).some(Number.isNaN)) return null
                    return { r: p[0], g: p[1], b: p[2], a: p[3] == null || Number.isNaN(p[3]) ? 1 : p[3] }
                }
                function over (top: { r: number, g: number, b: number, a: number }, bottom: { r: number, g: number, b: number, a: number }) {
                    return {
                        r: top.r * top.a + bottom.r * (1 - top.a),
                        g: top.g * top.a + bottom.g * (1 - top.a),
                        b: top.b * top.a + bottom.b * (1 - top.a),
                        a: 1
                    }
                }
                function lum ({ r, g, b }: { r: number, g: number, b: number }) {
                    const c = (v: number) => { const s = v / 255; return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4 }
                    return 0.2126 * c(r) + 0.7152 * c(g) + 0.0722 * c(b)
                }
                function ratio (x: { r: number, g: number, b: number }, y: { r: number, g: number, b: number }) {
                    const a = lum(x)
                    const b = lum(y)
                    return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
                }

                const codeRoot = html.querySelector('.origam-code')
                const bgRaw = codeRoot ? getComputedStyle(codeRoot).backgroundColor : null
                const bg = bgRaw ? parseRgb(bgRaw) : null

                const spans = Array.from(html.querySelectorAll('.origam-code__code span[style*="--shiki-light"]'))
                const seen = new Map<string, { fg: string, bg: string, ratio: number, sample: string }>()
                for (const s of spans) {
                    const fgRaw = getComputedStyle(s).color
                    const fg = parseRgb(fgRaw)
                    if (!fg || !bg) continue
                    if (seen.has(fgRaw)) continue
                    const fgOver = over({ ...fg, a: fg.a }, { ...bg, a: 1 })
                    seen.set(fgRaw, {
                        fg: fgRaw,
                        bg: bgRaw as string,
                        ratio: Math.round(ratio(fgOver, bg) * 100) / 100,
                        sample: (s.textContent ?? '').trim().slice(0, 24)
                    })
                }
                return { bg: bgRaw, colors: [...seen.values()] }
            }, mode)
        }

        test('Design (ts) — every distinct shiki colour clears 4.5:1 in light AND dark', async ({ page }) => {
            await gotoVariant(page, 0)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })

            const shikiSpanCount = await sandbox.locator('.origam-code__code span[style*="--shiki-light"]').count()
            test.skip(shikiSpanCount === 0, 'shiki highlighting unavailable (plain fallback) — no token spans to measure')

            const html = sandbox.locator('html')
            const light = await contrastReport(html, 'light')
            const dark = await contrastReport(html, 'dark')

            expect(light.colors.length, 'expected at least one distinct shiki colour in the ts sample').toBeGreaterThan(0)
            expect(dark.colors.length, 'expected at least one distinct shiki colour in the ts sample').toBeGreaterThan(0)

            for (const c of light.colors) {
                expect(c.ratio, `LIGHT ${c.fg} on ${c.bg} (sample "${c.sample}") = ${c.ratio}:1`).toBeGreaterThanOrEqual(4.5)
            }
            for (const c of dark.colors) {
                expect(c.ratio, `DARK ${c.fg} on ${c.bg} (sample "${c.sample}") = ${c.ratio}:1`).toBeGreaterThanOrEqual(4.5)
            }
        })

        test('Slots - Header (vue) — tag-name colour clears 4.5:1 in light AND dark', async ({ page }) => {
            await gotoVariant(page, 8)
            const sandbox = page
            await expect(sandbox.locator('.origam-code__row').first()).toBeVisible({ timeout: 16000 })

            const shikiSpanCount = await sandbox.locator('.origam-code__code span[style*="--shiki-light"]').count()
            test.skip(shikiSpanCount === 0, 'shiki highlighting unavailable (plain fallback) — no token spans to measure')

            const html = sandbox.locator('html')
            const light = await contrastReport(html, 'light')
            const dark = await contrastReport(html, 'dark')

            expect(light.colors.length, 'expected at least one distinct shiki colour in the vue sample').toBeGreaterThan(0)
            expect(dark.colors.length, 'expected at least one distinct shiki colour in the vue sample').toBeGreaterThan(0)

            for (const c of light.colors) {
                expect(c.ratio, `LIGHT ${c.fg} on ${c.bg} (sample "${c.sample}") = ${c.ratio}:1`).toBeGreaterThanOrEqual(4.5)
            }
            for (const c of dark.colors) {
                expect(c.ratio, `DARK ${c.fg} on ${c.bg} (sample "${c.sample}") = ${c.ratio}:1`).toBeGreaterThanOrEqual(4.5)
            }
        })
    })
})

// -------------------------------------------------------------------- //
// #1216 — a blank source line keeps a full row.                         //
// Variant 5 = "Functional - Empty lines (#1216)".                       //
//                                                                       //
// shiki emits an empty line as `<span class="line"></span>` (a non-empty //
// string, so the `&nbsp;` fallback never fires) and the Histoire bundle  //
// has no shiki, so the row is emptied by hand to reproduce exactly that  //
// markup. The trailing-newline half is a unit test (TU/components/Code/  //
// OrigamCode-empty-lines.spec.ts), where the real shiki loads.           //
// -------------------------------------------------------------------- //
test.describe('OrigamCode — empty lines (#1216)', () => {
    test.setTimeout(45000)

    test('an empty row keeps the height of a filled row', async ({ page }) => {
        await gotoVariant(page, 5)
        const sandbox = page
        const rows = sandbox.locator('[data-cy="code-empty-lines"] .origam-code__row')
        await expect(rows.first()).toBeVisible({ timeout: 15000 })
        const heights = await rows.evaluateAll(els => {
            els[3].innerHTML = '' // the blank source line, as shiki paints it
            return els.map(el => el.getBoundingClientRect().height)
        })
        expect(heights).toHaveLength(7)
        expect(heights[3]).toBeGreaterThan(10)
        expect(heights[3]).toBe(heights[0])
    })
})

// -------------------------------------------------------------------- //
// #1532 — the syntax colour follows the NEAREST `data-mode`, not only    //
// `html[data-mode]`. Variant 11 = 3 sub-trees under a light page.        //
// -------------------------------------------------------------------- //
test.describe('OrigamCode — mode of the sub-tree (#1532)', () => {
    test.setTimeout(45000)

    test('a token resolves --shiki-dark / --shiki-light according to its nearest data-mode', async ({ page }) => {
        await gotoVariant(page, 11)
        const token = (cy: string) => `[data-cy="${cy}"] .origam-code__code span[style*="--shiki-light"]`
        await expect(page.locator(token('code-mode-dark')).first()).toBeVisible({ timeout: 16000 })
        const read = (cy: string) => page.locator(token(cy)).first().evaluate(el => {
            const own = (name: string) => el.style.getPropertyValue(name).trim()
            const colour = getComputedStyle(el).color
            const probe = document.createElement('i')
            const resolve = (v: string) => { probe.style.color = v; document.body.append(probe); const c = getComputedStyle(probe).color; probe.remove(); return c }
            return { colour, light: resolve(own('--shiki-light')), dark: resolve(own('--shiki-dark')) }
        })
        const dark = await read('code-mode-dark')
        const lightInDark = await read('code-mode-light-in-dark')
        const darkInLight = await read('code-mode-dark-in-light')
        expect(dark.dark).not.toBe(dark.light)
        expect(dark.colour).toBe(dark.dark)
        expect(lightInDark.colour).toBe(lightInDark.light)
        expect(darkInLight.colour).toBe(darkInLight.dark)
    })
})
