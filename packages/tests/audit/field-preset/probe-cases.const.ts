/*********************************************************
 * Matrice du harnais field-preset (#1011)
 *
 * @description
 * Une cle `{composant}/{variant}/{surface}/{etat}` apparie l'avant et
 * l'apres : ne jamais changer le sens d'une cle entre deux mesures.
 *
 * @description
 * ⛔ Les surfaces `x-*` posent une prop que le preset pose AUSSI : la prop
 * explicite gagne, `--compare` compte ces ecarts a part.
 ********************************************************/
export const FIELD_PROBE_VARIANTS = [undefined, 'outlined', 'filled', 'solo', 'underlined', 'plain'] as const

export const FIELD_PROBE_COMPONENTS: Record<string, Record<string, unknown>> = {
    OrigamField: {},
    OrigamTextField: { modelValue: 'x' },
    OrigamPasswordField: { modelValue: 'x' },
    OrigamTextareaField: { modelValue: 'x' },
    OrigamSelect: { modelValue: 'a', items: ['a', 'b'] },
    OrigamFileField: {},
    OrigamNumberField: { modelValue: 3 },
    OrigamOtpInputField: { modelValue: '12', length: 2 },
    OrigamDatePickerField: {},
    OrigamColorPickerField: { modelValue: '#ff0000' }
}

export const FIELD_PROBE_STATES: Record<string, Record<string, unknown>> = {
    repos: {},
    focus: { focused: true },
    error: { error: true },
    'focus-error': { focused: true, error: true },
    disabled: { disabled: true },
    readonly: { readonly: true }
}

export const FIELD_PROBE_SURFACES: Record<string, Record<string, unknown>> = {
    color: { color: 'primary' },
    border: { border: '2px dashed red' },
    inline: { inline: true },
    shaped: { rounded: 'shaped' },
    actif: { active: { rounded: 'xl', elevation: 'lg', bgColor: '#1188cc' }, focused: true },
    loading: { loading: true },
    'x-bg': { bgColor: 'primary' },
    'x-raw': { bgColor: '#1188cc' },
    'x-elevation': { elevation: 'lg' },
    'x-rounded': { rounded: 'lg' }
}

/** Longhands seulement : un raccourci qui contient un `var()` se lit vide. */
export const FIELD_PROBE_PROPERTIES = [
    'background-color', 'background-image', 'color', 'opacity', 'box-shadow', 'backdrop-filter', 'display', 'transform',
    'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-style', 'border-bottom-style', 'border-left-style',
    'border-top-color', 'border-bottom-color', 'border-left-color',
    'border-top-left-radius', 'border-top-right-radius', 'border-bottom-right-radius', 'border-bottom-left-radius',
    'padding-left', 'padding-right', 'padding-top', 'width', 'height',
    'outline-width', 'outline-style', 'outline-color'
]

/** Forces par `CSS.forcePseudoState`, sur les cas sans surface (`nu`) : 40 s par identite sur la matrice entiere. */
export const FIELD_PROBE_PSEUDOS: Record<string, string[]> = { aucun: [], hover: ['hover'] }
