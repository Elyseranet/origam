import {
    ENSO_CIRCLE_OPEN,
    ENSO_CTA_RIDGE,
    ENSO_HERO_ARCHITECTURE,
    ENSO_HERO_SAKURA,
    ENSO_SAKURA_CORNER
} from '~/consts/enso.const'
import type {
    IInstallationCodeBlock,
    IInstallationPeerDep,
    IInstallationSnippet,
    IInstallationStep
} from '~/interfaces/installation.interface'

/**
 * Code snippets — pure data, identical across all locales.
 * Never put these in i18n (brace conflicts with vue-i18n).
 */
export const INSTALLATION_CODE_REGISTER: IInstallationCodeBlock = {
    lang: 'ts',
    filename: 'main.ts',
    code: `import { createApp } from 'vue'
import { createOrigam } from 'origam'
import { origamTheme } from 'origam/themes'

import 'origam/tokens/css/primitive'
import 'origam/tokens/css/light'
import 'origam/tokens/css/utilities'

import App from './App.vue'

const origam = createOrigam({ themes: origamTheme })

createApp(App).use(origam).mount('#app')`
}

export const INSTALLATION_CODE_USE: IInstallationCodeBlock = {
    lang: 'vue',
    filename: 'App.vue',
    code: `<template>
  <OrigamBtn intent="primary" @click="onClick">
    Save
  </OrigamBtn>
</template>

<script setup lang="ts">
const onClick = () => console.log('clicked')
</script>`
}

export const INSTALLATION_CODE_THEME_HTML: IInstallationCodeBlock = {
    lang: 'html',
    filename: 'index.html',
    code: `<html data-theme="dark">`
}

export const INSTALLATION_CODE_THEME_RUNTIME: IInstallationCodeBlock = {
    lang: 'ts',
    code: `import { useTheme } from 'origam'

const { theme, set, toggle } = useTheme()

set('dark')   // 'light' | 'dark' | 'auto' | 'brand-x'
toggle()      // cycles light <-> dark`
}

export const INSTALLATION_CODE_THEME_SCOPED: IInstallationCodeBlock = {
    lang: 'vue',
    code: `<OrigamThemeProvider theme="dark">
  <OrigamCard>I am dark, even on a light page.</OrigamCard>
</OrigamThemeProvider>`
}

export const INSTALLATION_CODE_NUXT: IInstallationCodeBlock = {
    lang: 'ts',
    filename: 'nuxt.config.ts',
    code: `export default defineNuxtConfig({
    modules: ['origam/nuxt'],
})`
}

/**
 * Peer dependencies table data.
 * pkg / required → static data. usedByKey → i18n key.
 */
export const INSTALLATION_PEER_DEPS: IInstallationPeerDep[] = [
    {
        pkg: 'vue',
        mandatory: true,
        required: '^3.5',
        usedByKey: 'installation.peer_deps.vue_used_by'
    },
    {
        pkg: 'vue-i18n',
        mandatory: false,
        required: '^11.1',
        usedByKey: 'installation.peer_deps.vue_i18n_used_by'
    },
    {
        pkg: 'vue-router',
        mandatory: false,
        required: '^4.5',
        usedByKey: 'installation.peer_deps.vue_router_used_by'
    }
]

/**
 * Les cinq bandes de la page, dans l'ordre. Le rythme de fonds (#1620) : default, overlay, default,
 * sunken, default, puis overlay pour les dépendances, d'où part le ciel de la scène finale. Les
 * illustrations racontent la progression : bourgeon, pagode, branche en fleur, enso, crête.
 */
export const INSTALLATION_STEPS: IInstallationStep[] = [
    {
        id: 'install',
        surface: 'default',
        art: ENSO_SAKURA_CORNER,
        artWidth: 440,
        artFaded: true,
        eyebrowKey: 'installation.steps.eyebrow',
        eyebrowFallback: 'STEP BY STEP',
        titleKey: 'installation.steps.install.title',
        titleFallback: 'Install',
        descriptionKey: 'installation.steps.install.description',
        descriptionFallback: 'Add origam to your project with your preferred package manager.',
        tabsLabelKey: 'installation.steps.install.pm_label',
        tabsLabelFallback: 'Package manager',
        snippets: [
            { value: 'npm', label: 'npm', code: 'npm install origam', lang: 'bash', dataCy: 'installation-code-install' },
            { value: 'pnpm', label: 'pnpm', code: 'pnpm add origam', lang: 'bash', dataCy: 'installation-code-install' },
            { value: 'yarn', label: 'yarn', code: 'yarn add origam', lang: 'bash', dataCy: 'installation-code-install' },
            { value: 'module', labelKey: 'installation.steps.install.tab_module', labelFallback: 'One module', code: 'npm install @elyseranet/origam-core @elyseranet/origam-chart', lang: 'bash', subKey: 'installation.steps.install.sub_module', subFallback: 'From 3.0.0, one area only. Packages: core, nav, overlay, feedback, form, data, media, chart. Use the same version for all of them.', dataCy: 'installation-code-install' }
        ]
    },
    {
        id: 'register',
        surface: 'overlay',
        art: ENSO_HERO_ARCHITECTURE,
        artWidth: 360,
        titleKey: 'installation.steps.register.title',
        titleFallback: 'Register the plugin',
        descriptionKey: 'installation.steps.register.description',
        descriptionFallback: 'Import the token sheets and register origam as a Vue plugin in your entry file.',
        noteKey: 'installation.steps.register.note',
        noteFallback: 'createOrigam() accepts an optional options bag to configure icons, locale, display, SSR, aliases and more. By default, all components and directives are registered globally — but no theme is installed until you pass one explicitly, as shown above.',
        snippets: [{ value: 'register', ...INSTALLATION_CODE_REGISTER, dataCy: 'installation-code-register' }]
    },
    {
        id: 'use',
        surface: 'default',
        art: ENSO_HERO_SAKURA,
        artWidth: 570,
        artWide: true,
        titleKey: 'installation.steps.use.title',
        titleFallback: 'Use a component',
        descriptionKey: 'installation.steps.use.description',
        descriptionFallback: 'All components are globally registered. Drop any Origam component into your templates — no per-file import needed.',
        snippets: [{ value: 'use', ...INSTALLATION_CODE_USE, dataCy: 'installation-code-use' }]
    },
    {
        id: 'theming',
        surface: 'sunken',
        art: ENSO_CIRCLE_OPEN,
        artWidth: 380,
        eyebrowKey: 'installation.steps.theming.eyebrow',
        eyebrowFallback: 'If you need it',
        titleKey: 'installation.steps.theming.title',
        titleFallback: 'Theming',
        descriptionKey: 'installation.steps.theming.description',
        descriptionFallback: 'origam ships with light and dark themes. Switch statically via an HTML attribute, or at runtime with the useTheme composable.',
        noteKey: 'installation.steps.theming.note',
        noteFallback: 'Import origam/tokens/css/dark once at boot to enable the dark token sheet.',
        tabsLabelKey: 'installation.steps.theming.tabs_label',
        tabsLabelFallback: 'Theming examples',
        snippets: [
            { value: 'html', ...INSTALLATION_CODE_THEME_HTML, label: 'index.html', subKey: 'installation.steps.theming.sub_static', subFallback: 'Static switch — HTML attribute (omit to follow system preference):', dataCy: 'installation-code-theme-html' },
            { value: 'runtime', ...INSTALLATION_CODE_THEME_RUNTIME, label: 'useTheme', subKey: 'installation.steps.theming.sub_runtime', subFallback: 'Runtime switch — useTheme composable:', dataCy: 'installation-code-theme-runtime' },
            { value: 'scoped', ...INSTALLATION_CODE_THEME_SCOPED, labelKey: 'installation.steps.theming.tab_scoped', labelFallback: 'Sub-tree', subKey: 'installation.steps.theming.sub_scoped', subFallback: 'Scoped sub-tree override:', dataCy: 'installation-code-theme-scoped' }
        ] satisfies IInstallationSnippet[]
    },
    {
        id: 'nuxt',
        surface: 'default',
        art: ENSO_CTA_RIDGE,
        artWidth: 540,
        artWide: true,
        titleKey: 'installation.steps.nuxt.title',
        titleFallback: 'Nuxt integration',
        descriptionKey: 'installation.steps.nuxt.description',
        descriptionFallback: 'Using Nuxt 3 or Nuxt 4? The official origam Nuxt module is included in the same package — no extra install required.',
        noteKey: 'installation.steps.nuxt.note',
        noteFallback: 'The Nuxt module is delivered as a sub-export (origam/nuxt) — no separate package to install. It auto-imports all components and composables, and resolves themes SSR-safely.',
        snippets: [{ value: 'nuxt', ...INSTALLATION_CODE_NUXT, dataCy: 'installation-code-nuxt' }]
    }
]

/** Fond de la bande des dépendances : `overlay`, d'où part le ciel de la scène finale. */
export const INSTALLATION_PEER_DEPS_SURFACE = 'overlay'
