import { expect, test } from '@playwright/test'
import { openFixture } from './_support/fixture'

/**
 * SPEC — OrigamBottomNav, préfixe de tokens et alias de dépréciation (#384)
 *
 * ## Le défaut
 *
 * Le composant s'appelle `origam-bottom-nav`, mais ses 35 variables étaient
 * déclarées et lues sous `--origam-bottom-bar---*`. La grammaire du DS est
 * `--origam-{composant}---{propriété}` : un auteur de thème qui la suivait
 * et écrivait `--origam-bottom-nav---background` n'obtenait **rien**, sans
 * erreur ni avertissement.
 *
 * ## La réparation, puis le retrait de l'alias (#598)
 *
 * Les tokens portent le bon préfixe. L'ancien `--origam-bottom-bar---*` a été
 * accepté une version en tête de chaque `var()` de lecture
 * (`var(--origam-bottom-bar---x, var(--origam-bottom-nav---x))`). #598 retire
 * cet alias : plus aucun thème ni consommateur du dépôt ne le pose (vérifié
 * par grep, 8 thèmes marketing compris), et il maintenait 31 entrées dans la
 * baseline de `token-var-channels`. Un `--origam-bottom-bar---*` posé par un
 * consommateur externe n'a donc plus d'effet.
 *
 * ## Ce qui est mesuré
 *
 * 1. Le nouveau préfixe peint réellement (c'était le défaut).
 * 2. L'ancien préfixe n'a plus d'effet : valeur absolue = celle d'avant.
 *
 * ⛔ Playwright et non Vitest : jsdom ne résout jamais un `var()`, et toute
 * cette mécanique EST une chaîne de `var()`.
 */


test.describe('OrigamBottomNav — préfixe de tokens (#384)', () => {
    test.beforeEach(async ({ page }) => {
        await openFixture(page, 'BottomNavDesign')
        await page.locator('.origam-bottom-nav').first().waitFor({ state: 'visible' })
    })

    test('le préfixe --origam-bottom-nav peint, et --origam-bottom-bar est sans effet', async ({ page }) => {
        const nav = page.locator('.origam-bottom-nav').first()

        // ⛔ On mesure un CLONE, pas la barre de la story. La variante
        // « Design » passe une `color`/`bgColor`, et `useStateEffect` la
        // sort en `background-color` dans la règle `#id{…}` de `useStyle` —
        // une règle d'ID, qui bat la règle scopée portant le `var()`. Sur
        // l'élément d'origine on mesurerait donc toujours la couleur du
        // prop (`rgb(124, 58, 237)`), jamais le canal de token. Le clone
        // porte le même `data-v-*` (donc le même CSS scopé) mais pas le même
        // id, ce qui laisse le `var()` seul en piste.
        //
        // Construction, mutation et mesure dans UN SEUL evaluate, et on
        // laisse la transition finir : la barre transitionne `color`, donc
        // une lecture synchrone rendrait la valeur de départ (même piège que
        // main-surface-tokens.spec.ts).
        const measured = await nav.evaluate(async (el) => {
            const host = document.createElement('div')
            document.body.appendChild(host)

            const clone = el.cloneNode(true) as HTMLElement
            clone.removeAttribute('id')
            clone.removeAttribute('style')
            // #2017 — the default rule is now `.origam-bottom-nav` (0,1,0) and ties with the
            // prop's `.origam--bg-*` utility; drop the utilities so the token channel stays alone.
            clone.classList.remove(...[...clone.classList].filter(c => c.startsWith('origam--')))
            host.appendChild(clone)

            const settle = async () => {
                const ms = (parseFloat(getComputedStyle(clone).transitionDuration) || 0) * 1000 + 250
                await new Promise((resolve) => setTimeout(resolve, ms))
            }

            await settle()
            const before = getComputedStyle(clone).backgroundColor

            // 1. le nouveau préfixe, celui qui ne faisait rien avant
            clone.style.setProperty('--origam-bottom-nav---background', 'rgb(5, 55, 105)')
            await settle()
            const viaNewPrefix = getComputedStyle(clone).backgroundColor

            // 2. l'ancien préfixe, sur un état PROPRE : il ne doit plus rien
            //    peindre.
            clone.style.removeProperty('--origam-bottom-nav---background')
            clone.style.setProperty('--origam-bottom-bar---background', 'rgb(9, 99, 199)')
            await settle()
            const viaLegacyPrefix = getComputedStyle(clone).backgroundColor

            host.remove()

            return { before, viaNewPrefix, viaLegacyPrefix }
        })

        expect(measured.viaNewPrefix, JSON.stringify(measured)).toBe('rgb(5, 55, 105)')
        expect(measured.viaNewPrefix).not.toBe(measured.before)
        expect(measured.viaLegacyPrefix, JSON.stringify(measured)).toBe(measured.before)
        expect(measured.viaLegacyPrefix).not.toBe('rgb(9, 99, 199)')
    })
})
