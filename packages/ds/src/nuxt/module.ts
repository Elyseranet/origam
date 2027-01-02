import { readdirSync, readFileSync, statSync } from 'node:fs'
import { basename, join } from 'node:path'

import { addComponent, addComponentsDir, addImports, addPlugin, addTemplate, addVitePlugin, createResolver, defineNuxtModule, directoryToURL, tryResolveModule, updateTemplates } from '@nuxt/kit'
/*********************************************************
 * NuxtModule comes from @nuxt/schema
 *
 * @description
 * ⛔ `@nuxt/kit` does not re-export it, and the default export below must be
 * annotated: otherwise the declaration build fails with TS2883.
 ********************************************************/
import type { Nuxt, NuxtModule } from '@nuxt/schema'

import type { IOrigamNuxtModuleOptions } from '../interfaces/Commons/nuxt-module.interface'
import type { IOrigamTheme } from '../interfaces/Commons/theme.interface'

import { LITE_TOKENS_BASELINE_FILE } from '../consts/Commons/lite-tokens.const'
import { origamTheme } from '../themes/origam.theme'

import { createLiteTokenState, liteTokensVitePlugin } from './lite-tokens'

const MODULE_NAME = 'origam-nuxt'
const CONFIG_KEY = 'origam'

/*********************************************************
 * NUXT_COMPOSABLES_BLOCKLIST
 *
 * @description
 * ⛔ Composables that Nuxt also defines. Auto-importing ours would replace the
 * built-ins, and they need a component instance while Nuxt calls its own from
 * anywhere: SSR fails. They stay available from `origam/composables`.
 ********************************************************/
const NUXT_COMPOSABLES_BLOCKLIST = new Set([
    'useRoute',
    'useRouter',
    'useLink',
    'useHydration'
])

/*********************************************************
 * DEFAULT_THEMES
 *
 * @description
 * The neutral theme a Nuxt app gets without `origam.themes`. The module
 * supplies it, because a bare `createOrigam()` installs no theme (#360).
 *
 * @description
 * ⛔ Array options stay out of the `defaults` of `defineNuxtModule`: Nuxt
 * merges them with `defu`, which concatenates arrays. Here the consumer's
 * value replaces the default.
 ********************************************************/
const DEFAULT_THEMES: IOrigamTheme[] = origamTheme
const DEFAULT_MODES: string[] = ['light', 'dark']

const DEFAULTS: Required<IOrigamNuxtModuleOptions> = {
    themes: DEFAULT_THEMES,
    defaultTheme: 'auto',
    modes: DEFAULT_MODES,
    defaultMode: 'auto',
    cookieName: 'origam-theme',
    modeCookieName: 'origam-mode',
    cookieMaxAge: 60 * 60 * 24 * 365,
    autoImport: true,
    includeUtilities: true,
    prefix: 'Origam',
    locale: {},
    icons: {},
    lite: true,
    include: []
}

const SCALAR_DEFAULTS = {
    defaultTheme: DEFAULTS.defaultTheme,
    defaultMode: DEFAULTS.defaultMode,
    cookieName: DEFAULTS.cookieName,
    modeCookieName: DEFAULTS.modeCookieName,
    cookieMaxAge: DEFAULTS.cookieMaxAge,
    autoImport: DEFAULTS.autoImport,
    includeUtilities: DEFAULTS.includeUtilities,
    prefix: DEFAULTS.prefix
}

/*********************************************************
 * registerStyleSheets
 *
 * @description
 * The base sheets carry every `--origam-*` variable. Component variables read
 * the semantic ones, so a theme that overrides those in its `vars` reaches
 * every component.
 ********************************************************/
function registerStyleSheets (nuxt: Nuxt, includeUtilities: boolean, themeSheets: string[]): void {
    nuxt.options.css = nuxt.options.css || []
    const sheets = [
        ...themeSheets,
        ...(includeUtilities ? ['origam/tokens/css/utilities'] : [])
    ]
    if (!nuxt.options.css.includes('origam/tokens/css/primitive')) {
        nuxt.options.css.unshift('origam/tokens/css/primitive')
    }
    for (const sheet of sheets) {
        if (!nuxt.options.css.includes(sheet)) {
            nuxt.options.css.push(sheet)
        }
    }
}

const EXPORT_NAME_REGEX = /export\s+(?:async\s+)?(?:function|const|let|var)\s+([A-Za-z_$][\w$]*)/g

function safely<T> (fn: () => T, fallback: T): T {
    try {
        return fn()
    } catch {
        return fallback
    }
}

function exportedNames (file: string): string[] {
    const src = safely(() => readFileSync(file, 'utf-8'), '')
    return [...src.matchAll(EXPORT_NAME_REGEX)]
        .map((m) => m[1])
        .filter((name) => !NUXT_COMPOSABLES_BLOCKLIST.has(name))
}

function collectComposableImports (dir: string, acc: Array<{name: string, from: string}>): void {
    for (const entry of safely(() => readdirSync(dir), [] as string[])) {
        const full = join(dir, entry)
        const stat = safely(() => statSync(full), null)
        if (!stat) continue
        if (stat.isDirectory()) {
            collectComposableImports(full, acc)
        } else if (/\.(?:m?js|ts)$/.test(entry) && !entry.endsWith('.d.ts')) {
            acc.push(...exportedNames(full).map((name) => ({name, from: full})))
        }
    }
}

/*********************************************************
 * registerComposableImports
 *
 * @description
 * ⛔ One by one rather than with `addImportsDir`, to leave out
 * `NUXT_COMPOSABLES_BLOCKLIST`.
 ********************************************************/
function registerComposableImports (composablesRoot: string): void {
    const imports: Array<{name: string, from: string}> = []
    collectComposableImports(composablesRoot, imports)
    if (imports.length) {
        addImports(imports)
    }
}

function collectVueFiles (dir: string, files: Map<string, string>): void {
    for (const entry of readdirSync(dir, {withFileTypes: true})) {
        const full = join(dir, entry.name)
        if (entry.isDirectory()) collectVueFiles(full, files)
        else if (entry.name.endsWith('.vue') && !entry.name.endsWith('.story.vue')) files.set(basename(entry.name, '.vue'), full)
    }
}

/*********************************************************
 * registerComponents
 *
 * @description
 * In lite mode, only the components of `include` are known to Nuxt (#1384).
 *
 * @description
 * ⛔ `.vue` files only: each folder also ships `index.js` and `index.cjs`,
 * which Nuxt would read as one component (#2099).
 ********************************************************/
function registerComponents (componentsRoot: string, lite: boolean, include: string[]): void {
    if (!(lite && include.length)) {
        addComponentsDir({path: componentsRoot, prefix: '', pathPrefix: false, global: false, extensions: ['vue']})
        return
    }

    const files = new Map<string, string>()
    collectVueFiles(componentsRoot, files)

    for (const name of include) {
        const filePath = files.get(name)
        if (!filePath) throw new Error(`[origam] \`include\`: unknown component "${name}"`)
        addComponent({name, filePath})
    }
}

const origamNuxtModule: NuxtModule<IOrigamNuxtModuleOptions, IOrigamNuxtModuleOptions, false> = defineNuxtModule<IOrigamNuxtModuleOptions>({
    meta: {
        name: MODULE_NAME,
        configKey: CONFIG_KEY,
        compatibility: {
            nuxt: '^3.0.0 || ^4.0.0'
        }
    },
    defaults: SCALAR_DEFAULTS,
    async setup (options, nuxt) {
        const resolver = createResolver(import.meta.url)

        const themes = options.themes ?? DEFAULT_THEMES
        const defaultTheme = options.defaultTheme ?? DEFAULTS.defaultTheme
        const modes = options.modes ?? DEFAULT_MODES
        const defaultMode = options.defaultMode ?? DEFAULTS.defaultMode
        const cookieName = options.cookieName ?? DEFAULTS.cookieName
        const modeCookieName = options.modeCookieName ?? DEFAULTS.modeCookieName
        const cookieMaxAge = options.cookieMaxAge ?? DEFAULTS.cookieMaxAge
        const autoImport = options.autoImport ?? DEFAULTS.autoImport
        const includeUtilities = options.includeUtilities ?? DEFAULTS.includeUtilities

        /*********************************************************
         * lite (#1384, #1911)
         *
         * @description
         * The plugins build the app through `createOrigamCore` (no `import *` of the components, no MDI stylesheet). Both import `#origam-create`, aliased here to the matching entry.
         * @description
         * #1911 — the entry stylesheet keeps only the baseline tokens (every non-component declaration of `light.css` / `dark.css`, same selectors); each origam SFC the app compiles imports the token blocks it reads.
         ********************************************************/
        const liteOption = options.lite ?? DEFAULTS.lite
        const lite = Boolean(liteOption)
        const includeTokens = typeof liteOption === 'object' ? liteOption.includeTokens ?? [] : []
        if (lite) {
            const state = createLiteTokenState(resolver.resolve('../assets/css/tokens'), resolver.resolve('../components'), includeTokens)
            const baseline = addTemplate({filename: LITE_TOKENS_BASELINE_FILE, getContents: () => state.index.baseline, write: true})
            registerStyleSheets(nuxt, includeUtilities, [baseline.dst])
            addVitePlugin(liteTokensVitePlugin(state, resolver.resolve('../components'), () => updateTemplates({filter: (template) => template.filename === LITE_TOKENS_BASELINE_FILE})))
        } else {
            registerStyleSheets(nuxt, includeUtilities, ['origam/tokens/css/light', 'origam/tokens/css/dark'])
        }
        nuxt.options.alias = nuxt.options.alias || {}
        nuxt.options.alias['#origam-create'] = resolver.resolve(lite ? './create.core' : './create.full')

        /*********************************************************
         * `#origam-shiki` (#1580)
         *
         * @description
         * `useCode()`'s default `import(/* @vite-ignore *\/ 'shiki')` leaves a BARE specifier in the browser bundle, which the browser cannot resolve. The client plugin hands `useCode()` an explicit loader instead, so the APP's bundler resolves `shiki`. The alias keeps `shiki` an optional peer: it points at the installed package when the app resolves it, at an empty stub otherwise.
         ********************************************************/
        nuxt.options.alias['#origam-shiki'] = (await tryResolveModule('shiki', directoryToURL(nuxt.options.rootDir)))
            ? 'shiki'
            : resolver.resolve('./shiki-absent')

        addPlugin({
            src: resolver.resolve('./plugin.server'),
            mode: 'server'
        })
        addPlugin({
            src: resolver.resolve('./plugin.client'),
            mode: 'client'
        })

        if (autoImport) {
            if (autoImport !== 'components') registerComposableImports(resolver.resolve('../composables'))
            registerComponents(resolver.resolve('../components'), lite, options.include ?? DEFAULTS.include)
        }

        nuxt.options.runtimeConfig.public = nuxt.options.runtimeConfig.public || {}
        ;(nuxt.options.runtimeConfig.public as Record<string, unknown>).origam = {
            themes,
            defaultTheme,
            modes,
            defaultMode,
            cookieName,
            modeCookieName,
            cookieMaxAge,
            locale: options.locale,
            icons: options.icons,
            lite
        }
    }
})

export default origamNuxtModule

export type { IOrigamNuxtModuleOptions }
