import type { Page } from '@playwright/test'
import { instance, openBench, setProps } from './bench'

/*********************************************************
 * Bench test components as Histoire Variants (#1727, lot L4)
 *
 * @description
 * A Histoire Variant is a bench test component named `test:<Name>` (one file
 * per case under `_fixtures/`). `openFixture` opens it as the only instance of
 * the scene, with the id `subject`, and returns the page: the component is in
 * the top document, there is no sandbox iframe. `props` play the part of the
 * Variant's `Hst*` controls at load; `setProps(page, 'subject', …)` plays them
 * after mount.
 ********************************************************/
export const FIXTURE_ID = 'subject'

export const openFixture = (page: Page, name: string, props: Record<string, unknown> = {}): Promise<Page> =>
    openBench(page, instance(`test:${name}`, props as never, { id: FIXTURE_ID }))

/** What a Histoire `Hst*` control did, on the fixture's mounted instance (no remount): set one prop. */
export const hst = (page: Page, prop: string, value: unknown): Promise<void> => setProps(page, FIXTURE_ID, { [prop]: value })

/** Histoire's Events panel rows: the fixture's own log (a Variant that calls `logEvent` renders it). */
export const fixtureEvents = (page: Page) => page.locator('[data-cy="fixture-events"] li')
