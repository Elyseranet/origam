import { expect, test, type Page } from '@playwright/test'
import { instance, openBench, setProps } from './_support/bench'

/**
 * OrigamNumberFormat — runtime probes for the Intl-backed formatter,
 * the scoped default slot, the ARIA-label expansion in compact mode
 * and the prop matrix (format / locale / currency / unit / sign).
 *
 * Migrated from Histoire to the bench (#1727): the `Hst*` controls are `setProps` on the mounted instance.
 *
 * REALIGNED (2026-08) — the story migrated to the canonical
 * Design/Functional/Slots structure. The pre-migration story rendered
 * several fixture instances SIDE BY SIDE per Variant (one per format /
 * locale / unit / sign value, each with its own `data-cy` host); the
 * migrated story collapsed all of that into a single instance on the
 * "Functional" Variant, driven entirely by HstSelect/HstNumber/
 * HstCheckbox controls. Tests below drive that single instance
 * SEQUENTIALLY instead of reading N parallel hosts.
 *
 * Variants are reached via their dedicated titles — never via the
 * HstSelect picker dropdown (custom DOM, brittle). Control-driving
 * goes exclusively through `histoire-controls.ts`.
 *
 * ⚠ Control-selection ordering trap (documented, not a helper bug):
 * `selectHstOption`'s field lookup matches by `hasText` (case-insensitive
 * substring) against the row's rendered text, which includes the row's
 * OWN currently-selected value. If Format is switched to `'currency'` or
 * `'unit'` BEFORE the Currency/Unit field is touched, the Format row's
 * text becomes "Format currency" / "Format unit", which itself matches
 * a `hasText: 'Currency'` / `hasText: 'Unit'` lookup and gets picked by
 * `.first()` instead of the intended field — the dropdown that opens
 * (and stays open) is the wrong one, and the option-text wait times out.
 * Fix applied throughout below: select Currency / Unit values BEFORE
 * switching Format to `'currency'` / `'unit'`.
 *
 * Note on whitespace: Intl.NumberFormat may emit U+00A0 (NBSP) or
 * U+202F (NNBSP) between the integer / currency segments depending on
 * the host engine. We normalise both to a regular ASCII space before
 * asserting on the exact glyph layout.
 */

const ID = 'OrigamNumberFormat'
const FUNCTIONAL = {
    value: 1234567.89, format: 'decimal', locale: 'fr-FR', currency: 'EUR', currencyDisplay: 'symbol',
    unit: 'kilometer-per-hour', unitDisplay: 'short', compactDisplay: 'short', useGrouping: true, signDisplay: 'auto', tag: 'span'
}
// Scenes = the Histoire Variants; `Slots - Default` needs the scoped `parts` slot (`test:NumberFormatPartsSlot`).
const SCENES = {
    Functional: instance(ID, FUNCTIONAL),
    Default: instance(ID, { value: 1234567.89, format: 'currency', locale: 'fr-FR', currency: 'EUR', unit: 'kilometer-per-hour', useGrouping: true, signDisplay: 'auto' }),
    'Slots - Default': instance('test:NumberFormatPartsSlot', { value: 1234567.89, format: 'currency', currency: 'EUR', locale: 'fr-FR' })
}

/** What a control did, then one frame so the mounted instance has re-rendered before the read. */
const ctl = async (page: Page, patch: Record<string, unknown>) => {
    await setProps(page, ID, patch)
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => resolve(null))))
}

/**
 * Normalise any whitespace (NBSP / NNBSP / regular) to a single ASCII
 * space — Intl glyph choices vary across engines.
 */
const normaliseWs = (text: string | null | undefined): string =>
    (text ?? '').replace(/\s+/g, ' ').trim()

const host = (sandbox: Page) =>
    sandbox.locator('.origam-number-format').first()

test.describe('OrigamNumberFormat — Default (smoke)', () => {
    test('mounts and renders the formatted number', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Default'])

        const el = host(sandbox)
        await expect(el).toBeVisible({ timeout: 8000 })
        const text = normaliseWs(await el.textContent())
        // Default Variant init-state: currency=EUR, locale=fr-FR, format=currency, value=1234567.89
        expect(text).toContain('€')
        expect(text).toContain('1')
        expect(text).toContain('234')
        expect(text).toContain('567')
    })

    test('root carries the format modifier class', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Default'])
        await expect(host(sandbox)).toHaveClass(/origam-number-format--currency/)
    })
})

test.describe('OrigamNumberFormat — Prop format (sequential)', () => {
    test('decimal renders locale-default grouping', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        // Functional init-state format is already 'decimal'.
        await ctl(page, { locale: 'en-US' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toBe('1,234,567.89')
    })

    test('currency renders the $ glyph in en-US', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { currency: 'USD' })
        await ctl(page, { format: 'currency' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/^\$/)
        expect(text).toContain('1,234,567')
    })

    test('compact (format) collapses 1234567.89 to a short K/M suffix', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { format: 'compact' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/[KMB]$/)
    })

    test('scientific surfaces an exponent (E5 / E+5)', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { format: 'scientific' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/E/i)
    })

    test('different formats produce different rendered strings', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        const el = host(sandbox)

        await ctl(page, { format: 'decimal' })
        const dec = normaliseWs(await el.textContent())

        await ctl(page, { format: 'currency' })
        const cur = normaliseWs(await el.textContent())

        await ctl(page, { format: 'percent' })
        const pct = normaliseWs(await el.textContent())

        await ctl(page, { format: 'compact' })
        const cmp = normaliseWs(await el.textContent())

        // None of these should be equal — if any are, our format prop is silently ignored.
        const set = new Set([dec, cur, pct, cmp])
        expect(set.size).toBe(4)
    })
})

test.describe('OrigamNumberFormat — Prop locale (sequential)', () => {
    test('fr-FR places the euro symbol after the number', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { format: 'currency' })
        // Functional init-state locale is already 'fr-FR' and currency 'EUR'.
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/€$/)
    })

    test('en-US places the euro symbol before the number', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { format: 'currency' })
        await ctl(page, { locale: 'en-US' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/^€/)
    })

    test('locales render distinct strings for the same input', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        const el = host(sandbox)
        await ctl(page, { format: 'currency' })
        const fr = normaliseWs(await el.textContent())

        await ctl(page, { locale: 'en-US' })
        const en = normaliseWs(await el.textContent())

        await ctl(page, { locale: 'de-DE' })
        const de = normaliseWs(await el.textContent())

        // The three locales must produce distinct outputs.
        expect(new Set([fr, en, de]).size).toBe(3)
    })
})

test.describe('OrigamNumberFormat — Prop unit (sequential)', () => {
    test('kilometer-per-hour renders the km/h glyph', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { value: 42 })
        // Functional init-state unit is already 'kilometer-per-hour'.
        await ctl(page, { format: 'unit' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toContain('42')
        expect(text.toLowerCase()).toContain('km')
    })

    test('celsius renders the degree symbol', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { unit: 'celsius' })
        await ctl(page, { format: 'unit' })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toContain('°')
    })
})

test.describe('OrigamNumberFormat — Prop notation compact', () => {
    test('1234 → 1.2K', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { notation: 'compact' })
        await ctl(page, { value: 1234 })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/K$/)
    })

    test('1234567 → 1.2M', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { notation: 'compact' })
        await ctl(page, { value: 1234567 })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/M$/)
    })

    test('1234567890 → 1.2B', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { notation: 'compact' })
        await ctl(page, { value: 1234567890 })
        const text = normaliseWs(await host(sandbox).textContent())
        expect(text).toMatch(/B$/)
    })

    test('compact mode emits an aria-label with the long form', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        await ctl(page, { locale: 'en-US' })
        await ctl(page, { notation: 'compact' })
        await ctl(page, { value: 1234567 })
        const aria = await host(sandbox).getAttribute('aria-label')
        expect(aria).not.toBeNull()
        // Long-form expansion should include "million" in en-US.
        expect(aria!.toLowerCase()).toContain('million')
    })
})

test.describe('OrigamNumberFormat — Prop signDisplay', () => {
    test('auto renders the minus sign on negatives only', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        const el = host(sandbox)
        // Functional init-state signDisplay is already 'auto'.
        const pos = normaliseWs(await el.textContent())
        expect(pos).not.toMatch(/^\+/)

        await ctl(page, { value: -1234567.89 })
        const neg = normaliseWs(await el.textContent())
        expect(neg).toMatch(/^-/)
    })

    test('always prefixes both signs', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])
        const el = host(sandbox)
        await ctl(page, { signDisplay: 'always' })
        const pos = normaliseWs(await el.textContent())
        expect(pos).toMatch(/^\+/)

        await ctl(page, { value: -1234567.89 })
        const neg = normaliseWs(await el.textContent())
        expect(neg).toMatch(/^-/)
    })

    /**
     * DS BUG — signDisplay="except-zero" is not a valid Intl value.
     *
     * `TNumberFormatSignDisplay` (packages/ds/src/types/NumberFormat/
     * number-format.type.ts, via NUMBER_FORMAT_SIGN_DISPLAY) exposes the
     * kebab-case `'except-zero'`, but ECMAScript `Intl.NumberFormat`
     * expects the camelCase `'exceptZero'`. The composable casts the value
     * straight through (number-format.composable.ts:161, with a comment
     * acknowledging the casing divergence), so construction throws.
     *
     * ⛔ WHY THIS TEST IS WRITTEN THE WAY IT IS (2026-08-17).
     * The previous version selected `except-zero` from the DEFAULT state
     * (`auto`) and asserted `expect(zero).not.toMatch(/^[+-]/)`. That
     * assertion PASSES WHETHER OR NOT THE BUG EXISTS: when the RangeError
     * is thrown the component keeps the previous (`auto`) formatter, which
     * renders "0" — no sign — so the test could never detect the bug. It
     * was a `test.fixme` guarding an assertion that was silently vacuous.
     *
     * Measured on develop @ e66dac68 (chromium, static Histoire):
     *   Sign Display = always,       Value = 5  ->  "+5"
     *   Sign Display = except-zero,  Value = 5  ->  "+5"
     *   Sign Display = except-zero,  Value = 0  ->  "+0"   <-- WRONG
     *   pageerror: "RangeError: Value except-zero out of range for
     *               Intl.NumberFormat options property signDisplay"
     *
     * So the test now switches to `always` FIRST. That pins the stale
     * formatter to one that DOES sign zero, making the two outcomes
     * distinguishable: correct behaviour renders "0", the live bug renders
     * "+0". Marked `test.fail` — green while the bug is there, RED the day
     * the type is fixed to 'exceptZero' (or the composable maps it).
     */
    test.fail('except-zero hides the sign on 0', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Functional'])

        // Pin the stale-formatter fallback to one that signs zero, so a
        // silently-rejected `except-zero` is observable.
        await ctl(page, { signDisplay: 'always' })
        await ctl(page, { value: 0 })
        expect(normaliseWs(await host(sandbox).textContent())).toMatch(/^\+/)

        await ctl(page, { signDisplay: 'except-zero' })
        // On the bench the RangeError unmounts the instance (Histoire kept the stale formatter): assert it is still
        // there, so the bug fails HERE, fast, instead of timing out on the read (a timeout is not an expected failure).
        await expect(host(sandbox)).toBeVisible({ timeout: 3000 })
        const zero = normaliseWs(await host(sandbox).textContent())
        expect(zero).not.toMatch(/^[+-]/)
    })
})

test.describe('OrigamNumberFormat — Slot default scoped', () => {
    test('default slot receives `parts` and highlights the currency segment', async ({ page }) => {
        const sandbox = await openBench(page, SCENES['Slots - Default'])

        const el = host(sandbox)
        await expect(el).toBeVisible({ timeout: 8000 })

        // The currency <span> is emitted by the scoped slot as
        // `.number-format-slot-part-currency` (no data-cy in the
        // migrated story).
        const currencySpan = el.locator('.number-format-slot-part-currency').first()
        await expect(currencySpan).toBeVisible()
        const currencyText = normaliseWs(await currencySpan.textContent())
        expect(currencyText).toContain('€')

        // …and it must render in the configured highlight color (orange).
        const color = await currencySpan.evaluate(node => getComputedStyle(node).color)
        // `getComputedStyle` returns rgb(255, 165, 0) for `orange`.
        expect(color.replace(/\s+/g, '')).toMatch(/rgb\(255,165,0\)/)

        // The host text contains both integer and currency segments.
        const hostText = normaliseWs(await el.textContent())
        expect(hostText).toContain('1')
        expect(hostText).toContain('234')
        expect(hostText).toContain('€')
    })
})
