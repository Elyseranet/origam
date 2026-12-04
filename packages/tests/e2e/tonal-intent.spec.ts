import { expect, test } from '@playwright/test'
import type { FrameLocator, Page } from '@playwright/test'

/**
 * #1744 — `tonal` : forme tonale d'une intention (fond `bgSubtle`, texte
 * `fgSubtle`, bordure assortie) sur Alert, Snackbar, Badge, Avatar et Chip.
 *
 * Verdict couleur dans un vrai navigateur : jsdom ne resout jamais `var()`.
 * Chaque Variant « Prop — tonal (matrix) » est la derniere avant « Default » ;
 * l'index est ORDINAL (Alert 13, Snackbar 8, Badge 18, Avatar 15, Chip 14).
 *
 * Pour chaque intention et chaque mode (clair, sombre) :
 *   - fond / texte / bordure == les jetons de l'intention, resolus par une
 *     sonde posee dans le meme document ;
 *   - contraste texte sur fond >= 4,5:1 (WCAG AA).
 * Le mode sombre est pose par `data-theme` sur le document du bac a sable AVANT
 * la mesure, et la mesure se fait dans un second temps (une descendante ne
 * recalcule pas dans le meme tour qu'une mutation inline).
 */

type TInt = 'success' | 'warning' | 'danger' | 'info' | 'primary'

const TOKEN: Record<TInt, string> = {
    success: 'feedback--success',
    warning: 'feedback--warning',
    danger: 'feedback--danger',
    info: 'feedback--info',
    primary: 'action--primary'
}

const INTENTS: TInt[] = ['success', 'warning', 'danger', 'info', 'primary']

interface IComponent {
    name: string
    storyId: string
    variantIndex: number
    /** Surface element locator for a given intent (or `plain` / `secondary`). */
    surface: (frame: FrameLocator, key: string) => ReturnType<FrameLocator['locator']>
}

const byCy = (prefix: string, inner?: string) => (frame: FrameLocator, key: string) => {
    const root = frame.locator(`[data-cy="${prefix}-${key}"]`)
    return inner ? root.locator(`xpath=descendant-or-self::*[contains(concat(' ', normalize-space(@class), ' '), ' ${inner} ')]`).first() : root
}

const COMPONENTS: IComponent[] = [
    { name: 'Alert', storyId: 'components-stories-alert-origamalert-story-vue', variantIndex: 13, surface: byCy('alert') },
    {
        name: 'Snackbar',
        storyId: 'components-stories-snackbar-origamsnackbar-story-vue',
        variantIndex: 8,
        surface: (frame, key) => frame.locator('.origam-snackbar__wrapper', { hasText: `snackbar-${key}` }).first()
    },
    { name: 'Badge', storyId: 'components-stories-badge-origambadge-story-vue', variantIndex: 18, surface: byCy('badge', 'origam-badge__badge') },
    { name: 'Avatar', storyId: 'components-stories-avatar-origamavatar-story-vue', variantIndex: 15, surface: byCy('avatar') },
    { name: 'Chip', storyId: 'components-stories-chip-origamchip-story-vue', variantIndex: 14, surface: byCy('chip') }
]

const open = async (page: Page, c: IComponent) => {
    await page.goto(`/stories/story/${c.storyId}?variantId=${c.storyId}-${c.variantIndex}`)
    await page.waitForLoadState('networkidle')
    const frame = page.frameLocator('iframe[src*="__sandbox"]')
    await expect(c.surface(frame, 'tonal-success')).toBeVisible({ timeout: 20000 })
    return frame
}

const setMode = async (page: Page, mode: 'light' | 'dark') => {
    const handle = await page.locator('iframe[src*="__sandbox"]').elementHandle()
    const doc = await handle!.contentFrame()
    // Both axes: `data-theme` alone leaves the runtime `[data-mode="light"]` block winning (Histoire pins light).
    await doc!.evaluate((m) => {
        document.documentElement.setAttribute('data-theme', m)
        document.documentElement.setAttribute('data-mode', m)
    }, mode)
    await page.waitForTimeout(900)
}

interface IMeasure { bg: string, fg: string, border: string, exp: { bg: string, fg: string, border: string }, ratio: number, backdrop: string }

/** Reads the surface and, in the same document, what the tonal tokens resolve to. */
const measure = async (el: ReturnType<FrameLocator['locator']>, intent: TInt): Promise<IMeasure> => {
    return el.evaluate((node, base) => {
        const doc = node.ownerDocument
        const resolve = (v: string, prop: 'backgroundColor' | 'color') => {
            const p = doc.createElement('div')
            p.style[prop] = v
            doc.body.appendChild(p)
            const out = getComputedStyle(p)[prop]
            p.remove()
            return out
        }
        const cs = getComputedStyle(node)
        // The text colour is read where the text lives (a child may override the surface's own `color`).
        const walker = doc.createTreeWalker(node, NodeFilter.SHOW_TEXT)
        let textEl: Element = node
        for (let t = walker.nextNode(); t; t = walker.nextNode()) {
            if (t.textContent?.trim()) { textEl = t.parentElement ?? node; break }
        }
        const textColor = getComputedStyle(textEl).color
        const fgTok = `var(--origam-color__${base}---fgSubtle)`
        const borderTok = base === 'action--primary' ? fgTok : `var(--origam-color__${base}---border)`
        // Any CSS colour syntax -> [r, g, b, a] (a canvas pixel, so `color(srgb …)` and `rgba()` both work).
        const px = (c: string) => {
            const ctx = doc.createElement('canvas').getContext('2d')!
            ctx.clearRect(0, 0, 1, 1)
            ctx.fillStyle = c
            ctx.fillRect(0, 0, 1, 1)
            const d = ctx.getImageData(0, 0, 1, 1).data
            return [d[0], d[1], d[2], d[3] / 255]
        }
        const over = (top: number[], below: number[]) => {
            const a = top[3] + below[3] * (1 - top[3])
            return [0, 1, 2].map((i) => (top[i] * top[3] + below[i] * below[3] * (1 - top[3])) / (a || 1)).concat(a)
        }
        // The surface is translucent (`bgSubtle` carries an alpha): composite the real ancestor chain.
        const chain: number[][] = []
        for (let n: Element | null = node; n; n = n.parentElement) chain.push(px(getComputedStyle(n).backgroundColor))
        // Nothing opaque on the chain (a teleported overlay sits on <body>): the page surface of the app.
        let backdrop = px(resolve('var(--origam-color__surface---default)', 'backgroundColor'))
        for (let i = chain.length - 1; i >= 0; i--) backdrop = over(chain[i], backdrop)
        const text = over(px(textColor), backdrop)
        const lum = (c: number[]) => {
            const [r, g, b] = c.slice(0, 3).map((x) => { const v = x / 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4 })
            return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        const l1 = lum(text)
        const l2 = lum(backdrop)
        return {
            bg: cs.backgroundColor,
            fg: textColor,
            border: cs.borderTopColor,
            exp: {
                bg: resolve(`var(--origam-color__${base}---bgSubtle)`, 'backgroundColor'),
                fg: resolve(fgTok, 'color'),
                border: resolve(borderTok, 'color')
            },
            ratio: (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05),
            backdrop: backdrop.map((x) => Math.round(x * 100) / 100).join(',')
        }
    }, TOKEN[intent])
}

for (const c of COMPONENTS) {
    test.describe(`${c.name} — tonal (#1744)`, () => {
        test.setTimeout(120000)

        for (const mode of ['light', 'dark'] as const) {
            for (const intent of INTENTS) {
                test(`${mode} / ${intent} : jetons de l'intention, contraste AA`, async ({ page }) => {
                    const frame = await open(page, c)
                    await setMode(page, mode)
                    const m = await measure(c.surface(frame, `tonal-${intent}`), intent)
                    if (process.env.TONAL_LOG) console.log(`RATIO ${c.name} ${mode} ${intent} ${m.ratio.toFixed(2)} (${m.fg} sur ${m.backdrop})`)
                    // Witness: in dark, the surface really sits on a dark page (not on the white fallback).
                    if (mode === 'dark') expect(Number(m.backdrop.split(',')[0]), `fond de page ${m.backdrop}`).toBeLessThan(100)
                    expect(m.bg, 'fond').toBe(m.exp.bg)
                    expect(m.fg, 'texte').toBe(m.exp.fg)
                    expect(m.border, 'bordure').toBe(m.exp.border)
                    expect(m.ratio, `contraste ${m.fg} sur ${m.bg} (fond compose ${m.backdrop})`).toBeGreaterThanOrEqual(4.5)
                })
            }
        }

        test('le mode sombre repeint reellement la surface tonale (le temoin du mode est valide)', async ({ page }) => {
            const frame = await open(page, c)
            const light = await measure(c.surface(frame, 'tonal-success'), 'success')
            await setMode(page, 'dark')
            const dark = await measure(c.surface(frame, 'tonal-success'), 'success')
            expect(dark.exp.bg).not.toBe(light.exp.bg)
            expect(dark.bg).toBe(dark.exp.bg)
            if (process.env.TONAL_LOG) console.log(`${c.name} success light ${light.fg} on ${light.backdrop} ${light.ratio.toFixed(2)} | dark ${dark.fg} on ${dark.backdrop} ${dark.ratio.toFixed(2)}`)
        })

        test('sans `tonal`, le meme statut reste un aplat sature (le prop ne fuit pas)', async ({ page }) => {
            const frame = await open(page, c)
            const tonal = await measure(c.surface(frame, 'tonal-success'), 'success')
            const plain = await c.surface(frame, 'plain-success').evaluate((n) => getComputedStyle(n).backgroundColor)
            expect(plain).not.toBe(tonal.bg)
        })
    })
}

test.describe('Alert — tonal : intention sans echelon bgSubtle', () => {
    test('secondary + tonal garde la surface secondary', async ({ page }) => {
        const c = COMPONENTS[0]
        const frame = await open(page, c)
        const r = await c.surface(frame, 'tonal-secondary').evaluate((n) => {
            const p = n.ownerDocument.createElement('div')
            p.style.backgroundColor = 'var(--origam-color__action--secondary---bg)'
            n.ownerDocument.body.appendChild(p)
            const expected = getComputedStyle(p).backgroundColor
            p.remove()
            return { actual: getComputedStyle(n).backgroundColor, expected }
        })
        expect(r.actual).toBe(r.expected)
    })
})

/**
 * Points 2, 3 et 5 de #1744 — mesures sur les instances SANS `tonal`.
 */
const resolveIn = (el: ReturnType<FrameLocator['locator']>, value: string, prop: 'backgroundColor' | 'color' = 'backgroundColor') =>
    el.evaluate((node, [v, p]) => {
        const probe = node.ownerDocument.createElement('div')
        probe.style[p as 'color'] = v
        node.ownerDocument.body.appendChild(probe)
        const out = getComputedStyle(probe)[p as 'color']
        probe.remove()
        return out
    }, [value, prop])

test.describe('#1744 points 2, 3, 5', () => {
    test.setTimeout(90000)

    test('(2) Alert : la classe de statut relaie `--origam-alert--{statut}---border`', async ({ page }) => {
        const c = COMPONENTS[0]
        const frame = await open(page, c)
        const alert = c.surface(frame, 'plain-success')
        const actual = await alert.evaluate((n) => {
            const p = n.ownerDocument.createElement('div')
            p.style.borderTop = '3px solid var(--origam-alert---border-color)'
            n.appendChild(p)
            const out = getComputedStyle(p).borderTopColor
            p.remove()
            return out
        })
        expect(actual).toBe(await resolveIn(alert, 'var(--origam-color__feedback--success---border)', 'color'))
    })

    test('(3) Badge : un jeton `--origam-badge--success---background-color` redeclare peint', async ({ page }) => {
        const c = COMPONENTS[2]
        const frame = await open(page, c)
        const pill = c.surface(frame, 'plain-success')
        await pill.evaluate((n) => {
            const s = n.ownerDocument.createElement('style')
            s.textContent = ':root:root { --origam-badge--success---background-color: rgb(1, 2, 3) }'
            n.ownerDocument.head.appendChild(s)
        })
        await expect(pill).toHaveCSS('background-color', 'rgb(1, 2, 3)')
    })

    test('(3) Snackbar : un jeton `--origam-snackbar--success---bg` redeclare peint', async ({ page }) => {
        const c = COMPONENTS[1]
        const frame = await open(page, c)
        const wrapper = c.surface(frame, 'plain-success')
        await wrapper.evaluate((n) => {
            const s = n.ownerDocument.createElement('style')
            s.textContent = ':root:root { --origam-snackbar--success---bg: rgb(1, 2, 3) }'
            n.ownerDocument.head.appendChild(s)
        })
        await expect(wrapper).toHaveCSS('background-color', 'rgb(1, 2, 3)')
    })

    test("(5) Chip : la bordure suit l'intention de `color`, plus de violet fixe", async ({ page }) => {
        const c = COMPONENTS[4]
        const frame = await open(page, c)
        const chip = c.surface(frame, 'plain-success')
        const border = await chip.evaluate((n) => getComputedStyle(n).borderTopColor)
        expect(border).toBe(await resolveIn(chip, 'var(--origam-color__feedback--success---fgSubtle)', 'color'))
    })
})
