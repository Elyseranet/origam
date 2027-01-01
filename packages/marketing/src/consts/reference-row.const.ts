import { CUSTOMIZE_PREVIEW, EXPOSED_KIND } from '~/enums/reference-row.enum'

/** Libellé (clé i18n + repli) du badge de nature d'un membre exposé. */
export const EXPOSED_KIND_LABELS: Record<EXPOSED_KIND, { key: string, fallback: string }> = {
    [EXPOSED_KIND.METHOD]: { key: 'components.detail.exposed.kind_method', fallback: 'method' },
    [EXPOSED_KIND.REACTIVE]: { key: 'components.detail.exposed.kind_reactive', fallback: 'reactive' },
    [EXPOSED_KIND.VALUE]: { key: 'components.detail.exposed.kind_value', fallback: 'value' }
}

/** Types qui font d'un membre exposé un état réactif (`Ref<…>`, `ComputedRef<…>`…). */
export const EXPOSED_REACTIVE_TYPE = /^(?:Readonly<)?(?:Ref|ComputedRef|ShallowRef|WritableComputedRef)</

/** Propriété que gouverne une variable CSS, lue dans son dernier segment (`--origam-btn---border-radius` → `border-radius`). */
export const CUSTOMIZE_PREVIEW_PATTERNS: Array<{ kind: CUSTOMIZE_PREVIEW, pattern: RegExp }> = [
    { kind: CUSTOMIZE_PREVIEW.RADIUS, pattern: /radius/ },
    { kind: CUSTOMIZE_PREVIEW.SHADOW, pattern: /shadow/ },
    { kind: CUSTOMIZE_PREVIEW.COLOR, pattern: /(?:^|-)(?:color|bg|background-color|background|fill|stroke)$/ }
]

/** Valeur par défaut d'une variable CSS qui renvoie à un jeton sémantique : `{color.action.secondary.bg}`. */
export const CUSTOMIZE_TOKEN_REF = /^\{([^{}]+)\}$/

/** À partir de ce nombre de props sans description dans un groupe, elles se replient en une seule ligne (§4.2). */
export const ROW_LIST_FOLD_MIN = 2

/**
 * Constants and types whose entries are data, not API (#1687): icon paths, generated token names, a day
 * per locale and map geometry. Their rows carry no description by decision, so the page does not
 * announce one as missing.
 */
export const REFERENCE_DATA_SYMBOLS = ['MDI_ICONS', 'TTokenName', 'FIRST_DAY', 'WORLD_GEOGRAPHIC_DATA', 'WORLD_MAP_PATHS', 'COUNTRY_CENTROIDS']
