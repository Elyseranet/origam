/**
 * Catégorisation des composables (#1680).
 *
 * 104 composables sur 149 n'ont pas de `category` et 89 vivent dans le dossier `Commons`.
 * Règle, dans l'ordre :
 *   1. domaine ≠ `Commons` → catégorie du composant homonyme (`Audio` → `Media`),
 *      sinon la table `COMPOSABLE_DOMAIN_CATEGORIES` ci-dessous ;
 *   2. domaine `Commons` → première règle de `COMPOSABLE_COMMONS_RULES` dont le motif
 *      reconnaît le nom ;
 *   3. sinon `COMPOSABLE_FALLBACK_CATEGORY`.
 *
 * ⚠️ Les règles de `Commons` lisent le NOM, pas le graphe d'usage : elles sont une proposition
 * à valider par le propriétaire (cf. tests, qui épinglent le résultat sur les 89 noms).
 */

/** Domaines sans composant homonyme, ou dont le composant porte un autre nom. */
export const COMPOSABLE_DOMAIN_CATEGORIES: Readonly<Record<string, string>> = {
    CssSupport: 'Utilities & Providers',
    Mask: 'Form & Input',
    Media: 'Media',
    Textarea: 'Form & Input',
    Theme: 'Style & Theming'
}

/** Catégorie d'un composable que ni son domaine ni son nom ne placent. */
export const COMPOSABLE_FALLBACK_CATEGORY = 'Internals & Reactivity'

/** Règles de nom pour le domaine `Commons`, ordre = priorité. */
export const COMPOSABLE_COMMONS_RULES: ReadonlyArray<{ category: string; pattern: RegExp }> = [
    { category: 'Form & Input', pattern: /^useValidation$/ },
    { category: 'Feedback & Status', pattern: /^use(Loader|Message|Status)$/ },
    { category: 'Media', pattern: /^useAudio$/ },
    { category: 'Style & Theming', pattern: /^use(Background|Text|Both)?Color(Effect)?$|^use(Border|Rounded|Elevation|Margin|Padding|Dimension|Opacity|Backdrop|Density|Size|Typography|TeleportTypography|Variant|StateEffect|Style|StyleTag)$/ },
    { category: 'Layout & Structure', pattern: /^use(CreateLayout|LayoutItem|LayoutMain|Display|Location|LocationStrategies|Position|Sticky|DragResizer|Rtl)$/ },
    { category: 'Scroll & Observers', pattern: /^use(Scroll|Scrolling|ScrollStrategies|GoTo|IntersectionObserver|ResizeObserver|Virtual|Velocity|Touch|Lazy)$/ },
    { category: 'Selection & Data', pattern: /^use(Group|GroupItem|GroupSiblingLink|Nested|NestedGroupActivator|NestedItem|Items|Filter|Adjacent|AdjacentInner)$/ },
    { category: 'Navigation', pattern: /^use(Link|Route|Router|SelectLink)$/ },
    { category: 'Locale & Dates', pattern: /^use(Locale|Date|DatePickerCalendar)$/ },
    { category: 'Interaction & State', pattern: /^use(Activator|Active|Focus|Hover|Hotkey|EventListener|Delay|ThrottleFn|StateFlag|BackButton|AccessibleCommand|PopupDialogAria)$/ }
]
