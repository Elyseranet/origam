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
import { geekThemes } from '../../../marketing/src/themes/geek.theme'
import { glassThemes } from '../../../marketing/src/themes/glass.theme'
import { materialThemes } from '../../../marketing/src/themes/material.theme'

import { BTN_PROBE_STATES, BTN_PROBE_SURFACES, BTN_PROBE_VARIANTS } from './probe-cases.const'

/*********************************************************
 * Harnais btn-preset (#1027)
 *
 * @description
 * Monte Btn, BtnGroup, BtnToggle et les composants du DS qui rendent un
 * bouton, sous une identite x mode epinglee AVANT le montage. Meme forme
 * que `../kbd-preset/main.ts`, dont l'en-tete explique pourquoi ni le banc
 * ni une page statique ne repondent a cette question.
 *
 * @description
 * `sans-theme` appelle `createOrigam()` nu : le preset doit vivre sans
 * aucun theme enregistre.
 ********************************************************/
const cfg = (window as unknown as { __ORIGAM_BTN_PROBE__: { identity: string, mode: string } }).__ORIGAM_BTN_PROBE__
const html = document.documentElement
if (cfg.identity !== 'native' && cfg.identity !== 'sans-theme') html.setAttribute('data-theme', cfg.identity)
html.setAttribute('data-mode', cfg.mode)

const origam = createOrigam(cfg.identity === 'sans-theme' ? {} : {
    themes: [
        ...origamTheme, ...appleThemes, ...cartoonThemes, ...ecomThemes, ...editorialThemes,
        ...geekThemes, ...glassThemes, ...materialThemes
    ]
})

// Hors Nuxt, `createOrigam` seme les props du PREMIER theme : meme reaffectation que `nuxt/plugin.client.ts`, sinon les `components` de la marque ne s'appliquent pas (#1017).
if (cfg.identity !== 'sans-theme') origam._defaultsRef.value = origam._activeDefaultsFor(cfg.identity === 'native' ? '' : cfg.identity, cfg.mode as 'light' | 'dark')

const C = components as unknown as Record<string, Component>
const btn = (props: Record<string, unknown>) => h(C.OrigamBtn, { text: 'Bouton', ...props })

const cases: Record<string, () => unknown> = {}

for (const variant of BTN_PROBE_VARIANTS) {
    const name = variant ?? 'defaut'

    for (const [surface, surfaceProps] of Object.entries(BTN_PROBE_SURFACES)) {
        for (const [state, stateProps] of Object.entries(BTN_PROBE_STATES)) {
            cases[`bouton/${name}/${surface}/${state}`] = () => btn({ variant, ...surfaceProps, ...stateProps })
        }
    }

    for (const surface of ['nu', 'color', 'border', 'elevation', 'x-bg', 'x-border']) {
        const props = { variant, ...BTN_PROBE_SURFACES[surface] }
        const children = () => [btn({ value: 1 }), btn({ value: 2, active: true }), btn({ value: 3, disabled: true })]

        cases[`groupe/${name}/${surface}`] = () => h(C.OrigamBtnGroup, { ...props, divided: true }, { default: children })
        cases[`bascule/${name}/${surface}`] = () => h(C.OrigamBtnToggle, { ...props, modelValue: 1 }, { default: () => [btn({ value: 1 }), btn({ value: 2 })] })
    }
    cases[`bottom-nav/${name}`] = () => h(C.OrigamLayout, { style: 'height: 80px' }, { default: () => h(C.OrigamBottomNav, {
        variant, modelValue: true, items: [{ value: 'a', text: 'A' }, { value: 'b', text: 'B' }]
    }) })
}

const media = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA='
const slides = () => [1, 2].map((n) => h(C.OrigamCarouselItem, { key: n, value: n }, { default: () => `Vue ${n}` }))

Object.assign(cases, {
    'composant/pagination': () => h(C.OrigamPagination, { length: 9, modelValue: 3, showFirstLastPage: true }),
    'composant/pagination-color': () => h(C.OrigamPagination, { length: 9, modelValue: 3, color: 'primary', activeColor: 'success' }),
    'composant/pagination-bordee': () => h(C.OrigamPagination, { length: 9, modelValue: 3, border: true, elevation: 2, rounded: 'lg' }),
    'composant/rating-field': () => h(C.OrigamRatingField, { modelValue: 3, clearable: true }),
    'composant/rating-field-color': () => h(C.OrigamRatingField, { modelValue: 3, color: 'warning' }),
    'composant/snackbar-item': () => h(C.OrigamSnackbarItem, {
        item: { id: 'a', message: 'Message', intent: 'info', dismissible: true, actions: [{ label: 'Agir', handler: () => {} }] }
    }),
    'composant/carousel': () => h(C.OrigamCarousel, { modelValue: 1, height: 120, cycle: true, showArrows: true, playPause: true }, { default: slides }),
    'composant/window': () => h(C.OrigamWindow, { modelValue: 1, showArrows: true }, { default: () => [1, 2].map((n) => h(C.OrigamWindowItem, { value: n }, { default: () => `${n}` })) }),
    'composant/calendar': () => h(C.OrigamCalendar, { modelValue: new Date(2026, 0, 15) }),
    'composant/code': () => h(C.OrigamCode, { code: 'npm i', copyable: true }),
    'composant/code-compact': () => h(C.OrigamCode, { code: 'npm i', copyable: true, compact: true }),
    'composant/inline-edit': () => h(C.OrigamInlineEdit, { modelValue: 'Texte', showActions: true }),
    'composant/chip': () => h(C.OrigamChip, { text: 'Puce', closable: true }),
    'composant/alert': () => h(C.OrigamAlert, { modelValue: true, text: 'Alerte', closable: true, type: 'info' }),
    'composant/audio': () => h(C.OrigamAudio, { src: media }),
    'composant/video': () => h(C.OrigamVideo, { src: media, poster: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=' }),
    'composant/date-picker': () => h(C.OrigamDatePicker, { modelValue: new Date(2026, 0, 15) }),
    'composant/number-field': () => h(C.OrigamNumberField, { modelValue: 3, label: 'N' }),
    'composant/list': () => h(C.OrigamList, { items: [1, 2, 3, 4].map((n) => ({ title: `L${n}`, value: n })), limit: 2, showAll: true }),
    'composant/toolbar': () => h(C.OrigamToolbar, {}, { default: () => [btn({}), btn({ variant: 'ghost' }), btn({ active: true })] }),
    'composant/clipboard': () => h(C.OrigamClipboard, { value: 'x' }),
    'composant/textarea-riche': () => h(C.OrigamTextareaField, { modelValue: 'x', mode: 'rich', toolbar: true }),
    'composant/color-picker': () => h(C.OrigamColorPicker, { modelValue: '#ff0000' }),
    // Un parent dont la CSS vise le bouton par une classe : le retour du fil d'Ariane, `outlined`.
    'composant/chart-retour': () => h(C.OrigamChart, {
        type: 'column', height: 200, categories: ['Q1', 'Q2'],
        series: [{ name: 'S', data: [{ x: 'Q1', y: 5, drilldown: { id: 'q1', name: 'Q1' } }, { x: 'Q2', y: 7 }] }],
        drilldown: { datasets: [{ id: 'q1', name: 'Q1', categories: ['J', 'F'], series: [{ name: 'S', data: [1, 2] }] }] }
    }),
    'composant/infinite-scroll': () => h(C.OrigamInfiniteScroll, { mode: 'manual', height: 80 }, { default: () => 'x' })
})

const app = createApp({
    render: () => h('div', { style: 'width: 1000px' }, Object.entries(cases).map(([key, render]) => (
        h('div', { 'data-probe-case': key }, [render() as never])
    )))
})
app.config.warnHandler = () => {}
app.config.errorHandler = (error) => { console.error(String(error)) }
app.use(origam)
app.mount('#app')
;(window as unknown as { __ORIGAM_BTN_PROBE_READY__?: boolean }).__ORIGAM_BTN_PROBE_READY__ = true
