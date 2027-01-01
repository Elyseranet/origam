import { computed, isRef, ref, Ref } from 'vue'

import {
    ELEVATED_CLASS_SUFFIX,
    ELEVATION_BG_COLOR_DEPRECATION_WARNING,
    ELEVATION_LEGACY_BG_COLOR,
    MATERIAL_ELEVATION_LADDER,
    MATERIAL_ELEVATION_TOP_RUNG,
    ORIGAM_SHADOW_RUNGS,
    SHADOW_RUNG_FALLBACK,
    SHADOW_TOKEN_PREFIX,
    SHADOW_UTILITY_CLASS_PREFIX,
    UTILITY_SHADOW_RUNGS
} from '../../consts/Commons/elevation.const'
import type { IElevationProps } from '../../interfaces/Commons/elevation.interface'
import { TColor } from '../../types/Commons/color.type'
import { TElevation } from '../../types/Commons/elevation.type'
import { isCustomBoxShadow } from '../../utils/Commons/elevation.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * elevationToToken
 *
 * @description
 * Maps a Material elevation (0 to 24) to a rung of the shadow ladder. The
 * buckets live in `MATERIAL_ELEVATION_LADDER`. `NaN` matches no bucket and
 * takes the top rung.
 ********************************************************/
function elevationToToken (level: number): string {
    return MATERIAL_ELEVATION_LADDER.find(({maxLevel}) => level <= maxLevel)?.rung
        ?? MATERIAL_ELEVATION_TOP_RUNG
}

/*********************************************************
 * isOrigamRung
 *
 * @description
 * ⛔ Returns a plain `boolean`, not a `value is string` predicate. `elevation`
 * is a `number | string`: a predicate would narrow it to `number` in the
 * `else` branch and make the custom `box-shadow` check below unreachable.
 ********************************************************/
function isOrigamRung (value: unknown): boolean {
    return typeof value === 'string' && ORIGAM_SHADOW_RUNGS.has(value)
}

function isUtilityRung (value: unknown): boolean {
    return typeof value === 'string' && UTILITY_SHADOW_RUNGS.has(value)
}

/*********************************************************
 * shadowVar
 *
 * @description
 * Build the `box-shadow` value for a rung: `var(--origam-shadow---{rung})`,
 * plus a fallback for the rungs no sheet declares (#813).
 *
 * @description
 * ⛔ A BARE `var()` on an undeclared token does not merely fail to paint.
 * The declaration parses, so it WINS the cascade, and only then fails at
 * computed-value time — `box-shadow` becomes `unset`, and being
 * non-inherited that is `none`. The component's own shadow is therefore
 * ERASED by the very prop meant to strengthen it. Measured in Chromium:
 * rule alone `rgba(0,0,0,.9) 0px 1px 2px 0px`, with `elevation="2xl"`
 * `none`.
 *
 * @description
 * The fallback is looked up rather than applied to every rung: a rung whose
 * token exists needs none, and `SHADOW_RUNG_FALLBACK` doubles as the list of
 * rungs still waiting for a token. See that const for why the fallback must
 * be a real shadow and not `none`.
 ********************************************************/
function shadowVar (rung: string): string {
    const fallback = SHADOW_RUNG_FALLBACK[rung]

    const fallbackArg = fallback ? `, ${fallback}` : ''

    return `var(${SHADOW_TOKEN_PREFIX}${rung}${fallbackArg})`
}

const _bgWarned = new WeakSet<object>()
function warnBgColorUsage (bgColor: TColor) {
    if (typeof console === 'undefined' || !bgColor) return
    const sentinel = { _: 'origam-elevation-bg-warn' } as const
    if (_bgWarned.has(sentinel)) return
    _bgWarned.add(sentinel)
    console.warn(ELEVATION_BG_COLOR_DEPRECATION_WARNING)
}

/*********************************************************
 * useElevation
 *
 * @description
 * Turns `elevation` (a native rung from `'none'` to `'3xl'`, a Material number from 0 to 24,
 * or a custom `box-shadow`) into `elevationClasses` and `elevationStyles`, both emitted in
 * parallel.
 *
 * Traduit `elevation` (`TElevation` : soit un echelon origam natif
 * `'none'|'xs'|'sm'|'md'|'lg'|'xl'|'2xl'|'3xl'`, soit un nombre Material
 * `0..24`, soit un `box-shadow` custom en clair) en `elevationClasses`
 * (utilitaire quand l'echelon est couvert par la Phase 1 des utilitaires)
 * ET `elevationStyles` (toujours une declaration `box-shadow: var(--origam-shadow-*)`
 * ou la valeur custom telle quelle) — les deux canaux emis en parallele,
 * jamais l'un a la place de l'autre (strategie A, cf. CLAUDE.md racine).
 *
 * @description
 * ⚠️ `2xl` et `3xl` RENDENT COMME `xl` — #813, corrige par un repli.
 * `ORIGAM_SHADOW_RUNGS` declare huit echelons, les feuilles n'en declarent
 * que six : `--origam-shadow---2xl` et `---3xl` n'existent dans aucune
 * feuille du DS. On emettait la reference NUE, et un `var()` non resolu
 * rend la declaration invalide AU COMPUTED-VALUE TIME : la propriete
 * calcule `unset`, et `box-shadow` n'etant pas heritee, cela vaut `none`.
 * La declaration gagnait pourtant la cascade : elle ne cedait donc pas la
 * place a la regle scopee du composant, elle l'EFFACAIT. Mesure Chromium —
 * regle du composant seule `rgba(0,0,0,.9) 0px 1px 2px 0px`, avec
 * `elevation="2xl"` : `none`.
 *
 * @description
 * Ces deux echelons passent desormais par `SHADOW_RUNG_FALLBACK`, comme
 * `useRounded` le fait depuis toujours via `UTILITY_RADIUS_FALLBACK` — ce
 * qui explique que le canal `rounded` n'ait jamais eu ce defaut. ⚠️ Ils
 * rendent donc EXACTEMENT comme `xl` : ils cessent d'effacer, ils ne
 * deviennent pas deux echelons de plus. Declarer de vrais tokens est une
 * decision de DESIGN — `xl` est deja le sommet de l'echelle Material 0..24
 * que ce composable mappe (`MATERIAL_ELEVATION_TOP_RUNG`), il n'y a aucun
 * echelon au-dessus a emprunter. Le jour ou ces tokens existeront, le repli
 * deviendra inerte tout seul.
 *
 * @description
 * ⛔ Le garde `token-var-channels` ne voit toujours RIEN de tout ceci : la
 * reference est concatenee en TypeScript, pas ecrite dans une feuille.
 * C'est l'angle mort structurel suivi par #823 — 90 references `var()`
 * emises depuis du TS, aucune couverte par un garde.
 *
 * @description
 * `bgColor` est accepte pour compatibilite mais IGNORE (n'affecte plus
 * ni `elevationClasses` ni `elevationStyles`) — passer une valeur autre
 * que `ELEVATION_LEGACY_BG_COLOR` declenche un `console.warn` de
 * depreciation. ⚠️ Cette banniere annoncait « une seule fois » : faux.
 * Mesure — trois appels a `useElevation` avec un `bgColor` non defaut
 * produisent TROIS avertissements. La deduplication de `warnBgColorUsage`
 * est inerte : elle interroge un `WeakSet` avec un objet litteral
 * reconstruit a chaque appel, donc `has()` rend toujours `false`. L'appel
 * etant fait dans le corps de `useElevation` et non dans un `computed`,
 * le plafond reste d'un avertissement par MONTAGE de composant, pas par
 * rendu. La detection du
 * `box-shadow` custom passe AVANT le `parseInt` de secours : sans cet
 * ordre, `parseInt('0 4px 12px rgba(0,0,0,.24)', 10)` lirait `0` (chiffre
 * de tete) et resoudrait silencieusement vers l'echelon `none`, perdant
 * l'ombre custom.
 ********************************************************/
export function useElevation (
    props: IElevationProps | Ref<TElevation | undefined>,
    flat: Ref<boolean> = ref(false),
    bgColor: Ref<TColor> = ref(ELEVATION_LEGACY_BG_COLOR),
    name = getCurrentInstanceName()
) {
    if (bgColor && bgColor.value && bgColor.value !== ELEVATION_LEGACY_BG_COLOR) {
        warnBgColorUsage(bgColor.value)
    }

    const elevationClasses = computed(() => {
        const elevation = isRef(props) ? props.value : props.elevation
        const classes: Array<string> = []

        if (elevation == null || flat.value) return classes

        classes.push(`${name}${ELEVATED_CLASS_SUFFIX}`)

        /*********************************************************
         * Rung with a utility class
         *
         * @description
         * `2xl`, `3xl` and the Material numbers have none and take the inline
         * path below.
         ********************************************************/
        if (isUtilityRung(elevation)) {
            classes.push(`${SHADOW_UTILITY_CLASS_PREFIX}${elevation}`)
        } else if (!isOrigamRung(elevation) && !(typeof elevation === 'string' && isCustomBoxShadow(elevation))) {
            /*********************************************************
             * Material number
             *
             * @description
             * Goes through the same token mapping as the inline path.
             *
             * @description
             * ⛔ Two kinds of strings must not reach `parseInt`: `2xl` and
             * `3xl`, read as 2 and 3, and a custom `box-shadow`, whose leading
             * `0` would resolve to the `none` rung and drop the shadow.
             ********************************************************/
            const numeric = typeof elevation === 'string' ? parseInt(elevation, 10) : elevation
            if (typeof numeric === 'number' && !Number.isNaN(numeric)) {
                const tokenName = elevationToToken(numeric)
                if (UTILITY_SHADOW_RUNGS.has(tokenName)) {
                    classes.push(`${SHADOW_UTILITY_CLASS_PREFIX}${tokenName}`)
                }
            }
        }

        return classes
    })

    const elevationStyles = computed(() => {
        const elevation = isRef(props) ? props.value : props.elevation
        const styles: Array<string> = []

        if (elevation == null || flat.value) return styles

        /*********************************************************
         * Origam rung
         *
         * @description
         * `elevation="md"` reads `--origam-shadow---md` directly, without the
         * Material mapping.
         ********************************************************/
        if (isOrigamRung(elevation)) {
            styles.push(`box-shadow: ${shadowVar(elevation as string)}`)
            return styles
        }

        /*********************************************************
         * Custom box-shadow
         *
         * @description
         * Emitted as written, several layers included.
         *
         * @description
         * ⛔ Tested before the `parseInt` fallback: `parseInt('0 4px 12px …',
         * 10)` is 0, which would silently give the `none` rung.
         ********************************************************/
        if (typeof elevation === 'string' && isCustomBoxShadow(elevation)) {
            styles.push(`box-shadow: ${elevation.trim()}`)
            return styles
        }

        const numeric = typeof elevation === 'string' ? parseInt(elevation, 10) : elevation
        if (Number.isNaN(numeric)) return styles

        const tokenName = elevationToToken(numeric)
        styles.push(`box-shadow: ${shadowVar(tokenName)}`)

        return styles
    })

    return {elevationClasses, elevationStyles}
}
