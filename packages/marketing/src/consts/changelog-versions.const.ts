import type { IChangelogVersion } from '~/interfaces/changelog.interface'

/**
 * CHANGELOG_VERSIONS — every release documented in the repository's CHANGELOG.md.
 *
 * GÉNÉRÉ depuis /CHANGELOG.md par packages/marketing/scripts/generate-changelog.mjs.
 * NE PAS ÉDITER À LA MAIN — toute modification est écrasée. Régénérer via:
 *   npm run changelog:generate -w @origam/marketing
 * La dérive est gardée par:
 *   npm run changelog:generate:check -w @origam/marketing   (exit 1 si périmé)
 *
 * Chaque chaîne est une PAIRE clé/repli (convention maison "*Key" / "*Fallback",
 * cf. scripts/i18n-check.mjs). `useT().t(key, fallback)` rend la traduction
 * quand la clé existe dans la locale active, sinon le repli anglais extrait ici.
 * Traduire une version = AJOUTER sa clé dans en.json / fr.json. Rien à
 * régénérer, et les traductions à la main ne sont jamais écrasées.
 */
export const CHANGELOG_VERSIONS: IChangelogVersion[] = [
    {
        // extracted from CHANGELOG.md
        version: '2.55.2',
        date: '2027-01-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2552.summary',
        summaryFallback: '1 addition and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2552.h1', textFallback: 'Module Nuxt : autoImport: \'components\' importe les composants sans les composables, pour une application qui a déjà son propre useTheme (#2140).' },
            { type: 'fixed', textKey: 'changelog.versions.v2552.h2', textFallback: 'sass est maintenant déclaré en peer obligatoire : un projet neuf construit sans l\'installer à la main (#2143).' },
            { type: 'fixed', textKey: 'changelog.versions.v2552.h3', textFallback: 'parseColor : l\'erreur affiche la couleur reçue quand c\'est un objet, au lieu de [object Object] (#781).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.55.1',
        date: '2027-01-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2551.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2551.h1', textFallback: 'Types : un projet TypeScript sans vue-router, en skipLibCheck: false, n\'a plus d\'erreur venant d\'Origam (#2121).' },
            { type: 'fixed', textKey: 'changelog.versions.v2551.h2', textFallback: 'OrigamBottomNav : un thème peut de nouveau régler la largeur des boutons avec texte (#367).' },
            { type: 'fixed', textKey: 'changelog.versions.v2551.h3', textFallback: 'Documentation dans l\'éditeur : les valeurs des enums, des types et des constantes ont une description (#1687).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.55.0',
        date: '2027-01-01',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2550.summary',
        summaryFallback: '4 additions, 4 changes, 8 fixes and 2 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2550.h1', textFallback: 'les icônes par défaut sont des SVG intégrés' },
            { type: 'deprecated', textKey: 'changelog.versions.v2550.h2', textFallback: 'props et slots sans effet retirés' },
            { type: 'changed', textKey: 'changelog.versions.v2550.h3', textFallback: 'OrigamDataTable : le pied affiche le numéro de page par défaut. :show-current-page="false" le masque ; avant, c\'était l\'inverse (#2103).' },
            { type: 'added', textKey: 'changelog.versions.v2550.h4', textFallback: 'OrigamBtnGroup : --origam-btn-group__btn---border-radius règle le rayon des segments (#2095).' },
            { type: 'fixed', textKey: 'changelog.versions.v2550.h5', textFallback: 'OrigamBottomNav : l\'élément sélectionné est annoncé aux lecteurs d\'écran avec aria-current="page" (#2093).' },
            { type: 'changed', textKey: 'changelog.versions.v2550.h6', textFallback: 'OrigamInfiniteScroll : « No more » n\'apparaît qu\'après done(\'empty\'), et le slot error qu\'après done(\'error\'), du côté concerné.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.54.3',
        date: '2027-01-01',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2543.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2543.h1', textFallback: 'OrigamBtnToggle : chaque bouton annonce aux lecteurs d\'écran s\'il est choisi (aria-pressed).' },
            { type: 'fixed', textKey: 'changelog.versions.v2543.h2', textFallback: 'OrigamCommandPalette : le champ de recherche montre un contour quand il a le focus au clavier (#2090).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.54.2',
        date: '2026-12-31',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2542.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2542.h1', textFallback: 'Rendu serveur : les pages avec plusieurs boutons sont plus légères.' },
            { type: 'fixed', textKey: 'changelog.versions.v2542.h2', textFallback: 'OrigamBreadcrumb : le fil d\'Ariane passe à la ligne sur un écran étroit au lieu de sortir de l\'écran (#2086).' },
            { type: 'fixed', textKey: 'changelog.versions.v2542.h3', textFallback: 'Types : charger les styles avec import(\'origam/styles\') ou import(\'origam/tokens/css/light\') ne donne plus d\'erreur TypeScript (#2083).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.54.1',
        date: '2026-12-30',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2541.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2541.h1', textFallback: 'Paquet : vue-tsc ne sort plus des milliers d\'erreurs venant de node_modules/origam chez les projets qui utilisent Origam.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.54.0',
        date: '2026-12-30',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2540.summary',
        summaryFallback: '5 additions, 2 fixes and 2 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2540.h1', textFallback: 'cinq props variant structurelles sont renommées' },
            { type: 'deprecated', textKey: 'changelog.versions.v2540.h2', textFallback: 'les variants d\'un thème ne valent plus que pour ce thème' },
            { type: 'added', textKey: 'changelog.versions.v2540.h3', textFallback: 'OrigamPage : une colonne avec en-tête, contenu et pied de page, et un seul repère main (#1713).' },
            { type: 'fixed', textKey: 'changelog.versions.v2540.h4', textFallback: 'OrigamForm : disabled et readonly atteignent les champs du formulaire (#1712).' },
            { type: 'added', textKey: 'changelog.versions.v2540.h5', textFallback: 'OrigamSection : une section nommée par son titre, avec les schémas hero, split, centered et full-bleed (#1714).' },
            { type: 'fixed', textKey: 'changelog.versions.v2540.h6', textFallback: 'OrigamMain : placé dans un autre main, il rend une div.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.53.0',
        date: '2026-12-30',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2530.summary',
        summaryFallback: '4 additions, 1 change, 3 fixes and 2 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2530.h1', textFallback: 'la prop flat d\'OrigamBtn est retirée' },
            { type: 'deprecated', textKey: 'changelog.versions.v2530.h2', textFallback: 'trois variables CSS de l\'image d\'OrigamAppBar sont retirées' },
            { type: 'added', textKey: 'changelog.versions.v2530.h3', textFallback: 'OrigamRadioGroup : la prop segmented affiche les choix côte à côte dans une piste, en CSS seul.' },
            { type: 'fixed', textKey: 'changelog.versions.v2530.h4', textFallback: 'OrigamAppBar : les variables --origam-app-bar---* agissent (#2064).' },
            { type: 'changed', textKey: 'changelog.versions.v2530.h5', textFallback: 'La bibliothèque est compilée avec Vue 3.5.48.' },
            { type: 'added', textKey: 'changelog.versions.v2530.h6', textFallback: 'OrigamChip : la prop variant (flat, tonal, outlined, text, status), un preset de props qu\'un thème peut redéfinir.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.52.0',
        date: '2026-12-25',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2520.summary',
        summaryFallback: '4 additions, 3 fixes and 2 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2520.h1', textFallback: 'le variant d\'OrigamBtn et d\'OrigamBtnGroup est un preset de props' },
            { type: 'deprecated', textKey: 'changelog.versions.v2520.h2', textFallback: 'trois variables CSS audio sont retirées' },
            { type: 'added', textKey: 'changelog.versions.v2520.h3', textFallback: 'OrigamBtn : la prop opacity (#1027).' },
            { type: 'fixed', textKey: 'changelog.versions.v2520.h4', textFallback: 'OrigamBracket : les en-têtes, la diagonale et les survols suivent les couleurs du thème, et sont lisibles en mode sombre.' },
            { type: 'added', textKey: 'changelog.versions.v2520.h5', textFallback: 'OrigamBtn et OrigamBtnGroup : les props backdropBlur et backdropFilter (#1027).' },
            { type: 'fixed', textKey: 'changelog.versions.v2520.h6', textFallback: 'La liste d\'OrigamSelect porte le nom du champ quand il vient d\'un <label for> extérieur (#2061).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.51.0',
        date: '2026-12-24',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2510.summary',
        summaryFallback: '9 additions, 7 changes, 11 fixes and 3 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2510.h1', textFallback: '67 props sans effet sont retirées' },
            { type: 'deprecated', textKey: 'changelog.versions.v2510.h2', textFallback: 'le slot #action d\'OrigamSnackbar reçoit une ref' },
            { type: 'deprecated', textKey: 'changelog.versions.v2510.h3', textFallback: 'les menus suivent le patron clavier WAI-ARIA' },
            { type: 'added', textKey: 'changelog.versions.v2510.h4', textFallback: 'OrigamMenu rend les séparateurs et sous-titres décrits dans items (itemType), et transmet aux lignes lines, slim, nav, ripple, itemTitle, itemProps…' },
            { type: 'fixed', textKey: 'changelog.versions.v2510.h5', textFallback: 'Entrée et Espace déclenchent un bouton placé dans un slot prepend ou append, dont le bouton de fermeture d\'OrigamDialog (#2050).' },
            { type: 'changed', textKey: 'changelog.versions.v2510.h6', textFallback: 'Changement de rendu, mode clair' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.33',
        date: '2026-12-24',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25033.summary',
        summaryFallback: 'La 2.50.32 n\'a jamais été publiée sur npm : cette version contient aussi son contenu.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v25033.h1', textFallback: 'useStateEffect prend un objet d\'options' },
            { type: 'deprecated', textKey: 'changelog.versions.v25033.h2', textFallback: 'les jetons --origam-snackbar-group__item---* sont supprimés' },
            { type: 'added', textKey: 'changelog.versions.v25033.h3', textFallback: 'OrigamSelect transmet les slots #message et #messages à son champ (#2043).' },
            { type: 'fixed', textKey: 'changelog.versions.v25033.h4', textFallback: 'OrigamSnackbarGroup n\'écrase plus les jetons de ses items (#607).' },
            { type: 'changed', textKey: 'changelog.versions.v25033.h5', textFallback: 'La bibliothèque est compilée avec Vue 3.5.47.' },
            { type: 'added', textKey: 'changelog.versions.v25033.h6', textFallback: 'OrigamSwitch : le jeton --origam-switch__thumb---size-checked règle la taille du pouce coché.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.32',
        date: '2026-12-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25032.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25032.h1', textFallback: 'Les props padding, margin et elevation à valeur d\'échelle gagnent désormais toujours sur la règle par défaut du composant, quel que soit l\'ordre des…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.31',
        date: '2026-12-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25031.summary',
        summaryFallback: '2 changes and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25031.h1', textFallback: 'Les surcharges d\'une application regagnent sur le CSS par défaut des composants, quel que soit l\'ordre d\'injection des feuilles (#2017).' },
            { type: 'changed', textKey: 'changelog.versions.v25031.h2', textFallback: 'Avatar, Btn, Field, Input et Kbd n\'émettent plus la classe utilitaire origam--text-* pour leur prop de taille.' },
            { type: 'changed', textKey: 'changelog.versions.v25031.h3', textFallback: 'Un nouveau garde, unscoped-defaults, impose cette forme à toute nouvelle règle par défaut.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.30',
        date: '2026-12-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25030.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25030.h1', textFallback: 'OrigamBracket accepte une prop connectors (vraie par défaut). :connectors="false" masque les connecteurs entre les tours (#1282).' },
            { type: 'fixed', textKey: 'changelog.versions.v25030.h2', textFallback: 'OrigamBracket n\'impose plus sa mise en page (#1282).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.29',
        date: '2026-12-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25029.summary',
        summaryFallback: '2 additions and 1 change. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25029.h1', textFallback: 'OrigamList sait limiter l\'affichage et déplier le reste (#1171). - Nouvelles props et nouveau slot : limit (pour items uniquement), v-model:expanded…' },
            { type: 'changed', textKey: 'changelog.versions.v25029.h2', textFallback: 'OrigamMenu n\'expose pas limit, expanded ni columns, hérités d\'IListProps.' },
            { type: 'added', textKey: 'changelog.versions.v25029.h3', textFallback: 'OrigamList accepte columns et gap, sous les mêmes formes qu\'OrigamGrid, pour disposer ses items en colonnes sans les sortir de la liste (#1170).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.28',
        date: '2026-12-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25028.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v25028.h1', textFallback: 'Rupture. Le module Nuxt est désormais en mode lite par défaut (#1130).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.27',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25027.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25027.h1', textFallback: 'Un rounded posé sur origam-btn par le thème ne s\'applique plus aux boutons icônes internes de Clipboard, DatePicker (jours), Video, Audio et…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.26',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25026.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25026.h1', textFallback: 'origam-code rend maintenant son code dans le HTML serveur, échappé, dans pre > code.' },
            { type: 'fixed', textKey: 'changelog.versions.v25026.h2', textFallback: 'Une dimension à 0 (width, minWidth, height, maxHeight…) produit maintenant 0px au lieu d\'être ignorée.' },
            { type: 'fixed', textKey: 'changelog.versions.v25026.h3', textFallback: 'OrigamImg ne pose plus display:none sur l\'<img> pendant un rendu serveur, même quand un window global existe (jsdom, shims edge).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.25',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25025.summary',
        summaryFallback: '2 changes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v25025.h1', textFallback: 'origam-btn, origam-input (donc origam-radio, origam-checkbox…) et origam-avatar chargent OrigamAvatar et OrigamImg seulement quand un avatar ou une…' },
            { type: 'changed', textKey: 'changelog.versions.v25025.h2', textFallback: 'Outillage : le dépôt passe à npm comme gestionnaire de référence (#1954).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.24',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25024.summary',
        summaryFallback: '1 change and 1 breaking or removed item. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v25024.h1', textFallback: 'Refactor sans changement de comportement : les 14 fonctions vides de packages/ds/src passent par le helper partagé noop.' },
            { type: 'deprecated', textKey: 'changelog.versions.v25024.h2', textFallback: 'OrigamChartCartesian : suppression du listener @mouseup vide posé sur le SVG.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.23',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25023.summary',
        summaryFallback: '1 addition and 1 change. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25023.h1', textFallback: 'origam-select : le slot selection reçoit maintenant { item, index } et se rend une fois par valeur choisie, comme le slot chip.' },
            { type: 'changed', textKey: 'changelog.versions.v25023.h2', textFallback: 'Refactor sans changement de comportement : la complexité de expandRecurrence (rrule.util.ts) repasse sous le seuil de 15, et les lectures void qui…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.22',
        date: '2026-12-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25022.summary',
        summaryFallback: '1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25022.h1', textFallback: 'Une zone claire (data-mode="light" ou data-theme="light") dans une page sombre ne remet plus à zéro les jetons de taille et de forme réglés par le…' },
            { type: 'fixed', textKey: 'changelog.versions.v25022.h2', textFallback: 'Dépendance de développement : l\'override vite@8 monte à ^8.3.7, à cause de la faille critique GHSA-p4f5-76q4-ffq7 (serveur de dev exposé sur le…' },
            { type: 'changed', textKey: 'changelog.versions.v25022.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v25022.h4', textFallback: 'origam-list utilisé comme simple liste (contenu en slot, sans items) ne charge plus le code des listes pilotées par items (OrigamListChildren…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.21',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25021.summary',
        summaryFallback: '1 addition, 1 change and 4 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25021.h1', textFallback: 'Une zone sombre (origam-theme-provider en mode="dark") ne remet plus à zéro les jetons de taille et de forme réglés par le thème sur la racine.' },
            { type: 'added', textKey: 'changelog.versions.v25021.h2', textFallback: 'Jeton --origam-snackbar-item__action---border-radius (vaut var(--origam-radius---sm)) pour le rayon des boutons d\'une Snackbar (#1523).' },
            { type: 'changed', textKey: 'changelog.versions.v25021.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v25021.h4', textFallback: 'origam-main n\'écrit plus en ligne les décalages left / right / top / bottom qui valent 0px.' },
            { type: 'fixed', textKey: 'changelog.versions.v25021.h5', textFallback: 'origam-title verrouille sa couleur face à v-contrast dès qu\'une color est posée, comme origam-btn (#1962).' },
            { type: 'fixed', textKey: 'changelog.versions.v25021.h6', textFallback: 'Les boutons internes de BottomNav, InfiniteScroll, Dialog, DialogConfirmation, Snackbar, TextareaField (barre riche) et du retour drilldown des…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.20',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25020.summary',
        summaryFallback: '1 addition, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25020.h1', textFallback: 'Module Nuxt en lite: true : la feuille d\'entrée ne porte plus les jetons de tous les composants.' },
            { type: 'added', textKey: 'changelog.versions.v25020.h2', textFallback: 'Option lite: { includeTokens: [\'card\'] } du module Nuxt : elle force des familles de jetons de composant dans la feuille d\'entrée, pour le CSS d\'une…' },
            { type: 'changed', textKey: 'changelog.versions.v25020.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.19',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25019.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25019.h1', textFallback: 'OrigamThemeProvider avec seulement mode (theme reste à auto) garde la marque de l\'app.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.18',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25018.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25018.h1', textFallback: 'OrigamChip accepte les props de dimension (height, minHeight, maxHeight, width, minWidth, maxWidth).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.17',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25017.summary',
        summaryFallback: '2 changes and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25017.h1', textFallback: 'OrigamAvatar ne rend plus de <div> : __wrapper, __image, __icon et __text sont des <span>, et l\'origam-img intégré reçoit tag="span".' },
            { type: 'changed', textKey: 'changelog.versions.v25017.h2', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'changed', textKey: 'changelog.versions.v25017.h3', textFallback: 'Dépendances de développement du groupe vue : vue-tsc 3.4.1, vue-router 5.7.1, @vitejs/plugin-vue 6.1.1, vue-eslint-parser 10.5.1, vue-sfc-transformer…' },
            { type: 'fixed', textKey: 'changelog.versions.v25017.h4', textFallback: 'OrigamListItem et OrigamBreadcrumbItem en lien : un :active="false" explicite désactive l\'état actif sur la page ciblée, comme OrigamBtn depuis…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.16',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25016.summary',
        summaryFallback: '1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25016.h1', textFallback: 'OrigamBtn en lien (to) : un :active="false" explicite désactive l\'état actif sur la page ciblée.' },
            { type: 'changed', textKey: 'changelog.versions.v25016.h2', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v25016.h3', textFallback: 'OrigamBtn : le text-indent de __content suit l\'interlettrage réel du bouton.' },
            { type: 'fixed', textKey: 'changelog.versions.v25016.h4', textFallback: 'OrigamChip : __filter, __prepend, __content et __append sont rendus en <span> au lieu de <div>.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.15',
        date: '2026-12-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25015.summary',
        summaryFallback: '1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25015.h1', textFallback: 'useStyle en SSR : une fois les feuilles serveur reprises, un montage ne parcourt plus le DOM.' },
            { type: 'changed', textKey: 'changelog.versions.v25015.h2', textFallback: 'Dépendances de développement : vue 3.5.47, ainsi que les lots dependabot vite-and-test, lint, shiki et @types/node (PR #1931).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.14',
        date: '2026-12-15',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25014.summary',
        summaryFallback: '1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v25014.h1', textFallback: 'useStyle en SSR : le serveur rend une seule balise <style id="origam-style-shared"> au lieu d\'une balise par instance.' },
            { type: 'changed', textKey: 'changelog.versions.v25014.h2', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.13',
        date: '2026-12-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25013.summary',
        summaryFallback: '2 additions, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25013.h1', textFallback: 'OrigamCard : prop stretchedLink, qui rend toute la carte cliquable avec href ou to.' },
            { type: 'fixed', textKey: 'changelog.versions.v25013.h2', textFallback: 'OrigamPagination (#1278) : - withInfo garde la liste de pages au lieu de la réduire à la page courante ; - la page active en mode neutre reste…' },
            { type: 'changed', textKey: 'changelog.versions.v25013.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'added', textKey: 'changelog.versions.v25013.h4', textFallback: 'OrigamPagination : - prop showPrevNext (par défaut true), pour masquer les boutons précédent / suivant ; - jeton…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.12',
        date: '2026-12-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25012.summary',
        summaryFallback: '1 addition, 1 change and 5 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25012.h1', textFallback: 'OrigamBtn : prop overlay (par défaut true). overlay=false coupe le voile d\'état au survol, au focus clavier et à l\'état actif.' },
            { type: 'fixed', textKey: 'changelog.versions.v25012.h2', textFallback: 'useStyle écrit toutes ses règles dans une seule feuille <style id="origam-style-shared">, au lieu d\'une balise par instance de composant.' },
            { type: 'changed', textKey: 'changelog.versions.v25012.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v25012.h4', textFallback: 'Champs : aria-invalid et aria-describedby posés après le montage sont enfin répercutés sur OrigamTextareaField, OrigamCheckbox, OrigamRadio…' },
            { type: 'fixed', textKey: 'changelog.versions.v25012.h5', textFallback: 'OrigamOtpInputField : ces deux attributs arrivent sur les cases de saisie, et non plus sur le champ caché qu\'aucun lecteur d\'écran ne parcourt…' },
            { type: 'fixed', textKey: 'changelog.versions.v25012.h6', textFallback: 'OrigamImg : une image cover remplit de nouveau une boîte à hauteur explicite sans ratio (#1891).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.11',
        date: '2026-12-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25011.summary',
        summaryFallback: '2 additions, 1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25011.h1', textFallback: 'OrigamTable : jeton --origam-table__caption---font-weight pour la graisse de la légende visible.' },
            { type: 'fixed', textKey: 'changelog.versions.v25011.h2', textFallback: 'OrigamWatermark : la couleur d\'un filigrane texte suit les jetons et le thème, en clair comme en sombre.' },
            { type: 'changed', textKey: 'changelog.versions.v25011.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'added', textKey: 'changelog.versions.v25011.h4', textFallback: 'rounded : en développement, une valeur hors de l\'échelle (pill, par exemple) déclenche un avertissement, une seule fois par composant et par valeur.' },
            { type: 'fixed', textKey: 'changelog.versions.v25011.h5', textFallback: 'useGroup (Tabs, ChipGroup, BtnToggle, ItemGroup…) : un groupe obligatoire sans v-model sélectionne son premier élément dès le rendu serveur.' },
            { type: 'fixed', textKey: 'changelog.versions.v25011.h6', textFallback: 'Types de valeur typographique (TFontFamilyValue, TFontWeightValue, TLineHeightValue, TLetterSpacingValue) : TAnyString remplace string & {}, que…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.10',
        date: '2026-12-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v25010.summary',
        summaryFallback: '2 additions, 1 change, 5 fixes and 1 breaking or removed item. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v25010.h1', textFallback: 'OrigamSlideGroup / OrigamChipGroup : prop wrap.' },
            { type: 'fixed', textKey: 'changelog.versions.v25010.h2', textFallback: 'useTypography laisse passer une valeur var() ou libre sur fontFamily, fontWeight, lineHeight et letterSpacing.' },
            { type: 'changed', textKey: 'changelog.versions.v25010.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'deprecated', textKey: 'changelog.versions.v25010.h4', textFallback: 'OrigamChipGroup : la prop column, qui n\'avait aucun effet.' },
            { type: 'added', textKey: 'changelog.versions.v25010.h5', textFallback: 'Typographie : types TFontFamilyValue, TFontWeightValue, TLineHeightValue, TLetterSpacingValue, sur le modèle de TFontSizeValue (#1018).' },
            { type: 'fixed', textKey: 'changelog.versions.v25010.h6', textFallback: 'OrigamBracketMatch suit le sens de lecture : arêtes inline et coins en propriétés logiques.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.9',
        date: '2026-12-10',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2509.summary',
        summaryFallback: '1 change, 3 fixes and 3 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2509.h1', textFallback: 'OrigamSlideGroup défile vers l\'élément réel de l\'item sélectionné, plus children[index] (#1408).' },
            { type: 'changed', textKey: 'changelog.versions.v2509.h2', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'deprecated', textKey: 'changelog.versions.v2509.h3', textFallback: 'useFocus : fondu dans useStateFlag (state: \'focus\').' },
            { type: 'fixed', textKey: 'changelog.versions.v2509.h4', textFallback: 'Overlays : connectedLocationStrategy n\'appelle plus updateLocation sur deux frames (#1409).' },
            { type: 'deprecated', textKey: 'changelog.versions.v2509.h5', textFallback: 'Jetons : la famille --origam-bottom-bar---* (alias), --origam-media-scrubber---primary (utiliser ---color)…' },
            { type: 'fixed', textKey: 'changelog.versions.v2509.h6', textFallback: 'OrigamDataTable trie selon la locale active (#1407).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.8',
        date: '2026-12-10',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2508.summary',
        summaryFallback: '2 additions, 1 change and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2508.h1', textFallback: 'fontSize (tout composant à typographie) accepte une longueur CSS libre en plus des crans de l\'échelle : fontSize: \'0.9375rem\' est émis tel quel, un…' },
            { type: 'fixed', textKey: 'changelog.versions.v2508.h2', textFallback: 'OrigamProgress relaie ses props à la barre ou au cercle dès le rendu serveur (filterPropsOf au lieu d\'une ref de template). <origam-btn loading>…' },
            { type: 'changed', textKey: 'changelog.versions.v2508.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'added', textKey: 'changelog.versions.v2508.h4', textFallback: 'OrigamCheckbox, OrigamRadio, OrigamSwitch : prop fontWeight relayée au libellé ; la case lit les jetons --origam-selection-control__wrapper---width /…' },
            { type: 'fixed', textKey: 'changelog.versions.v2508.h5', textFallback: 'Jetons de composant : une seule déclaration par jeton. 38 lignes :root en double sont retirées de OrigamTab, OrigamTabPanels, OrigamCol…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.7',
        date: '2026-12-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2507.summary',
        summaryFallback: '1 addition, 1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2507.h1', textFallback: 'OrigamCode, OrigamTable, OrigamDataTable : prop headerBgColor, thémable, pour la surface d\'en-tête (le bandeau lavande).' },
            { type: 'fixed', textKey: 'changelog.versions.v2507.h2', textFallback: 'OrigamBtnGroup : le rayon suit le bouton en clair comme en sombre. --origam-btn-group---border-radius n\'est plus déclaré qu\'une fois, en…' },
            { type: 'changed', textKey: 'changelog.versions.v2507.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v2507.h4', textFallback: 'Rendu serveur : 23 composants relaient leurs props par composant (filterPropsOf) au lieu d\'une ref de template, qui vaut undefined au rendu serveur.' },
            { type: 'fixed', textKey: 'changelog.versions.v2507.h5', textFallback: 'v-contrast : un seul passage par frame, avec cache par nœud et écritures après les lectures.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.6',
        date: '2026-12-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2506.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2506.h1', textFallback: 'OrigamEmptyState : icon: false ne rend aucun bloc icône, et la prop titleTag (div par défaut, ou h2..h6) rend le titre en vrai titre, avec le même…' },
            { type: 'fixed', textKey: 'changelog.versions.v2506.h2', textFallback: 'OrigamImg : sans aspect-ratio, l\'image garde sa taille naturelle après le chargement du JavaScript, au lieu de prendre la proportion de la fenêtre et…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.5',
        date: '2026-12-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2505.summary',
        summaryFallback: '1 addition, 1 change and 5 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2505.h1', textFallback: 'OrigamImg : prop fetchpriority (high / low / auto), rendue sur l\'<img> principal, rendu serveur compris (#1864).' },
            { type: 'fixed', textKey: 'changelog.versions.v2505.h2', textFallback: 'OrigamDrawer (modal) : Échap dans un select ouvert à l\'intérieur ne ferme plus que le menu ; un second Échap ferme le tiroir.' },
            { type: 'changed', textKey: 'changelog.versions.v2505.h3', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v2505.h4', textFallback: 'OrigamImg : sans aspect-ratio, l\'image garde sa taille naturelle avant l\'hydratation et sans JavaScript, au lieu d\'un conteneur de 0 px (#1861).' },
            { type: 'fixed', textKey: 'changelog.versions.v2505.h5', textFallback: 'Champs de saisie (OrigamTextField, OrigamTextareaField, OrigamPasswordField, OrigamNumberField, OrigamSelect, OrigamFileField, OrigamOtpInputField)…' },
            { type: 'fixed', textKey: 'changelog.versions.v2505.h6', textFallback: 'OrigamTextareaField, OrigamMasonry : ne réécrivent plus data-theme ni data-mode sur <html> au montage ; une page qui pilote son thème le garde…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.4',
        date: '2026-12-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2504.summary',
        summaryFallback: '1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2504.h1', textFallback: 'Composants composites (30, dont OrigamTextField, OrigamSelect, OrigamNumberField, OrigamPasswordField, OrigamFileField, OrigamSwitch, OrigamMenu…' },
            { type: 'changed', textKey: 'changelog.versions.v2504.h2', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.3',
        date: '2026-12-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2503.summary',
        summaryFallback: '5 additions, 1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2503.h1', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v2503.h2', textFallback: 'OrigamBtnToggle : le segment actif retrouve son fond et sa couleur d\'état actif.' },
            { type: 'added', textKey: 'changelog.versions.v2503.h3', textFallback: 'OrigamTextField : prop typée inputMode (none | text | decimal | numeric | tel | search | email | url), relayée à l\'<input>.' },
            { type: 'fixed', textKey: 'changelog.versions.v2503.h4', textFallback: 'OrigamRadioGroup, OrigamCheckboxGroup : les props posées par le thème sur origam-selection-control atteignent désormais les contrôles d\'un groupe…' },
            { type: 'added', textKey: 'changelog.versions.v2503.h5', textFallback: 'OrigamTextField : prop typée pattern (string), relayée à l\'<input> ; vue-tsc la refusait alors que l\'attribut passait au runtime (#1850).' },
            { type: 'fixed', textKey: 'changelog.versions.v2503.h6', textFallback: 'OrigamPasswordField relaie à son <input> les attributs natifs typés sur OrigamTextField ; ils étaient avalés (#1850).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.2',
        date: '2026-12-07',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2502.summary',
        summaryFallback: '4 additions, 1 change and 6 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2502.h1', textFallback: 'rendus et comportements modifiés (à lire avant de monter de version)' },
            { type: 'added', textKey: 'changelog.versions.v2502.h2', textFallback: 'OrigamPagination : activeColor et activeBgColor teintent la page active seule (#1658).' },
            { type: 'fixed', textKey: 'changelog.versions.v2502.h3', textFallback: 'OrigamList : le tabstop de la racine n\'est posé que si la liste porte une action (#1601).' },
            { type: 'added', textKey: 'changelog.versions.v2502.h4', textFallback: 'OrigamCalendar : bodyBgColor peint le corps ; bgColor ne peint toujours que la barre d\'outils (#1761).' },
            { type: 'fixed', textKey: 'changelog.versions.v2502.h5', textFallback: 'OrigamDataList : bordure border---subtle (#1761).' },
            { type: 'added', textKey: 'changelog.versions.v2502.h6', textFallback: 'OrigamTable / OrigamDataTable : bgColor peint la surface (#1761).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.1',
        date: '2026-12-06',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2501.summary',
        summaryFallback: '1 change and 15 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2501.h1', textFallback: 'comportements par défaut modifiés (à lire avant de monter de version)' },
            { type: 'fixed', textKey: 'changelog.versions.v2501.h2', textFallback: 'Thème clair : les 3 jetons de scrim étaient blancs, un dialogue n\'avait aucun voile visible sur une page claire (#1537).' },
            { type: 'fixed', textKey: 'changelog.versions.v2501.h3', textFallback: 'OrigamTooltip : fermé, il ne porte plus de role="tooltip" sans nom accessible (#1785).' },
            { type: 'fixed', textKey: 'changelog.versions.v2501.h4', textFallback: 'OrigamDialog : size ne réduit plus la typographie du contenu (#1538).' },
            { type: 'fixed', textKey: 'changelog.versions.v2501.h5', textFallback: 'Typage chez le consommateur' },
            { type: 'fixed', textKey: 'changelog.versions.v2501.h6', textFallback: 'OrigamCode : coloration syntaxique résolue en production dans Nuxt (alias #origam-shiki, stub si shiki est absent) ; le mode sombre suit un…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.50.0',
        date: '2026-12-04',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2500.summary',
        summaryFallback: '1 addition, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2500.h1', textFallback: 'OrigamFigure : un conteneur <figure> avec légende et crédit (#1715)' },
            { type: 'fixed', textKey: 'changelog.versions.v2500.h2', textFallback: 'useTheme : fuite mémoire côté serveur (SSR) (#1818)' },
            { type: 'changed', textKey: 'changelog.versions.v2500.h3', textFallback: 'documentation VitePress retirée : la doc vit sur le site marketing (#1727)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.49.0',
        date: '2026-12-03',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2490.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2490.h1', textFallback: 'tonal : forme tonale d\'une intention sur Alert, Snackbar, Badge, Avatar et Chip (#1744)' },
            { type: 'fixed', textKey: 'changelog.versions.v2490.h2', textFallback: 'Alert, Snackbar, Badge, Chip : les jetons de statut et la bordure d\'intention peignent enfin (#1744)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.13',
        date: '2026-12-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v24813.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v24813.h1', textFallback: 'props thémables manquantes : OrigamPagination rounded, OrigamChart border (#1745)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.12',
        date: '2026-12-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v24812.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v24812.h1', textFallback: 'OrigamThemeProvider : mode="auto" sous une marque suit le mode hérité (#1696)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.11',
        date: '2026-12-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v24811.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v24811.h1', textFallback: 'BASE_COMPONENTS et TComponentModule : les briques de base classées par module cible (#1716)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.10',
        date: '2026-12-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v24810.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v24810.h1', textFallback: 'isCssColor refuse une couleur qui injecte des déclarations CSS (#1674)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.9',
        date: '2026-12-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2489.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2489.h1', textFallback: 'OrigamExpansionPanel : le voile de survol de l\'en-tête ne recouvre plus tout le panneau (#1704)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.8',
        date: '2026-12-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2488.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2488.h1', textFallback: 'border sans valeur (<origam-alert border>) peint enfin une bordure (#1653)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.7',
        date: '2026-12-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2487.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2487.h1', textFallback: 'dépendances Vue (#1666)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.6',
        date: '2026-12-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2486.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2486.h1', textFallback: 'OrigamMenu (et Select, Autocomplete, Combobox, ContextMenu) : ouvrir le menu à la souris ne fait plus défiler la page tout en haut (#1693)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.5',
        date: '2026-12-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2485.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2485.h1', textFallback: 'OrigamAlert : la surface par statut suit les tokens --origam-alert--{status}---bg/fg, et un bgColor / color explicite l\'emporte (#1654)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.4',
        date: '2026-12-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2484.summary',
        summaryFallback: '1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2484.h1', textFallback: 'OrigamCodeGroup rangé avec OrigamCode dans components/Code/ (#1670)' },
            { type: 'fixed', textKey: 'changelog.versions.v2484.h2', textFallback: 'fontStyle peint sur OrigamTitle et OrigamTextMask (#1119)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.3',
        date: '2026-11-29',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2483.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2483.h1', textFallback: 'OrigamOverlay : Échap dans un select ouvert d\'un dialogue ne ferme plus le dialogue (#1492)' },
            { type: 'added', textKey: 'changelog.versions.v2483.h2', textFallback: 'OrigamTreeview : prop mandatory (#1161)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.2',
        date: '2026-11-27',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2482.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2482.h1', textFallback: 'OrigamParallax : origine du défilement, hydratation SSR, axe du chemin CSS, ancêtre défilant (#1603)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.1',
        date: '2026-11-27',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2481.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2481.h1', textFallback: 'OrigamParallaxLayer : souris sur les deux axes, amplitudes par plan, défilement par défaut (#1591)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.48.0',
        date: '2026-11-26',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2480.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2480.h1', textFallback: 'BREAKING visuel (dérogation assumée) : boutons en rectangles arrondis de 12 px au lieu de pilules (#1555)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.47.0',
        date: '2026-11-26',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2470.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2470.h1', textFallback: 'BREAKING (dérogation assumée, minor) : le thème par défaut prend l\'identité du brand kit A1 (#1514)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.46.1',
        date: '2026-11-26',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2461.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2461.h1', textFallback: 'le reflet wave du squelette de OrigamDataTable reste dans la barre (#1090)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.46.0',
        date: '2026-11-26',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2460.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2460.h1', textFallback: 'TShikiHighlighter accepte un highlighter shiki/core (#1136)' },
            { type: 'fixed', textKey: 'changelog.versions.v2460.h2', textFallback: 'rounded par coin : une valeur non reconnue passe verbatim, comme padding* (#1022)' },
            { type: 'fixed', textKey: 'changelog.versions.v2460.h3', textFallback: 'useUnsupportedProp voit désormais une prop morte posée par un thème (#1483)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.45.0',
        date: '2026-11-25',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2450.summary',
        summaryFallback: '1 change and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2450.h1', textFallback: 'OrigamDataList ne peint plus de surface ; text optionnel sur DataTitle / DataText (#1128) — rupture assumée' },
            { type: 'fixed', textKey: 'changelog.versions.v2450.h2', textFallback: 'OrigamListItem : Entrée sur un item href / to sans prop link navigue (#1066)' },
            { type: 'fixed', textKey: 'changelog.versions.v2450.h3', textFallback: 'Ripple : .origam-ripple__container n\'était stylé par aucune feuille (#1177)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.44.1',
        date: '2026-11-25',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2441.summary',
        summaryFallback: '5 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2441.h1', textFallback: 'useStyle : une valeur de style ne peut plus sortir de sa déclaration (#1113)' },
            { type: 'fixed', textKey: 'changelog.versions.v2441.h2', textFallback: 'thème de base origam : plus de variant sur origam-chip, prop que Chip ne déclare pas (#1475)' },
            { type: 'fixed', textKey: 'changelog.versions.v2441.h3', textFallback: 'avertissements useUnsupportedProp émis à tort (#1476)' },
            { type: 'fixed', textKey: 'changelog.versions.v2441.h4', textFallback: 'OrigamExpansionPanel : titre rendu côté serveur et ids stables à l\'hydratation (#1469)' },
            { type: 'fixed', textKey: 'changelog.versions.v2441.h5', textFallback: 'OrigamDrawer : un tiroir temporary avec voile est maintenant modal (#1454)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.44.0',
        date: '2026-11-25',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2440.summary',
        summaryFallback: '2 additions and 15 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2440.h1', textFallback: 'OrigamField : les labels ne reprennent plus l\'id de l\'input (#1149)' },
            { type: 'fixed', textKey: 'changelog.versions.v2440.h2', textFallback: 'OrigamOverlay : Échap n\'est plus ignoré juste après l\'ouverture (#1357)' },
            { type: 'fixed', textKey: 'changelog.versions.v2440.h3', textFallback: 'avertissements console dev émis par le DS lui-même (#1156, #1157)' },
            { type: 'fixed', textKey: 'changelog.versions.v2440.h4', textFallback: 'OrigamColorPickerField : menu ouvert en role="dialog" avec aria-controls (#1458)' },
            { type: 'fixed', textKey: 'changelog.versions.v2440.h5', textFallback: 'OrigamField : l\'<input> natif n\'a plus de padding propre, la hauteur minimale suit --origam-input---line-height (#1280)' },
            { type: 'fixed', textKey: 'changelog.versions.v2440.h6', textFallback: 'OrigamNumberField / champs : basculer hideControls (ou un slot *Inner) après le premier rendu met à jour la zone (#1448)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.43.0',
        date: '2026-11-22',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2430.summary',
        summaryFallback: '1 change and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2430.h1', textFallback: 'complexité de v-contrast (#1398)' },
            { type: 'fixed', textKey: 'changelog.versions.v2430.h2', textFallback: 'OrigamNumberField : plus de retrait vide avec hideControls, plus d\'écriture du modèle au montage, bornage désactivable (#1327)' },
            { type: 'fixed', textKey: 'changelog.versions.v2430.h3', textFallback: 'OrigamTable : update:hover est déclaré (#1155)' },
            { type: 'fixed', textKey: 'changelog.versions.v2430.h4', textFallback: 'v-contrast : un fond oklab() / oklch() n\'est plus sauté (#1131)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.42.0',
        date: '2026-11-22',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2420.summary',
        summaryFallback: '10 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2420.h1', textFallback: 'OrigamBtn en chargement circulaire : le libellé reste visible (#1086)' },
            { type: 'fixed', textKey: 'changelog.versions.v2420.h2', textFallback: 'OrigamProgressLinear : plus de <div> dans un <button> en chargement line (#1087)' },
            { type: 'fixed', textKey: 'changelog.versions.v2420.h3', textFallback: 'OrigamPasswordField : aria-invalid / aria-describedby suivent la validation du consommateur (#1110)' },
            { type: 'fixed', textKey: 'changelog.versions.v2420.h4', textFallback: 'OrigamPasswordField : la règle de longueur n\'est plus imposée par défaut (#1334)' },
            { type: 'fixed', textKey: 'changelog.versions.v2420.h5', textFallback: 'OrigamPasswordField : plus aucune chaîne anglaise en dur dans les exigences (#1434)' },
            { type: 'fixed', textKey: 'changelog.versions.v2420.h6', textFallback: 'OrigamSelect : les items subheader / divider ne sont plus des options (#1426)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.41.1',
        date: '2026-11-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2411.summary',
        summaryFallback: '1 addition, 1 change and 7 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2411.h1', textFallback: 'complexité cognitive : scatterExtent et compareBySortItem (#1398)' },
            { type: 'fixed', textKey: 'changelog.versions.v2411.h2', textFallback: 'OrigamTextareaField : texte noir illisible en mode sombre (#1150)' },
            { type: 'fixed', textKey: 'changelog.versions.v2411.h3', textFallback: 'v-contrast ne force plus de couleur sur un fond en dégradé (#1427)' },
            { type: 'fixed', textKey: 'changelog.versions.v2411.h4', textFallback: 'v-ripple : center / circle enfin appliqués (#1378)' },
            { type: 'fixed', textKey: 'changelog.versions.v2411.h5', textFallback: 'OrigamFileField : anneau de focus sur la dropzone et attributs natifs sur l\'<input> seul (#1383)' },
            { type: 'fixed', textKey: 'changelog.versions.v2411.h6', textFallback: 'OrigamCounter : « 0 / 12 » ne se coupe plus sur deux lignes (#1360)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.41.0',
        date: '2026-11-21',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2410.summary',
        summaryFallback: '1 addition, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2410.h1', textFallback: 'Quality Gate Sonar vert sur le nouveau code (#1390)' },
            { type: 'added', textKey: 'changelog.versions.v2410.h2', textFallback: 'plafond CSS d\'OrigamBlockquote (#1395)' },
            { type: 'changed', textKey: 'changelog.versions.v2410.h3', textFallback: 'rupture : useBackButton suit la convention des gardes vue-router, useParallaxRuntime n\'utilise plus addListener (#1390)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.40.1',
        date: '2026-11-21',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2401.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2401.h1', textFallback: 'origam-img ne plante plus quand son élément n\'est pas monté (#1394)' },
            { type: 'fixed', textKey: 'changelog.versions.v2401.h2', textFallback: 'origam-btn n\'atteint plus le jeu d\'icônes MDI sans icône (#1392)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.40.0',
        date: '2026-11-21',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2400.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2400.h1', textFallback: 'jetons par mode, helper SSR origam/ssr, budget CSS (#1386)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.39.1',
        date: '2026-11-20',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2391.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2391.h1', textFallback: 'entrée allégée origam/core / createOrigamCore (#1384)' },
            { type: 'fixed', textKey: 'changelog.versions.v2391.h2', textFallback: 'Quality Gate Sonar sur le nouveau code (#1388)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.39.0',
        date: '2026-11-18',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2390.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2390.h1', textFallback: 'espacement du contenu de Card et de Form (#1381)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.38.2',
        date: '2026-11-18',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2382.summary',
        summaryFallback: '1 change and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2382.h1', textFallback: 'accessibilité : règle axe 4.14 label-content-name-mismatch (#1371, #1379)' },
            { type: 'fixed', textKey: 'changelog.versions.v2382.h2', textFallback: 'v-ripple suit enfin la prop ripple (#1349)' },
            { type: 'changed', textKey: 'changelog.versions.v2382.h3', textFallback: 'dépendances' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.38.1',
        date: '2026-11-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2381.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2381.h1', textFallback: 'nuxt 4.6.4, avis pnpm audit (#1366)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.38.0',
        date: '2026-11-16',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2380.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2380.h1', textFallback: 'DatePicker : sélection d\'année, flèches ‹ › et sélecteur mois/année (#1365)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.42',
        date: '2026-11-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23742.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v23742.h1', textFallback: 'nettoyage du dépôt (#1346)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.41',
        date: '2026-11-11',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23741.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23741.h1', textFallback: 'main.css commité en retard sur le SCSS, et garde contre la dérive (#1342)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.40',
        date: '2026-11-05',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23740.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23740.h1', textFallback: 'Charts : un seul arrêt de tabulation par chart, navigation aux flèches (#1333)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.39',
        date: '2026-11-05',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23739.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23739.h1', textFallback: 'OrigamChartCartesian : les étiquettes de l\'axe X ne se chevauchent plus sur un chart étroit (#1325)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.38',
        date: '2026-11-05',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23738.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23738.h1', textFallback: 'Charts : la surface de dessin suit la taille du conteneur sur 19 charts (#1324)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.37',
        date: '2026-11-04',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23737.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23737.h1', textFallback: 'OrigamChartCartesian : la surface de dessin suit la largeur réelle du conteneur (#1317)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.36',
        date: '2026-11-04',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23736.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23736.h1', textFallback: 'Charts : le <svg> porte role="group" au lieu de role="img" (#1318, #1153)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.35',
        date: '2026-11-04',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23735.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23735.h1', textFallback: 'OrigamAlert / OrigamBadge : la visibilité n\'est plus lue comme un état hover/active au repos (#1307)' },
            { type: 'added', textKey: 'changelog.versions.v23735.h2', textFallback: 'OrigamBtn : jetons d\'alignement du contenu (#1304)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.34',
        date: '2026-11-04',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23734.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23734.h1', textFallback: 'origam/nuxt : le cookie de marque est validé contre les thèmes installés (#1120)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.33',
        date: '2026-11-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23733.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v23733.h1', textFallback: 'OrigamTable : jetons de typographie des en-têtes (#1245)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.32',
        date: '2026-11-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23732.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v23732.h1', textFallback: 'OrigamTab : hauteur de ligne réglable (prop lineHeight + jeton) (#1252)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.31',
        date: '2026-11-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23731.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v23731.h1', textFallback: 'OrigamBreadcrumb : jeton de hauteur de ligne (#1265)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.30',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23730.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23730.h1', textFallback: 'OrigamColorPickerField, OrigamDatePickerField : le rôle combobox passe du wrapper à l\'<input> (#1308)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.29',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23729.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23729.h1', textFallback: 'OrigamTable : le côté du séparateur de ligne est thémable (#1262)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.28',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23728.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23728.h1', textFallback: 'OrigamDataList : la ligne kv, sa clé et sa valeur sont thémables (#1267)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.27',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23727.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23727.h1', textFallback: 'OrigamField : --origam-field---corner-clearance est thémable (#1254)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.26',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23726.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23726.h1', textFallback: 'OrigamInfiniteScrollIntersect : rootRef est optionnel (#1295)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.25',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23725.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23725.h1', textFallback: 'champs : le role n\'est plus posé deux fois (wrapper + input) (#1247)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.24',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23724.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23724.h1', textFallback: 'opacités d\'overlay au survol réglables par jeton (#1244)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.23',
        date: '2026-11-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23723.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23723.h1', textFallback: 'OrigamDataTable : la prop items accepte les objets du consommateur (#1250)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.22',
        date: '2026-11-01',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23722.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v23722.h1', textFallback: '5 sous-parties internes sortent des catalogues (#1287)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.21',
        date: '2026-10-29',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23721.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23721.h1', textFallback: 'OrigamListItem : un élément-lien garde son rôle de lien (#1249)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.20',
        date: '2026-10-28',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23720.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23720.h1', textFallback: 'OrigamBtn outlined et ghost : le filet ne s\'ajoute plus à la largeur (#1261)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.19',
        date: '2026-10-28',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23719.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23719.h1', textFallback: 'OrigamTabs variante pills : la prop color colore l\'onglet actif (#1253)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.18',
        date: '2026-10-28',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23718.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23718.h1', textFallback: 'champs : la couleur et l\'opacité du placeholder sont réglables par jeton (#1266)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.17',
        date: '2026-10-28',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23717.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23717.h1', textFallback: 'OrigamDataTable n\'hérite plus d\'une prop item requise (#1246, #1154)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.16',
        date: '2026-10-28',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23716.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23716.h1', textFallback: 'OrigamSelect, OrigamColorPickerField, OrigamDatePickerField : plus de nom « Ouvrir » qui écrase un <label for> externe (#1251)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.15',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23715.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v23715.h1', textFallback: 'slot de police display (#1212)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.14',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23714.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23714.h1', textFallback: 'OrigamSelect : aria-controls présent sur le combobox menu fermé, donc aussi en SSR (#1225)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.13',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23713.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v23713.h1', textFallback: 'origam/nuxt : option icons (defaultSet, aliases) (#1228)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.12',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23712.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23712.h1', textFallback: 'OrigamListItem : l\'opacité de l\'overlay actif est lue par jeton (#1230)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.11',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23711.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23711.h1', textFallback: 'thème : une clé de components.global n\'avertit plus sur les composants qui ne la déclarent pas (#1227)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.10',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v23710.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v23710.h1', textFallback: 'OrigamBtn variante text : l\'état actif peut peindre un fond (#1222)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.9',
        date: '2026-10-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2379.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2379.h1', textFallback: 'champs de saisie : isActive et isFocused ne fuient plus en attributs HTML sur l\'<input> (#1224)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.8',
        date: '2026-10-21',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2378.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2378.h1', textFallback: 'origam/utils se charge de nouveau en Node pur (#1208)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.7',
        date: '2026-10-21',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2377.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2377.h1', textFallback: 'champs de saisie : id et props relayées différents entre le rendu serveur et le client (#1226)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.6',
        date: '2026-10-21',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2376.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2376.h1', textFallback: 'OrigamDrawer sans attach : contenu absent du rendu serveur et hydratation en erreur (#1223)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.5',
        date: '2026-10-21',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2375.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2375.h1', textFallback: 'OrigamTabPanels ne relaie plus transition à OrigamTabPanel (#1207)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.4',
        date: '2026-10-20',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2374.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2374.h1', textFallback: 'OrigamCode : une ligne vide tombait à 0 px et un numéro fantôme suivait le saut de ligne final (#1216)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.3',
        date: '2026-10-19',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2373.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2373.h1', textFallback: 'v-intersect lié avec le tuple withDirectives : handler jamais appelé (#1205)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.2',
        date: '2026-10-19',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2372.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2372.h1', textFallback: 'OrigamImg sous SSR : écart d\'hydratation aspect-ratio, et image montée côté client jamais chargée (#1192)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.1',
        date: '2026-10-19',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2371.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2371.h1', textFallback: 'OrigamImg / OrigamResponsive : prop tag, <img> visible en SSR, fondu en rendu client seul (#1182)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.37.0',
        date: '2026-10-19',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2370.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2370.h1', textFallback: 'module Nuxt : options locale transmises à createOrigam (#1181)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.36.0',
        date: '2026-10-19',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2360.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2360.h1', textFallback: 'OrigamCodeGroup : groupe de code à onglets (npm / pnpm / yarn) en une seule surface (#1179)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.35.1',
        date: '2026-10-19',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2351.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2351.h1', textFallback: 'OrigamCode : un 2e bloc monté pendant un import de shiki en échec restait vide (#1189)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.35.0',
        date: '2026-10-19',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2350.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2350.h1', textFallback: 'OrigamCode : lang ouvert, createOrigam({ code: { langs } }) (#1180)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.34.0',
        date: '2026-10-19',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2340.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2340.h1', textFallback: 'OrigamCommandPalette : prop filter pour afficher des résultats classés en externe (#1184)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.33.0',
        date: '2026-10-18',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2330.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2330.h1', textFallback: 'OrigamCommandPalette : icônes de recherche et de chargement personnalisables (#1183)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.32.2',
        date: '2026-10-17',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2322.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2322.h1', textFallback: 'OrigamBtn : libellé collé en haut au lieu d\'être centré (#1168)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.32.1',
        date: '2026-10-16',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2321.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2321.h1', textFallback: 'trois avertissements console en dev (#1152)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.32.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2320.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2320.h1', textFallback: 'OrigamCard : contentDisplay, hover en objet (#1100)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.31.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2310.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2310.h1', textFallback: 'OrigamChip : fontFamily, letterSpacing, textTransform (#1101)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.30.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2300.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2300.h1', textFallback: 'OrigamBtn block : flex: 0 0 auto + width: 100%, plus de croissance sur l\'axe principal (#1095)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.29.2',
        date: '2026-10-15',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2292.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2292.h1', textFallback: 'plus de flash clair -> sombre a la premiere visite : le bloc de theme SSR contient les deux modes (#1103)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.29.1',
        date: '2026-10-15',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2291.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2291.h1', textFallback: 'publication de rattrapage : 2.28.0 et 2.29.0 n\'avaient pas été publiées' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.29.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2290.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2290.h1', textFallback: 'OrigamBtn : prop wrap, hauteur MINIMALE, padding-block lu (#1093, #1094, #929)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.28.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2280.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2280.h1', textFallback: 'useStyle emet sa regle cote serveur ; v-contrast attend la fin reelle de la transition et ne logge plus qu\'en dev (#1092)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.27.0',
        date: '2026-10-15',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2270.summary',
        summaryFallback: '1 breaking or removed item. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2270.h1', textFallback: 'OrigamSkeleton : les gabarits card et list-item (BREAKING, #1073 lot 3, #1083)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.26.2',
        date: '2026-10-15',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2262.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2262.h1', textFallback: 'un theme sans name avec mode l\'emporte sur la palette integree du meme mode (#1102)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.26.1',
        date: '2026-10-14',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2261.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2261.h1', textFallback: 'warnLegacyColor : dev uniquement, et plus d\'avertissement pour var() / color-mix() (#1099)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.26.0',
        date: '2026-10-14',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2260.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2260.h1', textFallback: 'OrigamCard, OrigamExpansionPanel(Content), OrigamDataTableRows : le skeleton suit l\'anatomie du conteneur (#1073 lot 2b, #1081, #1076)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.25.0',
        date: '2026-10-14',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2250.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2250.h1', textFallback: 'OrigamBtn, OrigamSwitch et OrigamField n\'ont plus de mode skeleton (#1080, lot 2a de #1073)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.24.0',
        date: '2026-10-14',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2240.summary',
        summaryFallback: '1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2240.h1', textFallback: 'refonte d\'OrigamSkeleton : primitives, pulse par defaut, OrigamSkeletonGroup (#1073 lot 1, #1074, #1075, #1076)' },
            { type: 'fixed', textKey: 'changelog.versions.v2240.h2', textFallback: 'le cache Nitro des routes /api/reference/** servait une réponse d\'ancien format (#1063)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.23.2',
        date: '2026-10-13',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2232.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2232.h1', textFallback: 'OrigamBreadcrumbItem rendait href="[object Object]"' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.23.1',
        date: '2026-10-13',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2231.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2231.h1', textFallback: 'pnpm audit repasse a exit 0 (#1065, PR #1068)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.23.0',
        date: '2026-10-08',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2230.summary',
        summaryFallback: '1 addition, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2230.h1', textFallback: 'createOrigam({ code: { highlighter } }) : l\'application fournit son highlighter' },
            { type: 'changed', textKey: 'changelog.versions.v2230.h2', textFallback: '⚠️ RUPTURE : IVariantProps scinde en IActionVariantProps / IInputVariantProps' },
            { type: 'fixed', textKey: 'changelog.versions.v2230.h3', textFallback: 'un test unitaire reconstruisait deux fois le programme TypeScript entier' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.22.0',
        date: '2026-10-07',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2220.summary',
        summaryFallback: '2 additions and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2220.h1', textFallback: 'attach sur OrigamCommandPalette, OrigamSnackbarGroup et OrigamDrawer' },
            { type: 'added', textKey: 'changelog.versions.v2220.h2', textFallback: '--origam-color__text---tertiary' },
            { type: 'fixed', textKey: 'changelog.versions.v2220.h3', textFallback: 'useTeleport ne réévaluait jamais sa cible après l\'hydratation' },
            { type: 'fixed', textKey: 'changelog.versions.v2220.h4', textFallback: 'le thème origam sombre posait un text---tertiary qui échoue en AA' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.21.0',
        date: '2026-10-01',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2210.summary',
        summaryFallback: '1 change, 1 fix and 1 breaking or removed item. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2210.h1', textFallback: '⚠️ OrigamBlockquote : le variant est un preset de props, plus un bloc SCSS' },
            { type: 'deprecated', textKey: 'changelog.versions.v2210.h2', textFallback: '⚠️ 8 tokens typographiques de variant' },
            { type: 'fixed', textKey: 'changelog.versions.v2210.h3', textFallback: 'une non-régression qui affirmait le contraire de ce qu\'elle garantissait' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.20.0',
        date: '2026-10-01',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2200.summary',
        summaryFallback: '1 addition and 1 change. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2200.h1', textFallback: 'la grille de props LOGIQUES PAR CÔTÉ, les 20 qui manquaient' },
            { type: 'changed', textKey: 'changelog.versions.v2200.h2', textFallback: '⚠️ OrigamBracket n\'expose plus les props logiques qu\'il n\'honore pas' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.19.0',
        date: '2026-09-30',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2190.summary',
        summaryFallback: '1 change. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2190.h1', textFallback: 'ADR-005 lot 2 : OrigamKbd converti, ⚠️ deux ruptures' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.21',
        date: '2026-09-30',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21821.summary',
        summaryFallback: '1 addition and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21821.h1', textFallback: 'useBorder supprimait silencieusement une largeur en var()' },
            { type: 'added', textKey: 'changelog.versions.v21821.h2', textFallback: 'fontStyle en passthrough sur ITypographyProps' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.20',
        date: '2026-09-30',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21820.summary',
        summaryFallback: '1 addition. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v21820.h1', textFallback: 'surfaces de props opacity et backdrop, et les deux trous de IStateEffectConfig' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.19',
        date: '2026-09-30',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21819.summary',
        summaryFallback: '1 addition, 1 change and 4 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v21819.h1', textFallback: '⚠️ RUPTURE : useLayout renommé useLayoutMain' },
            { type: 'added', textKey: 'changelog.versions.v21819.h2', textFallback: 'ADR-005 lot 1 : le variant devient un preset de props' },
            { type: 'fixed', textKey: 'changelog.versions.v21819.h3', textFallback: 'le menu de navigation était disproportionné sur les 8 identités' },
            { type: 'fixed', textKey: 'changelog.versions.v21819.h4', textFallback: 'le catalogue marketing vendait un pipeline supprimé (#960)' },
            { type: 'fixed', textKey: 'changelog.versions.v21819.h5', textFallback: 'trois attributs ARIA morts sur tout OrigamSelect (#938)' },
            { type: 'fixed', textKey: 'changelog.versions.v21819.h6', textFallback: '#597, #596 : 58 canaux de thème morts résorbés' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.18',
        date: '2026-09-30',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21818.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21818.h1', textFallback: '#596 : Tabs, Toolbar et Pagination (26 canaux morts)' },
            { type: 'fixed', textKey: 'changelog.versions.v21818.h2', textFallback: 'six versions publiées sans entrée de changelog' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.17',
        date: '2026-09-29',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21817.summary',
        summaryFallback: 'Dix-huit commits, dont la réparation qui débloquait Type-check (vue-tsc) sur develop et bloquait donc toute PR.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21817.h1', textFallback: '#597 : 32 canaux de thème morts résorbés sur Btn, DataTable et Grid, zéro changement de rendu' },
            { type: 'changed', textKey: 'changelog.versions.v21817.h2', textFallback: '#597 : les 13 alias DataTable sont renommés, pas dupliqués' },
            { type: 'fixed', textKey: 'changelog.versions.v21817.h3', textFallback: 'develop était rouge : un import cassé par la scission des interfaces' },
            { type: 'fixed', textKey: 'changelog.versions.v21817.h4', textFallback: '#953 : le catalogue de composants entre dans la barrière CI, et l\'assertion qui l\'en empêchait était fausse' },
            { type: 'changed', textKey: 'changelog.versions.v21817.h5', textFallback: '#544 : la conclusion du ticket est inversée, useDefaults reste' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.16',
        date: '2026-09-27',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21816.summary',
        summaryFallback: '⚠️ Ce tag couvre deux merges, pas un — dérogation assumée à la règle « un ticket = un merge = un tag ».',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21816.h1', textFallback: '#591, #592, #593 : 221 canaux de thème rendus au DS, zéro changement de rendu' },
            { type: 'fixed', textKey: 'changelog.versions.v21816.h2', textFallback: '#855 : l\'état « introuvable » des 8 pages de détail était structurellement mort' },
            { type: 'fixed', textKey: 'changelog.versions.v21816.h3', textFallback: 'contraste WCAG du libellé des métadonnées de tokens (4,24:1 → conforme sur 16/16)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.15',
        date: '2026-09-26',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21815.summary',
        summaryFallback: 'Un correctif de DS et deux de marketing. Le correctif DS est la moitié invisible d\'un défaut signalé sur capture : la puce se voyait, l\'indentation de 40px qui l\'accompagnait non.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21815.h1', textFallback: 'OrigamGrid neutralise la puce et l\'indentation que le navigateur pose sur un ul' },
            { type: 'fixed', textKey: 'changelog.versions.v21815.h2', textFallback: '#955 : le menu du site lit enfin son canal de thème (et le retrait seul aurait tout cassé)' },
            { type: 'fixed', textKey: 'changelog.versions.v21815.h3', textFallback: 'wireframe pricing : les CTA alignés en bas quelle que soit la longueur du contenu' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.14',
        date: '2026-09-26',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21814.summary',
        summaryFallback: 'Un seul correctif, sur deux props que 21 composants ignoraient en silence depuis toujours — la classe était émise, et rien ne bougeait.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21814.h1', textFallback: '#950 : :where(&) sur les défauts padding / margin, 21 composants, 93 déclarations' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.13',
        date: '2026-09-26',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21813.summary',
        summaryFallback: 'Deux correctifs, dont la cause racine du journal de 5,5 Go de #853.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21813.h1', textFallback: '#916 : inheritAttrs sur 12 racines fragment/teleport — pas 15, et 4 auraient été cassés' },
            { type: 'fixed', textKey: 'changelog.versions.v21813.h2', textFallback: '#924 : sous cartoon clair, l\'anneau de focus était invisible sur toutes ses surfaces claires' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.12',
        date: '2026-09-25',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21812.summary',
        summaryFallback: 'Un seul des 19 commits touche packages/ds/src, donc le code publié : le reste est marketing, outillage et documentation.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21812.h1', textFallback: '#957 : OrigamChip n\'ouvrait aucune gouttière pour prepend / append' },
            { type: 'fixed', textKey: 'changelog.versions.v21812.h2', textFallback: '#958 : 151 lectures de deux tokens qui n\'existent pas' },
            { type: 'fixed', textKey: 'changelog.versions.v21812.h3', textFallback: '#922 : les résidus du pipeline supprimé que la première passe avait laissés' },
            { type: 'fixed', textKey: 'changelog.versions.v21812.h4', textFallback: '#951, #944, #946, #294 : quatre défauts de menu mesurés sur les 8 identités' },
            { type: 'changed', textKey: 'changelog.versions.v21812.h5', textFallback: '/roadmap refondue sur wireframe validé, et 8 affirmations fausses corrigées' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.11',
        date: '2026-09-24',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21811.summary',
        summaryFallback: '1 addition and 5 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21811.h1', textFallback: '#935 : l\'anneau focus-visible du Switch débordait de la piste, peint sur un frère non clippé' },
            { type: 'fixed', textKey: 'changelog.versions.v21811.h2', textFallback: '#933 : .origam-btn ne déclarait aucun display — un CTA rendu 984 × 15 px' },
            { type: 'fixed', textKey: 'changelog.versions.v21811.h3', textFallback: '#934 : --*---padding-inline, un nom que rien ne lit — la gouttière nav n\'a jamais existé' },
            { type: 'fixed', textKey: 'changelog.versions.v21811.h4', textFallback: '#937 : la bande de messages vide (22px) et le bouton à 12px de la carte de démo — deux zéros côté marketing' },
            { type: 'fixed', textKey: 'changelog.versions.v21811.h5', textFallback: '#931 : border: true retiré du switch sur 5 identités — la prop ne peignait pas l\'élément que le ticket mesurait' },
            { type: 'added', textKey: 'changelog.versions.v21811.h6', textFallback: '/why-origam : la refonte validée intégrée dans la vraie page' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.10',
        date: '2026-09-24',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v21810.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v21810.h1', textFallback: '#919 : le track et le pouce d\'OrigamSwitch étaient illisibles contre la page — les 16 couples identité × mode' },
            { type: 'fixed', textKey: 'changelog.versions.v21810.h2', textFallback: '#922 : le site vendait encore le pipeline Style Dictionary / Tokens Studio, supprimé le 2026-08-31' },
            { type: 'fixed', textKey: 'changelog.versions.v21810.h3', textFallback: '/why-origam affirmait six choses fausses ou invérifiables' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.9',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2189.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2189.h1', textFallback: '#853 : OrigamOverlay sans inheritAttrs: false — un warning Vue qui sérialisait le vnode de RouteProvider, ~4,4 Mo par occurrence' },
            { type: 'fixed', textKey: 'changelog.versions.v2189.h2', textFallback: '#913 : /roadmap affichait 2.17.1 à côté de sa propre version vivante, /changelog s\'arrêtait à 2.18.0, et le détecteur de dérive était rouge et…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.8',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2188.summary',
        summaryFallback: '3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2188.h1', textFallback: '#901 OrigamBtn — calc(auto + 0px) ramenait min-width à 0 sur tous les boutons' },
            { type: 'fixed', textKey: 'changelog.versions.v2188.h2', textFallback: '#411 : OrigamChartMap faisait disparaître contours et pays sous un thème de marque' },
            { type: 'fixed', textKey: 'changelog.versions.v2188.h3', textFallback: '#535 : le contraste syntaxique de OrigamCode était sous AA, deux fois plus bas que le ticket ne le disait' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.7',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2187.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2187.h1', textFallback: '#607 / #569 : 19 canaux de thème confisqués par le bloc du composant' },
            { type: 'fixed', textKey: 'changelog.versions.v2187.h2', textFallback: '#829 : geek ET glass déclaraient surface.sunken PLUS CLAIR que surface.default (mode clair)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.6',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2186.summary',
        summaryFallback: '2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2186.h1', textFallback: '#818 baseline shrink : les 8 color-contrast du DS (8 → 0)' },
            { type: 'fixed', textKey: 'changelog.versions.v2186.h2', textFallback: '#818 baseline shrink : structure ARIA — aria-required-parent/aria-required-children/listitem/aria-prohibited-attr (4 entrées)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.5',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2185.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2185.h1', textFallback: 'button-name et scrollable-region-focusable (6 des 18 violations laissées de côté par le lot précédent)' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.4',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2184.summary',
        summaryFallback: '6 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2184.h1', textFallback: '#818 baseline shrink : aria-allowed-attr/aria-prohibited-attr/aria-valid-attr-value (12 des 25 entrées)' },
            { type: 'fixed', textKey: 'changelog.versions.v2184.h2', textFallback: '#871 (clôture) — les 7 dernières violations AA étaient UN défaut de palette répété, pas sept défauts de composant' },
            { type: 'fixed', textKey: 'changelog.versions.v2184.h3', textFallback: '#871 — une 8ᵉ violation, que la sonde ne pouvait pas voir' },
            { type: 'fixed', textKey: 'changelog.versions.v2184.h4', textFallback: '#871 — l\'audit lui-même ne démarrait plus' },
            { type: 'fixed', textKey: 'changelog.versions.v2184.h5', textFallback: '#871 — l\'état SURVOL était en défaut plus grave encore, et le correctif d\'encre l\'a réglé sans qu\'on y touche' },
            { type: 'fixed', textKey: 'changelog.versions.v2184.h6', textFallback: '#871 — non-régression : packages/tests/TU/marketing/brand-palette-contrast.spec.ts' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.3',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2183.summary',
        summaryFallback: 'La directive v-contrast, câblée sur 30 composants, n\'émettait jamais rien — ni classe, ni color: !important, ni console.warn — dès que fond et texte étaient tous deux OPAQUES, c\'est-à-dire…',
        highlights: [

        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.2',
        date: '2026-09-23',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2182.summary',
        summaryFallback: '1 addition and 3 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2182.h1', textFallback: '#871 — le harnais de contraste ne savait pas lire color(srgb …), et FABRIQUAIT donc des violations' },
            { type: 'added', textKey: 'changelog.versions.v2182.h2', textFallback: 'mobileBreakpoint a désormais un contrôle de story sur <OrigamDataTable>' },
            { type: 'fixed', textKey: 'changelog.versions.v2182.h3', textFallback: '#371 (point 3) — le sélecteur « Items per page » du footer DataTable n\'avait aucun nom accessible' },
            { type: 'fixed', textKey: 'changelog.versions.v2182.h4', textFallback: '<OrigamDataTableRow> ne fuit plus index / mobile en attributs DOM' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.1',
        date: '2026-09-22',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2181.summary',
        summaryFallback: 'Récolte de deux dépréciations posées "pour la prochaine majeure" avant que le CLAUDE.md n\'acte que 3.0.0 est réservé à la séparation en modules et que les ruptures, elles, ne le sont pas…',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2181.h1', textFallback: 'click:prepend / click:append retirés d\'IBtnEmits (#443, #577)' },
            { type: 'deprecated', textKey: 'changelog.versions.v2181.h2', textFallback: 'createOrigam() nu n\'installe plus le thème par défaut (#360)' },
            { type: 'fixed', textKey: 'changelog.versions.v2181.h3', textFallback: '#871 — le mode sombre ne peignait qu\'à moitié dans un sous-arbre thémé' },
            { type: 'changed', textKey: 'changelog.versions.v2181.h4', textFallback: '⛔ RUPTURE (documentée, assumée)' },
            { type: 'fixed', textKey: 'changelog.versions.v2181.h5', textFallback: '#871 — system-bar et tooltip illisibles en sombre' },
            { type: 'fixed', textKey: 'changelog.versions.v2181.h6', textFallback: '#871 — bottom-nav peignait une dalle claire dans une UI sombre' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.18.0',
        date: '2026-09-19',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2180.summary',
        summaryFallback: '80 commits depuis v2.17.1. L\'essentiel est du correctif : des tokens qui ne peignaient rien, des props déclarées et inertes, et une famille de défauts d\'accessibilité où le clavier…',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2180.h1', textFallback: 'BG_FG_ROLE.DISABLED removed (#823)' },
            { type: 'deprecated', textKey: 'changelog.versions.v2180.h2', textFallback: 'le sous-chemin origam/services est retiré de la map exports' },
            { type: 'added', textKey: 'changelog.versions.v2180.h3', textFallback: 'Cinq symboles publics redeviennent importables' },
            { type: 'fixed', textKey: 'changelog.versions.v2180.h4', textFallback: 'Le bundle publié n\'avait aucun mode sombre automatique' },
            { type: 'changed', textKey: 'changelog.versions.v2180.h5', textFallback: 'Un repère ARIA anonyme n\'est plus annoncé comme un repère' },
            { type: 'fixed', textKey: 'changelog.versions.v2180.h6', textFallback: 'Les 19 avis de pnpm audit sont corrigés par montée de version, sans aucun waiver' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.17.1',
        date: '2026-09-14',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2171.summary',
        summaryFallback: 'Hotfix. Quatre correctifs, aucune rupture d\'API. Trois des quatre ont invalidé le diagnostic du ticket qui les demandait — les causes réelles sont consignées ci-dessous, parce qu\'elles sont…',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2171.h1', textFallback: 'border / outlined sur les champs ne coupe plus le label flottant' },
            { type: 'fixed', textKey: 'changelog.versions.v2171.h2', textFallback: 'Le track de OrigamSwitch a de nouveau une bordure par défaut' },
            { type: 'fixed', textKey: 'changelog.versions.v2171.h3', textFallback: 'OrigamMasonry patche ses enfants au lieu de les reconstruire' },
            { type: 'fixed', textKey: 'changelog.versions.v2171.h4', textFallback: 'OrigamVirtualScroll rend de nouveau' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.17.0',
        date: '2026-09-14',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2170.summary',
        summaryFallback: '8 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h1', textFallback: 'aspect ratio now uses CSS aspect-ratio; an explicit height also constrains the width' },
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h2', textFallback: 'inline removed from IResponsiveProps (so from <OrigamResponsive>, <OrigamImg>, <OrigamCarouselItem>)' },
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h3', textFallback: 'label removed from IValidationProps (so from <OrigamInput>)' },
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h4', textFallback: '<OrigamContainer> breakpoint max-width scale realigned to the design tokens' },
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h5', textFallback: '88 dead typography (component, prop) pairs removed across 40 components' },
            { type: 'deprecated', textKey: 'changelog.versions.v2170.h6', textFallback: 'activeBgColor / hoverBgColor / activeColor / hoverBgColor removed' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.16.0',
        date: '2026-08-19',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2160.summary',
        summaryFallback: 'A release about things that were declared but did nothing. Seven components emitted events they never declared; one prop had been inert since it shipped; another prop had no reason to exist…',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2160.h1', textFallback: 'Seven components emitted update:* without declaring it' },
            { type: 'deprecated', textKey: 'changelog.versions.v2160.h2', textFallback: 'disabled is gone from the whole Icon family' },
            { type: 'fixed', textKey: 'changelog.versions.v2160.h3', textFallback: 'density did nothing on OrigamCounter' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.15.0',
        date: '2026-08-14',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2150.summary',
        summaryFallback: 'A structural release. Most of it is invisible at runtime — public typing surface that was missing, and internal files moved to where you would expect to find them.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2150.h1', textFallback: 'Every component now exposes its instance type' },
            { type: 'fixed', textKey: 'changelog.versions.v2150.h2', textFallback: 'borderBlock and borderInline did nothing' },
            { type: 'changed', textKey: 'changelog.versions.v2150.h3', textFallback: 'internal file layout' },
            { type: 'added', textKey: 'changelog.versions.v2150.h4', textFallback: 'Emit and slot interfaces' },
            { type: 'fixed', textKey: 'changelog.versions.v2150.h5', textFallback: 'OrigamBadge dropped its prepend and append content' },
            { type: 'added', textKey: 'changelog.versions.v2150.h6', textFallback: 'INTENT enum (enums/Commons/intent.enum.ts).' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.14.1',
        date: '2026-08-13',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2141.summary',
        summaryFallback: 'Two fixes, both found while converting variants to props presets on the v3 line.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2141.h1', textFallback: 'A theme default could be silently ignored' },
            { type: 'fixed', textKey: 'changelog.versions.v2141.h2', textFallback: 'color-mix() was not recognised as a CSS colour' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.14.0',
        date: '2026-08-07',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2140.summary',
        summaryFallback: 'Reported from a real integration, not from a code review. Each item was reproduced before being fixed, and the fix verified against the running component.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2140.h1', textFallback: '<origam-avatar> is now a circle by default' },
            { type: 'fixed', textKey: 'changelog.versions.v2140.h2', textFallback: 'dead aria-describedby on input fields (accessibility)' },
            { type: 'fixed', textKey: 'changelog.versions.v2140.h3', textFallback: '<origam-avatar size> ignored outside a flex container' },
            { type: 'fixed', textKey: 'changelog.versions.v2140.h4', textFallback: 'rounded rejected the token scale, hiding the circular variant' },
            { type: 'fixed', textKey: 'changelog.versions.v2140.h5', textFallback: 'the published package shipped no changelog' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.13.0',
        date: '2026-08-05',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v2130.summary',
        summaryFallback: '1 addition, 1 change, 6 fixes and 4 breaking or removed items. See the full changelog for detail.',
        highlights: [
            { type: 'deprecated', textKey: 'changelog.versions.v2130.h1', textFallback: '<origam-select> dropdown rows now follow the control' },
            { type: 'deprecated', textKey: 'changelog.versions.v2130.h2', textFallback: 'useStyle() no longer overwrites a consumer id' },
            { type: 'fixed', textKey: 'changelog.versions.v2130.h3', textFallback: 'The generated stylesheet was being discarded entirely' },
            { type: 'deprecated', textKey: 'changelog.versions.v2130.h4', textFallback: 'i18n locale keys migrated to snake_case' },
            { type: 'deprecated', textKey: 'changelog.versions.v2130.h5', textFallback: '<origam-title> now defaults to h2, not h1' },
            { type: 'fixed', textKey: 'changelog.versions.v2130.h6', textFallback: 'useStyle() no longer overwrites a consumer-supplied id' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.12.1',
        date: '2026-07-31',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v2121.summary',
        summaryFallback: 'Hotfix — vue-router 5 is now accepted. A consuming project could not upgrade to Nuxt 4.5.1: Nuxt pulls vue-router 5, while origam declared an optional peer of vue-router: "^4.5.0".',
        highlights: [

        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.12.0',
        date: '2026-07-29',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2120.summary',
        summaryFallback: 'Hotfix — vue-i18n is optional again. A consuming project reported that origam could not be enabled at all: createOrigam() reached createLocale(), which imported vue-i18n at module level…',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v2120.h1', textFallback: 'createLocale() no longer imports vue-i18n' },
            { type: 'added', textKey: 'changelog.versions.v2120.h2', textFallback: 'createBuiltinAdapter(), exported from origam/utils.' },
            { type: 'changed', textKey: 'changelog.versions.v2120.h3', textFallback: 'read this if you use vue-i18n' },
            { type: 'fixed', textKey: 'changelog.versions.v2120.h4', textFallback: 'The vue-i18n type imports in locale.interface.ts / locale.util.ts are replaced by locally-declared structural types.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.11.0',
        date: '2026-07-28',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2110.summary',
        summaryFallback: 'Theming-resolution release. Every fix here has the same root cause: a component declared theme-able props but never consumed them, so an IOrigamTheme.components block was a silent no-op.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v2110.h1', textFallback: 'ISelectionControlProps now extends IBorderProps / IRoundedProps / IElevationProps' },
            { type: 'fixed', textKey: 'changelog.versions.v2110.h2', textFallback: 'OrigamBtnGroup forwarded density/color/bgColor/size/hover/ active to its children unconditionally, overwriting theme defaults with undefined.' },
            { type: 'fixed', textKey: 'changelog.versions.v2110.h3', textFallback: ':is="tag" bypassed theme resolution' },
            { type: 'fixed', textKey: 'changelog.versions.v2110.h4', textFallback: 'OrigamSelectionControl declared grid-area: control unconditionally' },
            { type: 'fixed', textKey: 'changelog.versions.v2110.h5', textFallback: 'The Checkbox/Radio hover halo hardcoded border-radius: 100%' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.10.0',
        date: '2026-07-27',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v2100.summary',
        summaryFallback: 'Field-rendering release. No new API — no component, prop, emit or slot was added, and no source file was created.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v2100.h1', textFallback: '--origam-field__input---padding-start / -end now resolve to 0' },
            { type: 'fixed', textKey: 'changelog.versions.v2100.h2', textFallback: 'Tokens — field.input.padding-start/end was 0 in the generated sheets but {space.4} in the token source, so every tokens:build silently reverted the…' },
            { type: 'fixed', textKey: 'changelog.versions.v2100.h3', textFallback: 'OrigamSliderField — the rounded prop was inert: radii were hardcoded instead of going through useRounded().' },
            { type: 'fixed', textKey: 'changelog.versions.v2100.h4', textFallback: 'OrigamApp — did not call useDefaults(), so theme.components[\'origam-app\'] (bgColor, fullHeight) was ignored.' },
            { type: 'fixed', textKey: 'changelog.versions.v2100.h5', textFallback: 'OrigamField — inline padding is floored at the corner radius so content clears the rounded outline, and the outline\'s start leg is widened to match…' },
            { type: 'fixed', textKey: 'changelog.versions.v2100.h6', textFallback: 'OrigamField — the outlined floating label was pinned to the notch corner by a hard margin: 0 4px while the input text and the resting label both sit…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.9.0',
        date: '2026-07-22',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v290.summary',
        summaryFallback: 'Theming-enablement release. This ships the design-token hooks and the useDefaults wiring that let a consumer configure a component\'s appearance entirely from an IOrigamTheme object…',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v290.h1', textFallback: 'useDefaults() now resolves per-component theme defaults on 11 more components' },
            { type: 'fixed', textKey: 'changelog.versions.v290.h2', textFallback: 'Live theme switching now updates component default props, not just CSS variables' },
            { type: 'added', textKey: 'changelog.versions.v290.h3', textFallback: 'Translucency & focus hooks on 7 components' },
            { type: 'fixed', textKey: 'changelog.versions.v290.h4', textFallback: 'OrigamRadio, OrigamTabs and OrigamSliderField now call useDefaults()' },
            { type: 'added', textKey: 'changelog.versions.v290.h5', textFallback: 'OrigamAvatarGroup separation ring' },
            { type: 'fixed', textKey: 'changelog.versions.v290.h6', textFallback: 'OrigamDialog scrim now renders' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.8.1',
        date: '2026-07-15',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v281.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v281.h1', textFallback: 'The npm tarball now ships README.md and LICENSE' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.8.0',
        date: '2026-07-15',
        type: 'minor',
        breaking: true,
        summaryKey: 'changelog.versions.v280.summary',
        summaryFallback: '2 additions, 1 change and 1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v280.h1', textFallback: 'Border per-side props are now wired' },
            { type: 'changed', textKey: 'changelog.versions.v280.h2', textFallback: 'OrigamBlockquote: bgColor renamed to accentColor (non-breaking)' },
            { type: 'fixed', textKey: 'changelog.versions.v280.h3', textFallback: 'useMargin: 2-value strings work again' },
            { type: 'added', textKey: 'changelog.versions.v280.h4', textFallback: 'useElevation accepts a free-form custom box-shadow value' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.7.3',
        date: '2026-07-10',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v273.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v273.h1', textFallback: 'OrigamField: the rounded prop now drives the whole field chrome' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.7.2',
        date: '2026-07-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v272.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v272.h1', textFallback: 'Default text (and every currentColor icon) rendered browser-black in dark mode' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.7.1',
        date: '2026-07-09',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v271.summary',
        summaryFallback: '1 fix. See the full changelog for detail.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v271.h1', textFallback: 'origam/styles CSS entry shipped empty' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.7.0',
        date: '2026-07-08',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v270.summary',
        summaryFallback: '2 additions, 1 change and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v270.h1', textFallback: 'OrigamThemeProvider now applies the active theme\'s component default props to its sub-tree (props-first theming cascades into sub-trees via…' },
            { type: 'changed', textKey: 'changelog.versions.v270.h2', textFallback: 'shiki is now an OPTIONAL peer dependency' },
            { type: 'fixed', textKey: 'changelog.versions.v270.h3', textFallback: 'OrigamPagination colored mode (color / bgColor) now fills the page buttons.' },
            { type: 'added', textKey: 'changelog.versions.v270.h4', textFallback: 'Glass theme: OrigamAlert glassmorphism (transparency + blur).' },
            { type: 'fixed', textKey: 'changelog.versions.v270.h5', textFallback: 'Cartoon dark /theming: fields adopt the theme and the primary btn contrast is corrected.' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.6.3',
        date: '2026-07-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v263.summary',
        summaryFallback: '2 changes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v263.h1', textFallback: 'Internal code-quality cleanup to green the SonarQube quality gate (new_violations): removed redundant type assertions, merged duplicate imports…' },
            { type: 'changed', textKey: 'changelog.versions.v263.h2', textFallback: 'Marketing site (private, not part of the published origam package): @nuxtjs/i18n 9 → 10 and @nuxtjs/seo 2 → 5 (locales moved to i18n/locales/; v10…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.6.2',
        date: '2026-07-03',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v262.summary',
        summaryFallback: '1 change and 2 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v262.h1', textFallback: 'Dependency maintenance (Dependabot): TypeScript 5.8 → 6.0, ESLint 9 → 10 (+ typescript-eslint, eslint-plugin-vue), Style Dictionary 4 → 5 (+…' },
            { type: 'fixed', textKey: 'changelog.versions.v262.h2', textFallback: 'CI publish (release.yml): the npm publish step failed with E404 because pnpm publish did not expand the ${NODE_AUTH_TOKEN} placeholder from…' },
            { type: 'fixed', textKey: 'changelog.versions.v262.h3', textFallback: 'Test robustness: transition.composable.spec.ts used an invalid CSS sentinel (transformOrigin: \'original\') that jsdom 29 now rejects; switched to a…' }
        ]
    },
    {
        // extracted from CHANGELOG.md
        version: '2.6.1',
        date: '2026-07-02',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v261.summary',
        summaryFallback: '2 additions, 1 change and 5 fixes. See the full changelog for detail.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v261.h1', textFallback: 'OrigamCode — compact and prompt display modes (commit 5ebc6702).' },
            { type: 'changed', textKey: 'changelog.versions.v261.h2', textFallback: 'Brand themes removed from the DS (ADR-004) — the origam package now ships only the light and dark base token sets.' },
            { type: 'fixed', textKey: 'changelog.versions.v261.h3', textFallback: 'OrigamImg — markBooted requestAnimationFrame callback was called during SSR, crashing server-render (fix(ds): guard OrigamImg markBooted rAF behind…' },
            { type: 'added', textKey: 'changelog.versions.v261.h4', textFallback: 'backdrop-filter glassmorphism tokens on Card / Sheet / Toolbar / Menu — new token group component.{card,sheet,toolbar,menu}.backdrop-filter emitted…' },
            { type: 'fixed', textKey: 'changelog.versions.v261.h5', textFallback: 'Six SSR/theming gaps surfaced by the marketing site refactor: theme cookie injection race, data-mode missing on first SSR render, component-level…' },
            { type: 'fixed', textKey: 'changelog.versions.v261.h6', textFallback: 'OrigamSelect — the chevron icon opened then instantly re-closed the menu on the very first click (field not yet focused): the opening mousedown…' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.6.0',
        date: '2026-06-11',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v260.summary',
        summaryFallback: 'The bracket + a11y + theming release. v-contrast directive, OrigamBracket double-elimination, two-axis theming engine, monorepo migration. 170 commits.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v260.h1', textFallback: 'v-contrast directive — runtime WCAG 2.1 AA text-legibility guard applied to every colour-bearing component' },
            { type: 'added', textKey: 'changelog.versions.v260.h2', textFallback: 'OrigamBracket — full double-elimination layout, Grand Final, cross-cutting prop surface, status indicators' },
            { type: 'added', textKey: 'changelog.versions.v260.h3', textFallback: 'OrigamBlockquote — two-axis colour model (color + bgColor) on all 5 variants' },
            { type: 'added', textKey: 'changelog.versions.v260.h4', textFallback: 'Two-axis theming engine — data-theme (brand identity) × data-mode (light/dark) + semantic JSON authoring' },
            { type: 'changed', textKey: 'changelog.versions.v260.h5', textFallback: 'useStateEffect repaired — runtime prop changes for color/bgColor were silently ignored after initial mount' },
            { type: 'fixed', textKey: 'changelog.versions.v260.h6', textFallback: 'Monorepo migration — packages/ds, marketing, stories, docs, tests, figma-plugin as pnpm workspace packages' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.5.1',
        date: '2026-05-27',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v251.summary',
        summaryFallback: 'Patch. Two housekeeping commits with no public API impact.',
        highlights: [
            { type: 'changed', textKey: 'changelog.versions.v251.h1', textFallback: 'Repository structure cleaned up — unit specs moved to tests/TU/, dev playground dropped' },
            { type: 'changed', textKey: 'changelog.versions.v251.h2', textFallback: '.gitignore updated to exclude test artefacts' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.5.0',
        date: '2026-05-24',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v250.summary',
        summaryFallback: 'The accessibility release. WCAG 2.1 AA pass across the entire component catalogue. 35 targeted fixes across 36 components.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v250.h1', textFallback: 'WCAG 2.1 AA pass — 35 fixes: missing aria-label, incorrect role, focus gaps, colour-contrast warnings, keyboard-navigation holes' },
            { type: 'fixed', textKey: 'changelog.versions.v250.h2', textFallback: 'OrigamSelect — full combobox ARIA pattern (role=combobox + aria-expanded + aria-activedescendant)' },
            { type: 'fixed', textKey: 'changelog.versions.v250.h3', textFallback: 'OrigamDataTable — caption element added; OrigamColorPicker — keyboard navigation restored' },
            { type: 'changed', textKey: 'changelog.versions.v250.h4', textFallback: 'VitePress docs sidebar reorganised by UI taxonomy (layout / navigation / data-display / forms / feedback / utility)' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.4.0',
        date: '2026-05-23',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v240.summary',
        summaryFallback: 'The chart engine + media kit + Wave 4 release. 27 chart primitives, atomic media kit (OrigamAudio + OrigamVideo), 6 utility components, OrigamCalendar, gradient support. 149 commits.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v240.h1', textFallback: 'OrigamChart + useChart — in-house chart engine. 8 base types, pure SVG, 19 chart families total, zero external dep' },
            { type: 'added', textKey: 'changelog.versions.v240.h2', textFallback: 'OrigamAudio + OrigamVideo — custom players with Media Session API, waveform, stem-tracks, WebVTT captions, zero external dep' },
            { type: 'added', textKey: 'changelog.versions.v240.h3', textFallback: 'OrigamGrid, OrigamMasonry, OrigamEmptyState, OrigamClipboard, OrigamInlineEdit, OrigamNumberFormat — Wave 4 utilities' },
            { type: 'added', textKey: 'changelog.versions.v240.h4', textFallback: 'OrigamCalendar — 4 views, RRULE recurring events, drag-to-create, keyboard navigation; OrigamTextMask + gradient color props' },
            { type: 'changed', textKey: 'changelog.versions.v240.h5', textFallback: 'DS-wide reuse-interfaces audit — every component now extends IDimensionProps / IMarginProps / etc.' },
            { type: 'fixed', textKey: 'changelog.versions.v240.h6', textFallback: 'withDefaults() inline literal rule enforced — Grid, Masonry, Blockquote undefined prop crashes fixed' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.3.0',
        date: '2026-05-15',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v230.summary',
        summaryFallback: 'The features release. Four new components, official Nuxt module, SSR safety audit. 378 unit tests. 0 lint errors.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v230.h1', textFallback: 'origam/nuxt — official Nuxt 3 / Nuxt 4 module with SSR-safe theme resolution, auto-imports, FOUC-free' },
            { type: 'changed', textKey: 'changelog.versions.v230.h2', textFallback: 'OrigamTextField mask prop — built-in patterns (phone, IBAN, credit card, date…) + custom syntax, zero external dep' },
            { type: 'changed', textKey: 'changelog.versions.v230.h3', textFallback: 'OrigamTextareaField mode=rich — lightweight HTML/Markdown editor, 9 toolbar commands, zero external dep' },
            { type: 'fixed', textKey: 'changelog.versions.v230.h4', textFallback: 'SSR safety audit — every composable and component confirmed SSR-safe or patched; new ssr-smoke.spec.ts' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.2.1',
        date: '2026-05-14',
        type: 'patch',
        breaking: false,
        summaryKey: 'changelog.versions.v221.summary',
        summaryFallback: 'Patch. First version published to npm (2.2.0 was tagged but never published). One package.json exports fix.',
        highlights: [
            { type: 'fixed', textKey: 'changelog.versions.v221.h1', textFallback: 'Expose ./package.json explicitly in the exports map — consumer pattern reading the version was broken' },
            { type: 'fixed', textKey: 'changelog.versions.v221.h2', textFallback: '2.2.0 was tagged but never published to npm — 2.2.1 is the first version on the registry' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.2.0',
        date: '2026-05-14',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v220.summary',
        summaryFallback: 'The ready-for-npm release. Package metadata, peer dependencies, tree-shaking signals, README. Tarball shrunk from 5.6 MB to 867.9 kB. No API change vs 2.1.0.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v220.h1', textFallback: '525+ missing Slot / Emit Variants across 113 stories; OrigamSwitchTrack extracted as a standalone primitive' },
            { type: 'changed', textKey: 'changelog.versions.v220.h2', textFallback: 'peerDependencies (vue ^3.5, vue-i18n ^11, vue-router ^4.5) — no longer auto-installed as dependencies' },
            { type: 'fixed', textKey: 'changelog.versions.v220.h3', textFallback: 'Carousel progress prop wired to real cycle timer; Histoire sash resizes in both directions' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.1.0',
        date: '2026-05-07',
        type: 'minor',
        breaking: false,
        summaryKey: 'changelog.versions.v210.summary',
        summaryFallback: 'The classes-first release. 13 transversal composables now emit utility classes for tokenised values. The inline-style stack on a typical button drops from ~12 to ~6 declarations.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v210.h1', textFallback: '66 utility classes generated by Style Dictionary — origam--bg-[intent], origam--shadow-[rung], origam--rounded-[size]…' },
            { type: 'added', textKey: 'changelog.versions.v210.h2', textFallback: 'New *Classes return keys on all 10 transversal composables — colorClasses, elevationClasses, roundedClasses…' },
            { type: 'changed', textKey: 'changelog.versions.v210.h3', textFallback: '~54 components migrated to consume *Classes in parallel with *Styles (transition strategy A)' },
            { type: 'fixed', textKey: 'changelog.versions.v210.h4', textFallback: 'OrigamSwitch thumb tinting restored — regression from OrigamSwitchTrack extraction fixed via classes-first' }
        ]
    },
    {
        // curated — from changelog-curated.const.ts
        version: '2.0.0',
        date: '2026-04-26',
        type: 'major',
        breaking: false,
        summaryKey: 'changelog.versions.v200.summary',
        summaryFallback: 'The design tokens release. Every component now resolves colors, spacing, typography and motion through a centralised, theme-aware token pipeline. 50+ components migrated.',
        highlights: [
            { type: 'added', textKey: 'changelog.versions.v200.h1', textFallback: 'Multi-tier design tokens — Primitive / Semantic / Component tiers; Style Dictionary v4 + Tokens Studio pipeline' },
            { type: 'added', textKey: 'changelog.versions.v200.h2', textFallback: 'Multi-theme runtime — useTheme() composable, OrigamThemeProvider, prefers-color-scheme fallback' },
            { type: 'changed', textKey: 'changelog.versions.v200.h3', textFallback: 'CSS-first / JS-fallback principle — useCssSupport() composable wrapping CSS.supports() with 20 feature flags' },
            { type: 'fixed', textKey: 'changelog.versions.v200.h4', textFallback: 'Multiple critical bug fixes — OrigamMessages id binding, OrigamNumberField reactive loop, OrigamOtpInputField crash' }
        ]
    }
]
