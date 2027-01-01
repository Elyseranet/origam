// @vitest-environment node
// #2099 — each component folder ships `index.js` and `index.cjs`: scanned without an extension
// filter, Nuxt read them as two components of the same name and warned 103 times.
// The real `@nuxt/kit` runs, resolved from the DS: pnpm does not expose it to this package, so a mock would not reach the module.
import { createRequire } from 'node:module'
import { pathToFileURL } from 'node:url'
import { expect, it } from 'vitest'

import origamModule from '../../../ds/src/nuxt/module'

const fromDs = createRequire(new URL('../../../ds/package.json', import.meta.url))

interface IComponentsDir { path: string, extensions?: string[] }

it.each([true, false])('registers the `.vue` files only (lite: %s)', async (lite) => {
    const hooks: Array<[string, (dirs: IComponentsDir[]) => void]> = []
    const nuxt = {
        _version: '4.7.1',
        hook: (name: string, callback: (dirs: IComponentsDir[]) => void) => hooks.push([name, callback]),
        callHook: async () => undefined,
        options: {
            alias: {},
            build: { templates: [], transpile: [] },
            buildDir: '/tmp/origam-2099',
            css: [],
            experimental: {},
            extensions: ['.js', '.ts', '.vue'],
            modulesDir: [],
            plugins: [],
            rootDir: '/',
            runtimeConfig: { public: {} },
            _layers: []
        }
    }

    const { runWithNuxtContext } = await import(pathToFileURL(fromDs.resolve('@nuxt/kit')).href)
    const setup = origamModule as unknown as (options: object, nuxt: object) => Promise<unknown>
    await runWithNuxtContext(nuxt, () => setup({ lite }, nuxt))

    const dirs: IComponentsDir[] = []
    for (const [name, callback] of hooks) if (name === 'components:dirs') callback(dirs)
    expect(dirs).toHaveLength(1)
    expect(dirs[0].path).toMatch(/ds\/src\/components$/)
    expect(dirs[0].extensions).toEqual(['vue'])
})
