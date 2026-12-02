/**
 * Métadonnées d'affichage des catégories (`doc_category`) : ordre curaté, icônes aquarelle (#1680).
 *
 * Les catégories elles-mêmes viennent des entrées ; ce fichier ne dit que COMMENT les montrer.
 * Les icônes sont des classes du sprite `origam-icons.css` (`og-g-*`, ou `og-c-*` via `catalogComponentIcon`).
 */

/** Catégories connues, dans l'ordre de la mosaïque ; les autres suivent par ordre alphabétique. */
export const CATALOG_CATEGORY_ORDER: ReadonlyArray<string> = [
    'Form & Input',
    'Data Display',
    'Data Visualization',
    'Layout & Structure',
    'Navigation',
    'Overlay & Surface',
    'Surface',
    'Feedback & Status',
    'Media',
    'Typography',
    'Utilities & Providers',
    'Style & Theming',
    'Selection & Data',
    'Interaction & State',
    'Scroll & Observers',
    'Locale & Dates',
    'Internals & Reactivity'
]

/** Icône exacte d'une catégorie nommée. */
export const CATALOG_CATEGORY_ICON_OVERRIDES: Readonly<Record<string, string>> = {
    'Form & Input': 'og-g-text-box',
    'Data Display': 'og-g-table',
    'Data Visualization': 'og-g-chart-growth',
    'Layout & Structure': 'og-g-grid-apps',
    'Navigation': 'og-g-compass',
    'Overlay & Surface': 'og-g-browser-window',
    'Surface': 'og-g-layers',
    'Feedback & Status': 'og-g-bell',
    'Media': 'og-g-gallery',
    'Typography': 'og-g-text-type',
    'Utilities & Providers': 'og-g-package',
    'Style & Theming': 'og-g-palette',
    'Selection & Data': 'og-g-selection',
    'Interaction & State': 'og-g-toggles',
    'Scroll & Observers': 'og-g-eye',
    'Locale & Dates': 'og-g-language',
    'Internals & Reactivity': 'og-g-cpu'
}

/** Repli par mot-clé pour les catégories de nature (« Color & Contrast », « Date & Time »…), ordre = priorité. */
export const CATALOG_CATEGORY_ICON_KEYWORDS: ReadonlyArray<readonly [RegExp, string]> = [
    [/chart|viz|visuali/i, 'og-g-chart-growth'],
    [/date|time|calendar/i, 'og-g-calendar'],
    [/data|model|item|selection/i, 'og-g-database'],
    [/form|input|valid|field/i, 'og-g-text-box'],
    [/color|theme|theming|shadow|elevation|shape|visual/i, 'og-g-palette'],
    [/anim|motion|transition/i, 'og-g-sparkles'],
    [/layout|grid|sizing|responsive|display/i, 'og-g-grid-apps'],
    [/navigation|scroll|disclosure/i, 'og-g-compass'],
    [/overlay|surface|z-index/i, 'og-g-browser-window'],
    [/feedback|notification|status/i, 'og-g-bell'],
    [/media|image|audio|video/i, 'og-g-gallery'],
    [/typo|text/i, 'og-g-text-type'],
    [/event|interaction|gesture|behavio/i, 'og-g-toggles'],
    [/i18n|locale|international/i, 'og-g-language'],
    [/provide|inject|key|internal|ssr|nuxt|runtime|environment|detection/i, 'og-g-cpu'],
    [/icon/i, 'og-g-star'],
    [/accessib|a11y/i, 'og-g-shield-check']
]
