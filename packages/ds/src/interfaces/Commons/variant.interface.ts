import type {
    TVariant,
    TVariantInput,
    TVariantName
} from '../../types/Commons/variant.type'

/*********************************************************
 * IActionVariantProps
 *
 * @description
 * Mixin props for ACTION-style surfaces (Btn, BtnGroup, BtnToggle…) — the
 * `VARIANT` enum taxonomy (`text/flat/elevated/tonal/outlined/plain/ghost`).
 *
 * @description
 * Split from the former single `IVariantProps` (#1050 / ADR-005 follow-up):
 * that mixin's union accepted BOTH this family's 7 values AND the input
 * family's 5, so every one of the 14 consumers silently accepted 3-5 values
 * it never implements (`underlined`/`filled`/`solo` here). Each family now
 * only names the vocabulary it actually renders.
 ********************************************************/
export interface IActionVariantProps<K extends string = 'origam-btn'> {
    variant?: TVariantName<K, TVariant>
}

/*********************************************************
 * IInputVariantProps
 *
 * @description
 * Mixin props for INPUT-style surfaces (Field and its descendants,
 * ConfirmWrapper) — the `VARIANT_INPUT` enum taxonomy
 * (`underlined/filled/solo/outlined/plain`).
 *
 * @description
 * See `IActionVariantProps` above for why this was split out.
 ********************************************************/
export interface IInputVariantProps<K extends string = 'origam-field'> {
    variant?: TVariantName<K, TVariantInput>
}

/*********************************************************
 * IOrigamVariantRegistry (#1849)
 *
 * @description
 * Registre AUGMENTABLE des noms de presets de variant declares par un
 * theme (`IOrigamTheme.variants`, ADR-005 D4). Vide par defaut : un projet
 * qui n'augmente rien garde exactement le vocabulaire natif.
 *
 * @description
 * Une cle par balise kebab (celle de `theme.variants`), une union de noms :
 *
 *     declare module 'origam/interfaces' {
 *         interface IOrigamVariantRegistry {
 *             'origam-btn': 'primary' | 'secondary' | 'danger'
 *         }
 *     }
 *
 * Un nom hors de cette union reste refuse par vue-tsc. Une cle ne peut
 * etre declaree qu'une fois : un module qui augmente deja `'origam-btn'`
 * est le seul a le faire.
 ********************************************************/
export interface IOrigamVariantRegistry {}
