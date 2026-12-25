/*********************************************************
 * BTN_PROBE_VARIANTS / BTN_PROBE_SURFACES / BTN_PROBE_STATES
 *
 * @description
 * La matrice des boutons isoles est le produit de ces trois tables. Une
 * cle `bouton/{variant}/{surface}/{etat}` apparie l'avant et l'apres : ne
 * jamais changer le sens d'une cle entre deux mesures.
 *
 * @description
 * ⛔ Les surfaces `x-*` posent une prop que le preset pose AUSSI. Depuis
 * ADR-005 la prop explicite gagne : leur ecart est attendu et `--compare`
 * les compte a part.
 ********************************************************/
export const BTN_PROBE_VARIANTS = [undefined, 'flat', 'text', 'elevated', 'tonal', 'outlined', 'plain', 'ghost'] as const

export const BTN_PROBE_SURFACES: Record<string, Record<string, unknown>> = {
    nu: {},
    color: { color: 'primary' },
    elevation: { elevation: 3 },
    border: { border: true },
    icon: { icon: 'mdi-home', 'aria-label': 'x', text: undefined },
    link: { href: '#x' },
    large: { size: 'large' },
    loading: { loading: true },
    'x-bg': { bgColor: 'primary' },
    'x-raw': { bgColor: '#1188cc' },
    'x-status': { status: 'success' },
    'x-tonal': { tonal: true, color: 'primary' },
    'x-border': { border: '2px dashed red' },
    'x-weight': { fontWeight: 'bold' }
}

export const BTN_PROBE_STATES: Record<string, Record<string, unknown>> = {
    repos: {},
    active: { active: true },
    disabled: { disabled: true },
    'active-disabled': { active: true, disabled: true }
}

/*********************************************************
 * BTN_PROBE_PROPERTIES
 *
 * @description
 * Longhands seulement : `getPropertyValue()` d'un raccourci dont la valeur
 * contient un `var()` rend une chaine vide.
 ********************************************************/
export const BTN_PROBE_PROPERTIES = [
    'background-color', 'background-image', 'color', 'opacity', 'box-shadow', 'backdrop-filter', 'font-weight',
    'border-top-width', 'border-right-width', 'border-bottom-width', 'border-left-width',
    'border-top-style', 'border-left-style', 'border-top-color', 'border-left-color',
    'border-top-left-radius', 'padding-left', 'padding-right', 'padding-top', 'width', 'height', 'cursor', 'outline-style'
]

/*********************************************************
 * BTN_PROBE_PSEUDOS
 *
 * @description
 * Forces par le protocole de debogage (`CSS.forcePseudoState`), donc sur
 * toutes les surfaces a la fois. `hover` envoie en plus un `mouseenter`,
 * car l'etat survole vit aussi en JS dans `useStateFlag`.
 ********************************************************/
export const BTN_PROBE_PSEUDOS: Record<string, string[]> = {
    aucun: [],
    hover: ['hover'],
    focus: ['focus', 'focus-visible']
}
