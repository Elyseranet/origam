import { createApp, h } from 'vue'
import type { Component } from 'vue'

import { createOrigam } from '../../../ds/src/origam'
import * as components from '../../../ds/src/components'
import { origamTheme } from '../../../ds/src/themes/origam.theme'

import '../../../ds/src/assets/css/main.css'

import { appleThemes } from '../../../marketing/src/themes/apple.theme'
import { cartoonThemes } from '../../../marketing/src/themes/cartoon.theme'
import { ecomThemes } from '../../../marketing/src/themes/ecom.theme'
import { editorialThemes } from '../../../marketing/src/themes/editorial.theme'
import { ensoThemes } from '../../../marketing/src/themes/enso.theme'
import { geekThemes } from '../../../marketing/src/themes/geek.theme'
import { glassThemes } from '../../../marketing/src/themes/glass.theme'
import { materialThemes } from '../../../marketing/src/themes/material.theme'
import { origamThemes } from '../../../marketing/src/themes/origam.theme'

import { FIELD_PROBE_COMPONENTS, FIELD_PROBE_STATES, FIELD_PROBE_SURFACES, FIELD_PROBE_VARIANTS } from './probe-cases.const'

/*********************************************************
 * Harnais field-preset (#1011)
 *
 * @description
 * Monte OrigamField et ses descendants sous une identite x mode epinglee
 * AVANT le montage. Meme forme que `../btn-preset/main.ts`.
 * `sans-theme` appelle `createOrigam()` nu.
 ********************************************************/
const cfg = (window as unknown as { __ORIGAM_FIELD_PROBE__: { identity: string, mode: string } }).__ORIGAM_FIELD_PROBE__
const html = document.documentElement
if (cfg.identity !== 'native' && cfg.identity !== 'sans-theme') html.setAttribute('data-theme', cfg.identity)
html.setAttribute('data-mode', cfg.mode)

const origam = createOrigam(cfg.identity === 'sans-theme' ? {} : {
    themes: [
        ...origamTheme, ...appleThemes, ...cartoonThemes, ...ecomThemes, ...editorialThemes, ...ensoThemes,
        ...geekThemes, ...glassThemes, ...materialThemes, ...origamThemes
    ]
})

// Hors Nuxt, `createOrigam` seme les props du PREMIER theme : meme reaffectation que `nuxt/plugin.client.ts`, sinon les `components` de la marque ne s'appliquent pas (#1017).
if (cfg.identity !== 'sans-theme') origam._defaultsRef.value = origam._activeDefaultsFor(cfg.identity === 'native' ? '' : cfg.identity, cfg.mode as 'light' | 'dark')

const C = components as unknown as Record<string, Component>
const cases: Record<string, () => unknown> = {}

for (const [name, own] of Object.entries(FIELD_PROBE_COMPONENTS)) {
    const slots = name === 'OrigamField' ? { default: (p: Record<string, unknown>) => h('input', { class: p.class, id: p.id }) } : undefined
    const add = (variant: string | undefined, surface: string, state: string, extra: Record<string, unknown>) => {
        const props = { ...own, label: 'Champ', clearable: true, prependInnerIcon: 'mdi:mdi-magnify', variant, ...extra }

        cases[`${name}/${variant ?? 'defaut'}/${surface}/${state}`] = () => h(C[name], props, slots)
    }

    for (const variant of FIELD_PROBE_VARIANTS) {
        for (const [state, props] of Object.entries(FIELD_PROBE_STATES)) add(variant, 'nu', state, props)
        for (const [surface, props] of Object.entries(FIELD_PROBE_SURFACES)) add(variant, surface, 'repos', props)
    }
}

const app = createApp({
    render: () => h('div', { style: 'width: 600px' }, Object.entries(cases).map(([key, render]) => (
        h('div', { 'data-probe-case': key }, [render() as never])
    )))
})
app.config.warnHandler = () => {}
app.config.errorHandler = (error) => { console.error(String(error)) }
app.use(origam)
app.mount('#app')
;(window as unknown as { __ORIGAM_FIELD_PROBE_READY__?: boolean }).__ORIGAM_FIELD_PROBE_READY__ = true
