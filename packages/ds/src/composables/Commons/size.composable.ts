import { SIZES_ARRAY } from '../../consts/Commons/size.const'
import type { ISizeProps } from '../../interfaces/Commons/size.interface'

import type { TSize } from '../../types/Commons/size.type'

import { convertToUnit } from '../../utils/Commons/commons.util'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'
import { computed, isRef } from 'vue'

/*********************************************************
 * LEGACY_SIZE_TO_UTILITY
 *
 * @description
 * Maps the `SIZES` names onto the rungs of the typographic utilities.
 *
 * @description
 * ⛔ `useSize` drives `width` and `height`, while these utilities drive
 * `font-size`. The class only suits components whose `size` also implies a
 * text scale; the others must not bind `sizeClasses`.
 ********************************************************/
const LEGACY_SIZE_TO_UTILITY: Readonly<Record<string, string>> = {
    'x-small': 'xs',
    'small': 'sm',
    'default': 'md',
    'large': 'lg',
    'x-large': 'xl'
}

/*********************************************************
 * useSize
 *
 * @description
 * Resolves the `size` prop: a known size emits a `{name}--size-{value}` class plus the
 * matching typographic utility class, while a custom number or CSS length emits inline `width`
 * and `height` through `convertToUnit`.
 *
 * Pour une valeur d'enum connue (`SIZES_ARRAY`), emet une classe
 * `{name}--size-{valeur}` PLUS, via `LEGACY_SIZE_TO_UTILITY`, la classe
 * utilitaire typographique `origam--text-{xs|sm|md|lg|xl}` correspondante.
 * Pour une valeur custom (nombre ou longueur CSS non reconnue de l'enum),
 * `sizeStyles` emet `width`/`height` inline via `convertToUnit` — jamais
 * les deux canaux a la fois pour une meme valeur.
 *
 * @description
 * ⛔ `useSize` pilote historiquement `width`/`height`, PAS `font-size` —
 * la classe `origam--text-*` n'est donc pertinente QUE pour un composant
 * dont `size` implique aussi une echelle typographique (Btn, Chip). Un
 * composant qui traite `size` comme une pure dimension de boite ne doit
 * pas consommer `sizeClasses` dans son `:class` : `sizeStyles` reste seul
 * autoritaire pour la geometrie.
 *
 * @description
 * ⛔ SURFACE ASYMETRIQUE — `sizeClasses` deballe un `Ref` (`isRef(props)
 * ? props.value : props.size`), `sizeStyles` lit `props.size` directement.
 * La signature ne type que `ISizeProps`, donc passer un `Ref` est
 * hors-contrat ; mais le premier canal l'accepte a moitie et le second
 * l'ignore. Mesure : `useSize(ref(24))` rend `{classes: [], styles: []}`
 * — inerte des deux cotes — quand `useSize({size: 24})` rend bien
 * `["width: 24px", "height: 24px"]`. Passer l'objet de props.
 *
 * @description
 * ⚠️ Aucune validation de la valeur custom : `size="zzz"` ne figure pas
 * dans `SIZES_ARRAY`, prend donc la branche inline et emet
 * `width: zzz` / `height: zzz` — deux declarations invalides, sans
 * avertissement. Meme absence de liste blanche que `useVariant`.
 *
 * @description
 * `typography = false` (#1538) : un conteneur (Dialog) dont `size` ne pilote
 * que la largeur n'emet pas `origam--text-*` — la typo reste celle du theme.
 *
 * @param typography Also add the matching text size utility class;
 * `true` by default.
 ********************************************************/
export function useSize (props: ISizeProps, name = getCurrentInstanceName(), typography = true) {
    const sizeClasses = computed(() => {
        const size = isRef(props) ? props.value : props.size
        const classes: string[] = []

        if (typeof size === 'string' && SIZES_ARRAY.includes(size as TSize)) {
            classes.push(`${name}--size-${size}`)

            /*********************************************************
             * Typographic utility
             *
             * @description
             * Only for the components that ask for it.
             ********************************************************/
            const utilityRung = LEGACY_SIZE_TO_UTILITY[size]
            if (typography && utilityRung) {
                classes.push(`origam--text-${utilityRung}`)
            }
        }

        return classes
    })

    const sizeStyles = computed(() => {
        const styles = []

        if (props.size && !SIZES_ARRAY.includes(props.size as TSize)) {
            styles.push(`width: ${convertToUnit(props.size)}`)
            styles.push(`height: ${convertToUnit(props.size)}`)
        }

        return styles
    })

    return {sizeStyles, sizeClasses}
}
