import { computed } from 'vue'

import { FONT_FAMILY } from '../../enums/Commons/font-family.enum'
import { FONT_SIZE } from '../../enums/Commons/font-size.enum'
import { FONT_WEIGHT } from '../../enums/Commons/font-weight.enum'
import { LETTER_SPACING } from '../../enums/Commons/letter-spacing.enum'
import { LINE_HEIGHT } from '../../enums/Commons/line-height.enum'
import type { ITypographyProps } from '../../interfaces/Commons/typography.interface'

/*********************************************************
 * TYPOGRAPHY_TOKEN_MAP
 *
 * @description
 * The props whose value is a token key, emitted as
 * `var(--origam-font__{group}---{value})`. `fontStyle` and `textTransform`
 * take the other channel, see `TYPOGRAPHY_PASSTHROUGH_MAP`.
 *
 * @description
 * A prop only shows when the SCSS of the component reads the matching
 * `--origam-{prefix}---{property}` variable. For a BEM child, `varPrefix` is
 * the full namespace of that child (`card__text`), and the styles go on the
 * element that owns the visible surface, never on a teleport root.
 *
 * @description
 * ⛔ Never declare the generic `--origam-{prefix}---font-size` token when the
 * component has one token per size. This name is the channel of the `fontSize`
 * prop: declared, it always resolves and flattens every size. Each size rule
 * reads the generic name first, with the token of the size as fallback.
 ********************************************************/
const TYPOGRAPHY_TOKEN_MAP = [
    ['fontFamily', 'font-family', 'font__family', FONT_FAMILY],
    ['fontSize', 'font-size', 'font__size', FONT_SIZE],
    ['fontWeight', 'font-weight', 'font__weight', FONT_WEIGHT],
    ['lineHeight', 'line-height', 'font__lineHeight', LINE_HEIGHT],
    ['letterSpacing', 'letter-spacing', 'font__letterSpacing', LETTER_SPACING]
] as const satisfies ReadonlyArray<readonly [keyof ITypographyProps, string, string, Record<string, string>]>

/*********************************************************
 * TYPOGRAPHY_PASSTHROUGH_MAP
 *
 * @description
 * Les props dont la valeur sort TELLE QUELLE dans
 * `--origam-{prefix}---{propriete}`, sans enveloppe `var()`. Table separee
 * de `TYPOGRAPHY_TOKEN_MAP` parce que les deux canaux ne font pas la meme
 * chose, et melanger les deux dans une seule table a trois colonnes
 * demanderait une colonne sentinelle que chaque lecteur devrait decoder.
 *
 * @description
 * ⛔ `font-style` n'est PAS une echelle de design. `italic` / `normal` /
 * `oblique` sont des mots-cles CSS ; aucun groupe `--origam-font__style---*`
 * n'existe dans `primitive.css` et il n'en faut pas. Passee par
 * `TYPOGRAPHY_TOKEN_MAP`, la valeur sortirait en
 * `var(--origam-font__style---italic)` — un nom que nulle feuille ne
 * declare, donc une declaration invalide qui ne peint rien.
 *
 * @description
 * Emis APRES le canal token dans `typographyStyles`, mais l'ordre est sans
 * effet ici : les deux canaux ecrivent des cles disjointes dans le meme
 * objet plat. L'ordre compterait si une prop appartenait aux deux tables —
 * ce que le type `keyof ITypographyProps` n'interdit pas, et qu'il ne faut
 * donc pas introduire.
 ********************************************************/
const TYPOGRAPHY_PASSTHROUGH_MAP = [
    ['fontStyle', 'font-style'],
    ['textTransform', 'text-transform']
] as const satisfies ReadonlyArray<readonly [keyof ITypographyProps, string]>

/*********************************************************
 * useTypography
 *
 * @description
 * For each of the five token typography props the consumer sets (`fontFamily`, `fontSize`,
 * `fontWeight`, `lineHeight`, `letterSpacing`), emits an inline custom property that repoints
 * to the matching primitive token. A prop left unset emits nothing, so the theme and the
 * variant stay in charge.
 *
 * Volet typographique de `useMargin`/`useBorder`/`useColor` : pour
 * chacune des cinq `ITypographyProps` de TOKEN (`fontFamily`, `fontSize`,
 * `fontWeight`, `lineHeight`, `letterSpacing`) que le consommateur a
 * fixee, emet une custom property inline `--origam-{varPrefix}---{prop}`
 * qui repointe vers le token primitif correspondant. Une prop non fixee
 * n'emet rien — le theme/la variante du composant garde la main.
 *
 * @description
 * La sixieme, `fontStyle`, passe par un canal PASSTHROUGH : sa valeur est
 * un mot-cle CSS rendu verbatim, sans enveloppe `var()`. Voir
 * `TYPOGRAPHY_PASSTHROUGH_MAP` pour le pourquoi.
 *
 * @description
 * INLINE UNIQUEMENT (pas de classe utilitaire — `origam-utilities.css`
 * n'a pas de famille `.origam--font-*`), et `typographyStyles` est un
 * objet PLAT `{ '--var': valeur }` (jamais un tableau) : `useStyle()`
 * (consomme par Btn) serialise le tableau de styles au premier niveau
 * seulement, un objet imbrique y fuirait en `[object Object]`. ⛔ Le
 * var GENERIQUE emis ici (`--origam-{prefix}---font-size`, sans suffixe)
 * est le canal via lequel `fontSize` ecrase une variante `size`/`density`
 * du composant — un token statique portant ce meme nom generique
 * ecraserait TOUJOURS la variante (bug historique Chip/Kbd) ; la SCSS du
 * composant doit lire ce generique EN PREMIER, avec le token par taille
 * en repli.
 *
 * @description
 * #1104 / #1018 : les cinq props de token acceptent aussi une valeur CSS
 * libre (`0.9375rem`, `var(--x)`) — seule une marche de leur enum est une cle
 * de token ; toute autre valeur sort verbatim.
 *
 * @param props Typography props to translate.
 * @param varPrefix Component prefix of the emitted CSS variables.
 ********************************************************/
export function useTypography (props: ITypographyProps, varPrefix: string) {

    const typographyStyles = computed(() => {
        const styles: Record<string, string> = {}

        for (const [propKey, cssProp, tokenGroup, rungs] of TYPOGRAPHY_TOKEN_MAP) {
            const value = props[propKey]

            if (value) {
                const isFree = !(Object.values(rungs) as string[]).includes(String(value))
                styles[`--origam-${varPrefix}---${cssProp}`] = isFree ? String(value) : `var(--origam-${tokenGroup}---${value})`
            }
        }

        for (const [propKey, cssProp] of TYPOGRAPHY_PASSTHROUGH_MAP) {
            const value = props[propKey]

            if (value) {
                styles[`--origam-${varPrefix}---${cssProp}`] = String(value)
            }
        }

        return Object.keys(styles).length ? styles : null
    })

    return { typographyStyles }
}
