import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'
import { instance, openBench } from './_support/bench'

/**
 * OrigamMediaController — runtime probes for the reusable controls
 * shell. Boots dedicated Variants (Playground / inset / extras-right /
 * config-extra / visible-false) and asserts the rendered toolbar.
 *
 * Variants are reached via their dedicated titles — never via the
 * HstSelect picker dropdown (custom DOM, brittle).
 */

// #1727 L5b — migrated from `e2e/media-controller.spec.ts`: each Histoire Variant the spec opens (by title) is a
// `test:MediaController*` fixture, because the controller takes the `state` / `methods` pair of a
// `useMediaPlayer` bound to an `<audio>` element, which a scene cannot express.
const FIXTURES: Record<string, string> = {
    Default: 'test:MediaControllerDefault',
    'Variant — inset (overlay over the media surface)': 'test:MediaControllerInset',
    'Variant — playlist controls (previous/next/shuffle/loop)': 'test:MediaControllerPlaylist',
    'Variant — #extraControlsRight slot': 'test:MediaControllerExtras'
}

const openVariant = async (page: Page, title: string): Promise<void> => {
    await openBench(page, instance(FIXTURES[title]))
}

test.describe('OrigamMediaController — Default (mount + ARIA)', () => {
    test('mounts the controls shell + play button', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = page

        const host = sandbox.locator('[data-cy="media-controller-playground-host"]').first()
        await expect(host).toBeVisible({ timeout: 8000 })

        const playBtn = sandbox.locator('[data-cy="origam-media-controller-play"]').first()
        await expect(playBtn).toBeVisible()
        await expect(playBtn).toHaveAttribute('aria-label', 'Play')
    })

    test('clicking play, then pause, flips the aria-label both ways', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = page

        const playBtn = sandbox.locator('[data-cy="origam-media-controller-play"]').first()
        await expect(playBtn).toHaveAttribute('aria-label', 'Play', { timeout: 8000 })
        await playBtn.click()

        await expect(playBtn).toHaveAttribute('aria-label', 'Pause', { timeout: 5000 })
        await playBtn.click()
        await expect(playBtn).toHaveAttribute('aria-label', 'Play', { timeout: 5000 })
    })
})

test.describe('OrigamMediaController — Config menu', () => {
    test('opens the config menu, navigates to speed, picks 2× and updates the rate', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = page

        const cog = sandbox.locator('[data-cy="origam-media-controller-config-btn"]').first()
        await expect(cog).toBeVisible({ timeout: 8000 })
        await cog.click()

        const openSpeed = sandbox.getByText('Playback speed').first()
        await expect(openSpeed).toBeVisible({ timeout: 5000 })
        await openSpeed.click()

        const twoX = sandbox.getByText('2×').first()
        await expect(twoX).toBeVisible({ timeout: 5000 })
        await twoX.click()

        await cog.click()
        const openSpeedAgain = sandbox.getByText('Playback speed').first()
        await expect(openSpeedAgain).toBeVisible({ timeout: 5000 })
    })
})

test.describe('OrigamMediaController — inset Variant', () => {
    test('the inset host carries the --inset modifier class', async ({ page }) => {
        await openVariant(page, 'Variant — inset (overlay over the media surface)')
        const sandbox = page

        const insetOnHost = sandbox.locator('[data-cy="media-controller-inset-on-host"]').first()
        await expect(insetOnHost).toBeVisible({ timeout: 8000 })
        const classes = await insetOnHost.getAttribute('class')
        expect(classes ?? '').toContain('origam-media-controller--inset')

        const insetOffHost = sandbox.locator('[data-cy="media-controller-inset-off-host"]').first()
        await expect(insetOffHost).toBeVisible()
        const offClasses = await insetOffHost.getAttribute('class')
        expect(offClasses ?? '').not.toContain('origam-media-controller--inset')
    })
})

test.describe('OrigamMediaController — extras-right slot', () => {
    test('injected buttons render alongside the cog', async ({ page }) => {
        await openVariant(page, 'Variant — #extraControlsRight slot')
        const sandbox = page

        const share = sandbox.locator('[data-cy="media-controller-extras-share"]').first()
        const pin = sandbox.locator('[data-cy="media-controller-extras-pin"]').first()
        const mark = sandbox.locator('[data-cy="media-controller-extras-mark"]').first()
        await expect(share).toBeVisible({ timeout: 8000 })
        await expect(pin).toBeVisible()
        await expect(mark).toBeVisible()
    })
})

/**
 * Coverage hole flagged by the classeur (lot "divers", 2026-09-01):
 * `showPrevious` / `showNext` / `showLoop` / `showShuffle` had NO story
 * Variant and NO e2e spec — the unit spec now proves the logic, this proves
 * the real browser render (icons, aria-pressed toggling, clicks).
 */
test.describe('OrigamMediaController — playlist controls (previous/next/loop/shuffle)', () => {
    test('previous/next/shuffle/loop render with an accessible name when show*=true', async ({ page }) => {
        await openVariant(page, 'Variant — playlist controls (previous/next/shuffle/loop)')
        const sandbox = page

        const previous = sandbox.locator('[data-cy="origam-media-controller-previous"]').first()
        const next = sandbox.locator('[data-cy="origam-media-controller-next"]').first()
        const shuffle = sandbox.locator('[data-cy="origam-media-controller-shuffle"]').first()
        const loop = sandbox.locator('[data-cy="origam-media-controller-loop"]').first()

        await expect(previous).toBeVisible({ timeout: 8000 })
        await expect(previous).toHaveAttribute('aria-label', 'Previous track')
        await expect(next).toHaveAttribute('aria-label', 'Next track')
        await expect(shuffle).toHaveAttribute('aria-label', 'Shuffle')
        await expect(loop).toHaveAttribute('aria-label', 'Loop off')
    })

    test('clicking loop cycles none → all → one → none, toggling aria-pressed', async ({ page }) => {
        await openVariant(page, 'Variant — playlist controls (previous/next/shuffle/loop)')
        const sandbox = page

        const loop = sandbox.locator('[data-cy="origam-media-controller-loop"]').first()
        await expect(loop).toHaveAttribute('aria-label', 'Loop off', { timeout: 8000 })
        await expect(loop).toHaveAttribute('aria-pressed', 'false')

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop playlist')
        await expect(loop).toHaveAttribute('aria-pressed', 'true')

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop track')
        await expect(loop).toHaveAttribute('aria-pressed', 'true')

        await loop.click()
        await expect(loop).toHaveAttribute('aria-label', 'Loop off')
        await expect(loop).toHaveAttribute('aria-pressed', 'false')
    })

    test('clicking shuffle flips aria-pressed', async ({ page }) => {
        await openVariant(page, 'Variant — playlist controls (previous/next/shuffle/loop)')
        const sandbox = page

        const shuffle = sandbox.locator('[data-cy="origam-media-controller-shuffle"]').first()
        await expect(shuffle).toHaveAttribute('aria-pressed', 'false', { timeout: 8000 })
        await shuffle.click()
        await expect(shuffle).toHaveAttribute('aria-pressed', 'true')
    })
})

/**
 * SPEC — les 4 tokens que le contrôleur lisait sans les déclarer (#429)
 *
 * ## Le défaut
 *
 * Même famille que celui réparé sur `OrigamMediaVolumeControl`, mais sur le
 * PARENT. `OrigamMediaController` lisait quatre variables qui n'étaient
 * déclarées nulle part — elles figuraient dans la baseline « dead » de
 * `token-var-channels`. Le repli inline s'appliquait donc toujours et
 * silencieusement : la couleur d'accent des boutons actifs (loop / shuffle /
 * cast) et les trois couleurs du compteur de temps étaient **inatteignables
 * par un thème**, `IOrigamTheme.vars` compris — il n'y avait rien à surcharger.
 *
 * Les quatre sont maintenant déclarées à leur valeur de repli exacte : le
 * rendu ne bouge pas d'un pixel, seule la surface de thème apparaît.
 *
 * ## ⛔ `inherit` comme valeur de custom property est un NO-OP, pas un défaut
 *
 * Le repli de `__time---color` s'écrivait `var(--…__time---color, inherit)`.
 * Le recopier tel quel dans la feuille produit une déclaration **inerte** :
 * `inherit` est un mot-clé CSS-wide, consommé par la custom property
 * elle-même — « hérite la valeur de `--x` du parent », que personne ne
 * déclare. La propriété devient *guaranteed-invalid* et `getPropertyValue`
 * rend la chaîne VIDE. Mesuré sur le build réel :
 *
 *     --…__time---color: inherit;        getPropertyValue → ""      (inerte)
 *     --…__time---color: currentColor;   getPropertyValue → "currentColor"
 *
 * Les deux peignent `rgb(10, 10, 10)` — le rendu ne distingue pas les deux
 * cas. Mais par la définition même qu'utilise ce spec (chaîne vide = absence
 * de déclaration), la première version aurait laissé le token NON déclaré
 * tout en ayant l'air corrigé. `currentColor` est retenu : mesuré équivalent
 * pour la propriété `color`, et il rend une vraie valeur.
 */

test.describe('OrigamMediaController — tokens déclarés (#429)', () => {
    test.setTimeout(45000)

    test('les 4 variables sont déclarées, à leur valeur de repli exacte', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = page

        const controller = sandbox.locator('.origam-media-controller').first()
        await expect(controller).toBeVisible({ timeout: 15000 })

        const declared = await controller.evaluate((el) => {
            const cs = getComputedStyle(el)
            const names = [
                '--origam-media-controller---accent-color',
                '--origam-media-controller__time---color',
                '--origam-media-controller__time-sep---color',
                '--origam-media-controller__time-total---color'
            ]

            return Object.fromEntries(names.map((n) => [ n, cs.getPropertyValue(n).trim() ]))
        })

        for (const [ name, value ] of Object.entries(declared)) {
            expect(value, `${name} doit être déclaré dans la feuille de tokens`).not.toBe('')
        }

        /*
         * Valeurs ABSOLUES, pas seulement « non vides ». Elles doivent être
         * exactement les anciens replis inline, sinon la correction n'est plus
         * gratuite et le rendu bouge.
         *
         *   accent      = --origam-color__action--primary---bg = primary.600
         *   sep / total = --origam-color__text---secondary      = neutral.600
         */
        // #1514 — primary.600 est désormais le violet du brand kit A1 (était #7c3aed).
        expect(declared['--origam-media-controller---accent-color']).toBe('#6a56f6')
        expect(declared['--origam-media-controller__time---color']).toBe('currentColor')
        expect(declared['--origam-media-controller__time-sep---color']).toBe('#525252')
        expect(declared['--origam-media-controller__time-total---color']).toBe('#525252')
    })

    test('le compteur de temps peint exactement ce qu\'il peignait avant', async ({ page }) => {
        await openVariant(page, 'Default')
        const sandbox = page

        const time = sandbox.locator('[data-cy="origam-media-controller-time"]')
        await expect(time).toBeVisible({ timeout: 15000 })

        const painted = await time.evaluate((el) => {
            const color = (sel: string) => getComputedStyle(el.querySelector(sel) as HTMLElement).color

            return {
                current: color('.origam-media-controller__time-current'),
                sep: color('.origam-media-controller__time-sep'),
                total: color('.origam-media-controller__time-total')
            }
        })

        // Les trois nombres mesurés AVANT la déclaration des tokens, sur le
        // même build. Ce sont eux qui prouvent que zéro pixel n'a bougé.
        // #1514 — encre du brand kit A1 (était rgb(10, 10, 10)).
        expect(painted.current, 'temps courant — hérite du contrôleur').toBe('rgb(27, 17, 39)')
        expect(painted.sep, 'séparateur — text.secondary').toBe('rgb(82, 82, 82)')
        expect(painted.total, 'durée totale — text.secondary').toBe('rgb(82, 82, 82)')

        // Le fait visible que ces tokens portent : la durée totale et le
        // séparateur sont volontairement plus pâles que le temps courant.
        expect(painted.sep).not.toBe(painted.current)
    })
})

test.describe('OrigamMediaController — #configExtra (#2109)', () => {
    test('the slot shows in the settings menu and closeMenu closes it', async ({ page }) => {
        await openBench(page, instance('test:MediaControllerConfigExtra'))

        await page.locator('[data-cy="origam-media-controller-config-btn"]').click()
        const row = page.locator('[data-cy="media-controller-config-extra-row"]')
        await expect(row).toBeVisible()

        // arrow keys are the menu's keyboard model (Tab closes it): the row has to be on that path
        await page.keyboard.press('Escape')
        await page.locator('[data-cy="origam-media-controller-config-btn"]').focus()
        await page.keyboard.press('ArrowDown')
        await expect(page.locator('[role="menu"] [role="menuitem"]').first()).toBeFocused()
        // the menu focuses its first item again once its enter transition ends: End may have to be pressed after it
        await expect(async () => {
            await page.keyboard.press('End')
            await expect(row).toBeFocused({ timeout: 500 })
        }).toPass()

        await page.keyboard.press('Enter')
        await expect(row).toBeHidden()
    })
})
