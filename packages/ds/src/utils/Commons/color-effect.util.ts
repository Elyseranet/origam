import type { TBgFgRole, TColor } from '../../types/Commons/color.type'
import type { TIntent } from '../../types/Commons/intent.type'

import {
    getForeground,
    isCssColor,
    isIntent,
    isParsableColor,
    isUtilityIntent,
    parseColor,
    rawBgExprWithState,
    tokenForegroundForIntent,
    tokenStylesForIntent,
    warnLegacyColor,
} from './color.util'
import { isGradient, resolveGradient } from './gradient.util'

/*********************************************************
 * color-effect
 *
 * @description
 * #541 — l'UNIQUE algorithme de resolution couleur (fond + premier plan +
 * degrades + auto-contraste). `useColorEffect` et `useStateEffect` l'appellent
 * tous les deux ; avant, chacun en portait une copie (celle de stateEffect
 * sans les degrades). Fonctions pures : jamais de `ref`, jamais de props.
 ********************************************************/

/*********************************************************
 * resolveBackground
 *
 * @description
 * La chaine de resolution du FOND, extraite telle quelle de `colorStyles`
 * (Sonar #771 : complexite cognitive 35 > 15). Memes branches, meme ordre,
 * memes casts, meme `warnLegacyColor`. Les trois valeurs que la chaine
 * produisait par affectation sont rendues en tuple, dans le meme etat par
 * defaut qu'avant (`null`, `null`, `false`) quand aucune branche ne mord.
 ********************************************************/
function resolveBackground (
    bgColorValue: TColor,
    bgRole: TBgFgRole
): [bgDecl: string | null, bgIntentFg: string | null, bgIsGradient: boolean] {
    /*********************************************************
     * Gradient
     *
     * @description
     * Les degrades ignorent la cascade d'assombrissement hover/active :
     * appliquer un `color-mix` par arret ferait exploser la taille de la
     * declaration et changerait l'intention artistique. Hover/active
     * s'expriment visuellement via l'opacite / la transformation du
     * composant parent, pas par un echange de token. (Meme contrat que
     * l'etat disabled : un voile sur le remplissage au repos.)
     ********************************************************/
    if (bgColorValue && isGradient(bgColorValue)) {
        const grad = resolveGradient(bgColorValue)

        if (grad) return [`background-image: ${grad}`, null, true]

        return [null, null, false]
    }

    if (bgColorValue && isIntent(bgColorValue as string)) {
        const m = tokenStylesForIntent(bgColorValue as TIntent, bgRole)

        /*********************************************************
         * bgIntentFg
         *
         * @description
         * Le fg de contraste d'une intention est fixe d'un role a l'autre :
         * on le tire du slot `default` quoi qu'il arrive, pour que le texte
         * ne s'assombrisse pas avec le fond en hover/active.
         ********************************************************/
        return [
            `background-color: ${m['background-color']}`,
            tokenStylesForIntent(bgColorValue as TIntent, 'default').color,
            false
        ]
    }

    /*********************************************************
     * transparent
     *
     * @description
     * Mode par defaut (base transparente) : la derivation mathematique donne
     * un gris subtil au hover, plus marque a l'active — c'est la
     * « progression neutre » attendue, style pagination.
     ********************************************************/
    if (bgColorValue === 'transparent') {
        return [`background-color: ${rawBgExprWithState('transparent', bgRole)}`, null, false]
    }

    /*********************************************************
     * couleur brute (legacy)
     *
     * @description
     * Meme derivation -20 % / -30 % pour hover / active. Le mode par defaut
     * laisse la valeur brute intacte (aucune transformation au repos).
     ********************************************************/
    if (bgColorValue && typeof bgColorValue === 'string' && isCssColor(bgColorValue)) {
        warnLegacyColor('bgColor', bgColorValue)

        return [`background-color: ${rawBgExprWithState(bgColorValue, bgRole)}`, null, false]
    }

    return [null, null, false]
}

/*********************************************************
 * isSameIntentOnBothAxes
 *
 * @description
 * Le consommateur a passe la MEME intention sur `color` et sur `bgColor`.
 * Predicat extrait de la chaine de premier plan, sans changement : memes
 * quatre conditions, meme ordre, meme court-circuit.
 ********************************************************/
function isSameIntentOnBothAxes (
    colorValue: TColor,
    bgColorValue: TColor,
    bgIntentFg: string | null
): boolean {
    return Boolean(
        bgIntentFg &&
        bgColorValue &&
        isIntent(bgColorValue as string) &&
        colorValue === bgColorValue
    )
}

/*********************************************************
 * resolveAutoContrastForeground
 *
 * @description
 * Les deux dernieres branches de la chaine de premier plan, celles qui ne
 * s'appliquent QUE si aucun `color` n'est passe. L'appelant garantit ce
 * `!colorValue` ; les deux branches d'origine le portaient chacune.
 *
 * @description
 * Voie token — le fond vient d'une intention : on apparie le token `fg` de
 * l'intention pour que le texte soit toujours lisible.
 *
 * @description
 * Voie CSS brut (legacy) — premier plan conscient du WCAG via
 * `getForeground`. Saute les fonds translucides (alpha < 1), pour lesquels
 * le contraste ne peut pas etre calcule de facon fiable.
 *
 * @description
 * ⚠️ Le `if (bgIsGradient) return null` en tete remplace le `!bgIsGradient`
 * que LES DEUX branches d'origine portaient. Et la voie brute n'est
 * atteinte que si `bgIntentFg` est absent — exactement ce que faisait le
 * `else if` d'origine.
 ********************************************************/
function resolveAutoContrastForeground (
    bgColorValue: TColor,
    bgIntentFg: string | null,
    bgIsGradient: boolean
): string | null {
    if (bgIsGradient) return null

    if (bgIntentFg) return `color: ${bgIntentFg}`

    if (bgColorValue && typeof bgColorValue === 'string'
        && bgColorValue !== 'transparent' && isParsableColor(bgColorValue)) {
        const parsed = parseColor(bgColorValue)

        if (parsed.a == null || parsed.a === 1) return `color: ${getForeground(parsed)}`
    }

    return null
}

/*********************************************************
 * resolveForeground
 *
 * @description
 * La chaine de resolution du PREMIER PLAN, extraite telle quelle de
 * `colorStyles` (Sonar #771). Memes branches, meme ordre, memes casts.
 *
 * @description
 * Contrat transversal du design-system (identique a `useColor`) :
 * `color` est FOREGROUND-ONLY, il ne peint jamais la surface ; `bgColor`
 * possede la surface. La version precedente appariait automatiquement le
 * fond depuis l'intention quand seul `color` etait passe — ce qui faisait
 * que `<origam-btn-group color="primary">` inondait chaque bouton enfant
 * d'un fond primary au lieu d'en colorer seulement le texte.
 *
 * @description
 * Le 2e element du tuple est un ECRASEMENT du `bgDecl` deja resolu, pas un
 * ajout : un degrade de premier plan detourne le canal `background-image`
 * (triade `background-clip: text`), et le premier plan l'emporte sur la
 * surface. `null` = ne rien ecraser.
 ********************************************************/
function resolveForeground (
    colorValue: TColor,
    bgColorValue: TColor,
    bgIntentFg: string | null,
    bgIsGradient: boolean
): [fgDecl: string | null, bgDeclOverride: string | null, clipText: boolean] {
    if (colorValue && isGradient(colorValue)) {
        const grad = resolveGradient(colorValue)

        if (grad) return ['color: transparent', `background-image: ${grad}`, true]

        return [null, null, false]
    }

    if (colorValue && isIntent(colorValue as string)) {
        /*********************************************************
         * Color-clash auto-contrast (regle transverse)
         *
         * @description
         * Quand le consommateur passe la MEME intention sur les deux axes
         * (`color="primary" bgColor="primary"`), peindre le fg avec
         * `tokenForegroundForIntent` rend la teinte propre de l'intention
         * (fgSubtle = primary.700) PAR-DESSUS la surface de cette meme
         * intention — teinte sur teinte, illisible (« violet sur violet »).
         * On bascule sur le token de contraste apparie au fond.
         ********************************************************/
        if (isSameIntentOnBothAxes(colorValue, bgColorValue, bgIntentFg)) {
            return [`color: ${bgIntentFg}`, null, false]
        }

        return [`color: ${tokenForegroundForIntent(colorValue as TIntent)}`, null, false]
    }

    if (colorValue && typeof colorValue === 'string' && isCssColor(colorValue)) {
        if (colorValue !== 'transparent') warnLegacyColor('color', colorValue)

        return [`color: ${colorValue}`, null, false]
    }

    if (!colorValue) {
        const autoFg = resolveAutoContrastForeground(bgColorValue, bgIntentFg, bgIsGradient)

        if (autoFg) return [autoFg, null, false]
    }

    return [null, null, false]
}


/*********************************************************
 * resolveColorStyles
 *
 * @description
 * CSS declarations of a `color` and `bgColor` pair for a given
 * state, including gradient text.
 *
 * @param color Text color.
 * @param bgColor Background color.
 * @param bgRole State whose color tokens are used.
 * @returns CSS declarations.
 *
 * @remarks
 * A `bgDeclOverride` (gradient foreground) replaces the background, it does
 * not add to it.
 ********************************************************/
export function resolveColorStyles (color: TColor | undefined, bgColor: TColor | undefined, bgRole: TBgFgRole): string[] {
    const [bgDeclBase, bgIntentFg, bgIsGradient] = resolveBackground(bgColor, bgRole)
    const [fgDecl, bgDeclOverride, clipText] = resolveForeground(color, bgColor, bgIntentFg, bgIsGradient)
    const bgDecl = bgDeclOverride ?? bgDeclBase

    const styles: string[] = []
    if (bgDecl) styles.push(bgDecl)
    if (fgDecl) styles.push(fgDecl)
    if (clipText) {
        styles.push('background-clip: text')
        styles.push('-webkit-background-clip: text')
    }
    return styles
}

/*********************************************************
 * resolveColorClasses
 *
 * @description
 * Utility classes of the resting state for intent values of `color`
 * and `bgColor`.
 *
 * @param color Text color.
 * @param bgColor Background color.
 * @returns Utility classes for the intent values.
 *
 * @remarks
 * Callers return `[]` on hover, active and disabled: the resolved token is
 * no longer the one the class names.
 ********************************************************/
export function resolveColorClasses (color: TColor | undefined, bgColor: TColor | undefined): string[] {
    const classes: string[] = []

    if (bgColor && isUtilityIntent(bgColor)) classes.push(`origam--bg-${bgColor}`)
    if (color && isUtilityIntent(color)) classes.push(`origam--color-${color}`)

    return classes
}
