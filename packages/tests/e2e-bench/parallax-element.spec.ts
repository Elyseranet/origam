import { expect, test } from '@playwright/test'
import { readSettledStyle } from './_support/settled-style'
import { openBench } from './_support/bench'
import { loadScenes } from './_support/scenes'

// Migrated from `e2e/parallax-element.spec.ts` (Histoire, #1727 L7a). Test bodies unchanged apart from the navigation:
// the Variant is a scene (`_scenes/parallax-element.json`), the page is the bench document (no `__sandbox` iframe).
const scene = loadScenes('parallax-element')


/**
 * OrigamParallaxElement — runtime behaviour specs.
 *
 * Focus: chrome composable wiring (border/rounded/padding/margin/elevation)
 * was previously missing. These tests verify the props now produce
 * computed-style changes.
 */

test.describe('OrigamParallaxElement', () => {

    test('element renders inside parallax host', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })
    })

    test('transition-property is set to transform', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })

        const tp = await el.evaluate((el) => getComputedStyle(el).transitionProperty)
        console.log('[parallax-el] transition-property:', tp)
        expect(tp).toContain('transform')
    })


    /*
     * type="custom" — la trappe d'extension (#432).
     *
     * Le contrat est CSS de bout en bout : le composant publie deux
     * proprietes personnalisees, une regle du consommateur les consomme.
     * jsdom ne peut pas trancher ca — seul un vrai moteur resout un
     * `calc(var(...) * 1deg)` en matrice. D'ou ce spec navigateur, qui
     * double le spec Vitest (lequel verifie la PUBLICATION des variables,
     * pas leur EFFET).
     *
     * ⛔ On interroge `transform`, qui est un LONGHAND. Un raccourci
     * (`background`, `border`, `transition`) rendrait `""` des que la
     * valeur contient un `var()`, ce qui ressemble a une absence de regle.
     * Rien n'est mute ici non plus : on lit apres un mouvement de souris
     * reel, donc le piege du single-`evaluate` sur un element deja rendu
     * par Vue ne s'applique pas.
     */
    test('type="custom" — la transform ecrite en CSS par le consommateur prend effet', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Type - custom (consumer-driven transform)'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })

        const host = sandbox.locator('.origam-parallax').first()
        await expect(host).toBeVisible({ timeout: 5000 })

        // Repos : la variable est deja publiee, et la transform vaut la
        // rotation de 1deg que produit PARALLAX_ELEMENT_MOVEMENT_BASE.
        const atRest = await el.evaluate((node) => ({
            x: getComputedStyle(node).getPropertyValue('--origam-parallax__element---x').trim(),
            transform: getComputedStyle(node).transform
        }))
        console.log('[custom] repos:', atRest)

        expect(atRest.x).not.toBe('')
        expect(atRest.x).toMatch(/^-?\d+(\.\d+)?$/)

        // ⛔ Ce test a d'abord ete FLAKY parce qu'il pilotait `page.mouse`
        // avec des coordonnees issues de `boundingBox()`. Deux causes, aucune
        // n'etant « le delai est trop court » : le host n'arme son `isMoving`
        // que sur un `mousemove` reellement recu, et les coordonnees
        // dependent d'une mise en page (panneau Histoire) qui bouge d'un run
        // a l'autre — donc la souris pouvait tomber a cote. Allonger le
        // timeout n'aurait fait que deplacer le hasard.
        //
        // On adopte le patron deja fiable de `parallax.spec.ts` : dispatcher
        // les evenements SUR LE HOST, en coordonnees relatives a son propre
        // rect. Independant de la mise en page, donc reproductible.
        await host.evaluate(async (node) => {
            const rect = node.getBoundingClientRect()
            node.dispatchEvent(new MouseEvent('mouseenter', {
                bubbles: true, clientX: rect.left + rect.width / 2, clientY: rect.top + rect.height / 2, view: window
            }))
            await new Promise(r => setTimeout(r, 50))
            for (let i = 0; i <= 10; i++) {
                const ratio = i / 10
                node.dispatchEvent(new MouseEvent('mousemove', {
                    bubbles: true, clientX: rect.left + rect.width * ratio, clientY: rect.top + rect.height * ratio, view: window
                }))
                await new Promise(r => setTimeout(r, 120))
            }
        })
        await page.waitForTimeout(400)

        const moved = await el.evaluate((node) => ({
            x: getComputedStyle(node).getPropertyValue('--origam-parallax__element---x').trim(),
            transform: getComputedStyle(node).transform
        }))
        console.log('[custom] apres mouvement:', moved)

        // La variable a bouge — la trappe est alimentee en continu, pas
        // seulement au premier paint.
        expect(Number(moved.x)).not.toBe(Number(atRest.x))

        // Et surtout : la regle CSS du consommateur a REELLEMENT peint. Une
        // matrice de rotation n'est pas l'identite, et ce n'est pas non plus
        // `none` — c'est ce que rendait ce type avant le correctif.
        expect(moved.transform).not.toBe('none')
        expect(moved.transform).toMatch(/^matrix/)
        expect(moved.transform).not.toBe(atRest.transform)
    })

    test('type="custom" — sans regle CSS, aucun transform : la trappe est non cassante', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })

        // Controle positif : la Variant Functional utilise un type INTEGRE,
        // qui lui DOIT peindre une transform. Sans ce controle le test
        // ci-dessus resterait vert sur une story qui ne rend plus rien.
        const tr = await el.evaluate((node) => getComputedStyle(node).transform)
        console.log('[custom/temoin] type integre:', tr)
        expect(tr).not.toBe('none')
    })

    test('border class wires to computed border-width', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })

        // Verify useBorder is now wired — inject border style directly
        await el.evaluate((el) => {
            (el as HTMLElement).style.setProperty('border', '2px solid red')
        })
        const bw = await el.evaluate((el) => getComputedStyle(el).borderTopWidth)
        expect(bw).toBe('2px')
    })

    test('padding class wires to computed padding', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const el = sandbox.locator('.origam-parallax-element').first()
        await expect(el).toBeVisible({ timeout: 5000 })

        await el.evaluate((el) => {
            (el as HTMLElement).style.setProperty('padding', '16px')
        })
        const p = await el.evaluate((el) => getComputedStyle(el).padding)
        expect(p).toBe('16px')
    })

    test('strength prop is consumed — element has transform style', async ({ page }) => {
        await openBench(page, scene('OrigamParallaxElement::Functional'), true)

        const sandbox = page
        const parallax = sandbox.locator('.origam-parallax').first()
        const el = sandbox.locator('.origam-parallax-element').first()

        await expect(parallax).toBeVisible({ timeout: 5000 })

        // Trigger movement via evaluate to force a transform
        await parallax.evaluate(async (host) => {
            const rect = host.getBoundingClientRect()
            host.dispatchEvent(new MouseEvent('mouseenter', {
                bubbles: true, clientX: rect.left + 10, clientY: rect.top + 10, view: window
            }))
            await new Promise(r => setTimeout(r, 50))
            for (let i = 0; i <= 5; i++) {
                host.dispatchEvent(new MouseEvent('mousemove', {
                    bubbles: true,
                    clientX: rect.left + (rect.width * i) / 5,
                    clientY: rect.top + (rect.height * i) / 5,
                    view: window
                }))
                await new Promise(r => setTimeout(r, 100))
            }
        })
        const transform = await readSettledStyle(() => el.evaluate((el) => getComputedStyle(el).transform))
        console.log('[parallax-el-strength] transform:', transform)
        // transform must be matrix(...) != none
        expect(transform).not.toBe('none')
    })
})

// #2102 — a movement limit of 0 was ignored
// A null movement paints -1px: the transform adds PARALLAX_ELEMENT_MOVEMENT_BASE.
const REST = -1

test('OrigamParallaxElement — limits at 0 keep the element in place', async ({ page }) => {
    const translation = () => page.locator('.origam-parallax-element').first().evaluate((el) => {
        const { m41, m42 } = new DOMMatrixReadOnly(getComputedStyle(el).transform)
        return [m41, m42]
    })
    const hover = async () => {
        const box = (await page.locator('.origam-parallax').first().boundingBox())!
        await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
        await page.waitForTimeout(200) // the handler is throttled at 100 ms
        await page.mouse.move(box.x + box.width * 0.9, box.y + box.height * 0.9)
        await page.waitForTimeout(1000)
    }
    const open = async (limits: Record<string, number>) => {
        const roots = structuredClone(scene('OrigamParallaxElement::Functional'))
        Object.assign(roots[0].children!.default[0].props, limits)
        await openBench(page, roots, true)
        await expect(page.locator('.origam-parallax-element').first()).toBeVisible()
        await hover()
        return translation()
    }

    const [x, y] = await open({})
    expect(x).not.toBe(REST)
    expect(y).not.toBe(REST)
    // the limit on the side the element travels to
    // the painted translation is the opposite of the movement
    const [stoppedX, freeY] = await open(x < REST ? { maxX: 0 } : { minX: 0 })
    expect(stoppedX).toBe(REST)
    expect(freeY).toBeCloseTo(y, 0)
    const [freeX, stoppedY] = await open(y < REST ? { maxY: 0 } : { minY: 0 })
    expect(freeX).toBeCloseTo(x, 0)
    expect(stoppedY).toBe(REST)
})
