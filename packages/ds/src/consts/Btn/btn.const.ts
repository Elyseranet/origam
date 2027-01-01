import type { IBtnProps } from '../../interfaces/Btn/btn.interface'

import type { TVariant } from '../../types/Commons/variant.type'
import type { TVariantPresets } from '../../types/Commons/variant-preset.type'

/*********************************************************
 * BTN_VARIANT_PRESETS
 *
 * @description
 * ADR-005, #1027 — un variant de Btn est un sac de props, au rang le plus
 * faible de la chaine (site d'appel > theme > PRESET > `withDefaults`).
 * Chaque valeur porte la chaine `var()` de la regle CSS qu'elle remplace :
 * c'est par ces jetons que les themes de marque habillent leurs boutons.
 *
 * @description
 * ⛔ Les jetons `*-state` ne sont declares dans aucune feuille : ils
 * n'existent que sur un bouton survole, focalise, actif ou desactive
 * (`OrigamBtn.vue`, bloc « Variant states »), donc hors de ces etats le
 * repli s'applique. Un preset `hover: {…}` / `active: {…}` ne convient pas :
 * il ignore `:focus-visible`, disparait des que l'appelant passe
 * `active="true"`, et un `hover` objet n'emet plus `update:hover`.
 *
 * @description
 * ⛔ Ce que la table ne pose pas compte autant. `flat`, `text`, `tonal`,
 * `outlined` et `plain` n'ont pas d'ombre au repos : la regle de base n'en
 * peint aucune, donc rien a annuler. `border` ne porte pas de couleur (le
 * canal est `borderColor`) et pas d'espace dans son repli : `useBorder`
 * decoupe sur les espaces.
 ********************************************************/
export const BTN_VARIANT_PRESETS: TVariantPresets<TVariant, IBtnProps> = {
    /*********************************************************
     * flat
     *
     * @description
     * Props for a flat button: none.
     ********************************************************/
    flat: {},
    /*********************************************************
     * text
     *
     * @description
     * Props for a text button: background transparent at rest.
     ********************************************************/
    text: {
        bgColor: 'var(--origam-btn---background-color-text-state, transparent)'
    },
    /*********************************************************
     * elevated
     *
     * @description
     * Props for an elevated button: drop shadow.
     ********************************************************/
    elevated: {
        elevation: 'var(--origam-btn---box-shadow-elevated, var(--origam-shadow---md))'
    },
    /*********************************************************
     * tonal
     *
     * @description
     * Props for a tonal button: soft background, no shadow at rest.
     ********************************************************/
    tonal: {
        bgColor: 'var(--origam-btn---background-color-tonal-state, var(--origam-btn---background-color-tonal, var(--origam-color__surface---overlay)))',
        elevation: 'var(--origam-btn---box-shadow-tonal-state, none)',
        fontWeight: 'var(--origam-btn---font-weight-tonal-state, var(--origam-btn---font-weight))'
    },
    /*********************************************************
     * outlined
     *
     * @description
     * Props for an outlined button: transparent background at rest and a solid border.
     ********************************************************/
    outlined: {
        bgColor: 'var(--origam-btn---background-color-outlined-state, transparent)',
        border: 'var(--origam-btn---border-width-outlined,1px) solid',
        borderColor: 'var(--origam-btn---background-color-outlined-state, var(--origam-btn---border-color, currentColor))'
    },
    /*********************************************************
     * plain
     *
     * @description
     * Props for a plain button: transparent background and reduced opacity.
     ********************************************************/
    plain: {
        bgColor: 'transparent',
        opacity: 'var(--origam-btn---opacity-plain-state, var(--origam-btn---opacity-plain, var(--origam-opacity---70)))'
    },
    /*********************************************************
     * ghost
     *
     * @description
     * Props for a ghost button: translucent tinted background, border, glow shadow and backdrop blur.
     ********************************************************/
    ghost: {
        color: 'var(--origam-btn--ghost---color, var(--origam-btn---color, rgba(30, 30, 30, 0.87)))',
        bgColor: 'var(--origam-btn---background-color-ghost-state, var(--origam-btn---background-color-ghost, color-mix(in srgb, currentColor 10%, transparent)))',
        border: 'var(--origam-btn---border-width-ghost,1px) solid',
        borderColor: 'var(--origam-btn---border-color-ghost, color-mix(in srgb, currentColor 24%, transparent))',
        elevation: 'var(--origam-btn---box-shadow-ghost-state, var(--origam-btn---box-shadow-ghost, 0 0 0 1px color-mix(in srgb, currentColor 18%, transparent), 0 4px 18px 0 color-mix(in srgb, currentColor 28%, transparent), 0 1px 0 0 color-mix(in srgb, white 35%, transparent) inset))',
        backdropFilter: 'var(--origam-btn---backdrop-filter-ghost, blur(8px))'
    }
}

/*********************************************************
 * BTN_BORDER_COMPENSATION
 *
 * @description
 * Width taken back from the inline padding so an `outlined` / `ghost` button
 * is as wide as its borderless siblings. A side effect of the variant on
 * the box, not a paint a consumer would set: it has no prop.
 ********************************************************/
export const BTN_BORDER_COMPENSATION: Partial<Record<string, string>> = {
    /*********************************************************
     * outlined
     *
     * @description
     * Border width removed from the inline padding of outlined buttons, so they match borderless ones.
     ********************************************************/
    outlined: 'var(--origam-btn---border-width-outlined, var(--origam-border__width---thin))',
    /*********************************************************
     * ghost
     *
     * @description
     * Border width removed from the inline padding of ghost buttons, so they match borderless ones.
     ********************************************************/
    ghost: 'var(--origam-btn---border-width-ghost, var(--origam-border__width---thin))'
}
