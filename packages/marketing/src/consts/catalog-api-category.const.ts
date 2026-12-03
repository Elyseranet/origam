/**
 * Familles des listes API (#1733) : types, enums, interfaces, consts et utils rangent leurs entrées dans les
 * 16 familles curées de `CATALOG_CATEGORY_ORDER`, comme /components et /composables. La `category` stockée (la source
 * en compte 211 : noms de composants, thèmes transverses, « Commons ») n'est plus affichée : elle se résout dans
 * l'ordre
 *   1. déjà une famille curée → elle-même ;
 *   2. nom d'un composant (`Alert`, `Btn`, `Chart`…) → la famille de ce composant ;
 *   3. thème transverse nommé → `CATALOG_API_CATEGORY_FAMILIES` ;
 *   4. `Commons` → première règle de `CATALOG_COMMONS_RULES` dont le motif reconnaît le NOM de l'entrée
 *      (« Commons » ne dit pas ce que l'entrée fait), sinon `CATALOG_COMMONS_FALLBACK`.
 *
 * ⚠️ Les règles de `Commons` lisent le nom : proposition à valider, comme celles des composables.
 */

/** Les listes dont la catégorie affichée est dérivée (le directive n'a qu'une catégorie, le composant garde la sienne). */
export const CATALOG_DERIVED_CATEGORY_KINDS: ReadonlyArray<string> = ['composable', 'type', 'enum', 'interface', 'const', 'util']

/** Thèmes transverses de la source → famille curée, d'après ce que les entrées font. */
export const CATALOG_API_CATEGORY_FAMILIES: Readonly<Record<string, string>> = {
    'Accessibility': 'Interaction & State',
    'Action & Command': 'Interaction & State',
    'Animation': 'Style & Theming',
    'Animation & Motion': 'Style & Theming',
    'Animation & Transition': 'Style & Theming',
    'Animation & Transitions': 'Style & Theming',
    'Behavior': 'Interaction & State',
    'Behaviour': 'Interaction & State',
    'Border & Shape': 'Style & Theming',
    'Browser & Runtime': 'Internals & Reactivity',
    'CSS Support': 'Utilities & Providers',
    'CssSupport': 'Utilities & Providers',
    'Chart & Map': 'Data Visualization',
    'Charts & Data Viz': 'Data Visualization',
    'Code & Syntax': 'Data Display',
    'Color': 'Style & Theming',
    'Color & A11y': 'Style & Theming',
    'Color & Contrast': 'Style & Theming',
    'Color & Intent': 'Style & Theming',
    'Color & Theming': 'Style & Theming',
    'Component Context': 'Internals & Reactivity',
    'Component Emits': 'Internals & Reactivity',
    'Component Internals': 'Internals & Reactivity',
    'Component Props': 'Internals & Reactivity',
    'Component Provide': 'Internals & Reactivity',
    'Component Slots': 'Internals & Reactivity',
    'Components': 'Internals & Reactivity',
    'Composable Options': 'Internals & Reactivity',
    'Composable Return': 'Internals & Reactivity',
    'Composable Returns': 'Internals & Reactivity',
    'Composables & Internals': 'Internals & Reactivity',
    'DOM': 'Internals & Reactivity',
    'Data & Filtering': 'Selection & Data',
    'Data & Items': 'Selection & Data',
    'Data & Models': 'Selection & Data',
    'Data & Selection': 'Selection & Data',
    'Data & State': 'Selection & Data',
    'Data Models': 'Selection & Data',
    'Data Shapes': 'Selection & Data',
    'Data Table': 'Data Display',
    'Data Visualisation': 'Data Visualization',
    'Date': 'Locale & Dates',
    'Date & Time': 'Locale & Dates',
    'Date Picker': 'Form & Input',
    'Design & Variants': 'Style & Theming',
    'Directives': 'Utilities & Providers',
    'Directives & Utilities': 'Utilities & Providers',
    'Disclosure': 'Navigation',
    'Display & Responsive': 'Layout & Structure',
    'Elevation & Shadows': 'Style & Theming',
    'Environment Detection': 'Internals & Reactivity',
    'Events & Emits': 'Interaction & State',
    'Events & Interaction': 'Interaction & State',
    'ExpensionPanel': 'Layout & Structure',
    'Feature Detection': 'Utilities & Providers',
    'Feedback & Notifications': 'Feedback & Status',
    'Form & Validation': 'Form & Input',
    'Forms & Inputs': 'Form & Input',
    'Group & Selection': 'Selection & Data',
    'Icons': 'Media',
    'Injection Keys': 'Internals & Reactivity',
    'Interaction': 'Interaction & State',
    'Interaction & Animation': 'Interaction & State',
    'Interaction & Events': 'Interaction & State',
    'Interaction & Gestures': 'Interaction & State',
    'Interactivity': 'Interaction & State',
    'Internal': 'Internals & Reactivity',
    'Internals': 'Internals & Reactivity',
    'Internationalisation': 'Locale & Dates',
    'Layout & Positioning': 'Layout & Structure',
    'Layout & Sizing': 'Layout & Structure',
    'Locale & RTL': 'Locale & Dates',
    'Locale & i18n': 'Locale & Dates',
    'Mask': 'Form & Input',
    'Motion & Parallax': 'Media',
    'Navigation & Disclosure': 'Navigation',
    'Navigation & Routing': 'Navigation',
    'Navigation & Scroll': 'Navigation',
    'Nuxt': 'Internals & Reactivity',
    'Nuxt / SSR': 'Internals & Reactivity',
    'Observers & Events': 'Scroll & Observers',
    'Overlay & Feedback': 'Overlay & Surface',
    'Overlay & Positioning': 'Overlay & Surface',
    'Overlay & Z-index': 'Overlay & Surface',
    'Performance': 'Internals & Reactivity',
    'Plugin & Configuration': 'Utilities & Providers',
    'Provide / Inject': 'Internals & Reactivity',
    'QR Code': 'Data Display',
    'Rendering': 'Internals & Reactivity',
    'Scroll': 'Scroll & Observers',
    'Shape': 'Style & Theming',
    'Shape & Appearance': 'Style & Theming',
    'Slots': 'Internals & Reactivity',
    'State & Interaction': 'Interaction & State',
    'Textarea': 'Form & Input',
    'Theme': 'Style & Theming',
    'Theme & Defaults': 'Style & Theming',
    'Theme & Mode': 'Style & Theming',
    'Theme & Tokens': 'Style & Theming',
    'Time & Calendar': 'Locale & Dates',
    'Touch & Gesture': 'Interaction & State',
    'Utilities': 'Utilities & Providers',
    'Utilities & Internals': 'Utilities & Providers',
    'Virtual Scroll': 'Scroll & Observers',
    'Visual Style': 'Style & Theming'
}

/** Famille d'une entrée `Commons` que ni son nom ni la table ne placent : une aide partagée. */
export const CATALOG_COMMONS_FALLBACK = 'Utilities & Providers'

/** Règles de nom pour la catégorie `Commons`, ordre = priorité. Le motif est insensible à la casse. */
export const CATALOG_COMMONS_RULES: ReadonlyArray<{ category: string; pattern: RegExp }> = [
    { category: 'Locale & Dates', pattern: /date|calendar|week|month|year|day|locale|i18n|rtl|timezone/i },
    { category: 'Scroll & Observers', pattern: /scroll|observer|intersect|touch|velocity|virtual|impulse|swipe|lazy|wheel/i },
    { category: 'Style & Theming', pattern: /colou?r|theme|elevation|shadow|round|radius|border|opacity|backdrop|density|typograph|font|letter_?spacing|line_?height|text_?(transform|align)|margin|padding|spacing|intent|hex|hsl|^t?lab$|contrast|darken|lighten|palette|css|style|variant|dimension|bg_?fg/i },
    { category: 'Layout & Structure', pattern: /layout|position|align|justify|anchor|display|breakpoint|z_?index|sticky|axis|inline|block|offset|flip|corner|side|viewport|resiz|drag|grid|stack|location/i },
    { category: 'Selection & Data', pattern: /filter|group|nested|select|items?|selection|sort|search/i },
    { category: 'Navigation', pattern: /link|route|router|href/i },
    { category: 'Feedback & Status', pattern: /loader|loading|message|status|toast|notif|snack/i },
    { category: 'Interaction & State', pattern: /hotkey|keyboard|focus|hover|event|activ|listener|delay|throttle|debounce|handler|click|gesture|state_?flag|press|shortcut/i },
    { category: 'Form & Input', pattern: /valid|mask|input|field|rule/i }
]
