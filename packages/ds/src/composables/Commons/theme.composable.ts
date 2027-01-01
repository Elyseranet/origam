import { readonly, watch } from 'vue'

import {
    ORIGAM_MODE_ATTR as MODE_ATTR,
    ORIGAM_MODE_STORAGE_KEY as MODE_STORAGE_KEY,
    ORIGAM_THEME_ATTR as ATTR,
    ORIGAM_THEME_STORAGE_KEY as STORAGE_KEY
} from '../../consts/Commons/theme.const'

import type { TMode, TModeResolved, TTheme } from '../../types/Commons/theme.type'

import { ensureSystemPreference, readPersisted, readPersistedModeValue, themeSingleton, useThemeState } from './themeState.composable'

export { ensureSystemPreference } from './themeState.composable'


function writePersisted (theme: TTheme) {
    if (typeof window === 'undefined') return
    try {
        window.localStorage?.setItem(STORAGE_KEY, theme)
    } catch {
        /*********************************************************
         * Storage refused
         *
         * @description
         * Private mode or a full quota: the theme is applied, just not kept.
         ********************************************************/
    }
}

function applyToDocument (theme: TTheme) {
    if (typeof document === 'undefined') return
    if (theme === 'auto') {
        document.documentElement.removeAttribute(ATTR)
    } else {
        document.documentElement.setAttribute(ATTR, theme)
    }
}

/*********************************************************
 * Mode (light/dark) persistence
 ********************************************************/

function writePersistedMode (mode: TMode) {
    if (typeof window === 'undefined') return
    try {
        window.localStorage?.setItem(MODE_STORAGE_KEY, mode)
    } catch {
        /*********************************************************
         * Storage refused
         *
         * @description
         * Private mode or a full quota: the mode is applied, just not kept.
         ********************************************************/
    }
}

/*********************************************************
 * applyModeToDocument
 *
 * @description
 * Writes `light` or `dark` on `<html data-mode>`. Callers pass the resolved
 * mode, with `auto` already settled by `prefers-color-scheme`.
 *
 * @description
 * ⛔ The attribute is never removed: the token matrix has no rule without a
 * mode.
 ********************************************************/
function applyModeToDocument (resolvedMode: TModeResolved) {
    if (typeof document === 'undefined') return
    document.documentElement.setAttribute(MODE_ATTR, resolvedMode)
}


/*********************************************************
 * useTheme
 *
 * @description
 * Shared reactive handle on the two independent theming axes: the brand (`data-theme`) with
 * `theme`, `setTheme`, `resolved` and `toggle`, and the light or dark mode (`data-mode`) with
 * `mode`, `setMode`, `resolvedMode` and `toggleMode`. Each setter persists to `localStorage`
 * and applies the attribute on `<html>`.
 *
 * Handle reactif partage (singleton) sur DEUX axes de theming
 * independants : `theme`/`setTheme`/`resolved`/`toggle` pour la marque
 * (`data-theme`, `'auto'|'light'|'dark'|string`), et `mode`/`setMode`/
 * `resolvedMode`/`toggleMode` pour le clair/sombre (`data-mode`,
 * `'auto'|'light'|'dark'`). Chaque setter persiste dans `localStorage` et
 * applique l'attribut correspondant sur `<html>`. `resolved`/`resolvedMode`
 * ramenent `'auto'` a une valeur concrete via `prefers-color-scheme`.
 *
 * @description
 * Le listener `prefers-color-scheme` est un SINGLETON initialise
 * paresseusement (`ensureSystemPreference`), pas un `onMounted` — donc
 * `resolvedMode` reste correct meme quand `useTheme()` est appele hors
 * d'un composant (ex. un plugin Nuxt, ou aucun cycle de vie n'existe pour
 * driver `onMounted`). `data-mode` ne perd JAMAIS son attribut (retombe
 * toujours sur une valeur concrete) — contrairement a `data-theme`, qui
 * est retire quand `theme === 'auto'`, car la matrice de tokens n'a pas
 * d'equivalent "sans mode".
 *
 * @description
 * Les trois `watch` n'existent que dans le navigateur : ils n'ecrivent que
 * dans `document` / `localStorage`. Cote serveur ils etaient des no-op, mais
 * ils s'abonnaient au singleton MODULE (`_serverSingleton`) et aucun scope
 * n'y est jamais arrete : chaque requete SSR y laissait son `nuxtApp`
 * (~76 Mo retenus par rendu de /enums, OOM en quelques requetes).
 ********************************************************/
export function useTheme () {
    const { theme, mode, resolved, resolvedMode } = useThemeState()
    if (typeof window !== 'undefined') {
        watch(theme, (next) => {
            applyToDocument(next)
            writePersisted(next)
        }, { immediate: true })

        /*********************************************************
         * Two attributes, two sources
         *
         * @description
         * The brand attribute follows the raw value, and `auto` removes it.
         * The mode attribute follows the resolved value and always stays
         * concrete.
         ********************************************************/
        watch(resolvedMode, (next) => {
            applyModeToDocument(next)
        }, { immediate: true })

        watch(mode, (next) => {
            writePersistedMode(next)
        })
    }

    function setTheme (next: TTheme) {
        theme.value = next
    }

    function setMode (next: TMode) {
        mode.value = next
    }

    function toggle () {
        const effective = resolved.value
        theme.value = effective === 'dark' ? 'light' : 'dark'
    }

    function toggleMode () {
        const effective = resolvedMode.value
        mode.value = effective === 'dark' ? 'light' : 'dark'
    }

    return {
        theme: readonly(theme),
        resolved: readonly(resolved),
        setTheme,
        toggle,
        mode: readonly(mode),
        resolvedMode: readonly(resolvedMode),
        setMode,
        toggleMode
    }
}

/*********************************************************
 * applyThemeSync
 *
 * @description
 * Sets the theme (`data-theme`) on the document synchronously, before the first render, bypassing Vue reactivity: for SSR and anti-flash plugins.
 *
 * @description
 * Aide interne pour plugins SSR / anti-flash : applique une marque
 * (`theme`) au document SYNCHRONEMENT, avant le premier rendu, en
 * court-circuitant la reactivite Vue — utile pour poser `data-theme`
 * avant que l'hydratation ne demarre et eviter un flash de theme au
 * chargement.
 ********************************************************/
export function applyThemeSync (theme: TTheme) {
    applyToDocument(theme)
}

/*********************************************************
 * applyModeSync
 *
 * @description
 * Sets a concrete colour mode (`data-mode`) on the document synchronously; `'auto'` is resolved against `prefers-color-scheme`. For SSR and anti-flash plugins.
 *
 * @description
 * Aide interne pour plugins SSR / anti-flash : applique un mode CONCRET
 * au document synchronement, en court-circuitant la reactivite Vue. Un
 * argument `'auto'` est resolu contre `prefers-color-scheme` courant
 * (repli sur `'light'` si indisponible) — `data-mode` finit toujours
 * concret, jamais `'auto'` litteral, car la matrice de tokens n'a pas de
 * repli sans mode.
 ********************************************************/
export function applyModeSync (mode: TMode) {
    if (mode === 'light' || mode === 'dark') {
        applyModeToDocument(mode)
        return
    }
    const prefersDark = ensureSystemPreference().value
    applyModeToDocument(prefersDark ? 'dark' : 'light')
}

/*********************************************************
 * readPersistedTheme
 *
 * @description
 * Reads the theme persisted in `localStorage` without instantiating `useTheme()`; `'auto'` when nothing is stored or outside the browser.
 *
 * @description
 * Aide interne pour plugins SSR / anti-flash : lit la marque persistee
 * dans `localStorage` SANS instancier `useTheme()` (pas de Ref cree, pas
 * de singleton touche) — retourne `'auto'` si rien n'est persiste ou hors
 * navigateur.
 ********************************************************/
export function readPersistedTheme (): TTheme {
    return readPersisted()
}

/*********************************************************
 * readPersistedMode
 *
 * @description
 * Reads the colour mode persisted in `localStorage` without instantiating `useTheme()`; `'auto'` when nothing is stored or outside the browser.
 *
 * @description
 * Aide interne pour plugins SSR / anti-flash : lit le mode persiste dans
 * `localStorage` SANS instancier `useTheme()` — retourne `'auto'` si rien
 * n'est persiste ou hors navigateur.
 ********************************************************/
export function readPersistedMode (): TMode {
    return readPersistedModeValue()
}

/*********************************************************
 * _resetThemeForTesting
 *
 * @description
 * Aide de test : vide les singletons module (`theme`, `mode`,
 * `systemPrefersDark`, `mediaInitDone`) pour que chaque spec reparte
 * d'un etat propre. Hors API publique.
 ********************************************************/
export function _resetThemeForTesting () {
    const state = themeSingleton()
    state.theme = null
    state.mode = null
    state.systemPrefersDark = null
    state.mediaInitDone = false
}
