// @vitest-environment node
// #2099 — each component folder ships `index.js` and `index.cjs`: scanned without an extension
// filter, Nuxt read them as two components of the same name and warned 103 times.
import { expect, it, vi } from 'vitest'

const addComponentsDir = vi.hoisted(() => vi.fn())

vi.mock('@nuxt/kit', () => ({
    addComponent: vi.fn(),
    addComponentsDir,
    addImports: vi.fn(),
    addPlugin: vi.fn(),
    addTemplate: vi.fn(() => ({ dst: 'baseline.css' })),
    addVitePlugin: vi.fn(),
    createResolver: () => ({ resolve: (path: string) => new URL(path, new URL('../../../ds/src/nuxt/module.ts', import.meta.url)).pathname }),
    defineNuxtModule: (definition: unknown) => definition,
    directoryToURL: (path: string) => path,
    tryResolveModule: async () => undefined,
    updateTemplates: vi.fn()
}))

it.each([true, false])('registers the `.vue` files only (lite: %s)', async (lite) => {
    addComponentsDir.mockClear()
    const { default: origamModule } = await import('../../../ds/src/nuxt/module')
    const nuxt = { options: { css: [], alias: {}, rootDir: '/', runtimeConfig: { public: {} } } }

    await (origamModule as unknown as { setup: (options: object, nuxt: object) => Promise<void> }).setup({ lite }, nuxt)

    expect(addComponentsDir).toHaveBeenCalledOnce()
    expect(addComponentsDir.mock.calls[0][0]).toMatchObject({ extensions: ['vue'], pathPrefix: false, prefix: '' })
})
