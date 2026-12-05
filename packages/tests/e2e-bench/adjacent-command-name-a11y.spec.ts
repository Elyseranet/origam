import { readdirSync, readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'
import type { IPlaygroundInstance } from '../../playground/src/interfaces/Scene/playground-instance.interface'

/**
 * `aria-command-name` / `button-name` sweep on the ADJACENT zones — #747 / #653 / #660
 *
 * Migrated from `e2e/adjacent-command-name-a11y.spec.ts` (Histoire, #1727 L7a) and
 * REBUILT on the playground catalogue (215 components, `catalog/<Name>.json`).
 *
 * ## What changed
 *
 * The Histoire sweep walked a hand-kept list of 17 `Events - click:*` Variants by
 * POSITIONAL index (`variants: [16, 17]`), read from the built `histoire.json`.
 * A component that gained a `click:prepend` emit was swept by nobody until someone
 * remembered to add it; a Variant that moved shifted the index silently. This sweep
 * DERIVES its targets: every catalogued component whose metadata declares a
 * `click:prepend|append|prependInner|appendInner` emit is mounted with each of its
 * zones filled (icon + accessible label) and scanned. 19 components qualify today
 * (17 before; `OrigamPasswordField`, `OrigamSelect`, `OrigamTextareaField`,
 * `OrigamFileField` declare the emit now, `DatePickerField` / `DataTableHeadersCellMobile`
 * are not catalogued).
 *
 * ## What this measures, and why it did not already exist
 *
 * `a11y/components.spec.ts` scans the **Default Variant** of each component and only
 * fails on `critical`. Neither condition catches this family:
 *
 * - the defect needs a `@click:prepend` / `@click:append` listener actually attached,
 *   which a Default Variant does not do — the `role="button"` is never emitted there;
 * - `aria-command-name` is `serious`, not `critical`.
 *
 * On the bench the emit log attaches a listener to EVERY declared emit, which is exactly
 * the DOM shape a consumer gets the moment they use the public `click:*` event API —
 * so the scene needs no handler of its own (do NOT open it quiet).
 *
 * ## Positive control (mandatory)
 *
 * An axe run that scans nothing and a conformant component are indistinguishable from
 * their (empty) violation list. `positive control` injects a KNOWN-BAD node through the
 * same `runAxe()` and asserts `aria-command-name` fires on it. Each component test also
 * demands that the tree it scanned really holds a command role (`[role=button]` /
 * `<button>`) — a sweep over an inert tree is refused, not passed.
 */
const HERE = dirname(fileURLToPath(import.meta.url))
const CATALOG_DIR = join(HERE, '..', '..', 'playground', 'src', 'assets', 'catalog')

const ZONES = ['prepend', 'append', 'prependInner', 'appendInner'] as const

interface ICatalogEntry {
    name: string
    props: { name: string }[]
    events: { name: string }[]
}

interface ITarget {
    name: string
    zones: string[]
    props: Record<string, string>
}

/** Content props a component needs to render a zone at all (set only when the component declares them). */
const CONTENT_PROPS: Record<string, string> = { title: 'Title', text: 'Text', label: 'Label', content: 'Content' }

function discoverTargets (): ITarget[] {
    const targets: ITarget[] = []

    for (const file of readdirSync(CATALOG_DIR).filter((f) => f.endsWith('.json')).sort()) {
        const entry = JSON.parse(readFileSync(join(CATALOG_DIR, file), 'utf8')) as ICatalogEntry
        const events = new Set(entry.events.map((e) => e.name))
        const props = new Set(entry.props.map((p) => p.name))
        const zones = ZONES.filter((z) => events.has(`click:${z}`))

        if (zones.length === 0) continue

        const filled: Record<string, string> = {}

        for (const z of zones) {
            if (props.has(`${z}Icon`)) filled[`${z}Icon`] = 'mdi:mdi-heart'
            if (props.has(`${z}AriaLabel`)) filled[`${z}AriaLabel`] = `${z} action`
        }

        for (const [prop, value] of Object.entries(CONTENT_PROPS)) if (props.has(prop)) filled[prop] = value

        targets.push({ name: entry.name, zones: [...zones], props: filled })
    }

    return targets
}

const TARGETS = discoverTargets()

/**
 * Components that need a parent to render (a provider they inject from). The catalogue says
 * `requiresParent: false` for them — measured: `OrigamExpansionPanelHeader` alone raises
 * `render_failed` — so the wrapper is declared here, as the Histoire Variant wrote it.
 */
const wrapInParent = (target: ITarget): IPlaygroundInstance => {
    const subject = instance(target.name, target.props)

    if (target.name === 'OrigamExpansionPanelHeader') {
        return instance('OrigamExpansionPanels', {}, {
            children: { default: [instance('OrigamExpansionPanel', { content: 'Body' }, { children: { header: [subject] } })] }
        })
    }

    return subject
}

/**
 * ⛔ Measured defect, NOT waived: `OrigamCard` declares `prependAriaLabel` / `appendAriaLabel` (IAdjacentProps)
 * but does not forward them to its `<origam-card-header>` (`OrigamCard.vue`, the header call carries icon, avatar, title,
 * subtitle, density — no label). The zone is therefore nameless, `useAdjacent` withholds `role="button"` ("the role AND
 * the name together, or neither", #747), and the Card never exposes a command: the Histoire sweep passed on it VACUOUSLY.
 * `test.fail` makes the day it is fixed loud (unexpected pass) instead of silent.
 */
const NAMELESS_ZONE_DEFECT = new Set<string>(['OrigamCard'])

/** Rules owned by the host page, not by any component under test. */
const IGNORED_RULES = new Set<string>([
    'frame-title',
    'region',
    'page-has-heading-one',
    'landmark-one-main',
    'document-title',
    'html-has-lang',
    'html-lang-valid',
    'aria-tooltip-name'
])

/** The rules this family produces. Everything else is out of scope here. */
const NAME_RULES = new Set<string>(['aria-command-name', 'button-name', 'link-name'])

interface IViolation {
    id: string
    impact: string
    nodes: number
}

async function runAxe (page: Page): Promise<IViolation[]> {
    const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze()

    return results.violations
        .filter((v) => !IGNORED_RULES.has(v.id))
        .map((v) => ({
            id: v.id,
            impact: String(v.impact),
            // Count only nodes that belong to component DOM.
            nodes: v.nodes.filter((n) => n.target.some((t) => String(t).includes('origam-'))).length
        }))
        .filter((v) => v.nodes > 0)
}

test.describe('adjacent zones — accessible name (#747 / #653 / #660)', () => {
    test.describe.configure({ timeout: 90_000 })

    test('inventaire — le balayage dérive ses cibles du catalogue (≥ 17, la liste que Histoire tenait à la main)', () => {
        console.log(`[adjacent] ${TARGETS.length} composants : ${TARGETS.map((t) => t.name).join(', ')}`)
        // The 17 components of the Histoire list that are catalogued must all be found.
        const HISTOIRE = ['Badge', 'BreadcrumbItem', 'Card', 'CardHeader', 'Chip', 'ConfirmWrapper', 'DataText', 'DataTitle', 'ExpansionPanelHeader', 'Field', 'Input', 'ListItem', 'NumberField', 'OtpInputField', 'TextField']
        const missing = HISTOIRE.filter((n) => !TARGETS.some((t) => t.name === `Origam${n}`))

        expect(missing, `composant(s) du balayage Histoire qui ne déclarent plus de click:* : ${missing.join(', ')}`).toEqual([])
        expect(TARGETS.length).toBeGreaterThanOrEqual(17)
    })

    test('positive control — axe reports aria-command-name on a known-bad node', async ({ page }) => {
        await openBench(page, instance('OrigamBtn', { text: 'Sample' }))

        await page.locator('body').evaluate((body) => {
            const probe = document.createElement('div')
            probe.setAttribute('role', 'button')
            probe.setAttribute('tabindex', '0')
            // axe only keeps nodes that target `origam-` DOM, like the real scans
            probe.className = 'origam-a11y-positive-control'
            body.appendChild(probe)
        })

        const violations = await runAxe(page)
        const hit = violations.find((v) => v.id === 'aria-command-name')

        console.log('[positive-control]', JSON.stringify(violations))

        expect(hit, 'axe must report aria-command-name on the injected probe — otherwise this harness is blind and every other assertion in this file is meaningless').toBeTruthy()
        expect(hit!.impact).toBe('serious')
    })

    for (const target of TARGETS) {
        const runner = NAMELESS_ZONE_DEFECT.has(target.name) ? test.fail : test

        runner(`${target.name} — no unnamed ARIA command in the adjacent zones (${target.zones.join(', ')})`, async ({ page }) => {
            await openBench(page, wrapInParent(target))
            await expect(page.locator('[data-playground-instance]'), `${target.name}: nothing rendered — no a11y verdict on an empty page (#573)`).not.toHaveCount(0)
            // entry transitions and the async mount: axe on a half-mounted tree is a documented false negative
            await page.waitForTimeout(1_500)

            // the scan must have something to judge: at least one command in the component
            const commands = await page.locator('[data-playground-instance] :is([role="button"], button), [data-playground-instance][role="button"]').count()
            expect(commands, `${target.name}: no command role rendered for zones ${target.zones.join(', ')} — the sweep would pass on an inert tree`).toBeGreaterThan(0)

            const found = (await runAxe(page)).filter((v) => NAME_RULES.has(v.id))

            console.log(`[axe] ${target.name}: ${JSON.stringify(found)}`)

            expect(found, `${target.name}: ${found.length} accessible-name violation(s) in zones ${target.zones.join(', ')}`).toEqual([])
        })
    }

    /*
     * ⛔ Counter-test — without this, the suite above is satisfiable by a DS that simply
     * stopped emitting `role="button"` altogether, which would trade a `serious` 4.1.2
     * failure for a silently unusable feature.
     *
     * A LABELLED zone must come back as a real, reachable, NAMED control. Measured in the
     * browser, not in jsdom.
     */
    test('counter-test — a LABELLED zone is a real named button in the browser', async ({ page }) => {
        await openBench(page, instance('OrigamCardHeader', { title: 'Title', prependIcon: 'mdi:mdi-heart', prependAriaLabel: 'Open details' }))

        const zone = page.locator('.origam-card-header__prepend')

        await expect(zone).toHaveAttribute('role', 'button')
        await expect(zone).toHaveAttribute('tabindex', '0')
        await expect(zone).toHaveAttribute('aria-label', 'Open details')
    })
})
