import type { Ref } from 'vue'
import { computed, ref } from 'vue'

import {
    ORIGAM_MODE_STORAGE_KEY as MODE_STORAGE_KEY,
    ORIGAM_THEME_STORAGE_KEY as STORAGE_KEY
} from '../../consts/Commons/theme.const'

import type { TMode, TModeResolved, TTheme, TThemeResolved } from '../../types/Commons/theme.type'
import type { IOrigamThemeSingletonState } from '../../interfaces/Commons/theme.interface'

/*********************************************************
 * Singleton theme/mode
 *
 * @description
 * Etat partage par `useTheme()` et `useThemeState()` : les refs `theme` et
 * `mode`, et le watcher `prefers-color-scheme`. Initialise paresseusement
 * pour que le SSR ne touche ni `window` ni `document` avant le montage.
 * Deux axes orthogonaux : `theme` (marque, `data-theme`) et `mode`
 * (clair/sombre, `data-mode`).
 *
 * @description
 * `systemPrefersDark` est initialise une seule fois dans le navigateur, sans
 * lien avec un `onMounted`, pour que `resolvedMode` soit juste meme quand
 * `useTheme()` est appele depuis un plugin Nuxt, hors de tout cycle de vie.
 *
 * @description
 * Pourquoi `globalThis` cote client (#275) : un `let` de module n'est un vrai
 * singleton que si tous les consommateurs resolvent ce fichier vers la meme
 * instance de module. Une app qui aliase le module Nuxt du DS vers les
 * SOURCES pendant que le reste importe le paquet COMPILE obtient deux
 * instances, chacune avec ses propres refs : `setTheme()` appele depuis l'une
 * ne notifie pas les watchers de l'autre (dont celui du plugin Nuxt qui
 * reassigne les props par defaut de `theme.components`), et ces props restent
 * figees sur le theme du chargement initial. `globalThis` est le seul objet
 * partage par toutes les instances d'un meme realm.
 *
 * @description
 * Le SERVEUR garde volontairement un singleton de module : ancrer l'etat sur
 * `globalThis` le ferait fuir entre requetes concurrentes du meme process
 * Node. Le SSR n'a pas d'UI de bascule a desynchroniser (chaque requete
 * repart de son cookie).
 ********************************************************/
const ORIGAM_THEME_SINGLETON_KEY = '__origamThemeSingleton__'

const _serverSingleton: IOrigamThemeSingletonState = {
    theme: null,
    mode: null,
    systemPrefersDark: null,
    mediaInitDone: false
}

/*********************************************************
 * themeSingleton
 *
 * @description
 * Returns the shared theme state object (`theme`, `mode`, `systemPrefersDark`, `mediaInitDone`) that `useThemeState`
 * and `useTheme` read: one object per browser realm, anchored on `globalThis`, and a per-process module object on the server.
 ********************************************************/
export function themeSingleton (): IOrigamThemeSingletonState {
    if (typeof window === 'undefined') return _serverSingleton

    const globalScope = globalThis as unknown as Record<string, IOrigamThemeSingletonState | undefined>
    if (!globalScope[ORIGAM_THEME_SINGLETON_KEY]) {
        globalScope[ORIGAM_THEME_SINGLETON_KEY] = {
            theme: null,
            mode: null,
            systemPrefersDark: null,
            mediaInitDone: false
        }
    }
    return globalScope[ORIGAM_THEME_SINGLETON_KEY]
}

/*********************************************************
 * ensureSystemPreference
 *
 * @description
 * Starts, once, the `prefers-color-scheme` watcher and returns the ref that tracks it; callable from any context, with no lifecycle needed.
 *
 * @description
 * Initialisation unique, independante du cycle de vie, du watcher
 * `prefers-color-scheme`. Appelable depuis n'importe quel contexte (plugin,
 * setup de composant) ; l'acces au DOM est garde et ne s'execute qu'une fois
 * dans le navigateur.
 ********************************************************/
export function ensureSystemPreference (): Ref<boolean> {
    const state = themeSingleton()
    if (state.systemPrefersDark === null) {
        state.systemPrefersDark = ref(false)
    }
    if (state.mediaInitDone || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
        return state.systemPrefersDark
    }
    state.mediaInitDone = true
    const mq = window.matchMedia('(prefers-color-scheme: dark)')
    state.systemPrefersDark.value = mq.matches
    mq.addEventListener?.('change', (e) => {
        if (state.systemPrefersDark) state.systemPrefersDark.value = e.matches
    })
    return state.systemPrefersDark
}

/*********************************************************
 * readPersisted / readPersistedModeValue
 *
 * @description
 * Lecture de la marque et du mode persistes dans `localStorage`, `'auto'`
 * par defaut ou hors navigateur (`localStorage` peut lever en navigation
 * privee). Partagees avec `theme.composable.ts`.
 ********************************************************/
export function readPersisted (): TTheme {
    if (typeof window === 'undefined') return 'auto'
    try {
        const v = window.localStorage?.getItem(STORAGE_KEY)
        if (v === 'auto' || v === 'light' || v === 'dark') return v
        if (v && typeof v === 'string') return v
    } catch { return 'auto' }
    return 'auto'
}

/*********************************************************
 * readPersistedModeValue
 *
 * @description
 * Reads the colour mode persisted in `localStorage` (`'auto'`, `'light'` or `'dark'`); `'auto'` outside the browser, when
 * nothing is stored, or when `localStorage` throws. The twin of `readPersisted`, which reads the theme.
 ********************************************************/
export function readPersistedModeValue (): TMode {
    if (typeof window === 'undefined') return 'auto'
    try {
        const v = window.localStorage?.getItem(MODE_STORAGE_KEY)
        if (v === 'auto' || v === 'light' || v === 'dark') return v
    } catch { return 'auto' }
    return 'auto'
}

/*********************************************************
 * useThemeState
 *
 * @description
 * Read-only view of the theme and mode singleton: the refs and their resolved forms, with no
 * watcher writing to `<html>` or `localStorage`. Use it in a component that only needs to
 * react to a brand or mode change.
 *
 * Lecture SEULE du singleton theme/mode : les refs et leurs formes resolues,
 * SANS le moindre watcher ecrivant sur `<html>` ni `localStorage`. C'est ce
 * qu'un composant utilise pour reagir a un changement de marque/mode (#1868) :
 * `useTheme()` installe des watchers `immediate` qui reecrivent `data-theme`
 * / `data-mode` sur le document, ce qu'un site hote qui les pilote lui-meme
 * ne doit pas subir du simple fait de monter un champ.
 *
 * @description
 * Toute valeur de marque autre que `light` / `dark` (marque custom) est
 * opaque et resolue comme « clair » par defaut.
 ********************************************************/
export function useThemeState () {
    const state = themeSingleton()
    if (state.theme === null) {
        state.theme = ref<TTheme>(readPersisted())
    }
    if (state.mode === null) {
        state.mode = ref<TMode>(readPersistedModeValue())
    }
    const theme = state.theme
    const mode = state.mode

    const systemPrefersDark = ensureSystemPreference()

    const resolved = computed<TThemeResolved>(() => {
        if (theme.value === 'auto') return systemPrefersDark.value ? 'dark' : 'light'
        return theme.value === 'dark' ? 'dark' : 'light'
    })

    const resolvedMode = computed<TModeResolved>(() => {
        if (mode.value === 'auto') return systemPrefersDark.value ? 'dark' : 'light'
        return mode.value
    })

    return { theme, mode, resolved, resolvedMode }
}
