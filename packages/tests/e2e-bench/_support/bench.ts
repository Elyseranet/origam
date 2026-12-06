import { expect, type Page } from '@playwright/test'
import { encodeSceneParam } from '../../../playground/src/utils/Commons/scene-param.util'
import { SCENE_VERSION } from '../../../playground/src/consts/Commons/scene.const'
import { BENCH_HOOK, BENCH_PARAM, SCENE_PARAM } from '../../../playground/src/consts/Commons/scene-param.const'
import type { IPlaygroundInstance } from '../../../playground/src/interfaces/Scene/playground-instance.interface'
import type { IBenchHook } from '../../../playground/src/interfaces/Components/host-app.interface'

/*********************************************************
 * Component test bench — the playground replacement for Histoire (#1727)
 *
 * @description
 * A Histoire Variant becomes a SCENE: the instances it renders, their props,
 * their slot texts and slot children. `openBench` opens the standalone host
 * on `/?bench=1&scene=…` — the scene alone, in the frame Histoire's sandbox
 * gave every story (`origamTheme`, `data-theme="light"`, `<origam-app>`, MDI
 * font) — and waits for `data-playground-ready`.
 *
 * It returns the PAGE: the component is in the top document, there is no
 * sandbox iframe any more. A migrated spec therefore keeps its locators
 * (`sandbox.locator('.origam-btn')`) and only loses its `frameLocator`.
 *
 * @description
 * ⛔ Refuses to return on a scene that did not render: a `render_failed` /
 * `unknown_component` / `decode_failed` flag fails the test with its code, so
 * no assertion ever runs against an empty page (#573's failure mode).
 ********************************************************/

/** One instance; `id` defaults to the component name, which is unique enough for a one-root scene. */
export const instance = (componentName: string, props: IPlaygroundInstance['props'] = {}, extra: Partial<IPlaygroundInstance> = {}): IPlaygroundInstance =>
    ({ id: extra.id ?? componentName, componentName, props, ...extra })

export const benchUrl = (roots: IPlaygroundInstance[], quiet = false) =>
    `/?${BENCH_PARAM}=${quiet ? 'quiet' : '1'}&${SCENE_PARAM}=${encodeSceneParam({ version: SCENE_VERSION, roots, selectedInstanceId: null })}`

/**
 * `quiet`: no emit listener on any instance (`?bench=quiet`). The emit log attaches a
 * listener to every declared emit, and a component that reads `attrs.onClick` (ListItem)
 * then renders as a different component than the Histoire story did. Use it for a11y and
 * structure; leave it off when the spec reads the event log.
 */
export async function openBench (page: Page, roots: IPlaygroundInstance | IPlaygroundInstance[], quiet = false): Promise<Page> {
    await page.goto(benchUrl(Array.isArray(roots) ? roots : [roots], quiet), { waitUntil: 'domcontentloaded' })

    const html = page.locator('html')

    // the error code, if any, is what the failure message shows
    await expect.poll(async () => (await html.getAttribute('data-playground-error')) ?? (await html.getAttribute('data-playground-ready')), { timeout: 20_000 })
        .toBe('true')

    return page
}

/** What a `Hst*` control did: change props on the MOUNTED instance (no remount). */
export async function setProps (page: Page, instanceId: string, patch: Record<string, unknown>): Promise<void> {
    await page.evaluate(([hook, id, value]) => {
        ((window as unknown as Record<string, IBenchHook>)[hook as string]).setProps(id as string, value as Record<string, unknown>)
    }, [BENCH_HOOK, instanceId, patch] as const)
}

/** Histoire's Events panel: the bench's emit log, newest first. */
export const benchEvents = (page: Page) => page.locator('[data-cy="host-bench-events"] li')
