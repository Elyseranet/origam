# origam — Changelog

This changelog tracks releases of the `origam` package itself.

⛔ It used to point token-value churn at `tokens/CHANGELOG.md`, on the
grounds that "the design moved" should never block a release of "the code
shipped a new component". That file no longer exists: the Style Dictionary
+ Tokens Studio pipeline, and the whole `packages/ds/tokens/` tree with it,
were removed on 2026-08-31. Token values are now hand-maintained directly in
`packages/ds/src/assets/css/tokens/*.css` and their SCSS twins, so a token
change is an ordinary code change and belongs in the sections below like any
other.

Format inspired by [Keep a Changelog](https://keepachangelog.com).
This project follows [Semantic Versioning](https://semver.org).

---

## [2.55.2] - 2027-01-02

### Added

- Module Nuxt : `autoImport: 'components'` importe les composants sans les composables, pour une application qui a déjà son propre `useTheme` (#2140).

### Fixed

- `sass` est maintenant déclaré en peer obligatoire : un projet neuf construit sans l'installer à la main (#2143).
- `parseColor` : l'erreur affiche la couleur reçue quand c'est un objet, au lieu de `[object Object]` (#781).

## [2.55.1] - 2027-01-02

### Fixed

- Types : un projet TypeScript sans `vue-router`, en `skipLibCheck: false`, n'a plus d'erreur venant d'Origam (#2121).
- `OrigamBottomNav` : un thème peut de nouveau régler la largeur des boutons avec texte (#367).
- Documentation dans l'éditeur : les valeurs des enums, des types et des constantes ont une description (#1687).

## [2.55.0] - 2027-01-01

### ⚠️ BREAKING — les icônes par défaut sont des SVG intégrés

Les icônes que les composants posent eux-mêmes (chevrons, croix, statuts…) s'affichent sans la police MDI, mode lite compris (#2098). Redéfinir le jeu `icons.sets.mdi` ou cibler `.mdi-*` en CSS n'agit plus sur elles. Pour en remplacer une :

- par prop : `<origam-select menu-icon="mdi-menu-down" />` ;
- par thème : `components: { 'origam-select': { menuIcon: 'mdi-menu-down' } }` ;
- pour les statuts : `icons: { aliases: { success: '…' } }`.

Une icône donnée par prop ou par thème marche comme avant.

### ⚠️ BREAKING — props et slots sans effet retirés

- `OrigamCard` : la prop `type`, `TCardType` et `CARD_TYPE` (#2106).
- `OrigamSwitchTrack` : le slot `default`. `OrigamOtpInputField` : les slots `prepend` et `append`. Ils étaient typés mais ne s'affichaient pas (#2109).

### Changed

- `OrigamDataTable` : le pied affiche le numéro de page par défaut. `:show-current-page="false"` le masque ; avant, c'était l'inverse (#2103).
- `OrigamInfiniteScroll` : « No more » n'apparaît qu'après `done('empty')`, et le slot `error` qu'après `done('error')`, du côté concerné. Après `empty`, le bouton « Load more » disparaît (#2104).
- `OrigamList` : `lines`, `expandIcon` et `collapseIcon`, posés sur la liste, atteignent les éléments et les groupes (#2105).
- `OrigamBtnGroup` : `--origam-btn-group---height` s'applique depuis une classe ou un ancêtre. Un projet qui la posait sans effet verra sa valeur appliquée (#2095).

### Added

- `OrigamBtnGroup` : `--origam-btn-group__btn---border-radius` règle le rayon des segments (#2095).
- `OrigamInfiniteScroll` : `reset()`, exposé, relance une liste vidée ou filtrée (#2104).
- `OrigamMenu` : slot `append`, après les éléments (#2109).
- Dix slots déjà typés s'affichent enfin : `field` et `toolbar-item` d'`OrigamTextareaField`, `configExtra` d'`OrigamMediaController`, `field`, `message`, `messages` et `details` d'`OrigamOtpInputField`, `slice-label`, `node-label` et `tile-label` des graphiques Pyramid, Sankey et Treemap (#2109).

### Fixed

- `OrigamBottomNav` : l'élément sélectionné est annoncé aux lecteurs d'écran avec `aria-current="page"` (#2093).
- `OrigamParallax` : une limite de déplacement à `0` est respectée (#2102).
- `OrigamEmptyState` : `titleTag="h1"` est accepté par les types (#2097).
- `OrigamTextareaField` : les boutons de la barre du champ riche affichent leur icône (#2098).
- Mode lite : un bouton ne charge plus les jetons CSS de Blockquote, Chip, Field et Kbd (#2081).
- Types : un projet en `skipLibCheck: false` n'a plus 316 erreurs venant d'Origam (#2088).
- Module Nuxt : plus d'avertissement « same name » pour chaque composant (#2099).
- Documentation dans l'éditeur : chaque prop et chaque événement de composant a une description, et `bgColor` et `active` d'`OrigamBtn` disent ce que fait l'état actif (#1687, #2096).

## [2.54.3] - 2027-01-01

### Fixed

- `OrigamBtnToggle` : chaque bouton annonce aux lecteurs d'écran s'il est choisi (`aria-pressed`). Les liens et les boutons d'`OrigamBottomNav` ne changent pas (#2090).
- `OrigamCommandPalette` : le champ de recherche montre un contour quand il a le focus au clavier (#2090).

## [2.54.2] - 2026-12-31

### Fixed

- Rendu serveur : les pages avec plusieurs boutons sont plus légères. Les réglages communs à plusieurs composants sont écrits une seule fois, et le style du mode `segmented` d'`OrigamRadioGroup` n'est envoyé que s'il est utilisé (#2081).
- `OrigamBreadcrumb` : le fil d'Ariane passe à la ligne sur un écran étroit au lieu de sortir de l'écran (#2086).
- Types : charger les styles avec `import('origam/styles')` ou `import('origam/tokens/css/light')` ne donne plus d'erreur TypeScript (#2083).

## [2.54.1] - 2026-12-30

### Fixed

- Paquet : `vue-tsc` ne sort plus des milliers d'erreurs venant de `node_modules/origam` chez les projets qui utilisent Origam. Les fichiers `*.d.vue.ts`, retirés en 2.50.25, sont de nouveau publiés (#2077).

## [2.54.0] - 2026-12-30

### ⚠️ BREAKING — cinq props `variant` structurelles sont renommées

Elles choisissaient une structure, pas un style. `variant` reste réservé aux presets de props (#1011). Aucun alias.

| Composant | Avant | Après |
|---|---|---|
| `OrigamSkeleton` | `variant` | `shape` |
| `OrigamBracket` | `variant` | `type` |
| `OrigamSliderField` | `variant` | `type` |
| `OrigamAudio` | `variant` | `layout` |
| `OrigamTab` | `variant` | `indicator` (booléen, posé par `OrigamTabs`) |

- Les enums, types et constantes suivent leur prop : `SKELETON_SHAPE`, `BRACKET_TYPE`, `BRACKET_TYPES`, `SLIDER_FIELD_TYPE`, `AUDIO_LAYOUT`, `TSkeletonShape`, `TBracketType`, `TSliderFieldType`, `TAudioLayout`.
- Les classes CSS deviennent `origam-skeleton--shape-*`, `origam-bracket--type-*` et `origam-slider-field--type-*`.
- `--origam-slider-field--variant--field---track-thickness` et `…-track-thickness-active` deviennent `--origam-slider-field--type--field---track-thickness` et `…-track-thickness-active`.
- `OrigamTabs` garde `variant`.

### ⚠️ BREAKING — les `variants` d'un thème ne valent plus que pour ce thème

Ils étaient fusionnés entre tous les thèmes installés. Ils suivent maintenant la marque et le mode actifs, comme `components` (#1017).

### Added
- `OrigamPage` : une colonne avec en-tête, contenu et pied de page, et un seul repère `main` (#1713).
- `OrigamSection` : une section nommée par son titre, avec les schémas `hero`, `split`, `centered` et `full-bleed` (#1714).
- `OrigamAddMore` : répète un champ ou un groupe de champs entre `min` et `max` (#1711).
- `OrigamWizardForm` : un formulaire à étapes, validé étape par étape (#1712).
- `OrigamField` : le fond, l'ombre et le rayon de `outlined`, `filled` et `solo` sont des presets de props, qu'un thème peut redéfinir. Le rendu ne change pas (#1011).

### Fixed
- `OrigamForm` : `disabled` et `readonly` atteignent les champs du formulaire (#1712).
- `OrigamMain` : placé dans un autre `main`, il rend une `div`. Une page ne porte plus deux repères `main` (#1713).

## [2.53.0] - 2026-12-30

### ⚠️ BREAKING — la prop `flat` d'`OrigamBtn` est retirée

`flat` était dépréciée. Elle disparaît avec la classe `origam-btn--flat` (#2063). Utiliser `elevation="none"`, qui retire l'ombre sans changer le variant.

### ⚠️ BREAKING — trois variables CSS de l'image d'`OrigamAppBar` sont retirées

`--origam-app-bar__img---height`, `--origam-app-bar__img---width` et `--origam-app-bar__img---object-fit` ne réglaient aucun élément rendu (#2064).

### Added
- `OrigamRadioGroup` : la prop `segmented` affiche les choix côte à côte dans une piste, en CSS seul. Les radios natives restent, donc le choix marche avant l'hydratation et sans JavaScript (#1127).
- `OrigamChip` : la prop `variant` (`flat`, `tonal`, `outlined`, `text`, `status`), un preset de props qu'un thème peut redéfinir. Sans elle, le rendu ne change pas (#1116).
- L'intention `accent` (soleil `#FFC529`) et les utilitaires `.origam--color-accent` et `.origam--bg-accent`. En mode clair, les marques fines (slider, timeline, jauge, graphiques) prennent l'or foncé `#987428` (#1522).
- `OrigamBottomNav` : les jetons `--origam-bottom-nav__icon---letter-spacing` et `--origam-bottom-nav__icon---margin-inline-start` (#277).

### Fixed
- `OrigamAppBar` : les variables `--origam-app-bar---*` agissent (#2064).
- `OrigamAppBar` : le layout réserve la hauteur réelle de la barre, quelle que soit la façon de la régler. Avant, il réservait toujours 56 px (#2065).
- `OrigamBottomNav` : la pastille de l'item actif s'affiche aussi en mode `horizontal` et sur les boutons `stacked`, en 64x32 px (#277).

### Changed
- La bibliothèque est compilée avec Vue 3.5.48. La plage déclarée (`^3.5.0`) ne change pas.

## [2.52.0] - 2026-12-25

### ⚠️ BREAKING — le `variant` d'`OrigamBtn` et d'`OrigamBtnGroup` est un preset de props

Les classes `origam-btn--variant-*` et `origam-btn-group--variant-*` sont toujours posées, mais ne portent plus de style (#1027).

- Une prop explicite (`bgColor`, `border`, `elevation`, `opacity`, `fontWeight`…) l'emporte sur le variant. `bgColor` et `status` peignent donc `tonal`, `outlined`, `plain` et `ghost`, qui les ignoraient.
- Un thème peut redéfinir un variant par `variants`.
- Le variant n'est appliqué que si l'application installe `createOrigam()`.

### ⚠️ BREAKING — trois variables CSS audio sont retirées

`--origam-audio__transport---gap`, `--origam-audio__transport---btn-icon-size` et `--origam-audio__nav-btn---size` ne réglaient aucun élément rendu (#598).

### Added
- `OrigamBtn` : la prop `opacity` (#1027).
- `OrigamBtn` et `OrigamBtnGroup` : les props `backdropBlur` et `backdropFilter` (#1027).
- Les jetons `--origam-btn---background-color-ghost`, `--origam-btn---border-color-ghost`, `--origam-btn---box-shadow-ghost` et `--origam-btn--ghost---color` (#1027).
- 37 variables CSS déjà lues par les composants sont déclarées dans les feuilles et dans `TTokenName`, sans changement de rendu mesuré (#598).

### Fixed
- `OrigamBracket` : les en-têtes, la diagonale et les survols suivent les couleurs du thème, et sont lisibles en mode sombre. La cellule gagnante du round-robin est lisible en mode clair (#598).
- La liste d'`OrigamSelect` porte le nom du champ quand il vient d'un `<label for>` extérieur (#2061).
- Le bouton retour du fil d'Ariane des graphiques affiche son fond au survol et au focus (#1027).

## [2.51.0] - 2026-12-24

### ⚠️ BREAKING — 67 props sans effet sont retirées

Elles étaient déclarées mais ne faisaient rien (#752). TypeScript signale désormais leur usage. Les retirer du code appelant ne change pas le rendu.

| composant | props retirées |
|---|---|
| `OrigamMenu`, `OrigamContextualMenu` | `absolute`, `active`, `activeClass`, `collapseIcon`, `exact`, `hover`, `hoverClass`, `href`, `itemValue`, `link`, `mandatory`, `openStrategy`, `opened`, `replace`, `returnObject`, `selectStrategy`, `selected`, `subtitle`, `tag`, `to`, `valueComparator` |
| `OrigamSnackbar` | `activeClass`, `disableGlobalStack`, `hover`, `hoverClass`, `noClickAnimation`, `persistent`, `scrim`, `scrollStrategy`, `tag` |
| `OrigamTooltip` | `absolute`, `disableGlobalStack`, `persistent` |
| `OrigamCheckboxGroup` | `active`, `activeClass`, `hover`, `hoverClass`, `indeterminate` |
| `OrigamRadioGroup` | `active`, `activeClass`, `hover`, `hoverClass`, `multiple` |
| `OrigamCheckbox`, `OrigamRadio` | `active` |
| `OrigamSwitch` | `active`, `tag` |
| `OrigamSelect`, `OrigamDatePickerField`, `OrigamColorPickerField` | `closeText`, `openText` |
| `OrigamPasswordField` | `mask`, `menu`, `modelModifiers` |
| `OrigamRatingField` | `floating`, `text`, `letterSpacing` |
| `OrigamRatingFieldItem` | `index`, `label` |
| `OrigamOtpInputField` | `direction`, `hideSpinButtons` |
| `OrigamColorPicker` | `colorHsv` |
| `OrigamDataTableHeaders` | `tag` |
| `OrigamSliderField` | `ripple` |
| `OrigamTextareaField` | `centerAffix` |

Les clés d'item (`href`, `to`, `subtitle`…) restent utilisables dans `items`.

### ⚠️ BREAKING — le slot `#action` d'`OrigamSnackbar` reçoit une ref

`isActive.value = false` ferme le snackbar ; cette écriture faisait planter le rendu. Un slot qui lisait `isActive` comme un booléen doit lire `isActive.value` (#752).

### ⚠️ BREAKING — les menus suivent le patron clavier WAI-ARIA

Les lignes d'`OrigamMenu` portent `role="menuitem"` au lieu de `listitem`, et le focus entre dans le menu à l'ouverture au clavier (#2056). Un test qui cible les anciens rôles est à adapter.

### Added
- `OrigamMenu` rend les séparateurs et sous-titres décrits dans `items` (`itemType`), et transmet aux lignes `lines`, `slim`, `nav`, `ripple`, `itemTitle`, `itemProps`, `expandIcon` et la typographie (#752).
- `loadingText` (`OrigamBtn`, `OrigamField`, `OrigamSwitch`, `OrigamDataTableHeaders`) nomme l'indicateur de chargement pour les lecteurs d'écran (#752).
- `OrigamCarousel` : `color` colore les puces et les flèches. `OrigamWindow` reçoit la même prop (#752).
- 25 autres props déjà déclarées agissent enfin, dont `focused` et `dirty` sur les champs, `align*` sur `OrigamDataTableFooter`, `activator` et `target` sur `OrigamContextualMenu` (#752).
- `OrigamBottomNav` : la prop `variant` s'applique à ses boutons, et le jeton `--origam-bottom-nav__icon---size` règle la taille des icônes (#277).
- `OrigamCommandPalette` annonce le nombre de résultats (#2059).
- Le calendrier d'`OrigamDatePicker` se parcourt au clavier : flèches, Début, Fin, Page précédente et Page suivante (#2058).
- `OrigamDatePickerMonth` déclare `update:month` et `update:year`, émis quand le clavier change de mois (#2058).
- Le composable `useActivated` indique si un `<KeepAlive>` parent a désactivé le composant (#2052).

### Fixed
- Entrée et Espace déclenchent un bouton placé dans un slot `prepend` ou `append`, dont le bouton de fermeture d'`OrigamDialog` (#2050).
- `OrigamDialog` prend le focus à l'ouverture, le garde et le rend à la fermeture (#2051).
- La page ne défile plus derrière un Dialog, un Drawer, un Overlay plein écran ou la palette de commandes (#2052).
- Échap ne ferme que l'élément du dessus quand plusieurs overlays sont ouverts (#2053).
- Le déclencheur d'`OrigamDialogConfirmation` ouvre la confirmation (#2054).
- `OrigamTooltip` s'affiche au focus clavier, se ferme avec Échap et reste affiché quand le pointeur va dessus (#2055).
- Un snackbar ne se ferme plus tant qu'il est survolé ou qu'il a le focus, seul ou en groupe (#2057).
- Échap dans le popup d'`OrigamDatePickerField` ou d'`OrigamColorPickerField` rend le focus au champ (#2058).
- `OrigamDrawer` respecte `prefers-reduced-motion`. Le popup des exigences d'`OrigamPasswordField` est relié à son champ. La liste d'`OrigamSelect` a un nom (#2059).
- `OrigamOtpInputField` : `readonly` bloque réellement la saisie (#752).
- Un overlay ouvert libère le défilement et le clavier quand un `<KeepAlive>` le désactive, et rend le focus s'il est démonté encore ouvert (#2051, #2052).

### Changed
- **Changement de rendu, mode clair** : les bordures du thème Origam sont plus visibles (`border---default` passe de 8 % de noir à `#a3a3a3`), ainsi que les fonds `primary` subtil et `ghost` au survol. Le contraste des textes posés dessus dépasse maintenant 4,5:1 (#793).
- **Changement de rendu sans `createOrigam()`** : les feuilles CSS reprennent les valeurs du thème pour les boutons `secondary` et les couleurs de retour (`success`, `warning`, `danger`, `info`) (#793).
- **Changement de rythme** : les transitions utilisent l'échelle d'animation. 0,3 s devient 280 ms, 0,5 s devient 400 ms, 225 ms devient 200 ms et 125 ms devient 150 ms (#576).
- `OrigamTooltip` : `closeDelay` vaut 250 ms par défaut, le temps d'amener le pointeur dessus (#2055).
- `OrigamDialogConfirmation` affiche son fond et retient le focus par défaut, comme `OrigamDialog` (#2054).
- `OrigamContextualMenu` avec `activator` ne s'ouvre plus que sur l'élément désigné (#752).
- `OrigamDatePickerMonth` : les jours sont regroupés par ligne (`__row`), donc un sélecteur `__days > __day` ne correspond plus. Le slot `days` reçoit `tabindex` dans ses `props` (#2058).

## [2.50.33] - 2026-12-24

La 2.50.32 n'a jamais été publiée sur npm : cette version contient aussi son contenu.

### ⚠️ BREAKING — `useStateEffect` prend un objet d'options

Les 7e et 8e arguments (`flat`, `statusForcesIntent`) deviennent un objet d'options, sans surcharge de compatibilité (#781). `useStateEffect(props, isHover, isActive, hoverState, activeState, isDisabled, { flat, statusForcesIntent })`. Nouvelle interface `IStateEffectOptions`.

### ⚠️ BREAKING — les jetons `--origam-snackbar-group__item---*` sont supprimés

Ils masquaient les jetons de l'item (#607). Utiliser `--origam-snackbar-item---*`, qui s'appliquent maintenant aussi dans un groupe.

### Added
- `OrigamSelect` transmet les slots `#message` et `#messages` à son champ (#2043).
- `OrigamSwitch` : le jeton `--origam-switch__thumb---size-checked` règle la taille du pouce coché. Non défini, le pouce garde sa taille (#277).
- `OrigamBottomNav` : les jetons `--origam-bottom-nav__indicator---*` posent une pastille derrière l'icône de l'item actif, en modes `vertical` et `shift`. Rien n'est peint par défaut. La pastille se voit sur des items sans fond (`variant: 'text'`) (#277).

### Fixed
- `OrigamSnackbarGroup` n'écrase plus les jetons de ses items (#607). **Changement de rendu** : le message d'un snackbar groupé passe d'une opacité de 0.85 à 1, comme hors groupe.
- `OrigamList` garde les styles scopés de la page en rendu serveur (#2041).
- Le label flottant d'`OrigamField` garde sa transition avec Nuxt en lite (#2021).
- `OrigamQrCode` : une couleur qui n'est pas une chaîne retombe sur la couleur par défaut au lieu d'être écrite telle quelle (#781).
- `OrigamMenu`, `OrigamContextualMenu` et `OrigamDataTable` : une clé d'item absente reste `undefined` avec le compilateur de Vue 3.5.47, qui la convertissait en `false`.

### Changed
- La bibliothèque est compilée avec Vue 3.5.47. La plage déclarée (`^3.5.0`) ne change pas.
- 26 issues SonarQube corrigées (#781, #1398).

## [2.50.32] - 2026-12-18

### Fixed
- Les props `padding`, `margin` et `elevation` à valeur d'échelle gagnent désormais toujours sur la règle par défaut du composant, quel que soit l'ordre des feuilles (#2025). Depuis la 2.50.31, l'utilitaire et la règle par défaut étaient à égalité de spécificité, si bien que la prop peignait avec Vite et restait sans effet avec Nuxt en lite.
  - `usePadding` et `useMargin` émettent en plus une déclaration inline : `var(--origam-space---N, …)`.
  - Drawer, List et le `__shadow` d'ExpansionPanel lient `elevationStyles`.
  - **Changement de rendu** : des props qui ne peignaient pas s'appliquent maintenant. Mesuré avec `padding=6`, `margin=6` et `elevation=md` : 20 valeurs dans 5 composants (Btn, Chip, Col, SliderField, Stepper).

### Documentation
- La JSDoc des composables est la source de la doc de référence : description, exemples, et sur chaque page la liste « Utilisé par », calculée à partir des imports (#602, #603, #604).
  - 77 composables ont un premier paragraphe en anglais.
  - Plus de 90 `@example` vérifiés à la compilation.
  - Les en-têtes en double sont retirés.
## [2.50.31] - 2026-12-18

### Fixed
- Les surcharges d'une application regagnent sur le CSS par défaut des composants, quel que soit l'ordre d'injection des feuilles (#2017). C'était une régression de la 2.50.28 : en mode lite, Nuxt injecte le CSS du DS après celui de l'app.
  - Les règles par défaut des composants (la classe racine `.origam-x` et ses éléments `__y`, sans modificateur) ne sont plus scopées par Vue. Elles passent de la spécificité (0,2,0) à (0,1,0).
  - Une surcharge d'app à (0,2,0), scopée ou globale, gagne désormais.
  - Une surcharge globale à une seule classe (0,1,0) dépend toujours de l'ordre des feuilles.
  - Les modificateurs, les états et la surcharge d'un composant enfant par son parent restent scopés.
  - Mesuré : aucune différence sur 7 418 304 valeurs calculées (8 identités × 2 modes).

### Changed
- Avatar, Btn, Field, Input et Kbd n'émettent plus la classe utilitaire `origam--text-*` pour leur prop de taille. Leur règle par défaut déclare déjà `font-size`, et l'utilitaire ne peignait rien jusqu'ici.
- Un nouveau garde, `unscoped-defaults`, impose cette forme à toute nouvelle règle par défaut.

## [2.50.30] - 2026-12-18

### Added
- `OrigamBracket` accepte une prop `connectors` (vraie par défaut). `:connectors="false"` masque les connecteurs entre les tours (#1282).

### Fixed
- `OrigamBracket` n'impose plus sa mise en page (#1282). La largeur et le `flex` d'un tour, sa hauteur minimale et l'alignement de son titre passent par des jetons : `--origam-bracket-round---width`, `---flex`, `---min-height` et `--origam-bracket-round-title---text-align`. Un nouveau jeton, `--origam-bracket-tree---width`, permet en plus de répartir les colonnes sur la largeur du conteneur. Le rendu par défaut ne change pas.

## [2.50.29] - 2026-12-18

### Added
- `OrigamList` sait limiter l'affichage et déplier le reste (#1171).
  - Nouvelles props et nouveau slot : `limit` (pour `items` uniquement), `v-model:expanded`, et le slot `#show-all` qui reçoit `{ expanded, toggle, hiddenCount, total, controls }`.
  - Le bouton par défaut est un `OrigamBtn` placé après la liste, avec `aria-expanded` et `aria-controls`. Le focus reste sur le bouton.
  - Les libellés par défaut sont traduits, en anglais et en français (`origam.list.show_all`, `origam.list.show_fewer`).
  - Seule l'apparition des lignes est animée, en CSS, et l'animation est coupée sous `prefers-reduced-motion`.
  - Sans `limit`, ou si `limit` couvre tous les items, le DOM de la liste ne change pas.
- `OrigamList` accepte `columns` et `gap`, sous les mêmes formes qu'`OrigamGrid`, pour disposer ses items en colonnes sans les sortir de la liste (#1170).

### Changed
- `OrigamMenu` n'expose pas `limit`, `expanded` ni `columns`, hérités d'`IListProps`.

## [2.50.28] - 2026-12-18

### Changed
- **Rupture.** Le module Nuxt est désormais en mode `lite` par défaut (#1130). Seuls les composants utilisés dans les templates sont embarqués, avec leur CSS. Mesuré sur une app Nuxt 4 qui utilise 3 composants : la feuille d'entrée passe de 1,29 Mo à 153 ko brut, et de 164 ko à 18 ko en gzip. Ce que ça change pour vous :
  - Les directives (`v-ripple`, `v-contrast`, `v-hover`, `v-intersect`, `v-touch`, `v-click-outside`) ne sont plus enregistrées globalement.
  - La police d'icônes MDI n'est plus embarquée. Ajoutez `css: ['@mdi/font/css/materialdesignicons.css']`, ou utilisez des icônes SVG.
  - Un jeton de composant lu par le CSS de l'application, sur une page qui ne rend pas ce composant, tombe sur le repli de son `var()`. `lite: { includeTokens: [...] }` permet de le garder.
  - Pour retrouver le build complet : `origam: { lite: false }`.

## [2.50.27] - 2026-12-17

### Fixed

- Un `rounded` posé sur `origam-btn` par le thème ne s'applique plus aux boutons icônes internes de Clipboard, DatePicker (jours), Video, Audio et MediaController, Carousel, Alert, Chip, RatingField, Window, ColorPicker et FileField. Leur rayon passe par le jeton `--origam-btn---border-radius-icon` : une marque peut toujours le régler, mais le `rounded` thémé de `origam-btn` ne les atteint plus. Le recensement couvre maintenant toutes les valeurs de `rounded` et de `size` ; aucune fuite de taille trouvée (#1523).

## [2.50.26] - 2026-12-17

### Fixed

- `origam-code` rend maintenant son code dans le HTML serveur, échappé, dans `pre > code`. La coloration shiki s'applique après le montage. Les boutons Copier ne sont rendus qu'une fois la page hydratée : sans JS, il n'y a plus de bouton qui ne fait rien (#1996).
- Une dimension à `0` (`width`, `minWidth`, `height`, `maxHeight`…) produit maintenant `0px` au lieu d'être ignorée. Seuls `null`, `''` et les valeurs non numériques restent « non défini ». Effet de bord : le `minWidth: 0` par défaut d'`OrigamTooltip` émet maintenant `min-width: 0px`, qui est déjà la valeur CSS par défaut (#1990).
- `OrigamImg` ne pose plus `display:none` sur l'`<img>` pendant un rendu serveur, même quand un `window` global existe (jsdom, shims edge). L'avertissement d'hydratation « style mismatch » disparaît ; le fondu au montage côté client ne change pas (#1995).

## [2.50.25] - 2026-12-17

### Changed

- `origam-btn`, `origam-input` (donc `origam-radio`, `origam-checkbox`…) et `origam-avatar` chargent `OrigamAvatar` et `OrigamImg` seulement quand un avatar ou une image est demandé. Une page avec Btn + Icon + Radio charge environ 14 kB de JS et 11 kB de CSS en moins au premier affichage (bruts, avant gzip). L'avatar ou l'image s'affiche un tick après le montage côté client ; le rendu serveur ne change pas (#1470).
- Outillage : le dépôt passe à npm comme gestionnaire de référence (#1954). Le paquet publié perd les 222 fichiers `*.d.vue.ts`, qui étaient des copies identiques des `*.vue.d.ts` ; les imports de types ne changent pas.

## [2.50.24] - 2026-12-17

### Changed

- Refactor sans changement de comportement : les 14 fonctions vides de `packages/ds/src` passent par le helper partagé `noop`. Le lint des PR refuse maintenant toute nouvelle fonction vide, ce qui correspond à la règle Sonar S1186 (#1986).

### Removed

- `OrigamChartCartesian` : suppression du listener `@mouseup` vide posé sur le SVG. Il ne faisait rien (#1986).

## [2.50.23] - 2026-12-17

### Added

- `origam-select` : le slot `selection` reçoit maintenant `{ item, index }` et se rend une fois par valeur choisie, comme le slot `chip`. On peut donc afficher soi-même les valeurs sélectionnées. Un slot `selection` qui n'utilise pas ces données continue de marcher. `OrigamDataTableHeadersCellMobile` relaie ces données (#1980).

### Changed

- Refactor sans changement de comportement : la complexité de `expandRecurrence` (`rrule.util.ts`) repasse sous le seuil de 15, et les lectures `void` qui abonnent un effet réactif (`useVModel`, `useStateEffect`) passent par un helper `track()`. Trois tests vérifient que ces abonnements tiennent (#1977).

## [2.50.22] - 2026-12-17

### Fixed

- Une zone claire (`data-mode="light"` ou `data-theme="light"`) dans une page sombre ne remet plus à zéro les jetons de taille et de forme réglés par le thème sur la racine. Le bloc clair est coupé en deux : `:root, [data-theme="light"], [data-mode="light"]` ne porte plus que les 657 jetons qui dépendent du mode, et un bloc `:root` seul porte les autres. Aucun sélecteur ne change, et le nombre de déclarations non plus (#1972).
- `origam-list` utilisé comme simple liste (contenu en slot, sans `items`) ne charge plus le code des listes pilotées par `items` (`OrigamListChildren`, `OrigamListItem`, groupes, sous-titres…). Sur une page minimale avec un `ul` et deux `li` (build Vite de production), le JS passe de 60,5 à 45,6 kB gzip, et le CSS de 4,8 à 0,85 kB gzip (#1893).

### Security

- Dépendance de développement : l'override `vite@8` monte à `^8.3.7`, à cause de la faille critique GHSA-p4f5-76q4-ffq7 (serveur de dev exposé sur le réseau, exécution de code à distance). L'arbre résout vite 8.4.1. Le paquet publié n'embarque pas vite.

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `origam-list` avec `items` : les lignes se rendent un tick après le montage, parce que leur composant est chargé à la demande. Un test qui lit les lignes juste après `mount()` doit attendre, par exemple avec `await flushPromises()`. Le rendu serveur contient toujours les lignes, et l'hydratation ne produit pas d'écart. En développement, Vue peut afficher l'avertissement « Skipping lazy hydration for component 'OrigamListChildren' » (#1893).

## [2.50.21] - 2026-12-16

### Fixed

- Une zone sombre (`origam-theme-provider` en `mode="dark"`) ne remet plus à zéro les jetons de taille et de forme réglés par le thème sur la racine. Le bloc sombre ne redéclare plus que les 635 jetons qui dépendent du mode (couleurs et leurs dérivés), au lieu de 3 011 (#1965).
- `origam-main` n'écrit plus en ligne les décalages `left` / `right` / `top` / `bottom` qui valent `0px`. Une classe du consommateur peut donc le placer sous un en-tête qui n'appartient pas au layout. Un côté réservé par un élément du layout reste écrit en ligne (#1961).
- `origam-title` verrouille sa couleur face à `v-contrast` dès qu'une `color` est posée, comme `origam-btn` (#1962).
- Les boutons internes de BottomNav, InfiniteScroll, Dialog, DialogConfirmation, Snackbar, TextareaField (barre riche) et du retour drilldown des graphiques ne suivent plus la taille et le rayon posés par le thème sur `origam-btn`. Le variant suit toujours le thème (#1523).

### Added

- Jeton `--origam-snackbar-item__action---border-radius` (vaut `var(--origam-radius---sm)`) pour le rayon des boutons d'une Snackbar (#1523).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `origam-main` sans élément de layout : un `main` en `position: absolute` qui comptait sur `right: 0` / `bottom: 0` écrits en ligne pour s'étirer ne s'étire plus. Poser ces valeurs dans sa classe (#1961).
- Un thème qui pose `color` sur `origam-title` verrouille désormais la couleur de tous les titres face à `v-contrast` (#1962).
- Un thème qui redéclarait des jetons de taille dans son bloc sombre pour contourner #1965 peut les retirer (#1965).

## [2.50.20] - 2026-12-16

### Fixed

- Module Nuxt en `lite: true` : la feuille d'entrée ne porte plus les jetons de tous les composants. Elle garde les jetons primitifs et sémantiques, ceux du thème, et ceux des composants Origam réellement importés. Sur une page de 6 composants, `entry.css` passe de 65,7 Ko à 4,6 Ko gzip. Le rendu est inchangé en clair, en sombre forcé et en sombre système. Le mode complet et l'export `origam/styles` ne changent pas (#1911).

### Added

- Option `lite: { includeTokens: ['card'] }` du module Nuxt : elle force des familles de jetons de composant dans la feuille d'entrée, pour le CSS d'une app qui lit `var(--origam-card---…)` sans afficher le composant. Un nom inconnu fait échouer le build, avec la liste des noms valides (#1911).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- En `lite`, le CSS d'une app qui lit le jeton d'un composant Origam absent de la page ne reçoit plus ce jeton : le repli de son `var()` s'applique. Pour garder le jeton, ajoutez sa famille à `includeTokens` (#1911).

## [2.50.19] - 2026-12-16

### Fixed

- `OrigamThemeProvider` avec seulement `mode` (`theme` reste à `auto`) garde la marque de l'app. Il reprend le `data-theme` de l'ancêtre le plus proche quand celui-ci désigne une marque. Les couleurs, les rayons et les props `components` de la marque s'appliquent dans le mode demandé, comme avec `theme="<marque>" mode="…"`. Un `light` ou `dark` intégré n'est pas recopié. La marque héritée n'est résolue qu'au montage côté client, comme dans le cas inverse corrigé par #1696 (#1910).

## [2.50.18] - 2026-12-16

### Added

- `OrigamChip` accepte les props de dimension (`height`, `minHeight`, `maxHeight`, `width`, `minWidth`, `maxWidth`). Avec `height: 28` et `paddingInline: 12`, réglés sur l'instance ou dans `components['origam-chip']` du thème, le chip fait 28 px de haut, a 12 px de chaque côté, et sa largeur suit toujours le texte. Une `height` explicite l'emporte sur une `size` numérique. Avec `variant="outlined"`, la bordure s'ajoute à `height`, car la boîte du chip est en `content-box` (#1920).

## [2.50.17] - 2026-12-16

### Fixed

- `OrigamAvatar` ne rend plus de `<div>` : `__wrapper`, `__image`, `__icon` et `__text` sont des `<span>`, et l'`origam-img` intégré reçoit `tag="span"`. Un chip avec avatar se place dans un `<p>` sans casser l'hydratation. La taille d'un avatar seul est inchangée pour toutes les tailles (#1941).
- `OrigamListItem` et `OrigamBreadcrumbItem` en lien : un `:active="false"` explicite désactive l'état actif sur la page ciblée, comme `OrigamBtn` depuis 2.50.16. Sans `active`, rien ne change. Ces deux composants déclarent désormais `active: undefined` par défaut (#1945).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- La racine d'`OrigamAvatar` est un `<span>` par défaut, au lieu d'un `<div>`, dans le composant comme dans le thème `origam`. `tag="div"` rend l'ancien élément (#1941).

### Changed

- Dépendances de développement du groupe vue : `vue-tsc` 3.4.1, `vue-router` 5.7.1, `@vitejs/plugin-vue` 6.1.1, `vue-eslint-parser` 10.5.1, `vue-sfc-transformer` 0.3.6 (PR #1946).

## [2.50.16] - 2026-12-16

### Fixed

- `OrigamBtn` en lien (`to`) : un `:active="false"` explicite désactive l'état actif sur la page ciblée. Sans `active`, le bouton reste actif sur la route exacte (#1921).
- `OrigamBtn` : le `text-indent` de `__content` suit l'interlettrage réel du bouton. Avec `letter-spacing="normal"`, le retrait passe de 1,07 px à 0 sur un bouton de 12 px. Le rendu par défaut est inchangé (#1915).
- `OrigamChip` : `__filter`, `__prepend`, `__content` et `__append` sont rendus en `<span>` au lieu de `<div>`. Un chip peut se placer dans un `<p>` sans casser l'hydratation. La taille du chip est inchangée (#1928). Un chip avec avatar reste concerné : voir #1941.

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- Le jeton `--origam-btn---text-indent` est supprimé. Une surcharge de ce jeton est ignorée : le retrait se règle désormais par `letter-spacing` (#1915).

## [2.50.15] - 2026-12-16

### Fixed

- `useStyle` en SSR : une fois les feuilles serveur reprises, un montage ne parcourt plus le DOM. Mesuré sous jsdom : 1000 appels `querySelectorAll` → 0 sur 1000 montages. Une balise serveur qui arrive plus tard dans `<head>` (island, nouveau head) est toujours reprise. Les balises reprises reçoivent des identifiants uniques : `origam-style-server`, puis `-2`, `-3`, etc. (#1932).

### Changed

- Dépendances de développement : `vue` 3.5.47, ainsi que les lots dependabot `vite-and-test`, `lint`, `shiki` et `@types/node` (PR #1931). La dépendance pair `vue ^3.5.0` reste inchangée.

## [2.50.14] - 2026-12-15

### Fixed

- `useStyle` en SSR : le serveur rend une seule balise `<style id="origam-style-shared">` au lieu d'une balise par instance. Sur la page marketing `/interfaces`, le HTML servi passe de 4027 à 237 balises `<style>`. Au montage, le client reprend cette feuille et en vide les règles une par une, sans frame où une règle manque. Plusieurs apps Vue sur une même page sont prises en charge (#1904).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `renderSsrStyles` et le plugin Nuxt émettent désormais une balise unique `origam-style-shared`, et non plus une balise `origam-style-<id>` par instance. `getSsrSharedCss(app)` est exporté par `origam/ssr`. `getSsrStyles` garde son contrat : ses balises par identifiant sont toujours retirées au montage (#1904).

## [2.50.13] - 2026-12-11

### Added

- `OrigamCard` : prop `stretchedLink`, qui rend toute la carte cliquable avec `href` ou `to`. Le titre devient l'unique lien et son `::after` couvre la carte. Les boutons et chips internes restent cliquables, et aucun voile n'apparaît au survol (#1735).
- `OrigamPagination` :
  - prop `showPrevNext` (par défaut `true`), pour masquer les boutons précédent / suivant ;
  - jeton `--origam-pagination__item---font-size` ;
  - deux jetons d'espacement, bloc et ligne, qui se replient sur `--origam-pagination---gap` (#1278).

### Fixed

- `OrigamPagination` (#1278) :
  - `withInfo` garde la liste de pages au lieu de la réduire à la page courante ;
  - la page active en mode neutre reste lisible, et `--origam-pagination__item--is-active---color` s'applique ;
  - en mode coloré, les jetons des pages inactives s'appliquent enfin ;
  - la liste passe à la ligne au lieu de déborder.

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamPagination` (#1278) :
  - l'espace entre deux pages passe de 8 px à 4 px : la liste utilise `gap`, les `<li>` n'ont plus de marge ;
  - en mode coloré (`color` / `bgColor`), seule la page active reçoit l'intention. Les autres pages sont peintes par les jetons `--origam-pagination--primary---*`, qui valent primary par défaut. Avec `color="danger"`, les pages inactives restent donc teintées primary ;
  - la page active neutre passe en variante `flat`.

## [2.50.12] - 2026-12-11

### Added

- `OrigamBtn` : prop `overlay` (par défaut `true`). `overlay=false` coupe le voile d'état au survol, au focus clavier et à l'état actif. L'anneau de focus reste (#1736).

### Fixed

- `useStyle` écrit toutes ses règles dans une seule feuille `<style id="origam-style-shared">`, au lieu d'une balise par instance de composant. Sur une page de 1 000 tuiles, on passe d'environ 5 100 balises dans `<head>` à 257 après hydratation (#1904).
- Champs : `aria-invalid` et `aria-describedby` posés après le montage sont enfin répercutés sur `OrigamTextareaField`, `OrigamCheckbox`, `OrigamRadio`, `OrigamSwitch`, `OrigamSelectionControl`, `OrigamFileField` et `OrigamOtpInputField` (#1892, #1905).
- `OrigamOtpInputField` : ces deux attributs arrivent sur les cases de saisie, et non plus sur le champ caché qu'aucun lecteur d'écran ne parcourt (#1907).
- `OrigamImg` : une image `cover` remplit de nouveau une boîte à hauteur explicite sans ratio (#1891).
- Boutons internes : un thème `origam-btn` ne change plus leur rayon ni leur taille. Concerne Pagination (et le pied de DataTable), NumberField, Code, CodeGroup, Clipboard, Window, Carousel et ColorPicker. Le `variant` suit toujours le thème (#1523).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `useStyle` : les règles ne sont plus dans le `textContent` d'une balise par instance. Un code qui lisait ce texte obtient une chaîne vide ; il faut lire la feuille partagée (`sheet.cssRules`). Le rendu serveur émet toujours une balise par règle non vide ; le client les reprend au montage (#1904).
- Boutons internes des composants ci-dessus : sans aucun thème, leur taille passe de `default` à `small`, la valeur que le thème de base pose déjà (#1523).

## [2.50.11] - 2026-12-11

### Added

- `OrigamTable` : jeton `--origam-table__caption---font-weight` pour la graisse de la légende visible. Sans thème, le rendu ne change pas (#1283).
- `rounded` : en développement, une valeur hors de l'échelle (`pill`, par exemple) déclenche un avertissement, une seule fois par composant et par valeur. Rien en production (#1901).

### Fixed

- `OrigamWatermark` : la couleur d'un filigrane texte suit les jetons et le thème, en clair comme en sombre. Avant, elle restait figée dans le SVG (#1842).
- `useGroup` (Tabs, ChipGroup, BtnToggle, ItemGroup…) : un groupe obligatoire sans `v-model` sélectionne son premier élément dès le rendu serveur. Le soulignement des onglets n'arrive plus en retard après l'hydratation (#1753).
- Types de valeur typographique (`TFontFamilyValue`, `TFontWeightValue`, `TLineHeightValue`, `TLetterSpacingValue`) : `TAnyString` remplace `string & {}`, que Sonar refusait. L'API ne change pas (#1902).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamWatermark` : le glyphe d'un filigrane texte devient un `mask-image`, et sa couleur un `background-color`. Un sélecteur ou un test qui lisait le `background-image` du calque doit lire `mask-image` et `background-color` (#1842).

## [2.50.10] - 2026-12-11

### Added

- `OrigamSlideGroup` / `OrigamChipGroup` : prop `wrap`. Les éléments passent à la ligne, sans défilement horizontal ni flèches (#1284).
- Typographie : types `TFontFamilyValue`, `TFontWeightValue`, `TLineHeightValue`, `TLetterSpacingValue`, sur le modèle de `TFontSizeValue` (#1018).

### Fixed

- `useTypography` laisse passer une valeur `var()` ou libre sur `fontFamily`, `fontWeight`, `lineHeight` et `letterSpacing`. Elle était enveloppée dans un jeton qui n'existe pas (#1018).
- `OrigamBracketMatch` suit le sens de lecture : arêtes inline et coins en propriétés logiques. Les props logiques de bordure et de coin reviennent sur Bracket et BracketMatch (#1021).
- `OrigamImg` décoratif n'expose plus d'`aria-label` vide (#1725).
- `OrigamInlineEdit` : un thème qui pose `rounded` sur `origam-btn` ne change plus le rayon des boutons d'action ; le jeton `--origam-inline-edit__action-btn---border-radius` reste réglable (#1523).
- `OrigamMediaScrubber` : le `color` du thème atteint la barre de progression et le curseur (#578).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamMediaScrubber` : `color` ne peint plus la piste non remplie, seulement la progression et le curseur (#578).
- Directive `v-intersect` : un seul `IntersectionObserver` partagé par jeu d'options, au lieu d'un par élément (Img, Dialog, Lazy, champs de texte) (#1725).
- `OrigamSliderField` : les valeurs de repli du curseur passent de 20px à 16px, comme le jeton. Le rendu ne change pas tant que les feuilles de jetons sont chargées (#526).

### Removed

- `OrigamChipGroup` : la prop `column`, qui n'avait aucun effet. Utiliser `wrap` (#1284).

## [2.50.9] - 2026-12-10

### Fixed

- `OrigamSlideGroup` défile vers l'élément réel de l'item sélectionné, plus `children[index]` (#1408).
- Overlays : `connectedLocationStrategy` n'appelle plus `updateLocation` sur deux frames (#1409).
- `OrigamDataTable` trie selon la locale active (#1407).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- Groupes (`OrigamTabs`, `OrigamBtnToggle`, `OrigamItemGroup`…) : un groupe `mandatory` sélectionne un autre élément quand celui qui était choisi disparaît (#1411).
- `OrigamDatePicker` en `multiple` : ctrl/cmd + shift + clic ajoute une plage aux dates déjà choisies ; shift seul remplace toujours la sélection par une plage (#1407).
- `useStateEffect` gère désormais le dégradé, comme `useColorEffect` ; la résolution de couleur est partagée (#541).

### Removed

- `useFocus` : fondu dans `useStateFlag` (`state: 'focus'`). La classe `--focused` ne change pas (#542).
- Jetons : la famille `--origam-bottom-bar---*` (alias), `--origam-media-scrubber---primary` (utiliser `---color`), `--origam-toolbar__title---margin-inline-start`. `--origam-appbar---backdrop-filter` devient `--origam-toolbar---backdrop-filter` (#598, #607).
- Chemins profonds : les interfaces d'Icon, ItemGroup, ListGroup et Transition sont réparties dans un fichier par surface ; les noms et les exports du barrel ne changent pas (#364).

## [2.50.8] - 2026-12-10

### Added

- `fontSize` (tout composant à typographie) accepte une longueur CSS libre en plus des crans de l'échelle : `fontSize: '0.9375rem'` est émis tel quel, un cran passe toujours par `--origam-font__size---{cran}`. Un thème peut la poser par son bloc `components` (#1104).
- `OrigamCheckbox`, `OrigamRadio`, `OrigamSwitch` : prop `fontWeight` relayée au libellé ; la case lit les jetons `--origam-selection-control__wrapper---width / -height` au lieu d'un 40px en dur ; nouveau jeton `--origam-selection-control__input---opacity-disabled` (défaut 1) pour griser seulement la case et garder le libellé lisible. Rendu par défaut inchangé (#1126).

### Fixed

- `OrigamProgress` relaie ses props à la barre ou au cercle dès le rendu serveur (`filterPropsOf` au lieu d'une ref de template). `<origam-btn loading>` rendait une `<div>` au serveur puis une `<span>` au client ; `tag`, `indeterminate` et `label` n'arrivaient qu'après le montage (#1880).
- Jetons de composant : une seule déclaration par jeton. 38 lignes `:root` en double sont retirées de `OrigamTab`, `OrigamTabPanels`, `OrigamCol`, `OrigamContainer`, `OrigamRow` et `OrigamSnackbarGroup` ; la valeur de la feuille, qui gagnait déjà, est la seule restante (#1879).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamCard` : `loadingText` atteint l'`aria-label` de la barre de chargement dès le premier rendu (conséquence de #1880).
- Si votre CSS de composants se charge **après** les feuilles de jetons, les onglets peuvent passer de 14px à 12px, la couleur de l'indicateur et du texte suit les jetons de la feuille, et les transitions durent 100ms. C'est le rendu que la configuration standard affichait déjà (#1879).

## [2.50.7] - 2026-12-09

### Added

- `OrigamCode`, `OrigamTable`, `OrigamDataTable` : prop `headerBgColor`, thémable, pour la surface d'en-tête (le bandeau lavande). Non définie, elle ne change rien (#1656).

### Fixed

- `OrigamBtnGroup` : le rayon suit le bouton en clair comme en sombre. `--origam-btn-group---border-radius` n'est plus déclaré qu'une fois, en `var(--origam-btn---border-radius)` (#1875).
- Rendu serveur : 23 composants relaient leurs props par composant (`filterPropsOf`) au lieu d'une ref de template, qui vaut `undefined` au rendu serveur. `OrigamCarousel`, `OrigamColorPicker`, `OrigamDataTable`, `OrigamDatePicker`, `OrigamPicker`, `OrigamRadio` et `OrigamRatingField` rendaient au serveur d'autres classes et attributs (`id`, `density`, `variant`, bord, arrondi) qu'après l'hydratation (#1239).
- `v-contrast` : un seul passage par frame, avec cache par nœud et écritures après les lectures. Sur 1 001 cartes, 7 503 → 2 002 appels à `getComputedStyle` et environ 30 % de temps en moins (CPU ×4). Le contraste rendu est identique (#1638).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamBtnGroup` : les bords suivent aussi le bouton (`--origam-btn-group---border-width / -style / -color` lisent `--origam-btn---border-*`). Sans thème, un groupe avec la prop `border` passe d'un bord presque invisible (`border-subtle`) à la couleur du texte (`currentColor`), comme le bord d'un bouton seul (#1875).

## [2.50.6] - 2026-12-09

### Added

- `OrigamEmptyState` : `icon: false` ne rend aucun bloc icône, et la prop `titleTag` (`div` par défaut, ou `h2`..`h6`) rend le titre en vrai titre, avec le même style que le `div` par défaut (#1869).

### Fixed

- `OrigamImg` : sans `aspect-ratio`, l'image garde sa taille naturelle après le chargement du JavaScript, au lieu de prendre la proportion de la fenêtre et de changer de hauteur. Un `OrigamResponsive` utilisé seul garde son comportement (#1873).

## [2.50.5] - 2026-12-09

### Added

- `OrigamImg` : prop `fetchpriority` (`high` / `low` / `auto`), rendue sur l'`<img>` principal, rendu serveur compris (#1864).

### Fixed

- `OrigamDrawer` (modal) : Échap dans un select ouvert à l'intérieur ne ferme plus que le menu ; un second Échap ferme le tiroir. Le tiroir lisait le haut de la pile d'overlays après le départ du menu (#1859).
- `OrigamImg` : sans `aspect-ratio`, l'image garde sa taille naturelle avant l'hydratation et sans JavaScript, au lieu d'un conteneur de 0 px (#1861).
- Champs de saisie (`OrigamTextField`, `OrigamTextareaField`, `OrigamPasswordField`, `OrigamNumberField`, `OrigamSelect`, `OrigamFileField`, `OrigamOtpInputField`) : le contrôle natif porte `aria-invalid="true"` dès que le champ est en erreur (`error`, `error-messages`, règle en échec) (#1867).
- `OrigamTextareaField`, `OrigamMasonry` : ne réécrivent plus `data-theme` ni `data-mode` sur `<html>` au montage ; une page qui pilote son thème le garde (#1868).
- `OrigamRadioGroup` : les radios partagent un `name` généré par défaut, donc un seul arrêt de Tab sur le groupe ; un `name` explicite gagne toujours (#1870).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- Champs `outlined` : le contour passe de 1,07:1 à 3,46:1 de contraste en clair et de 1,22:1 à 4,11:1 en sombre (WCAG 1.4.11). `--origam-field---border-color` lit désormais `--origam-color__text---secondary` et `--origam-field---border-opacity` vaut 0,7 ; ce jeton atteint enfin les champs outlined, un thème peut donc le régler. Les variantes `underlined` et `filled` lisent la même couleur : leur bord est aussi plus marqué (#1866).
- `OrigamRadioGroup` sans `name` : les radios sont maintenant envoyées dans un formulaire sous le nom généré (#1870).

### Documentation

- README : charger les feuilles de jetons comme feuilles de style, jamais inline, en rendu serveur (#1865).

## [2.50.4] - 2026-12-09

### Fixed

- Composants composites (30, dont `OrigamTextField`, `OrigamSelect`, `OrigamNumberField`, `OrigamPasswordField`, `OrigamFileField`, `OrigamSwitch`, `OrigamMenu`, `OrigamDialog`, `OrigamTooltip`, `OrigamSnackbar`, `OrigamDataTable`, `OrigamCarousel`, `OrigamPicker`, `OrigamProgress`, `OrigamRatingField`) : un thème posé sur un composant enfant (`origam-input`, `origam-field`, `origam-overlay`, `origam-label`…) l'atteint désormais. Le relais par `filterPropsOf` / `filterProps` transmettait les défauts du parent (`false` des booléens, `withDefaults`), que l'enfant prenait pour des valeurs saisies. `pickPassed` ne relaie plus que les props réellement posées, ou un défaut du parent qui diffère de celui de l'enfant. Une valeur écrite sur le parent gagne toujours (#1862).

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- Un thème qui style un composant enfant voit ce style apparaître aussi à l'intérieur des composites qui l'utilisent. Seule exception : `OrigamAppBar` garde sa Toolbar interne hors du thème `origam-toolbar` ; une app bar se thème via `origam-app-bar` (#1862).

## [2.50.3] - 2026-12-09

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `border` (tous les composants qui consomment `useBorder`, 69 au total) : une bordure posée sans couleur explicite (`border`, `thin`, `thick`, un nombre, une direction, `borderTop`…) ne pose plus `border-color: currentColor` en ligne. La couleur vient du jeton de bordure du composant, sinon du `currentColor` initial du CSS. Depuis 2.48.8, le style en ligne écrasait ces jetons. Un `borderColor` explicite ou une couleur dans le shorthand (`2px solid #00c800`) gagne toujours (#1847, #1853).

### Fixed

- `OrigamBtnToggle` : le segment actif retrouve son fond et sa couleur d'état actif. Régression de 2.50.1 (#1239) : le relais par `filterPropsOf` transmettait les `false` par défaut des props booléennes, que `OrigamBtnGroup` prenait pour des props passées et imposait aux boutons au-dessus du thème. Seules les props réellement posées sont relayées (#1848).
- `OrigamRadioGroup`, `OrigamCheckboxGroup` : les props posées par le thème sur `origam-selection-control` atteignent désormais les contrôles d'un groupe (même cause, même correctif sur 7 sites de relais) (#1854).
- `OrigamPasswordField` relaie à son `<input>` les attributs natifs typés sur `OrigamTextField` ; ils étaient avalés (#1850).


### Added

- `OrigamTextField` : prop typée `inputMode` (`none | text | decimal | numeric | tel | search | email | url`), relayée à l'`<input>`. Le type la refusait alors que l'attribut passait au runtime ; `inputmode="numeric"` n'était plus accepté par vue-tsc depuis la publication des `.vue.d.ts` en 2.50.1 (#1850).
- `OrigamTextField` : prop typée `pattern` (string), relayée à l'`<input>` ; `vue-tsc` la refusait alors que l'attribut passait au runtime (#1850).
- `OrigamTextField` : props typées `maxlength`, `minlength` (nombre ou chaîne) et `spellcheck` (booléen, sans valeur par défaut : le navigateur décide), relayées à l'`<input>` (#1850). `maxlength` est lu depuis la prop et non plus depuis `$attrs` pour le maximum du compteur : même comportement.
- `OrigamTextField` : props typées `autocomplete` (chaîne native), `autocapitalize`, `enterkeyhint`, `min`, `max`, `step`, `list`, `multiple`, `accept`, relayées à l'`<input>` (#1857). `OrigamSelect` exclut `autocomplete` de l'héritage et garde son booléen combobox (il n'est pas relayé comme `autocomplete="true"`). `size` reste volontairement non déclaré : il entre en collision avec la prop `size` du DS. `OrigamPasswordField` relaie les attributs pertinents à son `<input>` et n'hérite pas de `min`/`max`/`step`/`list`/`multiple`/`accept`.
- `variant` d'`OrigamBtn`, `OrigamBtnGroup`, `OrigamBtnToggle`, `OrigamKbd` et `OrigamBlockquote` accepte désormais, en plus des variants intégrés (autocomplétion conservée), un nom de preset déclaré par un thème (`theme.variants`). vue-tsc refusait ces noms depuis la publication des `.vue.d.ts` en 2.50.1 (#1849).

---

## [2.50.2] - 2026-12-07

### Changed — rendus et comportements modifiés (à lire avant de monter de version)

- `OrigamCheckbox`, `OrigamRadio`, `OrigamSwitch` (via `OrigamSelectionControl`) : `color` ne teinte plus le libellé, seul le contrôle est coloré (#1657).
- `OrigamDialog` : une seule ombre. La carte porte `elevation` `xl` par défaut ; l'ombre du conteneur et le jeton `--origam-dialog---box-shadow` sont retirés (#1753).
- Groupes (`OrigamExpansionPanels` et autres) : une prop posée par le thème sur un groupe est désormais propagée aux enfants (#1660).
- `OrigamBtn` variante `ghost` : `--origam-btn--ghost---color` n'est plus déclaré dans les feuilles. Il reste lu avec un repli, la couleur se règle par la prop `color` (#1098).
- `OrigamBlockquote` variante `minimal` : le jeton du filet est renommé `--origam-blockquote__minimal---accent-width` ; l'ancien nom n'était déclaré par aucune feuille (#1014).

### Added

- `OrigamPagination` : `activeColor` et `activeBgColor` teintent la page active seule (#1658).
- `OrigamCalendar` : `bodyBgColor` peint le corps ; `bgColor` ne peint toujours que la barre d'outils (#1761).
- `OrigamTable` / `OrigamDataTable` : `bgColor` peint la surface (#1761).
- `OrigamTransition` : déclare `name` et `mode` (#1778).

### Fixed

- `OrigamList` : le tabstop de la racine n'est posé que si la liste porte une action (#1601).
- `OrigamDataList` : bordure `border---subtle` (#1761).
- `OrigamBottomNav` : `elevation` s'applique (#1753).
- Charts pareto, variwide, streamgraph et range-selector : jetons sémantiques en mode sombre (#1761).
- `ICodeOptions.highlighter` accepte `() => import('shiki')` sans cast (#1826).
- **Site marketing** : rayon de 8px des boutons du thème geek (#1788) ; fiches `use-active` et `use-hover` fusionnées dans `use-state-flag`, l'API de référence ne sert plus une entrée masquée (#1772) ; `kind_extra` des fiches composant soldé (#1778).

## [2.50.1] - 2026-12-06

### Changed — comportements par défaut modifiés (à lire avant de monter de version)

- `OrigamOverlayScrim` : `scrim` vaut désormais `true` par défaut. Sans la prop, le voile était transparent et laissait passer les clics (#1806).
- `OrigamCard` : une carte non cliquable (ni `href`, `to`, `onClick` ni `link`) ne peint plus d'état de survol ni d'assombrissement au clic. `update:hover` est toujours émis ; une prop `hover` explicite reste un opt-in qui peint (#1765).
- `OrigamSwitch` : en coché, `color` colore le rail (teinte `fgSubtle` de l'intention) et le pouce lit `--origam-switch__thumb---background-color-checked` (surface claire). Rail et pouce ≥ 3:1 sur 8 identités × 2 modes (#925, #1661).
- `OrigamBtn` variante `ghost` : voile au repos ramené de 12 % à 10 % pour tenir 4,5:1 sur le texte en clair (#1758).

### Fixed

- **Thème clair** : les 3 jetons de scrim étaient blancs, un dialogue n'avait aucun voile visible sur une page claire (#1537).
- `OrigamTooltip` : fermé, il ne porte plus de `role="tooltip"` sans nom accessible (#1785).
- `OrigamDialog` : `size` ne réduit plus la typographie du contenu (#1538).
- **Typage chez le consommateur** : le build émet un `.vue.d.ts` par composant (222/222) ; un projet consommateur passe de 2 433 erreurs vue-tsc imputables au paquet à 0, et les composants exposant `forwardRefs` acceptent leurs slots (#1133, #1332).
- `OrigamCode` : coloration syntaxique résolue en production dans Nuxt (alias `#origam-shiki`, stub si `shiki` est absent) ; le mode sombre suit un `OrigamThemeProvider` en sous-arbre. Hors Nuxt, le comportement par défaut est inchangé et documenté dans le README (#1580, #1532).
- `useGroup` : un groupe `mandatory` sélectionne son premier enfant même quand celui-ci s'enregistre après le montage (Tabs, Carousel, SlideGroup, ChipGroup…) (#1808).
- Charts : `color-mix()`, `oklch()` et `light-dark()` sont acceptés comme couleurs de série au lieu de retomber sur `currentColor` (#1766).
- **SSR** : 10 composants (dont `OrigamBtnToggle`, `OrigamAppBar`, `OrigamSwitch`, `OrigamField`, `OrigamCheckbox`, `OrigamRadio`) relaient leurs props via `filterPropsOf` ; le rendu serveur correspond au rendu client (#1239, partiel).
- `rounded="2xl"` émet sa classe utilitaire `.origam--rounded-2xl` (#1567).
- `OrigamSkeleton` : un `rounded` posé par un thème n'écrase plus la forme de la variante `circular` (#1796).
- `OrigamCard` : `prependAriaLabel` / `appendAriaLabel` sont transmis à l'en-tête (#1813).
- `OrigamTable` : le conteneur de défilement est focusable et nommé (`scrollableLabel`) (#1549).
- `OrigamTextField` : l'`<input>` hérite de la police de l'application (#1614).
- `OrigamTextField`, `OrigamTextareaField`, `OrigamPasswordField`, `OrigamFileField` : `elevation` n'est plus relayée à l'`OrigamInput` englobant, l'ombre n'est plus dessinée deux fois (#335).
- Jetons : rail du `OrigamSliderField` ≥ 3:1, anneau de focus de `OrigamField` (#970, #819, #1758).

## [2.50.0] - 2026-12-04

### Added — `OrigamFigure` : un conteneur `<figure>` avec légende et crédit (#1715)

- Racine `<figure>` fixe, qui compose n'importe quel média passé dans le slot par défaut.
- Props `caption` (légende), `credit` (attribution, rendue en `<small>` dans la légende) et `captionPosition` (`top` ou `bottom`, `bottom` par défaut), plus la surface Commons héritée.
- Slots `default`, `caption` et `credit` ; aucun emit.
- Le `<figcaption>` est le premier ou le dernier enfant (ordre du DOM), et il n'est rendu que si une légende, un crédit ou leur slot est fourni.
- Jetons `--origam-figure__caption---*` en clair et en sombre.

### Fixed — `useTheme` : fuite mémoire côté serveur (SSR) (#1818)

- Les trois `watch` de `useTheme()` n'écrivent que dans `document` et `localStorage`, mais ils étaient créés aussi côté serveur, abonnés à un singleton de module dont aucun scope n'est jamais arrêté en SSR. Chaque requête gardait donc son application en mémoire : environ 76 Mo par rendu, mesurés par heap snapshot sur le site marketing.
- Ils ne sont plus créés que dans le navigateur. Avec un tas limité à 1 Go, 75 requêtes passent après le correctif ; avant, le serveur s'arrêtait après 3 requêtes sous Nuxt 4.7.
- Test de non-régression exécuté dans l'environnement `node` : rouge sans le correctif, vert avec.

### Changed — documentation VitePress retirée : la doc vit sur le site marketing (#1727)

- La documentation des composants vit désormais sur le site marketing. Les renvois vers `packages/docs` sont retirés des JSDoc publiés (`OrigamOtpInputField`, `useCode`, `useDefaults`, interfaces `IMarginProps`, `IPaddingProps` et `IRoundedProps`).
- Scripts retirés du manifeste : `docs:composables` et `guards:composables-doc` (deux guards supprimés avec la doc : `guards` passe de 33 à 31).

## [2.49.0] - 2026-12-03

### Added — `tonal` : forme tonale d'une intention sur Alert, Snackbar, Badge, Avatar et Chip (#1744)

- Nouvelle prop `tonal` (`ITonalProps`, interface Commons) : fond pâle `bgSubtle` de l'intention, texte `fgSubtle`, bordure assortie (`border` pour success, warning, danger et info ; `fgSubtle` pour primary, qui n'a pas de jeton `border`). L'intention est la première trouvée parmi `status`, `bgColor` et `color`. Valeurs : `primary`, `success`, `warning`, `danger`, `info`. `secondary`, `neutral` et `ghost` n'ont pas de jeton `bgSubtle` et gardent leur surface.
- Une couleur `color` personnalisée (hex, `var()`) peint toujours le texte ; un `borderColor` explicite l'emporte sur la bordure tonale.
- Ce n'est pas un preset de `variant` (ADR-005 D7) : une table de preset est un sac de props statique, alors que la surface tonale dépend d'une intention dynamique. La prop est consommée une seule fois, dans `useStateEffect`.
- Contraste mesuré en navigateur (WCAG, texte sur le fond de page composé, `bgSubtle` étant translucide) : clair 4,65 à 6,04 ; sombre 5,21 à 10,43, soit au moins 4,5:1 pour chaque intention et chaque composant.

### Fixed — Alert, Snackbar, Badge, Chip : les jetons de statut et la bordure d'intention peignent enfin (#1744)

- **Alert** : la classe de statut relaie `--origam-alert--{statut}---border` sur `--origam-alert---border-color` (elle ne posait que le fond et le texte).
- **Snackbar** et **Badge** : le statut ne force plus l'intention en inline (`statusForcesIntent` à `false`, comme Alert depuis #1654). Les jetons `--origam-snackbar--{statut}---bg/fg/border` et `--origam-badge--{statut}---background-color/---color` redéclarés par un thème peignent désormais, et un `bgColor` / `color` explicite l'emporte sur le statut. Le wrapper de Snackbar porte la classe de statut et peint la surface ; l'item intérieur est transparent et hérite la couleur du texte.
- **Chip** : le thème par défaut n'épingle plus la bordure du chip sur `--origam-color__action--primary---bg` ; avec `border`, la bordure suit `color` (`currentColor`).
- Rupture assumée, comme les précédentes tant qu'aucune application cliente ne dépend du paquet : un `bgColor` posé en même temps qu'un `status` sur Snackbar ou Badge peint désormais le `bgColor`, plus le statut.

## [2.48.13] - 2026-12-03

### Added — props thémables manquantes : `OrigamPagination` `rounded`, `OrigamChart` `border` (#1745)

- `OrigamPagination` étend désormais `IRoundedProps` : `rounded` (et les coins) arrondit la barre et alimente `--origam-pagination---border-radius`, que les boutons de page, premier, précédent, suivant et dernier lisent déjà. Sans `rounded`, rien ne change (8px par défaut).
- `OrigamChart` et ses 21 familles étendent `IBorderProps` (via `IChartBaseProps` / `IChartProps`) : `border`, `borderTop`… posent un filet sur la surface du graphique ; `OrigamChart` les relaie à la famille active.
- `OrigamPicker` : rien à ajouter. Il hérite de `ISheetProps` (`IBorderProps`, `IRoundedProps`, `IElevationProps`) et les relaie déjà à `<OrigamSheet>` ; mesuré dans un vrai navigateur, `rounded`, `border` et `elevation` agissent.
- `OrigamBadge` `color="danger"` reste violet : ce n'est pas un défaut du DS. `color` est la couleur du texte (`IColorProps`), le fond se règle avec `bgColor`. Mesuré : `color="danger"` donne fond `rgb(106, 86, 246)`, texte rouge pâle ; `bg-color="danger"` donne fond `rgb(220, 38, 38)`. La fiche marketing doit passer `bg-color`.
- Vérifié : e2e `theme-props-1745.spec.ts` (rouge sur le parent, vert ensuite), `pagination.spec.ts`.

## [2.48.12] - 2026-12-03

### Fixed — `OrigamThemeProvider` : `mode="auto"` sous une marque suit le mode hérité (#1696)

- Cause : un bloc de marque (`[data-theme="X"]`) redéclare tout le jeu de jetons, en clair, sur l'élément du provider. En `mode="auto"`, le provider n'émettait pas de `data-mode`, si bien que la feuille sombre ne pouvait jamais s'appliquer : une page sombre redevenait claire dans tout sous-arbre de marque.
- Correctif : sous une marque, `auto` se résout au mode de l'ancêtre `[data-mode]` le plus proche, tenu à jour par un `MutationObserver`, sinon à la préférence système. Sans marque, rien ne change : l'élément ne déclare aucun jeton et hérite. En SSR, le rendu est inchangé et la résolution se fait au montage.
- `ensureSystemPreference` est désormais exporté par `theme.composable`.
- Vérifié : TU `OrigamThemeProvider.spec.ts`, e2e `theme-provider.spec.ts` et `marketing-playground-host.spec.ts` (aperçu en Auto, sites clair et sombre).

## [2.48.11] - 2026-12-03

### Added — `BASE_COMPONENTS` et `TComponentModule` : les briques de base classées par module cible (#1716)

- `BASE_COMPONENTS` (exporté depuis les consts) liste, pour chaque module de la taxonomie ADR-006 (`core`, `nav`, `overlay`, `feedback`, `form`, `data`, `media`, `chart`), les briques sur lesquelles ce module se construit : `overlay` → `Overlay` ; `form` → `Input`, `Field`, `Picker`, `SelectionControl`, `Label`, `Messages`, `Counter`.
- C'est un classement seulement : aucun fichier n'est déplacé avant la séparation en modules de la 3.0.0 (#1708). Une brique appartient à son module cible, pas à un « commons » global.
- Vérifié : le TU `base-components-1716.spec.ts` recalcule le classement et échoue s'il dérive.

## [2.48.10] - 2026-12-03

### Security — `isCssColor` refuse une couleur qui injecte des déclarations CSS (#1674)

- Cause : seul le début de la valeur était ancré, donc `#fff; position: fixed` passait pour une couleur et se retrouvait interpolé dans le style inline et dans les règles `useStyle`.
- Correctif : une valeur contenant `;`, `{`, `}`, `\`, `<`, `>`, `@`, `/*` ou un appel `url(` / `image(` / `image-set(` / `src(` / `expression(` n'est plus reconnue comme couleur. Elle est ignorée, comme toute valeur qui n'est pas une couleur.
- Vérifié : TU `color.util.spec.ts` et e2e `color-injection.spec.ts`, rouges sur le parent, verts après.

## [2.48.9] - 2026-12-03

### Fixed — `OrigamExpansionPanel` : le voile de survol de l'en-tête ne recouvre plus tout le panneau (#1704)

- Cause : l'en-tête n'était pas positionné, son `__overlay` (absolu, 100 % × 100 %) se calait sur la racine du panneau et couvrait aussi le contenu — survol, clics et sélection de texte bloqués dans le contenu ouvert.
- Correctif : `position: relative` sur la racine de l'en-tête ; le comportement visuel du survol est inchangé, confiné à l'en-tête.
- Vérifié : e2e `expansion-panel.spec.ts` (`elementFromPoint` sur le contenu, boîte du voile = boîte de l'en-tête), rouge sur le parent, vert après.

## [2.48.8] - 2026-12-02

### Fixed — `border` sans valeur (`<origam-alert border>`) peint enfin une bordure (#1653)

- Cause : `useBorder` n'émettait que la classe `.origam--border-thin` pour la valeur booléenne `true` ; la règle scoped de l'Alert, plus spécifique, lisait un token à 0 et gagnait. Les valeurs `thin` / `thick` / nombre / côté passaient déjà, en inline.
- Correctif : `true` émet la même largeur inline que `thin`. Cascade du DS inchangée, API inchangée.
- Vérifié : e2e `alert-border.spec.ts`, rouge sur le parent, vert après ; Card, Chip, Avatar, Btn, List, Drawer inchangés (1 px avant et après).

## [2.48.7] - 2026-12-02

### Changed — dépendances Vue (#1666)

- `vue` 3.5.45 → 3.5.46 et le groupe `@vue/*` / `vue-router` (Dependabot). Dans le manifeste publié, seule la `devDependency` `vue` change ; les `peerDependencies` sont inchangées, aucun changement de comportement attendu du DS.

## [2.48.6] - 2026-12-02

### Fixed — `OrigamMenu` (et Select, Autocomplete, Combobox, ContextMenu) : ouvrir le menu à la souris ne fait plus défiler la page tout en haut (#1693)

- Cause : `handleFocusIn` refocalisait la première option alors que le menu téléporté n'était pas encore positionné (l'option vivait en haut du document) ; sous `scroll-behavior: smooth`, `focus()` faisait défiler jusqu'à elle — mesuré `scrollY` 15742 → 0 sur une page longue.
- Correctif : `focus({ preventScroll: true })`, comme `OrigamDialog`, `OrigamDrawer` et `OrigamCommandPalette`. Le focus est inchangé, seul le défilement disparaît ; la navigation clavier reste identique.
- Vérifié : e2e `marketing-select-open-no-scroll.spec.ts`, rouge sans le correctif, vert après, exécuté en CI.

## [2.48.5] - 2026-12-02

### Fixed — `OrigamAlert` : la surface par statut suit les tokens `--origam-alert--{status}---bg/fg`, et un `bgColor` / `color` explicite l'emporte (#1654)

- Cause : `useStateEffect` forçait l'intention du statut sur `bgColor` et vidait `color` ; la déclaration inline, émise par `useStyle` en règle par id (spécificité 1,0,0), écrasait la règle SCSS qui lisait déjà les tokens de statut. Un thème ne pouvait donc obtenir ni alerte tonale ni surface propre.
- Correctif : nouveau paramètre `statusForcesIntent` de `useStateEffect` (défaut `true`, comportement inchangé pour les autres composants) ; `OrigamAlert` passe `false`.
- ⚠️ Changement de comportement sur l'Alert : un `bgColor` / `color` passé avec un `status` n'est plus écrasé par le statut.
- Vérifié : e2e `alert-status-surface.spec.ts`, rouge sur le parent, vert après ; non-régression Btn (le statut garde son intention forcée).

## [2.48.4] - 2026-12-02

### Changed — `OrigamCodeGroup` rangé avec `OrigamCode` dans `components/Code/` (#1670)

- Le composant et ses consts, interfaces, types et utils quittent le dossier `CodeGroup/` pour la famille `Code/`, comme Btn/BtnGroup. API publique inchangée : `OrigamCodeGroup` et `TOrigamCodeGroup` restent exportés par les barrels. Seul un import profond d'un chemin interne de `dist/` (`components/CodeGroup/…`) casserait.


### Fixed — `fontStyle` peint sur `OrigamTitle` et `OrigamTextMask` (#1119)

- Cause : les deux composants étendaient `ITypographyProps` en entier et `useTypography` émettait `--origam-{title|text-mask}---font-style`, mais leur SCSS ne lisait pas cette variable — prop typée, rien de peint. `OrigamBlockquote` la lisait déjà.
- Correctif : `font-style: var(--origam-…---font-style, inherit)` sur les deux racines ; contrôle `Font Style` dans les stories des trois composants, lignes de doc, e2e `typography-font-style.spec.ts`. Tokens `--origam-{title|text-mask}---font-style: initial` déclarés (feuilles CSS/SCSS + `TTokenName`). `typography-paint-scan` couvre désormais `fontStyle` / `textTransform` (outil de mesure, pas encore un garde — #1119 reste ouvert pour ça).

## [2.48.3] - 2026-11-29

### Fixed — `OrigamOverlay` : Échap dans un select ouvert d'un dialogue ne ferme plus le dialogue (#1492)

- Cause : le `keydown` du select ferme son menu avant les écouteurs `window` ; le menu quitte `GLOBAL_STACK` au microtask suivant, et le dialog, qui lit `globalTop` de façon synchrone depuis #1357, se croyait au sommet de la pile. Régression introduite en 2.44.0.
- Correctif : le sommet de pile est photographié une fois par événement, en capture sur `window` (`KEYDOWN_STACK_TOP`) ; `OrigamOverlay.handleKeydown` s'y réfère. `globalTop` reste synchrone.
- Vérifié : TU `overlay-escape-stack-1492.spec.ts` et e2e Chromium « select dans un dialog », rouges avant, verts après.

### Added — `OrigamTreeview` : prop `mandatory` (#1161)

- Cause : en sélection simple, re-cliquer la ligne choisie la désélectionnait et le DS n'offrait aucun mode « au moins un », contrairement aux autres composants de groupe (`OrigamTabs`, `OrigamWindow`…). Nouvelle prop opt-in `mandatory` (défaut `false`, comportement inchangé) : la dernière ligne sélectionnée reste sélectionnée, en `single` comme en `multiple`.

## [2.48.2] - 2026-11-27

### Fixed — `OrigamParallax` : origine du défilement, hydratation SSR, axe du chemin CSS, ancêtre défilant (#1603)

- **Nouvelle prop `origin`** sur `OrigamParallax` (`'viewport'` par défaut, comportement inchangé ; `'page-top'`) : avec `page-top`, le décalage au repos vaut 0 quelle que soit la hauteur de fenêtre, et le rendu serveur et client coïncident (plus de saut après hydratation). Enum `PARALLAX_ORIGIN`, type `TParallaxOrigin`. `page-top` passe par le chemin JS.
- **Hydratation** : sous `prefers-reduced-motion: reduce`, les classes `--reduced-motion` n'apparaissaient que côté client (« Hydration class mismatch » mesuré sous Nuxt SSR) ; `useMediaQuery` lit désormais `matchMedia` après montage. La classe `--css-driven` dérive des props seules, le support étant testé par `@supports` en CSS : plus de mismatch, et l'animation tourne avant l'hydratation.
- **Chemin CSS** : en `direction="vertical"`, les keyframes translataient aussi l'axe X (36 px mesurés). Keyframes séparés par axe.
- **Ancêtre `overflow: hidden/auto`** : il devenait le scroller de la `view()` timeline et figeait la progression ; détecté au montage, le composant bascule sur le chemin JS. Limite documentée : un ancêtre qui devient défilant après le montage n'est pas détecté.
- **Reduced-motion** : plus d'écouteurs `scroll` / `resize` posés sans raison (sauf si `@scroll-progress` est écouté). Le gestionnaire `mousemove` legacy ne mesure plus l'hôte quand aucun `OrigamParallaxElement` ne s'y est enregistré.
- Vérifié : `parallax-origin.spec.ts` 7 rouges sur 10 avant le correctif, 10/10 après ; TU d'hydratation 3 rouges sur 4 avant, 4/4 après ; 35 specs e2e parallax vertes.

## [2.48.1] - 2026-11-27

### Fixed — `OrigamParallaxLayer` : souris sur les deux axes, amplitudes par plan, défilement par défaut (#1591)

- **Nouvelles props additives** `mouseX` / `mouseY` sur `OrigamParallaxLayer` : déplacement en px atteint quand le pointeur touche le bord de l'hôte, indépendant de `speed` (qui reste le ratio de défilement). Sans ces props, le comportement est inchangé.
- **Souris en Y** : en `direction="both"`, la position verticale du pointeur était calculée puis jamais appliquée. Corrigé.
- **Souris ignorée en `easing="linear"`** quand `animation-timeline` est supporté (aucun `mousemove` posé). La souris écrit désormais la propriété CSS `translate`, qui se compose avec `transform` : elle marche sur le chemin CSS comme sur le chemin JS, lissée par `transition: translate 400ms`.
- **Défilement figé en configuration par défaut** : `overflow: hidden` sur l'hôte en faisait le scroller de la `view()` timeline des plans (progression bloquée à 0,5). Remplacé par `overflow: clip`.
- **Tactile / accessibilité** : l'écouteur de souris n'est posé qu'avec `(hover: hover) and (pointer: fine)`, et jamais sous `prefers-reduced-motion: reduce` ni `disabled`.
- Vérifié : spec e2e `parallax-axes.spec.ts`, 3 tests rouges sur la version précédente, 5/5 (×3) après le correctif.

## [2.48.0] - 2026-11-26

### Changed — BREAKING visuel (dérogation assumée) : boutons en rectangles arrondis de 12 px au lieu de pilules (#1555)

Le rendu par défaut de **toute** app change : `OrigamBtn`, `OrigamBtnGroup` et `OrigamBtnToggle` passent de la pilule (9999 px, #1514) à un rectangle aux coins arrondis de **12 px**. La maquette du brand kit montre des rectangles arrondis ; son CSS (`border-radius: 999px`) contredisait l'image, et #1514 avait suivi le CSS. On suit désormais l'image.

- Tokens `--origam-btn---border-radius` et `--origam-btn-group---border-radius` = `var(--origam-radius---lg)` (était `var(--origam-radius---full)`), dans `light.css` / `dark.css` et leurs jumeaux SCSS ; `main.css` régénéré. Même canal que #1514 : par token, pas par prop `rounded` du thème (la dérogation PROPS-FIRST reste actée, défaut du mécanisme suivi dans #1523).
- Mesuré en navigateur (Histoire statique, Chromium) : Btn seul, BtnGroup et BtnToggle à 12 px sur les quatre coins (9999 px avant) ; les segments d'un groupe restent carrés et le groupe les clippe (`overflow: hidden`), donc aucun coin ne déborde. Les Btn imbriqués qui fixent leur propre rayon ne bougent pas : action d'`OrigamInlineEdit`, `OrigamPagination` et copie d'`OrigamCode` restent à 4 px.
- Inchangés : `--origam-btn---border-radius-icon` (bouton icône rond) et la prop `rounded`, qui l'emporte toujours sur le défaut.
- Pour retrouver la pilule : `rounded="full"` sur l'instance, ou redéclarer `--origam-btn---border-radius` / `--origam-btn-group---border-radius` à `var(--origam-radius---full)`.

## [2.47.0] - 2026-11-26

### Changed — BREAKING (dérogation assumée, minor) : le thème par défaut prend l'identité du brand kit A1 (#1514)

Le rendu par défaut de **toute** app change, que l'on passe par `createOrigam()` (thème runtime `origam.theme.ts`) ou par `origam/styles` seul (`primitive.css`, `light.css`, `dark.css` et leurs jumeaux SCSS) : les deux sources restent alignées (#615).

- **Couleurs, mode clair** : page papier `#f7f5ef` (était `#ffffff`), `raised` `#fffaf7`, `overlay` / `sunken` lavande `#f5edff` / `#e9e0ff`, texte encre `#1b1127` (était `#0a0a0a`). Action primaire violet `#6a56f6` (était `#7c3aed`), survol `#614edd`. Le violet posé en **texte** (liens `ghost`, `fgSubtle`, tonal) est `#614edd` et non `#6a56f6` : `#6a56f6` mesure 4,51:1 sur papier et 3,88:1 sur lavande ; `#614edd` est la teinte la plus proche qui tient AA sur toutes les surfaces claires (min 4,55:1).
- **Couleurs, mode sombre** : page encre `#1b1127` (était `#0a0a0a`). `raised` / `overlay` / `disabled` / `sunken` et les trois bordures sont dérivés de l'encre par mélange sRGB à pas fixes (formule en commentaire dans le thème). Violet en texte `#9284f8` (min 4,58:1 sur les surfaces sombres).
- **`text.tertiary` clair** s'aligne sur `secondary` (`#525252`) : l'ancien `#737373` mesure 4,35:1 sur papier (même choix que #1044 en sombre).
- **`feedback.success` / `feedback.warning` `fgSubtle` clair** descendent d'un cran (`#166534`, `#92400e`) : le cran 700 mesurait 3,96:1 sur la lavande `#e9e0ff`. En sombre, la feuille aligne `feedback.danger.fgSubtle` sur le thème (`#f87171`) : `red-400` mesurait 4,10:1 sur `overlay`.
- **`OrigamSnackbarItem`** : l'opacité du message (`--origam-snackbar-item__message---opacity`) passe de 0,85 à 1. Sur le papier, le texte feedback atténué tombait sous AA (info 4,24:1 mesuré par axe).
- **`OrigamBracketMatch`** : les matchs terminés (`--status-completed`) ne sont plus atténués (`opacity: 0.95` retiré). L'atténuation faisait tomber le nom du vainqueur à 4,41:1 ; il mesure 4,78:1 en clair et 5,56:1 en sombre (même raisonnement que #513).
- **Primitives** : la rampe `--origam-color__primary---*` est recalculée autour de `#6a56f6` (600) ; nouvelle rampe `--origam-color__sun---*` (500 = `#ffc529`), branchée sur **aucun** composant — l'intention `accent` est #1522.
- **Rayons** : `--origam-radius---md` passe de 8 à 10 px (`lg` 12, `xl` 16, `2xl` 24 inchangés). **`OrigamBtn`, `OrigamBtnGroup` et `OrigamBtnToggle` sont en pilule par défaut**, via les tokens `--origam-btn---border-radius` et `--origam-btn-group---border-radius` = `var(--origam-radius---full)` (feuilles `light.css` / `dark.css`). Dérogation assumée à PROPS-FIRST : une prop `rounded` dans le bloc `components` du thème est émise en style inline et confisque le rayon des Btn imbriqués (mesuré : le bouton d'action d'`OrigamInlineEdit` passait de 4 à 9999 px). Le défaut du mécanisme est suivi dans #1523. Les composants qui fixent leur propre rayon de bouton (Pagination, Code, BottomNav, InlineEdit…) le gardent.
- **Ombres** : `md` = ombre « carte » du kit (`0 8px 24px rgba(27,17,39,.10)`), `lg` = « flottante » (`0 16px 40px rgba(27,17,39,.16)`) ; `xs` / `sm` / `xl` en rampe sur l'encre. Les ombres de marque (`btn-primary`, `glow-primary`) suivent le nouveau violet.
- **Typographie** : `--origam-font__family---sans` = `'Sora', Inter, ui-sans-serif, system-ui, sans-serif`. Le DS n'embarque toujours aucun `@font-face` : Sora n'est rendue que si l'app la charge, sinon le repli s'applique.
- Hors périmètre : la sémantique des intentions Btn (`secondary` reste gris plein), les gris neutres, l'intention `accent`.

## [2.46.1] - 2026-11-26

### Fixed — le reflet `wave` du squelette de `OrigamDataTable` reste dans la barre (#1090)

- Cause : la cellule `<td>` est l'hôte du squelette ; son `::after` (la barre) était réduit à la largeur de la colonne, pas le `::before` (le reflet, `inset: 0` + `translateX`), qui couvrait toute la cellule.
- Correctif (CSS seul, `OrigamDataTableRows.vue`) : le `::before` partage la boîte exacte de la barre et balaie par `background-position`. Sous `prefers-reduced-motion`, aucun reflet n'est peint. Spec : `data-table-skeleton-wave.spec.ts`.

## [2.46.0] - 2026-11-26

### Fixed — `TShikiHighlighter` accepte un highlighter `shiki/core` (#1136)

- Cause : `codeToHtml` y déclarait `themes?` et `defaultColor?: false | string` optionnels. Les paramètres d'une fonction étant contravariants, `{ themes?: … }` n'est pas assignable au `CodeOptionsMultipleThemes` de shiki (où `themes` est requis) : ni `createHighlighterCore` (`shiki/core`) ni même `createHighlighter` ne satisfaisaient le type, malgré la doc.
- Correctif : `themes` et `defaultColor: false` deviennent requis — `useCode()` les passe toujours. Un highlighter `shiki/core` s'utilise sans cast. Test de type : `packages/ds/src/types/Code/code.type-test.ts` (vérifié par `pnpm -F origam type-check`).

### Fixed — `rounded` par coin : une valeur non reconnue passe verbatim, comme `padding*` (#1022)

- Cause : `resolveRoundedCornerValue` filtrait par `CUSTOM_BORDER_RADIUS_REGEX` puis jetait en silence ce qu'elle ne reconnaissait pas (`"0"` sans unité, rayon elliptique `"10px 4px"`), là où `resolveSpacingValue` renvoie la chaîne telle quelle. Désormais tout ce qui n'est pas un échelon, un nom de variante ou un nombre est émis verbatim ; `shaped` / `shaped-invert` restent `null`. Le navigateur écarte lui-même une valeur invalide.

### Fixed — `useUnsupportedProp` voit désormais une prop morte posée par un thème (#1483)

- Cause : le prédicat était évalué dans un `watchEffect` créé dans `setup()`, donc avant le `beforeCreate` où le résolveur de thème (ADR-005) écrit `instance.props` ; une prop morte réglée par `theme.components` n'avertissait jamais. L'évaluation démarre maintenant en `onBeforeMount` (toujours réactive, dédoublonnage par (composant, prop) inchangé).

## [2.45.0] - 2026-11-25

### Changed — `OrigamDataList` ne peint plus de surface ; `text` optionnel sur DataTitle / DataText (#1128) — rupture assumée

- Cause : `light.css` / `dark.css` (et jumeaux SCSS) déclaraient `--origam-data-list---background-color: surface`, `---color: text-primary` et `---overflow: hidden` sur `:root`. Ces tokens héritent, donc un `<dl>` posé sur un fond coloré ou un dégradé devenait un bloc opaque, et `--origam-data-list---color: inherit` ne servait à rien.
- **Rupture** : ces trois tokens valent désormais `transparent` / `inherit` / `visible`. Pour retrouver une surface : `bg-color` / `color`, et `--origam-data-list---overflow: hidden` pour que `rounded` coupe le débordement (voir la doc).
- `text` devient optionnel sur `OrigamDataTitle` et `OrigamDataText` (le slot par défaut suffit ; plus d'avertissement « Missing required prop »).

### Fixed — `OrigamListItem` : Entrée sur un item `href` / `to` sans prop `link` navigue (#1066)

- Cause : `handleKeyDown` n'ignorait que `props.link && link.isLink`. Sans `link`, un item `href` / `to` (rendu en `<a>`) voyait son Entrée interceptée : `preventDefault()` annulait l'activation native, puis `navigate(e)` de vue-router abandonne un événement `defaultPrevented`. Aucune navigation au clavier (WCAG 2.1.1) ; le menu de l'app bar marketing était touché.
- Correctif : un item portant `href` / `to` laisse Entrée au `<a>` natif. Le contournement par la prop `link` n'est plus nécessaire.
- Test : `list-item-enter-link.spec.ts` — rouge sur le code parent (`defaultPrevented` = true), vert après.

### Fixed — Ripple : `.origam-ripple__container` n'était stylé par aucune feuille (#1177)

- Cause : la directive `v-ripple` ajoute `span.origam-ripple__container > span.origam-ripple__animation` à son hôte, mais aucune règle CSS ne ciblait ces classes. Le conteneur restait `position: static` dans le flux (largeur d'un `OrigamBtn` 77,0 → 78,1 px à l'appui) et l'ondulation n'avait ni fond ni opacité.
- Correctif : nouvelle feuille `assets/scss/_ripple.scss`, transmise par `main.scss` (donc par `origam/styles`) : conteneur absolu, `overflow: hidden`, `pointer-events: none`, rayon hérité de l'hôte ; ondulation en `currentColor` avec ses états `--enter` / `--in` / `--out`, sans transition sous `prefers-reduced-motion`.
- Pas de nouvelle variable `--origam-*`.
- Vérifié : `e2e/ripple-container.spec.ts` rouge avant (`position: static`), vert après.

## [2.44.1] - 2026-11-25

### Security — `useStyle` : une valeur de style ne peut plus sortir de sa déclaration (#1113)

- Cause : `toDeclarations` (`style.composable.ts`) concaténait `clé: valeur` tel quel dans le texte du `<style>` injecté en `<head>`. Une valeur libre (`color`, `bgColor`, dimension, prop `style`…) contenant `red; } body { … } .x {` fermait la règle `#id { … }` et injectait des règles arbitraires dans la page (mesuré sous jsdom : 3 règles parsées au lieu d'une). Les 147 composants qui appellent `useStyle` étaient concernés.
- Correctif : validation à la source unique, `toDeclarations`, via `toSafeCssDeclaration` / `toSafeCssDeclarations` (`utils/Commons/style.util.ts`). Une déclaration est écartée si son nom n'est pas un nom de propriété (`--custom` ou `[-]ident`) ou si sa valeur, chaînes entre guillemets et corps de `url(…)` masqués, contient `;` `{` `}` `<` `>` `@` `\`, un retour ligne, un commentaire, un guillemet non fermé ou `expression(`. Une chaîne `style` est découpée sur ses `;` hors chaînes / `url(…)` et chaque déclaration est validée séparément : les déclarations saines voisines restent émises. Restent acceptés : longueurs, `var(--origam-…, fallback)`, `calc()`, `clamp()`, `color-mix()`, `rgb()` / `oklch()` / `#hex`, `!important`, `font-family` entre guillemets, `url(…)` y compris `data:` (même pouvoir qu'un attribut `style` en ligne).
- Test : `style-injection.spec.ts` — 21 échecs sur le code parent, 49/49 après ; suite TU complète verte.

### Fixed — thème de base `origam` : plus de `variant` sur `origam-chip`, prop que Chip ne déclare pas (#1475)
- Cause : `origamLightTheme` / `origamDarkTheme` posaient `variant: 'outlined'` sur `origam-chip`. Le résolveur de thème (ADR-005) ignore une prop non déclarée et émet un avertissement dev : config morte, et un `console.warn` à chaque chargement chez tout consommateur.
- Correctif : clé retirée des deux thèmes. Rendu inchangé (la clé n'était jamais appliquée).
- Test : `theme-components-declared-props-1475.spec.ts` vérifie, sur le descripteur de props compilé, que tout le bloc `components` du thème de base ne nomme que des props déclarées — rouge sur le parent (`origam-chip.variant`), vert après.

### Fixed — avertissements `useUnsupportedProp` émis à tort (#1476)

- Cause : même défaut que #1157 — un prédicat `!== undefined` (ou `=== true` sur une prop à défaut `true`) est vrai dès le montage, car Vue convertit une prop booléenne absente en `false` et `withDefaults` fixe une valeur. L'avertissement « has no effect » partait à chaque montage, sans que le consommateur ait rien passé.
- Correctif : chaque prédicat compare à la valeur par défaut réelle. `OrigamVideo` `showCenterControls` (défaut `true`) ; `OrigamAudio` `waveformColor` (défaut `'currentColor'`) ; `OrigamDatePickerControls` `active`, `OrigamListChildren` `returnObject`, `OrigamChartRadar` `showTooltip` (booléens). Les 18 autres composants appelants ont été mesurés : aucun défaut.
- Test : `packages/tests/TU/components/Commons/unsupported-prop-predicates.spec.ts` — 7 cas rouges sur le parent, verts ; contrôle positif (prop morte réellement passée => 1 avertissement) pour chaque appel.

### Fixed — `OrigamExpansionPanel` : titre rendu côté serveur et ids stables à l'hydratation (#1469)

- Cause : les props du header / du content venaient de template refs (`ref.value?.filterProps`), `undefined` côté serveur : ni titre ni props relayées dans le HTML servi. Les ids `expansion-panel-header-N` / `-content-N` dérivaient du compteur de module de `useGroupItem` (valeur différente serveur / client, écart d'hydratation).
- Correctif : `filterPropsOf(OrigamExpansionPanelHeader|Content, …)` (définition statique, comme `OrigamTextareaField`) ; le panel fournit `uid: getUid()` (`useId`) et header / content en dérivent leurs ids. Sans changement d'API publique. Le corps reste lazy par conception : `eager` pour le mettre dans le HTML serveur. Le titre et l'id stable sont toujours rendus côté serveur ; le contenu n'est dans le HTML serveur (masqué) qu'avec `eager`, sinon il est monté à la première ouverture.
- Test : `OrigamExpansionPanel.ssr-1469.spec.ts` (`renderToString`) — rouge sur le commit parent, vert après.

### Fixed — `OrigamDrawer` : un tiroir `temporary` avec voile est maintenant modal (#1454)

- Cause : le tiroir `temporary` bloquait la page par son voile mais n'exposait ni `aria-modal`, ni piège à focus, ni fermeture sur Échap (la doc l'annonçait pourtant).
- Correctif : quand `temporary` et `scrim`, le tiroir porte `role="dialog"` + `aria-modal="true"`, prend le focus à l'ouverture, referme Tab / Maj+Tab sur lui-même, se ferme sur Échap s'il est au sommet de `useStack` (même pile que la famille Overlay), et rend le focus à l'élément précédent. `:ref="rootEl"` devient `ref="rootEl"` (la ref n'était pas peuplée). Sans API nouvelle ; `:scrim="false"` reste non modal.
- Test : `drawer-temporary-a11y-1454.spec.ts` — rouge sur le commit parent (`aria-modal` absent), vert après.

## [2.44.0] - 2026-11-25

### Fixed — `OrigamField` : les labels ne reprennent plus l'`id` de l'input (#1149)

- Cause : `labelProps` / `floatingLabelProps` recopiaient la prop `id` du champ sur les deux `<origam-label>` via `filterProps` ; l'input et les deux labels partageaient donc le même `id` (`label[for]` visait le premier label, pas le contrôle). `id` est désormais exclu du forward. Touche tous les champs construits sur `OrigamField`. Aucun changement d'API. Corollaire : le label d'origine n'est plus masqué par `visibility: hidden` quand le champ est actif mais rogné (`clip-path`), car axe (`label-title-only`) ne lit que le premier `label[for]` et le trouvait vide dès qu'un `aria-describedby` existait (NumberField).

### Fixed — `OrigamOverlay` : Échap n'est plus ignoré juste après l'ouverture (#1357)

- Cause : `globalTop` (`useStack`) était mis à jour dans un `setTimeout` lancé par un `watchEffect` ; tant que le timer n'avait pas tourné, `globalTop` valait encore `false` et `handleKeydown` ignorait Échap (2 à 55 ms mesurées côté consommateur).
- Correctif : `globalTop` est un `computed` sur `GLOBAL_STACK` (réactif), donc synchrone ; plus de timer. Sans changement d'API.
- Test : `stack.composable.spec.ts` — rouge sur le commit parent, vert après.

### Fixed — avertissements console dev émis par le DS lui-même (#1156, #1157)

- #1156 : les champs (`OrigamTextField`, `TextareaField`, `PasswordField`, `NumberField`, `FileField`, `OtpInputField`, `Select`) liaient `@click:append-inner` / `@click:prepend-inner` sans condition pour re-émettre ; `OrigamField` voyait donc toujours un écouteur et avertissait « click listener but no accessible name » sur tout champ doté d'une icône interne. Le relais passe par `appendInnerRelay` / `prependInnerRelay` (`useAdjacentInner`) et n'existe que si le consommateur écoute. Un vrai écouteur sans nom avertit toujours.
- #1157 : `OrigamMessages` avertissait « prop "active" has no effect » à chaque montage (prop booléenne absente = `false`, jamais `undefined`) ; `Input`, `Form`, `ConfirmWrapper` et `OtpInputField` ne lui passent plus `:active`. `OrigamToolbar` avertissait pour `modelValue` à chaque montage (défaut `true`) : le prédicat compare désormais au défaut. Passer réellement la prop morte avertit toujours.

### Fixed — `OrigamColorPickerField` : menu ouvert en `role="dialog"` avec `aria-controls` (#1458)

- Le menu gardait le `role="menu"` d'`OrigamMenu` sans `menuitem` (`aria-required-children`) et le combobox n'avait pas d'`aria-controls`. Le menu est désormais un `dialog` nommé par le `label`, relié au combobox par `aria-controls`, comme `OrigamDatePickerField` (#1382). Le bloc ARIA commun aux deux champs (`menuId`, `role="dialog"`, `aria-label`, `aria-controls`) est factorisé dans le composable `usePopupDialogAria`, consommé par les deux.

### Fixed — `OrigamField` : l'`<input>` natif n'a plus de padding propre, la hauteur minimale suit `--origam-input---line-height` (#1280)

- Le `<input>` / `<textarea>` natif gardait le padding du navigateur (`1px 2px`) : le texte démarrait 2 px après le retrait du champ, contre 0 px pour le texte d'un `OrigamSelect`. `padding: 0` posé sur l'élément natif ; texte désormais aligné au retrait (`--origam-field---padding-start`) sur tous les champs. Hauteur des champs inchangée (36 px, textarea 62/70 px) ; la boîte de l'input perd 2 px de hauteur (padding vertical UA), texte recentré.
- `min-height` de `.origam-field__input` (et du préfixe/suffixe) comptait une ligne de `1.5rem` quel que soit l'interligne ; elle vaut maintenant `calc(1rem * var(--origam-input---line-height, 1.5))` — identique au défaut (1,5), suit un interligne personnalisé.

### Fixed — `OrigamNumberField` / champs : basculer `hideControls` (ou un slot `*Inner`) après le premier rendu met à jour la zone (#1448)

- `useAdjacentInner` lisait `slots` (non réactif) dans des `computed` mis en cache : un slot `prependInner` / `appendInner` / `clear` qui apparaît ou disparaît à l'exécution laissait la zone vide rendue. Les `computed` sont désormais invalidés avant chaque mise à jour. Touche tous les consommateurs (`OrigamField`, `OrigamTextField`, `OrigamTextareaField`, `OrigamPasswordField`, `OrigamFileField`, `OrigamNumberField`).

### Fixed — `OrigamNumberField` : plus de `div` de contrôles vide dans `prependInner` sans `split` (#1449)

- Sans `split`, les contrôles vivent dans `appendInner` ; la zone `prependInner` vide décalait le texte de 12 px au lieu des 16 px d'un champ simple. Le texte démarre désormais à la même position qu'avec `hideControls`.

### Fixed — `OrigamSelect` : un seul `combobox`, plus de `role="menu"` autour du `listbox` (#1331)

- Mesure (Chromium, axe-core, menu ouvert, Histoire statique) : le second `role="combobox"` sur `.origam-field` n'existe plus sur `develop` (corrigé par #1247) ; restait l'overlay `role="menu"` posé en dur par `OrigamMenu` autour du `listbox` du select (`aria-required-children`), et, depuis #1426, les lignes subheader / séparateur (`<hr role="separator">`) enfants directs du `listbox`.
- `aria-live="polite"` retiré de la listbox ; le message « aucun résultat » est annoncé par une région `<output>` visuellement masquée hors de la listbox.
- Correctif : le menu du select passe `role="presentation"` à l'overlay (surchargeable via `menuProps.role`) ; les lignes de structure sont `role="presentation"`.

### Fixed — `OrigamSelect` multiple : cases d'option décoratives, fermeture de pastille nommée (#1425)

- La case `origam-checkbox-btn` d'une option est `aria-hidden` + `inert` : plus de contrôle focusable dans un `option` (`label` critical, `nested-interactive`), l'état reste porté par `aria-selected`.
- Le bouton de fermeture d'une pastille se nomme `Retirer {title}` (clé `origam.select.remove_item`, en + fr) ; `chipProps.closeLabel` reste prioritaire.

### Fixed — `OrigamDataTable` : le tri des colonnes est atteignable au clavier (#1341)

- Cause : le tri n'était déclenché que par un `@click` sur le `<th>`, sans élément focusable.
- Correctif : une colonne triable rend son contenu dans un `<button type="button">` (motif APG « Sortable Table »), activable à Entrée et Espace ; `aria-sort` reste sur le `<th>`. Le rendu visuel est inchangé (reset natif du bouton).

### Fixed — `OrigamDatePickerField` : le menu ouvert est un `dialog` relié au combobox, plus un `role="menu"` sans `menuitem` (#1382)

- Cause : `OrigamMenu` pose `role="menu"` sur sa surface ; le contenu d'un date picker est un calendrier, pas des `menuitem` (`aria-required-children`, critical). Le combobox ne pointait vers aucune surface.
- Correctif : le menu reçoit `role="dialog"` (cohérent avec `aria-haspopup="dialog"` déjà posé), un `aria-label` issu de `label`, et le combobox reçoit `aria-controls` vers son id.
- Mesure navigateur (axe, menu ouvert) : `aria-required-children` critical sur `#origam-menu-v-*` avant, 0 violation après. `aria-required-attr` n'a pas été reproduit avec l'axe du dépôt.

### Added — `OrigamStepperItem` : slots `prepend` / `append`, `OrigamStepper` : `item-prepend` / `item-append` (#1338)

- `OrigamStepperItem` n'avait aucun slot ; le slot `default` d'`OrigamStepper` supprime les connecteurs. Les nouveaux slots reçoivent `{ index, status }` (+ `item` côté stepper) et gardent `show-connectors`. Sans slot, le rendu est inchangé.

### Added — `OrigamStepper` : couleur par statut `--origam-stepper---color-done` / `-color-active` (#1339)

- `done` et `active` partageaient `--origam-stepper---color`. Deux jetons, repli sur `---color` : rendu inchangé sans réglage. La prop `color` du stepper s'applique désormais aux items `active` et `done` (elle prime sur les jetons par statut).

### Fixed — `OrigamStepperItem` : retour à la ligne réglable, sous-titre vertical à la ligne par défaut (#1340)

- Jetons `--origam-stepper-item__title---white-space`, `--origam-stepper-item__subtitle---white-space` (`nowrap`) et `--origam-stepper-item--vertical__subtitle---white-space` (`normal`). Mesuré à 316 px : le sous-titre vertical `nowrap` coupé et la nav défilait ; il passe à la ligne, sans défilement. Horizontal inchangé.

### Fixed — `OrigamDataTable` : le libellé « Items per page » du pied n'est plus rogné à gauche (#1162)

- Cause : `OrigamDataTableFooter` enveloppait ses blocs dans un `OrigamRow` au gutter par défaut (24 px) dont la marge inline négative (−12 px) n'est compensée que par le padding des `OrigamCol` ; ici les enfants sont des `div`, rien ne compense, et avec 4 px de padding de pied le libellé sortait à −7 px (« ems per page »).
- Correctif : `:gutters="ROW_GUTTER.NONE"` sur ce `OrigamRow` (plus de marge négative). Mesuré en Chromium, Histoire statique : bord gauche du libellé −7 px → +5 px, identique à 320 / 375 / 768 / 1280 px, modes light et dark. Le pied perd aussi sa marge verticale négative (le pied gagne en hauteur le gutter).

### Fixed — `OrigamBtn` : `disabled` lit enfin les jetons grisés et affiche `not-allowed` (#1097)

- Cause : `disabled` se résumait à `opacity` + `pointer-events: none` ; `--origam-btn---background-color-disabled` / `--origam-btn---color-disabled` étaient déclarés mais jamais lus, et `pointer-events: none` rendait `cursor: not-allowed` impossible. `plain` écrivait en outre sa propre `opacity`, qui battait le voile : un `plain` désactivé restait à 70 %.
- Correctif : un Btn désactivé lit les deux jetons (le remplissage passe par `--origam-btn---background-color`, donc `text` / `outlined` / `plain` / `ghost` gardent leur fond transparent), pose `cursor: not-allowed`, garde ses événements de pointeur (le clic d'une ancre désactivée est avalé par `handleClickCapture`) désactive hover / `v-contrast`, et ne pose AUCUN voile d'opacité (décision du propriétaire : gris seul ; `--origam-btn---opacity-disabled` est supprimé des feuilles). Ratio libellé/fond mesuré en clair : 2,02 à 2,52:1 ; en sombre, CALCULÉ depuis les jetons (non mesuré, Histoire impose le thème clair) : 1,94:1 sur les looks pleins, 2,53:1 sur les transparents — sous 2:1 assumé, les contrôles inactifs sont exemptés de WCAG 1.4.3. Mesuré avant → après en Chromium : curseur `pointer` → `not-allowed`, `flat` primaire `rgb(124, 58, 237)` → `rgb(230, 230, 230)`, `plain` opacité `0.7` → `1`.
- Rupture assumée (sans consommateur) : un Btn désactivé n'est plus `pointer-events: none`.

### Fixed — `OrigamBtn` : un bouton dont `to` est une route parente n'est plus peint actif (#1125)

- Cause : un Btn seul avec `to` prenait l'état actif sur le `isActive` de vue-router, vrai dès que la route du bouton figure dans la chaîne matchée (route parente comprise).
- Correctif (décision du propriétaire) : actif seulement sur correspondance EXACTE (`isExactActive`, query comprise comme la branche `exact`). Un `to="/login"` sur `/login` reste actif ; `to="/parent"` sur `/parent/enfant` ne l'est plus. `active` explicite prioritaire ; `BtnToggle` (`group.isSelected`) inchangé. `useLink` expose `isExactActive` ; `ListItem` / `BreadcrumbItem` gardent `isActive`.
- Rupture assumée (sans consommateur) : les items de `OrigamBottomNav` / `OrigamBtnGroup` portant `to` ne sont plus actifs sur une sous-route.

## [2.43.0] - 2026-11-22

### Changed — complexité de `v-contrast` (#1398)

- `resolvePaintedBackground` passait à 16 de complexité cognitive (seuil Sonar 15) après #1427 et #1131. Refactor pur : l'abstention (`mustAbstain`) et la composition des couches (`compositeLayers`) sont extraites, comportement identique. Complexité 16 → 10.

### Fixed — `OrigamNumberField` : plus de retrait vide avec `hideControls`, plus d'écriture du modèle au montage, bornage désactivable (#1327)

- Cause : le gabarit `#prependInner` était toujours passé à `OrigamField`, même vide ; `useAdjacentInner` le comptait comme présent et `.origam-field__prepend-inner` réservait ~27 px à gauche du texte.
- Correctif : le gabarit n'est passé que si les contrôles sont affichés ou si l'appelant fournit son propre slot `prependInner`.
- Le montage ne borne plus la valeur : aucune écriture du modèle sans interaction (`27` avec `min=2000` reste `27`, la validation le signale).
- Nouvelle prop `clamp` (défaut `true`) : `false` désactive le bornage à la sortie du champ et à l'écriture, pour refuser une valeur hors bornes avec un message. Rupture assumée : le bornage au montage disparaît.

### Fixed — `OrigamTable` : `update:hover` est déclaré (#1155)

- Cause : `ITableEmits` était vide alors que `useStateFlag(props, {state: 'hover'})` émet `update:hover` ; le descripteur `emits` compilé était donc `undefined`, Vue restait silencieux et un handler `onUpdate:hover` du consommateur retombait dans `$attrs`, donc sur la racine.
- Correctif : `ITableEmits extends IHoverEmits`, comme `ICardEmits` / `ISheetEmits`. Story `Events - update:hover` et ligne de doc ajoutées ; cas ajouté à `relay-emits-declaration.spec.ts`.

### Fixed — `v-contrast` : un fond `oklab()` / `oklch()` n'est plus sauté (#1131)

- Cause : pendant une transition (`1e-05s` sous `prefers-reduced-motion: reduce`) et à l'hydratation, Chromium rapporte `background-color` en `oklab(…)`. `rgbaParts` ne lisait que `rgb(`, la couche était ignorée, le fond de page mesuré, et `#000` / `#fff` forcé en `!important`.
- `oklab()` / `oklch()` sont désormais convertis en sRGB ; une couleur de fond non convertible fait **s'abstenir** la directive au lieu de mesurer la couche du dessous.

## [2.42.0] - 2026-11-22

### Fixed — `OrigamBtn` en chargement circulaire : le libellé reste visible (#1086)

- Cause : `--loader-circular` posait `opacity: 0` sur `__content` / `__prepend` / `__append` et centrait le spinner en absolu par-dessus.
- Correctif : le libellé reste visible, nom accessible inchangé. Avec une icône/un avatar `prepend`, ou sur un bouton `icon`, le spinner PREND LA PLACE de l'élément (même boîte : largeur identique au repos, mesuré 73,95 px -> 73,95 px). Sans, il s'ajoute avant le libellé et le bouton s'élargit (56,7 -> 85,7 px).

### Fixed — `OrigamProgressLinear` : plus de `<div>` dans un `<button>` en chargement `line` (#1087)

- Cause : l'arrière-plan, le flux, la zone de chargement et les barres de `OrigamProgressLinear` étaient des `<div>` ; `OrigamBtn` en `loading` de type `line` les rendait dans un `<button>` (contenu phrasé uniquement).
- Correctif : ces quatre éléments passent en `<span>` (`__loader` reçoit `display: block`, les autres sont déjà positionnés en absolu). Le conteneur `__content` (slot consommateur) reste un `<div>`. Test : `OrigamBtn.loading-content-model.spec.ts`.

### Fixed — `OrigamPasswordField` : `aria-invalid` / `aria-describedby` suivent la validation du consommateur (#1110)

- Cause : `filterInputAttrs(attrs)` était appelé une fois dans `setup()` ; les attributs posés après le montage n'atteignaient jamais l'`<input>`.
- Correctif : la distribution est un `computed` sur `attrs`, comme `OrigamTextField` (#938).

### Fixed — `OrigamPasswordField` : la règle de longueur n'est plus imposée par défaut (#1334)

- Cause : `minLength` valait 8 par défaut et une règle de validation était toujours ajoutée, même sans `requirements`, et même à vide.
- Correctif : la règle de longueur n'est construite que si `min-length` est fourni explicitement, ou avec `requirements` / `strengthBar` (défaut 8 alors). Une valeur vide n'échoue plus sur les règles d'exigence : elle est laissée à `rules` / `required`. **Rupture assumée** : `min-length` n'a plus de défaut de prop.
- Nouvelle prop `minLengthMessage` : remplace le message de la règle de longueur pour ce champ.

### Fixed — `OrigamPasswordField` : plus aucune chaîne anglaise en dur dans les exigences (#1434)

- Cause : `password-field.const.ts` portait « At least 8 characters », « 8 characters », « a tiny »… en dur ; en français : « Ce champ doit contenir : 8 characters ».
- Correctif : clés `origam.password_field.requirement_*` / `message_*` dans `en.json` et `fr.json` (paramètre `{count}`), résolues par `t()` au rendu ; `IPasswordRequirement` gagne `labelKey` / `labelParams` (les `label` fournis par le consommateur restent inchangés).

### Fixed — `OrigamSelect` : les items `subheader` / `divider` ne sont plus des options (#1426)

- Cause : `itemType` figurait dans les `withDefaults` mais pas dans `ISelectProps` — jamais une vraie prop, donc `type` n'était jamais lu par `useItems`, et le gabarit rendait chaque entrée en `origam-list-item` `role="option"`.
- Correctif : `itemType` déclaré dans `ISelectProps` ; le gabarit rend `origam-list-subheader` / `origam-divider` (comme `OrigamListChildren`) ; flèches, Home/End et type-ahead sautent ces lignes, le filtre les écarte.

### Fixed — OrigamRadio : le slot `#label` reçoit enfin ses props (#1359)

- Cause : `OrigamRadio` et `OrigamRadioBtn` ré-exposaient `<slot name="label"/>` sans `v-bind` ; le scope `{ text, color, props: { id, onClick, … } }` d'`OrigamSelectionControl` était perdu, d'où un `TypeError` à l'accès de `props.id` et une radio sans nom accessible.
- Correctif : le scope est transmis à chaque niveau ; types `IRadioSlots` / `IRadioBtnSlots` et doc mis à jour (utiliser `props.id` comme `for` du `<label>` personnalisé).

### Fixed — `OrigamChip` : la prop `density` agit enfin sur la hauteur (#1105)

- Cause : le SCSS écrivait `--origam-chip---density` (`-8px` en compact) mais aucun `height` ne la lisait ; `compact` et `default` rendaient la même hauteur (24px mesuré sur `size=small`, Chromium).
- Correctif : les cinq `height` de palier sont `calc(height-palier + var(--origam-chip---density, 0px))`, comme `OrigamBtn`. Ajout de `&--density-comfortable` (`+8px`, miroir de Btn ; la classe était émise sans règle). Entrée retirée de la baseline `token-var-channels-dormant`.
- Rupture de rendu assumée : `density="compact"` / `"comfortable"` change maintenant la hauteur.

### Fixed — `OrigamListItem` : anneau `:focus-visible` sur les lignes cliquables (#1358)

- Cause : le focus clavier d'une ligne `link` ne produisait que le voile d'overlay (opacité 0,08, ~1,1:1), sans anneau (WCAG 1.4.11 / 2.4.7).
- Correctif : `outline` 2px solid `--origam-color__border---focus` (même jeton sémantique que Btn et FileField, donc réglable par thème), décalé vers l'intérieur pour ne pas être rogné par le conteneur. Aucun nouveau jeton.

### Fixed — SliderField vertical : fin de `appearance: slider-vertical` (#1129)

- Cause : `.origam-slider-field--vertical .origam-slider-field__input` déclarait `appearance: slider-vertical`, non standard (Chromium loggait un warning à chaque chargement de page, la feuille étant dans l'entrée CSS). Mesuré en plus : avec `writing-mode: vertical-lr` seul, un clic en haut du rail donnait la valeur MIN alors que le thumb visuel est ancré en bas pour le min (sens inversé).
- Correctif : `writing-mode: vertical-lr` + `direction: rtl` (recommandation de Chromium). Bas = min, haut = max, flèches haut/bas inchangées, plus de warning.

## [2.41.1] - 2026-11-22

### Changed — complexité cognitive : `scatterExtent` et `compareBySortItem` (#1398)

- Refactor pur (comportement identique, figé par des tests de caractérisation) : `scatterExtent` (Chart, 27 → sous 15) et `compareBySortItem` (DataTable, 21 → sous 15) sont découpées en fonctions nommées. Débloque le quality gate Sonar du workflow `Build`.

### Fixed — `OrigamTextareaField` : texte noir illisible en mode sombre (#1150)

- Cause : le `<textarea>` gardait la couleur UA (`fieldtext`, noire) faute de `color: inherit`, que l'`<input>` de `OrigamTextField` reçoit via `.origam-field__input`. Mesuré en sombre : `rgb(0,0,0)` sur `rgb(10,10,10)`, contraste 1,06.
- Correctif : `color: inherit` sur `:deep(textarea)` (`OrigamTextareaField.vue`). Mesuré après : `rgb(250,250,250)` sur `rgb(10,10,10)` en sombre, `rgb(10,10,10)` sur blanc en clair. Spec `textarea-field-dark-color.spec.ts`.

### Fixed — `v-contrast` ne force plus de couleur sur un fond en dégradé (#1427)

- `resolvePaintedBackground` ignorait `background-image` : sur un bouton en dégradé, la directive mesurait le fond de page et imposait le mauvais noir/blanc en `!important` (texte noir sur le dégradé geek clair). Elle s’abstient désormais dès qu’une image de fond est rencontrée avant le fond opaque.

### Fixed — v-ripple : `center` / `circle` enfin appliqués (#1378)

- Cause : Btn/SelectionControl passaient un tuple façon Vuetify à `v-ripple` ; en template Vue les modifiers de directive sont statiques et le tableau n'est que la valeur, donc `binding.modifiers.center/circle` n'étaient jamais posés.
- Correctif : `updateRipple` accepte aussi `center` / `circle` dans la valeur objet (`IRippleOptions`). `OrigamSelectionControl` : ripple centré + circulaire ; `OrigamBtn` en mode `icon` : centré (comportement d'origine du tuple). `OrigamChip` n'avait aucun modifier à l'origine (`[x, null]`) : inchangé.
- Ne règle pas #1177 (feuille de style de `.origam-ripple__container`).

### Fixed — `OrigamFileField` : anneau de focus sur la dropzone et attributs natifs sur l'`<input>` seul (#1383)

- Focus : en mode `dragndrop`/`dropzone`, l'`<input type="file">` (opacity 0) porte le focus clavier mais la dropzone restait sans outline (`outline-style: none` mesuré dans Chromium). La dropzone peint désormais un anneau `:has(:focus-visible)`, aux tokens `--origam-color__border---focus` / `--origam-border__width---2` (même forme que `OrigamRatingFieldItem`).
- Attributs : `OrigamFileField` n'avait pas `inheritAttrs: false` ; `aria-label` / `accept` se retrouvaient aussi sur le `<div>` racine en plus de l'`<input>`. Corrigé comme `OrigamTextField` (#818).
- Non traité : `data-cy` reste sur le conteneur racine (convention `filterInputAttrs` partagée par TextField, Radio, etc.), à arbitrer séparément.

### Fixed — `OrigamCounter` : « 0 / 12 » ne se coupe plus sur deux lignes (#1360)

- Cause : `.origam-counter` est `flex: 0 1 auto` sans `white-space: nowrap` ; dans le flex `__details` d'`OrigamInput`, un texte d'aide long le faisait rétrécir et le texte passait à la ligne (mesuré dans un flex de 120 px : 3 boîtes de ligne).
- Correctif : `white-space: nowrap` sur la racine — c'est le texte d'aide qui se replie. Aucun changement d'API.

### Fixed — `origam-card` cliquable : l'overlay n'est plus opaque au repos (#1276)

La règle `.origam-card > * { opacity: var(--origam-card---opacity) }` s'appliquait aussi au `<span class="origam-card__overlay">` et écrasait son opacité (0 au repos) : une carte avec `to` / `link` s'affichait noire. Elle exclut désormais l'overlay et l'underlay ; le contenu garde son opacité (0,6 si désactivée). Mesuré en Chromium : overlay 1 avant, 0 au repos et 0,12 au survol après.

### Added — budget JS d'une page à un seul composant (#1404)

- #1404 supposait un registre de jetons/réglages dans `origam/core`. Mesure : le chunk de 202 Ko vu dans Elysera est l'entry Nuxt (nuxt, i18n, router, consts du site), sans module Origam. Le vrai poids Origam était l'enum `MDI_ICONS` (~360 Ko), corrigé par #1403/#1406.
- Fixture Vite (`createOrigamCore` + thème du DS + un `origam-title`) : **57,4 Kio gzip** avant #1406, **57,7 Kio** après (elle ne tirait déjà pas l'enum). Retirables mais non retirés : locale `fr` (-3,1 Kio gz), adaptateur de dates (-2,8), tables de variantes (-0,6) ; les rendre optionnels changerait l'API du mode core.
- Garde `TU/origam/single-component-budget-1404.spec.ts` (fixture `TU/fixtures/single-component`) : <= 63 Kio gzip, ni police MDI ni `MDI_ICONS`.

### Fixed — poids JS : `origam-chip` et le coeur `origam/core` n'embarquent plus l'enum MDI de 360 Ko (#1403)

- Cause : l'enum `MDI_ICONS` (~7 000 membres) restait dans le bundle bien qu'inutilisé, car Rolldown ne retire pas l'IIFE d'un enum atteint par un barrel. Chemins : `OrigamChip`/`OrigamChipGroup` (et ~40 autres composants) l'importaient pour leurs icônes par défaut ; `origam-core.ts` et `consts/Commons/display.const.ts` passaient par les barrels `composables/index` (donc `createIcons` -> `mdi.const`) et `enums/index`.
- Correctif sans changement d'API : les icônes par défaut deviennent la chaîne `mdi:mdi-*` équivalente (même valeur que le membre d'enum) dans les composants et `EMPTY_STATE_PRESET_CONFIG` ; les imports de barrel `enums` (consts, utils, composables) et ceux d'`origam-core.ts` visent le fichier source. `OrigamBreadcrumbDivider` teste le préfixe `mdi:` au lieu de `Object.values(MDI_ICONS)` (un `mdi:` hors enum est désormais aussi traité comme icône).
- Mesure (fixture Nuxt 4 minimale, `origam/nuxt` en `lite`, page avec `OrigamChip` texte seul, JS total du client) : 754 492 -> 403 614 octets (201 -> 127 Kio gzip) ; page sans composant : 650 014 -> 299 232 octets. Plus aucune occurrence de `mdi-ab-testing` dans le build.
- Garde `TU/origam/btn-no-mdi-1392.spec.ts` étendue : aucun composant public, ni `origam-core.ts` ni `nuxt/create.core.ts`, n'atteint `mdi.enum`, `mdi.const` ou `enums/index`.

## [2.41.0] - 2026-11-21

### Fixed — Quality Gate Sonar vert sur le nouveau code (#1390)

- `new_violations` : **279 → 0** (mesure SonarQube après #1402, Quality Gate `OK`). 180 imports dupliqués fusionnés (S3863, #1399), ~45 défauts TypeScript (ternaires imbriqués, assertions inutiles, `TAnyString`, API dépréciées, #1401, #1402), 11 défauts de template (`<output>` natif, code commenté, CSS dupliqué, #1400, #1402). Aucun changement de rendu ni de prop hors la rupture `useBackButton` décrite plus bas.
- 25 alertes vérifiées comme faux positifs et 10 interfaces d'emits (convention du dépôt) sont marquées dans Sonar, chacune avec sa justification.
- Garde : règle ESLint `no-duplicate-imports` sur `packages/ds/src` (un `import type` séparé d'un import valeur reste autorisé).


### Added — plafond CSS d'`OrigamBlockquote` (#1395)

- Mesure : `OrigamBlockquote` seul pèse **7,9 Kio de CSS (~1 Kio gzip)**, sans duplication ni règle d'un autre composant. Les ~50 Ko d'`OrigamBlockquote.css` vus dans Elysera sont le CSS de tout ce qui est importé avec lui (Btn 18 Kio, Progress, Avatar, Img…), regroupé par Vite/Nuxt dans un fichier qui garde le nom du premier composant. Rien à réduire dans Blockquote.
- Garde `TU/origam/blockquote-css-1395.spec.ts` (fixture `TU/fixtures/blockquote-only`) : <= 9 Kio bruts, <= 2 Kio gzip, aucun sélecteur d'un autre composant.

### Changed — rupture : `useBackButton` suit la convention des gardes vue-router, `useParallaxRuntime` n'utilise plus `addListener` (#1390)

- **Rupture de signature** : `useBackButton(router, cb)` attend désormais `cb: () => boolean | void` au lieu de `cb: (next: NavigationGuardNext) => void`. `cb` renvoie `false` pour annuler la navigation, toute autre valeur la laisse passer ; `next` (déprécié dans vue-router 5) n'est plus passé. Migration : `(next) => { …; next(false) }` devient `() => { …; return false }`, et `next()` devient « ne rien renvoyer ». Seul appelant interne : `OrigamOverlay` (`closeOnBack`). Aucun consommateur externe connu.
- Le repli `MediaQueryList.addListener` / `removeListener` est retiré de la détection de `prefers-reduced-motion` : seul `addEventListener('change', …)` reste (Safari 14+, 2020). Un navigateur antérieur ne suit plus le changement de préférence à chaud.
- Tests : `TU/composables/Commons/router.composable.spec.ts`, `TU/composables/Parallax/parallax.composable.spec.ts`.

## [2.40.1] - 2026-11-21

### Fixed — `origam-img` ne plante plus quand son élément n'est pas monté (#1394)

- `pollForSize` ne fait plus rien quand l'élément image est absent (`image.value` vaut `undefined`) : composant chargé en différé (`lazy-*`, `defineAsyncComponent`) dont le DOM n'est pas encore monté, auparavant `Cannot destructure property 'naturalHeight'` et page d'erreur. Test `TU/components/Img/img-lazy-1394.spec.ts`.

### Fixed — `origam-btn` n'atteint plus le jeu d'icônes MDI sans icône (#1392)

- `createIcons` (qui étale `MDI_ALIASES`, soit l'enum `MDI_ICONS` de ~7 000 alias, ~430 Kio) sort de `composables/Icon/icon.composable.ts` vers `iconsFull.composable.ts`. Avant, tout composant important `useIcon` (Btn, Avatar, Chip…) atteignait `mdi.const.ts` par le graphe d'imports, icône demandée ou non. `createIcons` reste exporté par `origam/composables` : API inchangée.
- Les composants et helpers atteints depuis Btn, Icon et Avatar importent leurs enums par le fichier (`enums/Commons/loader.enum`) et non par le barrel `enums/index`, qui re-exporte `mdi.enum` : un import par le barrel suffisait à embarquer l'enum dans un build qui ne le tree-shake pas.
- `createIcons` : importer depuis `origam/composables`. Le chemin profond `composables/Icon/icon.composable` ne l'exporte plus.
- Garde `TU/origam/btn-no-mdi-1392.spec.ts` : le graphe d'imports de Btn, Icon et Avatar n'atteint ni `mdi.const.ts`, ni `createIcons`, ni `enums/index.ts`, ni `mdi.enum.ts`.

## [2.40.0] - 2026-11-21

### Added — jetons par mode, helper SSR `origam/ssr`, budget CSS (#1386)

- `origam/tokens/css/dark-pinned` (bloc `[data-mode="dark"]`) et `origam/tokens/css/dark-system` (bloc `@media (prefers-color-scheme: dark)`) : les deux moitiés de `dark.css`, générées dans `dist` au build (`scripts/lib/split-dark-sheet.mjs`). `dark.css`, `light.css` et `primitive.css` sont inchangés.
- `origam/ssr` : `renderThemeCss(themes, { theme, mode })` (CSS de thème de la seule marque et du seul mode actifs), plus `getSsrStyles`, `renderSsrStyles`, `isModePinned`, `knownBrand`. Remplace les imports internes `origam/utils/Commons/apply-theme.util.js` et `ssr-styles.util.js`. `renderThemeCss` est aussi exporté par `origam/utils`, et le plugin serveur du module Nuxt l'appelle (comportement inchangé).
- Garde de budget `TU/origam/theme-tokens-1386.spec.ts` : primitive + light <= 32 Kio gzip, primitive + light + dark-pinned <= 62 Kio gzip (référence avant : 84 Kio gzip, 651 Kio bruts).

## [2.39.1] - 2026-11-20

### Added — entrée allégée `origam/core` / `createOrigamCore` (#1384)

- `createOrigamCore(options)` (`origam/core`) : même API et même installation que `createOrigam` (thèmes, bloc `components` du thème = PROPS-FIRST, locale, display, styles SSR), mais **sans** `import *` des composants et des directives et **sans** `@mdi/font/css/materialdesignicons.css`. Composants et directives passés explicitement (`components: { OrigamBtn }`), tree-shakables ; icônes en opt-in.
- `createIconsCore` : `createIcons` sans les ~7 000 alias `MDI_ICONS` (jeu `mdi` + alias sémantiques seulement). Nouveau fichier `consts/Commons/mdi-core.const.ts` (`MDI`, `MDI_CORE_ALIASES`) ; `MDI` et `MDI_ALIASES` restent exportés par `mdi.const.ts`.
- Module Nuxt : option `lite` (les plugins passent par `createOrigamCore`, alias `#origam-create`) et option `include` (liste des composants auto-importables).
- Garde de budget : fixture `packages/tests/TU/fixtures/lite-entry` + `TU/origam/lite-entry-1384.spec.ts`. Le test construit la fixture (Vite, 4 composants + un thème) et échoue au-delà de 105 Kio gzip de JS ou 10 Kio gzip de CSS, si le bundle contient `materialdesignicons` ou un composant non importé, ou si les props du thème ne s'appliquent pas au rendu serveur.

`createOrigam` est inchangé (signature, défauts, CSS MDI, composants et directives). Il s'appuie désormais sur `createOrigamCore`. `createIcons` garde ses alias.

### Fixed — Quality Gate Sonar sur le nouveau code (#1388)

- `nuxt/module.ts` (`setup` découpé en helpers nommés) et `origam-core.ts` (`scheduleDisplayUpdate` et `installOptionsApiMixin` sortis d'`install()`) : complexité cognitive et imbrication ramenées sous les seuils. Comportement inchangé.
- `OrigamCode` et `OrigamCodeGroup` : les sauts de ligne de début et de fin du code passé en slot sont retirés par `trimBlankLines` (`utils/Code/trim-blank-lines.util.ts`), un parcours d'index qui remplace la regex `/\n+$/`, quadratique sur un texte riche en sauts de ligne internes (hotspot S5852).

- **Vérifié** : CI de la PR #1389, 23/23 checks verts ; sur `develop` @ `f59f03cda`, workflows CI, Build et docs-fixtures verts ; Sonar : 0 issue critique, 100 % des hotspots revus.


## [2.39.0] - 2026-11-18

### Added — espacement du contenu de Card et de Form (#1381)

- `contentGap` (`string | number`, nombre = px) sur `OrigamCard` (et donc `OrigamDialog`, qui relaie ses props à sa carte) et `OrigamForm` : `gap` posé en ligne sur `.origam-*__content`. Réglable par thème (`components['origam-card' | 'origam-form']`). Sans effet tant que le wrapper n'est pas `flex` / `grid`.
- `contentDisplay` sur `OrigamForm`, même type et même mécanique que sur `OrigamCard`. Les deux props viennent de la nouvelle interface Commons `IContentProps` et du composable `useContent` ; `ICardProps` étend `IContentProps` (la déclaration `contentDisplay` y disparaît, l'API publique est inchangée).
- Jetons `--origam-card__content---gap`, `--origam-card__content---flex-direction`, `--origam-form__content---display`, `--origam-form__content---gap`, `--origam-form__content---flex-direction`. Défauts `block` / `0` / `row` : aucun changement de rendu pour les consommateurs existants.

- **Vérifié** : CI de la PR #1381, 23/23 checks verts (unit tests Node 22 et 24, 4 shards E2E Chromium dont le contentGap de Card, Form et Dialog, a11y axe, guards, Playground).

## [2.38.2] - 2026-11-18

### Fixed — accessibilité : règle axe 4.14 `label-content-name-mismatch` (#1371, #1379)

- **`OrigamBracketCompetitor`** : le nom accessible n'est plus « Alice, score 2, winner » imposé par `aria-label`. Il vient du contenu visible (« Alice 2 »). Le statut de vainqueur passe dans `aria-description`.
- **`OrigamPagination`** : le libellé anglais du bouton précédent passe de « Prev » à « Previous ». En français, « Précédent » et « Suivant » deviennent « Précédente » et « Suivante ».
- **`OrigamTreeviewNode`** : l'`aria-label` qui doublait le libellé visible du nœud est retiré.

### Fixed — `v-ripple` suit enfin la prop `ripple` (#1349)

- Sur `OrigamBtn`, `OrigamChip` et `OrigamSelectionControl`, la directive recevait un tableau, toujours vrai : l'ondulation restait active même avec `disabled` ou `ripple=false`. Elle suit désormais `ripple` et l'état désactivé.
- Les modifiers `center` et `circle` ne sont toujours pas appliqués : suivi dans #1378.
- `OrigamOverlay` : `v-click-outside` ne reçoit plus `[null]` quand l'activateur est absent.
- `OrigamTabPanels` et `OrigamWindow` : la directive tactile reçoit `undefined` au lieu de `false` quand le swipe est désactivé.
- `useDisplay` : l'effet des breakpoints passe en `flush: 'sync'`. Avec Vue 3.5.45 les flags restaient périmés à la première lecture.

### Changed — dépendances

- Vue 3.5.45, vue-router 5.5.1, `@vitejs/plugin-vue` 6.0.11, vue-tsc 3.3.14, vue-sfc-transformer 0.3.3 (#1349).
- Outillage : vite 8 et vitest 5 (#1199), jsdom 31 et `@axe-core/playwright` 4.14 (#1371), `@types/node` 26.6.6 (#1201), lint (#1362), shiki 4.6.0 (#1363), typeorm 1.1.3 (#1364).
- `pnpm-lock.yaml` régénéré : une clé dupliquée cassait `pnpm install --frozen-lockfile` sur develop (#1374, #1376).

- **Vérifié** : CI de la PR #1349 (24 checks) et de la PR #1371 (23/23 checks verts, dont les jobs axe composants et marketing, les 4 shards E2E et les unit tests Node 22 et 24).

## [2.38.1] - 2026-11-17

### Security — nuxt 4.6.4, avis `pnpm audit` (#1366)

- `nuxt` (marketing), `@nuxt/kit` et `@nuxt/schema` (devDependencies du paquet) relevés à **^4.6.4** : les 9 avis nuxt disparaissent (GHSA-mjrq-cffv-q4qc, GHSA-r99w-jh2x-3mg9, GHSA-hf59-9xwc-2g4p, GHSA-96x6-fvhx-49hg, GHSA-r9jc-w898-3fv6, GHSA-f3x9-2chm-73c8).
- `@nuxt/cli` 4.0.1 → 4.0.3 : avec nuxt 4.6.4, `nuxt dev` s'arrêtait au démarrage (`options.hostname.toLowerCase is not a function`).
- Dérogation datée pour picomatch GHSA-fc5q-39xc-vjpf (high, aucun correctif publié), revue le 2026-12-17 — #1370, `docs/security-waivers.md`.
- Aucun changement de code dans le paquet publié : seul le manifeste (`devDependencies`) bouge.
- **Vérifié** : `pnpm audit` exit 0 (contrôle positif fait), `test:unit:run` exit 0, builds DS et marketing exit 0. CI de la PR #1369 : 23/23 checks verts.

## [2.38.0] - 2026-11-16

### Fixed — DatePicker : sélection d'année, flèches ‹ › et sélecteur mois/année (#1365)

- **Choisir une année ne faisait rien** : la grille des années appelait le handler des mois. Le parcours est désormais année → mois → jour.
- **Flèches ‹ › désactivées sur la grille des jours** après un passage par les mois ou les années : `viewMode` n'avait pas de défaut et la condition était inversée. `viewMode` vaut `month` par défaut ; les flèches sont actives sur la grille des jours et désactivées sur les grilles mois/années.
- **UI** : deux boutons `[Mois ▾] [Année ▾]` remplacent le libellé « Mois Année » + flèche isolée. Le chevron du bouton ouvert pivote (coupé sous `prefers-reduced-motion`) ; chaque bouton porte `aria-expanded` et un `aria-label` explicite.

#### ⚠️ Ruptures (mineure, projet pré-1.0)

- `OrigamDatePickerControls` / `OrigamDatePicker` : `text` ne contient plus que le **mois** (« June », plus « June 2024 ») ; nouvelle prop **`yearText`** pour l'année.
- Classe `origam-date-picker-controls__mode-btn` renommée **`__year-btn`**.
- Clé i18n `origam.date_picker_controls.toggle_year` remplacée par **`choose_month`** et **`choose_year`**.
- La prop `viewMode` des controls est désormais câblée (pilote `aria-expanded` et le chevron) et n'émet plus d'avertissement.

- **Vérifié** : Vitest complet exit 0 (7952 passés), e2e `date-picker.spec.ts` 12/12, `guards` 33/33, type-check exit 0. CI de la PR #1367 : 23/23 checks verts.
- Dérogation approuvée : `pnpm audit` porte 5 moderate préexistantes (nuxt 4.6.1), sans lien — remédiation #1366.

## [2.37.42] - 2026-11-11

### Changed — nettoyage du dépôt (#1346)

Suppression des fichiers parasites : `docs/mesures/` (dumps de mesures), les audits `docs/audit-*.md`, `docs/reclassification-tokens-dormants-550.md`, `docs/inspection-classeur-methodo.md`, `docs/POINT-DE-REPRISE.md`, `.design-sync/`, `.impeccable/`, `tmp-824-census.txt`, `MONOREPO_PROPOSAL.md` et `CLAUDE_CODE_BRIEF.md`. `packages/stories`, `packages/docs`, `docker/`, `docs/security-waivers.md` et `docs/work-priorities.md` sont conservés.

- Dans le paquet publié, seuls deux commentaires changent (`OrigamBtn.vue`, `transition.interface.ts`) : ils pointaient vers `docs/mesures/`. Aucun changement de comportement.
- **Vérifié** : `guards` 33/33, `guards:self` 27/27, lint et `test:unit:run` exit 0. CI de la PR #1352 : 23/23 checks verts.

## [2.37.41] - 2026-11-11

### Fixed — `main.css` commité en retard sur le SCSS, et garde contre la dérive (#1342)

La copie commitée de `packages/ds/src/assets/css/main.css` n'était plus à jour par rapport à `main.scss`. Il lui manquait 5 jetons, chacun dans les 3 blocs (light, dark, `prefers-color-scheme`) : `--origam-btn__content---justify-content`, `--origam-btn__content---text-align`, `--origam-table__header-cell---letter-spacing`, `--origam-table__header-cell---text-transform` et `--origam-tabs__item---line-height`.

- `main.css` a été régénéré avec `pnpm -F origam styles:build`. Comparaison au niveau des déclarations : 9333 → 9348, **0 retirée, 15 ajoutées**.
- Nouveau garde `main-css-fresh` (garde 33). Il recompile `main.scss` avec les options de `styles:build` et exige l'identité octet pour octet avec `main.css`. Il est branché dans `run-all.mjs`, donc dans le job CI `architecture-guards`.
- Le paquet npm n'était pas affecté : `build` régénère `main.css` avant `unbuild`. Le défaut ne touchait que la copie du dépôt.
- **Vérifié** : `guards` 33/33 et `guards:self` 27/27, exit 0. Test A/B : une déclaration retirée → le garde sort en exit 1 ; après régénération → exit 0. CI de la PR #1345 : 23/23 checks verts.

## [2.37.40] - 2026-11-05

### Fixed — Charts : un seul arrêt de tabulation par chart, navigation aux flèches (#1333)

Chaque point focusable d'un chart était un arrêt de tabulation. Mesuré sur develop, cela donnait entre 3 et 1825 arrêts selon le chart et la Variant (Cartésien jusqu'à 1825, Heatmap 168). Il fallait autant de frappes de Tab pour quitter le chart.

- Pattern **roving tabindex** sur les 20 charts à points `role="button"` : un seul point est à `tabindex="0"` (le dernier point actif, sinon le premier), tous les autres sont à `-1`.
- Touches :

| Touche | Action |
|---|---|
| ← / → | point précédent / suivant de la série |
| ↑ / ↓ | série précédente / suivante, à la même position (bornée) ; à série unique, même effet que ← / → |
| Home / End | premier / dernier point |
| Entrée / Espace | active le point (émission inchangée) |
| Tab | sort du chart en une frappe |

- Treemap, Sunburst, Sankey, Map, Honeycomb et WordCloud suivent l'ordre du DOM. Pour Sankey, ce sont les liens puis les nœuds. Cet ordre est documenté sur chaque chart.
- Nouveau composable `useChartRoving` (`composables/Chart/chart-roving.composable.ts`), interface `IChartRoving`, type `TChartRovingAction`, consts `CHART_POINT_ATTR`, `CHART_POINT_SELECTOR`, `CHART_SERIES_ATTR` et `CHART_ROVING_KEY_ACTIONS`.
- Le bouton de réinitialisation du zoom du cartésien garde son propre arrêt de tabulation.
- **Vérifié** : la spec `chart-roving-tabindex.spec.ts`, inscrite dans `GREEN_SPECS`, compte 1 arrêt par chart, ainsi que flèches, Home/End et Entrée/Espace, sur toutes les Variants. Elle est rouge 21/21 sur le parent et verte avec le correctif. `chart-nested-interactive` reste verte (axe : 0 `nested-interactive`). `e2e/chart*` : 401 passés (PR #1337).
- **Limites** : pas d'inversion des flèches en RTL. Avant l'hydratation SSR, les points n'ont pas d'arrêt de tabulation.

## [2.37.39] - 2026-11-05

### Fixed — `OrigamChartCartesian` : les étiquettes de l'axe X ne se chevauchent plus sur un chart étroit (#1325)

Depuis 2.37.37, le cartésien suit la largeur de son conteneur. Sur un chart étroit, les graduations se resserrent et les étiquettes se chevauchaient : à 320 px, 4 paires sur 12 étiquettes.

- **Décimation** : une étiquette sur N reste affichée. N est calculé à partir de la largeur du plus long label et de l'écart minimal (`CHART_AXIS_LABEL_MIN_GAP`) rapportés au plus petit pas entre graduations. Le texte reste horizontal et entier.
- **Largeur mesurée** : après le montage, la largeur réelle des labels est mesurée (`getComputedTextLength`). En SSR et avant la mesure, une estimation (`CHART_AXIS_LABEL_CHAR_WIDTH`) sert de repli, ce qui garde un markup initial identique côté serveur et côté client. La mesure suit la police réelle, y compris une taille surchargée par un thème.
- Les labels écartés restent dans le DOM avec `visibility="hidden"` et `aria-hidden`. Chaque point garde la catégorie et la valeur dans son nom accessible.
- La logique vit dans `utils/Chart/chart-axis-label.util.ts` (`measureWidestAxisLabel`, `decimateAxisTicks`). L'interface `IChartAxisLabelSlot` est ajoutée.
- **Vérifié** par la spec `chart-cartesian-axis-label-decimation.spec.ts`, inscrite dans `GREEN_SPECS` :
  - à 320 px, elle est rouge sur le parent (4 intersections) et verte avec le correctif (0 intersection, 6 étiquettes sur 12) ;
  - le cas « police d'axe grossie à 1.5rem » est rouge avec l'estimation seule (1 intersection) et vert avec la mesure ;
  - 600 et 960 px sont inchangés ;
  - un TU SSR passe sans warning (PR #1335).
- **Limite** : un changement de taille de police seul, à l'exécution, ne déclenche pas de nouvelle mesure. Elle est relancée quand les graduations ou `xAxisFormat` changent.

## [2.37.38] - 2026-11-05

### Fixed — Charts : la surface de dessin suit la taille du conteneur sur 19 charts (#1324)

Suite de #1317 : `useChartSize` est désormais branché sur 19 charts. Son option `aspectRatio` (hauteur / largeur) remplace le mode carré.

- **Rectangulaires**, sur la boîte mesurée : BoxPlot, Bullet, Candlestick, Heatmap, Pareto, Pictorial, Pyramid, Sankey, Streamgraph, Treemap, Variwide, WordCloud.
- **1:1** : Polar, Radar, PolarBar, Sunburst.
- **Gauge**, ratio du demi-anneau : 280/360.
- **Map** en 2:1. La projection Mercator est recalculée dans la boîte mesurée, donc la géographie n'est jamais déformée.
- **Sparkline** : le `viewBox` mesuré remplace `preserveAspectRatio="none"`. Les marqueurs restent ronds et les traits gardent leur épaisseur réelle en px.
- **Honeycomb** n'est pas branché, par conception : `tileSize` pilote sa taille intrinsèque.
- **⚠ Changement de rendu** : Gauge, Map et les charts radiaux n'ont plus de `height` par défaut, qui devient un plafond optionnel. Sans `height`, un radial forme un carré de la largeur du conteneur. WordCloud adapte `minFontSize` et `maxFontSize` à la boîte mesurée ; sans cela, 2 mots sur 20 disparaissaient.
- **Constantes** : `CHART_ASPECT_RATIO` et `CHART_SIZE_FALLBACK`, dans `consts/Chart/chart.const.ts`.
- **Vérifié** : la spec `chart-responsive-size.spec.ts` (39 tests, inscrite dans `GREEN_SPECS`) est rouge 39/39 sur le parent et verte avec le correctif. Mesures sur le parent : Gauge, svg 456×242 pour un viewBox de 360×280 ; Sparkline, marqueur de 20×5 puis 27,5×5 px. `e2e/chart*` : 376 passés, aucun échec (PR #1336).

## [2.37.37] - 2026-11-04

### Fixed — `OrigamChartCartesian` : la surface de dessin suit la largeur réelle du conteneur (#1317)

Le `viewBox` était figé à une taille fixe : le chart s'étirait sans recalculer ses axes ni ses marges.

- Nouveau composable `useChartSize` (`composables/Chart/chart-size.composable.ts`), construit sur `useResizeObserver` : il mesure le `<svg>` et recalcule le `viewBox`. En SSR et avant la première mesure, il retombe sur 600×360.
- `useResizeObserver` et `IResizeState` deviennent génériques (`<T extends Element = HTMLElement>`) pour observer un `SVGSVGElement`. Le défaut est inchangé pour les autres appelants.
- Seul le chart cartésien est branché. Les textes et les traits s'expriment désormais en px réels (documenté). Les autres charts sont suivis dans #1324.
- Vérifié : la spec `chart-cartesian-responsive-width.spec.ts`, inscrite dans `GREEN_SPECS`, est rouge sur le parent (écarts de `viewBox` de 229 px et de 36 px) et verte avec le correctif. Le TU SSR passe sans warning (PR #1323).
- Hors périmètre : le chevauchement des étiquettes d'axe à faible largeur, suivi dans #1325.

## [2.37.36] - 2026-11-04

### Fixed — Charts : le `<svg>` porte `role="group"` au lieu de `role="img"` (#1318, #1153)

`role="img"` rend ses descendants présentationnels. Or les points des charts sont des `role="button"` focusables : axe signalait `nested-interactive`, et un lecteur d'écran pouvait ne jamais annoncer ces points.

- Nouvelle constante `CHART_SVG_ROLE = 'group'` (`consts/Chart/chart.const.ts`), appliquée au `<svg>` racine des 20 charts qui ont des points focusables. `OrigamChartGauge` garde `role="img"`, car il n'a aucun point focusable.
- Le nom accessible (`aria-labelledby`) et la navigation clavier (Tab par point, Entrée / Espace) sont inchangés.
- Vérifié : nouvelle spec `chart-nested-interactive.spec.ts`, inscrite dans `GREEN_SPECS`, qui balaie 22 stories × 4 Variants. Rouge sur le parent pour 21 stories sur 22, Gauge étant la seule verte ; vert pour les 22 avec le correctif. axe donne 0 `nested-interactive`. TU Chart 537/537 (PR #1326).
- Limite : un chart reste un arrêt de tabulation par point (de 52 à 504 arrêts). L'ergonomie clavier au niveau du chart n'est pas traitée ici.

## [2.37.35] - 2026-11-04

### Fixed — `OrigamAlert` / `OrigamBadge` : la visibilité n'est plus lue comme un état hover/active au repos (#1307)

`OrigamAlert` avait `hover` à `true` par défaut et passait `modelValue` (la visibilité) à `useStateEffect` comme état actif : au repos, le fond utilisait donc `bgHover` / `bgActive`. `OrigamBadge` avait le même câblage `modelValue` → active.

- Alert : `hover` vaut désormais `false` par défaut, et la visibilité n'émet plus ni classe `--active` ni effet.
- Badge : la classe marqueur `--active` est conservée, mais elle ne pilote plus l'effet de couleur.
- Vérifié : la spec e2e `alert-rest-state.spec.ts` est rouge sur le parent (classes `--hover --active` au repos) et verte avec le correctif (PR #1320). Pour Badge, la règle `bgActive` a été mesurée sur le parent, mais son A/B n'a pas été rejoué.

### Added — `OrigamBtn` : jetons d'alignement du contenu (#1304)

- `--origam-btn__content---justify-content` et `--origam-btn__content---text-align`, déclarés à `center` (light, dark, bloc media, jumeaux SCSS, `tokens.type.ts`). Le rendu par défaut est inchangé.
- Vérifié : la spec `btn-content-align.spec.ts` est rouge sur le parent et verte avec le correctif ; les baselines VRT Btn sont inchangées en CI (PR #1322).

> Exception à la règle « un ticket = un patch » : #1307 et #1304 ont été mergés à la suite avant le bump, ils sortent donc ensemble dans cette version.

## [2.37.34] - 2026-11-04

### Security — `origam/nuxt` : le cookie de marque est validé contre les thèmes installés (#1120)

Le plugin serveur (`resolveServerTheme`) et le plugin client utilisaient la valeur brute du cookie de marque. Elle aboutissait dans `<html data-theme>` et servait de clé de lookup, si bien qu'un cookie arbitraire passait tel quel.

- Nouvel util partagé `knownBrand(value, themes)` (`utils/Commons/apply-theme.util.ts`) : il renvoie la valeur seulement si elle vaut `auto` ou le `name` d'un thème installé. La comparaison se fait par parcours `some` de la liste, sans lookup de propriété ; sinon il renvoie `null`.
- Les plugins serveur et client se replient sur `defaultTheme` quand le cookie (ou l'attribut DOM, côté client) n'est pas reconnu.
- Vérifié : le TU `1120-known-brand.util.spec.ts` couvre un nom installé, `auto`, `"><script>…`, `__proto__`, `constructor`, `toString`, un nom inconnu, la chaîne vide, null et undefined (PR #1319). Les plugins eux-mêmes ne sont pas testés avec un cookie hostile, car ils importent `#app`.

## [2.37.33] - 2026-11-03

### Added — `OrigamTable` : jetons de typographie des en-têtes (#1245)

Rien ne permettait de régler la casse (`text-transform`) ni l'interlettrage (`letter-spacing`) des en-têtes seuls. `ITableProps` ne reprend que `fontSize` et `fontWeight`.

- Deux jetons, `--origam-table__header-cell---letter-spacing` et `--origam-table__header-cell---text-transform`, déclarés à `initial` dans light, dark (bloc explicite et bloc media), les jumeaux SCSS et `tokens.type.ts`. Ils sont lus par `:deep(th)` avec un repli sur `inherit` : le rendu par défaut ne change pas. DataTable en hérite sans code propre.
- Pas de prop de typographie d'en-tête (le ticket la disait facultative).
- Vérifié : e2e `table-header-typography-tokens.spec.ts` sur Table et DataTable. Par défaut, `normal` / `none` ; avec les jetons, `3px` / `uppercase`. Rouge sur le parent, vert après. TU Table et DataTable : 92/92 (PR #1316).

## [2.37.32] - 2026-11-03

### Added — `OrigamTab` : hauteur de ligne réglable (prop `lineHeight` + jeton) (#1252)

`line-height: 1` était codé en dur sur `.origam-tab`.

- Nouveau jeton `--origam-tabs__item---line-height`. Sa valeur par défaut, `var(--origam-font__lineHeight---none)`, vaut 1 : le rendu par défaut ne change pas. Il est déclaré dans light, dark (bloc explicite et bloc media), les jumeaux SCSS et `tokens.type.ts`.
- `ITabProps` gagne `lineHeight` (`Pick<ITypographyProps>`), que `useTypography` écrit déjà sur ce jeton : on règle d'abord par la prop. La doc et la story (contrôle Line Height dans la Variant Design) sont à jour. La note « lineHeight volontairement absent », qui ne tenait qu'à l'absence de hook CSS, est retirée.
- Vérifié : e2e `tabs.spec.ts`. Par défaut, la hauteur de ligne vaut 1 × font-size ; avec le jeton à 1.55, elle vaut 1.55 × font-size. Rouge sur le parent, vert après. TU Tabs 79/79 (PR #1315).

## [2.37.31] - 2026-11-03

### Added — `OrigamBreadcrumb` : jeton de hauteur de ligne (#1265)

La hauteur de ligne `1.6` était codée en dur sur `.origam-breadcrumb__items`.

- Nouveau jeton `--origam-breadcrumb---line-height`, déclaré à `1.6` (light, dark, bloc media, jumeaux SCSS, `tokens.type.ts`). Le composant le lit avec `1.6` en repli, donc le rendu par défaut est inchangé.
- La prop `ITypographyProps.lineHeight` n'a pas été réutilisée : son échelle `--origam-font__lineHeight---*` n'a pas de palier à 1.6, et le défaut aurait changé.
- Vérifié : e2e `breadcrumb.spec.ts`. Par défaut, la hauteur vaut taille de police × 1.6 ; avec le jeton à 1.55, elle passe à environ 19.84 px. Rouge sur le parent, vert après. TU Breadcrumb 40/40 (PR #1314).

## [2.37.30] - 2026-11-02

### Fixed — `OrigamColorPickerField`, `OrigamDatePickerField` : le rôle combobox passe du wrapper à l'`<input>` (#1308)

Les deux pickers passaient `role: 'combobox'` dans les `activatorProps` de leur menu. Le rôle atterrissait donc sur le wrapper `.origam-field` et non sur l'`<input>` : c'est le défaut que #1247 avait déjà corrigé sur Select.

- Nouvelle constante partagée `MENU_WRAPPER_ARIA_RESET` (`consts/Menu/menu.const.ts`) : elle neutralise sur le wrapper `aria-haspopup`, `aria-expanded` et `aria-owns`. `OrigamSelect` l'utilise à la place de sa copie inline.
- Les deux pickers posent désormais `role="combobox"`, `aria-haspopup="dialog"` et `aria-expanded` sur l'`<input>`.
- Vérifié : le TU `picker-field-wrapper-role.spec.ts` (zéro violation axe, un seul combobox, l'`<input>`) est rouge sur le parent (combobox sur un `DIV`) et vert après. Les a11y composants sont verts en Chromium pour les deux pickers fermés (PR #1312).
- Non vérifié : l'état ouvert des pickers dans un vrai navigateur.

## [2.37.29] - 2026-11-02

### Fixed — `OrigamTable` : le côté du séparateur de ligne est thémable (#1262)

Le séparateur de ligne était un `border-bottom` codé en dur sur les `td` : un thème ne pouvait pas le déplacer en haut de la ligne.

- Deux jetons : `--origam-table__cell---border-top-width` (par défaut `border__width---0`) et `--origam-table__cell---border-bottom-width` (par défaut `var(--origam-table__cell---border-width)`). Le rendu par défaut ne change pas. Un thème pose `top: 1px` / `bottom: 0` pour placer le filet en haut. La couleur et le style ne changent pas.
- Une propriété personnalisée CSS ne peut pas désigner un côté de bordure : le `border-side: top|bottom` demandé est donc remplacé par cette paire de jetons.
- Limite connue : le jeton du bas reprend `--origam-table__cell---border-width` par défaut. Un thème qui ne surchargerait que cette largeur dans une sous-arborescence pourrait laisser le filet du bas à la valeur de la racine.
- Vérifié : e2e `table.spec.ts`. Par défaut, top 0 et bottom 1px ; avec les jetons posés, top 1px et bottom 0. Rouge sur le parent, vert après. TU Table et DataTable 92/92 (PR #1309).

## [2.37.28] - 2026-11-02

### Fixed — `OrigamDataList` : la ligne `kv`, sa clé et sa valeur sont thémables (#1267)

La ligne `kv` codait en dur son filet (`1px solid`) et sa grille à deux colonnes, et n'offrait aucun réglage d'écart vertical, de padding, de rayon ni de fond. La clé et la valeur n'avaient aucun réglage typographique.

- 10 jetons `--origam-data-list__kv---{row-columns, row-gap, row-padding-inline, row-radius, row-background, row-border-width, key-letter-spacing, key-text-transform, value-font-weight, value-font-variant-numeric}`, déclarés à `initial` (light, dark, bloc media, jumeaux SCSS, `tokens.type.ts`).
- Les replis SCSS gardent le rendu actuel, et `row-columns` se replie sur `var(--key-width, 160px) 1fr`, ce qui laisse `key-width` fonctionner.
- Ce sont des jetons et non des props : les props Commons s'appliquent au `<dl>` racine, pas à la ligne, à la clé ni à la valeur.
- Vérifié : e2e `data-list-kv-tokens.spec.ts`, avec des valeurs par défaut inchangées et l'effet de chaque jeton mesuré. Rouge sur le parent, vert après. `data-list.spec.ts` reste à 20/20 (PR #1311).

## [2.37.27] - 2026-11-02

### Fixed — `OrigamField` : `--origam-field---corner-clearance` est thémable (#1254)

`OrigamField` posait `--origam-field---corner-clearance` sur l'élément. Un thème ne pouvait donc pas régler le dégagement des coins, en particulier sur un champ pilule.

- Le composant lit maintenant le jeton, avec repli sur `var(--field-corner-default)` : `min(radius, height)`, calculé pour chaque instance. Le contour `__outline--start` utilise le même repli.
- Le jeton est déclaré à `initial` dans light et dark (bloc explicite et bloc media), dans les jumeaux SCSS et dans `tokens.type.ts`. Sans thème, on retombe donc sur le calcul de l'instance et le rendu par défaut ne change pas. `OrigamOtpInputField` continue de poser `0px`.
- Vérifié : e2e `field-corner-clearance.spec.ts` (Chromium, Histoire statique). Le nouveau cas « jeton posé » est rouge sur le parent et vert après ; les cas défaut et OTP restent verts (PR #1310).

## [2.37.26] - 2026-11-02

### Fixed — `OrigamInfiniteScrollIntersect` : `rootRef` est optionnel (#1295)

`rootRef` était déclaré requis. Pourtant le composant fonctionne sans lui : son `IntersectionObserver` est alors créé sans `root` et observe le viewport. Un usage légitime déclenchait donc le warn Vue « Missing required prop ».

- `rootRef?: HTMLElement` dans l'interface. La doc du composant, qui n'était qu'un stub, a maintenant un tableau des props qui précise le repli sur le viewport. `OrigamInfiniteScroll` passe toujours son `rootRef`.
- Vérifié : le TU (montage sans `rootRef`, aucun warn, `root` reste `undefined`) est rouge sur le parent et vert après ; TU InfiniteScroll 19/19 (PR #1298).

## [2.37.25] - 2026-11-02

### Fixed — champs : le `role` n'est plus posé deux fois (wrapper + input) (#1247)

`OrigamTextField` posait `:role="role"` sur le wrapper `origam-field` en plus de l'`<input>`. Pour un Select, le wrapper portait donc `role="combobox"` sans `aria-expanded` ni `aria-controls`, ce qu'axe signale par `aria-required-attr`.

- Le `role` n'est plus posé que sur l'`<input>`. `OrigamPasswordField`, qui ne le posait que sur le wrapper, le pose désormais sur l'input.
- `OrigamSelect` neutralise sur le wrapper les attributs ARIA par défaut de son menu (`aria-haspopup`, `aria-expanded`, `aria-owns`). Une fois le rôle retiré du wrapper, axe les signalait (`aria-allowed-attr`) dans DataTable, via son sélecteur « items per page », et dans le playground. L'ARIA combobox reste sur l'input.
- Vérifié :
  - `select-aria-controls.spec.ts` : zéro violation axe et un seul `combobox`, posé sur l'input. Rouge sur le parent, vert après.
  - Suites a11y composants 228/228, e2e playground 73/73 et TU des champs (273) au vert (PR #1297).
- Suivi : `OrigamColorPickerField` et `OrigamDatePickerField` posent encore le rôle sur le wrapper (#1308).

## [2.37.24] - 2026-11-02

### Fixed — opacités d'overlay au survol réglables par jeton (#1244)

Deux opacités de survol étaient encore codées en dur : `0.08` sur une ligne-lien d'`OrigamListItem`, et `0.04` sur l'en-tête d'`OrigamExpansionPanelHeader`.

- Deux jetons, nommés comme ceux d'`OrigamBtn` et de #1230 :
  - `--origam-list-item---overlay-opacity-hover` (`0.08`) ;
  - `--origam-expansion-panel__header---overlay-opacity-hover` (`0.04`).
  Ils sont déclarés dans light et dark (bloc explicite et bloc media), dans les jumeaux SCSS, dans `tokens.type.ts` et dans `main.css`. Le rendu par défaut ne change pas.
- Vérifié : l'e2e `overlay-opacity-hover-1244.spec.ts` (Histoire statique) passe 4/4 avec le correctif ; sur le parent, les 2 cas « jeton posé » sont rouges et les 2 cas « défaut inchangé » restent verts (PR #1300).
- Toujours codées en dur, hors périmètre : `0.16` et `0.24` sur l'en-tête focusable actif d'`OrigamExpansionPanelHeader`.

## [2.37.23] - 2026-11-02

### Fixed — `OrigamDataTable` : la prop `items` accepte les objets du consommateur (#1250)

`items` était typée `IDataTableItem[]`, c'est-à-dire la ligne interne normalisée. Passer ses propres objets (`[{ name: 'A' }]`, `IRow[]`) produisait donc une erreur TypeScript (TS2353 / TS2322).

- `IDataTableItemsProps.items` et `IDataTableHeaderProps.items` passent en `Array<any>`, comme `Commons/item.interface` (choix du propriétaire, plutôt qu'un composant générique). `itemValue` peut valoir `true`, si bien qu'un élément n'est pas forcément un objet.
- `IDataTableItem` reste le type de la ligne interne exposée aux slots et aux événements.
- Vérifié : sonde vue-tsc, 2 erreurs sur le parent et 0 après ; type-check DS à 0 ; TU DataTable et Table 92/92 (PR #1299). Aucun test de types permanent : le dépôt n'a pas d'infrastructure pour en écrire.

## [2.37.22] - 2026-11-01

### Changed — 5 sous-parties internes sortent des catalogues (#1287)

`OrigamListGroupActivator`, `OrigamVirtualScrollItem`, `OrigamDataTableGroupHeaderRow`, `OrigamDataTableHeadersCellMobile` et `OrigamListChildren` ne s'affichent qu'à l'intérieur de leur parent. Sur `/theming`, elles apparaissaient donc comme « indisponibles ».

- Les 5 noms rejoignent `INTERNAL_COMPONENTS`. Le catalogue du playground, la doc marketing et `/theming` passent de 220 à 215 composants (arbitrage du propriétaire).
- Les 5 composants restent **exportés** et rendus par leurs parents. Leurs types `TOrigamXxx` sont regroupés dans le fichier de type du parent (`list.type.ts`, `data-table.type.ts`, `virtual-scroll.type.ts`) et restent exportés sous le même nom.
- Vérifié :
  - TU `TU/marketing` + List, VirtualScroll et DataTable : 363 passés.
  - Guards 32/32.
  - `/theming` mesuré à 215 composants (PR #1289).

## [2.37.21] - 2026-10-29

### Fixed — `OrigamListItem` : un élément-lien garde son rôle de lien (#1249)

Dans une liste, `OrigamListItem` posait le rôle publié par la liste (`listitem`) sur sa racine, quelle que soit la balise rendue. Un élément rendu en `<a href>` recevait donc `role="listitem"` et perdait son rôle implicite `link`.

- En mode liste, un élément-lien rend désormais `<div role="listitem"><a …></a></div>` (arbitrage du propriétaire). Le `<a>` reste la ligne visuelle : il garde les classes, les styles, le ripple, le tabindex, les handlers, l'état actif et les `$attrs`. Seul le rôle passe au conteneur. Hors lien (`option`, `@click` seul, `disabled`), le DOM reste plat, sans changement.
- Le conteneur est un composant **interne** non exporté, `components/List/OrigamListItemWrapper.vue`. C'est une fonction de rendu, seul moyen de renvoyer l'enfant sans racine ajoutée, et c'est une dérogation à `<script setup>` validée.
- Nouvelle liste unique `INTERNAL_COMPONENTS` (`consts/Commons/commons.const.ts`). Le catalogue du playground, la sync de la doc marketing, le test de couverture du catalogue et les gardes qui énumèrent les composants l'utilisent pour exclure les composants internes.
- Vérifié :
  - TU `OrigamList.roles.spec.ts` : rôle du `<a>`, liste `list` avec N `listitem`, axe-core sans violation. 3 rouges sur le parent, 20/20 après.
  - Les e2e de liste, menu, select et drawer sont verts. La garde `variant-pins` ne relève aucun désaccord (PR #1273).

## [2.37.20] - 2026-10-28

### Fixed — `OrigamBtn` outlined et ghost : le filet ne s'ajoute plus à la largeur (#1261)

La bordure d'un bouton `outlined` (et `ghost`) s'ajoutait au `padding-inline`, identique pour toutes les variantes. Ces boutons étaient donc plus larges qu'un `flat` de même taille, de 2 × la largeur du filet : +2 px mesurés sur les 5 tailles avec le filet par défaut.

- Nouveau jeton interne `--origam-btn---border-compensation`, à `0px` par défaut. Les blocs de variante `outlined` et `ghost` existants le fixent à la largeur de leur filet, et chaque `padding-inline` de taille le soustrait. Pas de `!important`, aucun nouveau sélecteur `--variant-*`.
- **Rupture assumée** (arbitrage du propriétaire) : les boutons outlined et ghost déjà livrés rétrécissent de 2 × le filet et retrouvent la largeur de `flat`. Les baselines VRT `btn-variant-outlined` et `btn-variant-ghost` sont régénérées en Docker ; les 5 autres variantes sont inchangées.
- La prop `border` posée sur les autres variantes n'est pas compensée (hors périmètre).
- Vérifié : e2e `btn-outlined-box.spec.ts`, sur 5 tailles avec le filet par défaut puis avec un filet de 2 px. Rouge sur le parent (+2 px), vert après. TU Btn 59/59 (PR #1275).

## [2.37.19] - 2026-10-28

### Fixed — `OrigamTabs` variante `pills` : la prop `color` colore l'onglet actif (#1253)

L'onglet actif d'un `OrigamTabs` `variant="pills"` restait figé sur `action.primary`, quelle que soit la `color` passée. La cause : `OrigamTab` ne déclarait aucune prop `color`. Le transfert en props aurait de plus violé l'invariant « un parent ne transmet pas une prop que le consommateur n'a pas passée ».

- `ITabProps` étend `IColorProps`.
- `OrigamTabs` fournit sa `color` par `provide` (clé `ORIGAM_TABS_COLOR_KEY`, `consts/Tabs/tabs.const.ts`). `OrigamTab` la lit de façon réactive et pose les jetons existants `--origam-tabs__item--pills--active---background-color` / `---color` pour une intention. Sans `color`, le rendu ne change pas. Aucune prop n'est injectée sur les onglets.
- Quand `color` est passée, elle l'emporte sur ces mêmes jetons posés par un thème (la prop prime). Seules les intentions sont prises en charge.
- Vérifié :
  - e2e `tabs.spec.ts` : pills avec base / success / danger donne 3 fonds actifs distincts, alors que les 3 valaient `rgb(124,58,237)` avant le correctif ;
  - TU `tabs-pills-color.spec.ts` : la couleur est suivie aussi quand `color` passe d'`undefined` à une valeur ;
  - `forwarded-defaults.spec.ts` est inchangé et vert ;
  - le ratchet vue-tsc marketing tient son plancher (PR #1272).

## [2.37.18] - 2026-10-28

### Fixed — champs : la couleur et l'opacité du placeholder sont réglables par jeton (#1266)

`OrigamField.vue` figeait `::placeholder` à `color: currentColor; opacity: 0.5`, à l'état normal comme au focus. Aucun thème ne pouvait donc le régler.

- Deux jetons : `--origam-field---placeholder-color` (`currentColor`) et `--origam-field---placeholder-opacity` (`0.5`). Ils sont déclarés dans `light.css`, dans `dark.css` (bloc explicite et bloc media), dans leurs jumeaux SCSS et dans `tokens.type.ts`, et `main.css` est régénéré. Le rendu par défaut ne change pas.
- Vérifié :
  - e2e `field-placeholder-token.spec.ts` (Chromium, Histoire statique) : avec les jetons posés, il est rouge sur le parent (reçu `rgb(109, 40, 217)`) et vert après le correctif ; le rendu par défaut est inchangé avant comme après.
  - Garde `token-twins` verte (PR #1271).

## [2.37.17] - 2026-10-28

### Fixed — `OrigamDataTable` n'hérite plus d'une prop `item` requise (#1246, #1154)

`IDataTableProps` étendait `IDataTableRowProps`, qui déclare `item` comme prop requise. Résultat : la table elle-même réclamait une prop `item` qu'elle n'utilise pas, et Vue avertissait `Missing required prop: "item"` à chaque rendu.

- `IDataTableProps` étend maintenant `Omit<IDataTableRowProps, 'item'>`. `OrigamDataTableRow` garde son `item` requis, et `cellProps` reste typé sur la table.
- Le catalogue du playground perd la prop `item` sur `OrigamDataTable`.
- Vérifié : le TU `data-table-no-required-item-prop.spec.ts` échoue sur le parent (2 sur 2) et passe après le correctif ; TU DataTable et Table : 92/92 ; type-check exit 0 (PR #1269).

## [2.37.16] - 2026-10-28

### Fixed — `OrigamSelect`, `OrigamColorPickerField`, `OrigamDatePickerField` : plus de nom « Ouvrir » qui écrase un `<label for>` externe (#1251)

Sans prop `label`, ces trois champs posaient `aria-label` et `title` au libellé de leur bouton d'ouverture (« Ouvrir ») sur l'`<input>`. Or un `aria-label` passe avant un `<label for>` dans le calcul du nom accessible : un champ nommé par un libellé externe était donc annoncé « Ouvrir ».

- Sans `label`, plus aucun `aria-label` ni `title` n'est posé sur l'input. Avec `label`, rien ne change.
- Rupture assumée, arbitrée par le propriétaire : un champ qui n'a ni `label` ni `<label for>` n'a plus de nom accessible. axe le signale, ce qui alerte quand le libellé a été oublié. Les tests #622/#665/#666, qui figeaient l'ancien repli, ont été réécrits.
- Vérifié : le TU `select-external-label.spec.ts` couvre les 3 composants. Il contrôle le nom accessible calculé (« Pays ») et passe axe (`label`, `aria-input-field-name`) ; il est rouge sur le parent (3/6) et vert après (6/6) (PR #1270).

## [2.37.15] - 2026-10-22

### Added — slot de police `display` (#1212)

`FONT_FAMILY` n'offrait que `sans`, `mono` et `serif` : aucun slot ne permettait à un thème de distinguer une police d'affichage, pour les grands titres par exemple.

- `FONT_FAMILY.DISPLAY` et `TFontFamily` incluent maintenant `display`.
- Le jeton `--origam-font__family---display`, déclaré dans `primitive.css` et `_primitive.scss`, vaut par défaut `var(--origam-font__family---sans)`. Le rendu ne change donc pas.
- `fontFamily="display"` fonctionne sur tout composant qui expose `fontFamily`. Côté thème, il se règle via `vars.typo.family.display` ou par composant (`'origam-title': { fontFamily: 'display' }`).
- Opt-in par thème, sur arbitrage du propriétaire : aucun composant ne l'utilise d'office.
- Vérifié : TU `font-family-display.spec.ts` 5/5, dont 3 rouges sur le parent ; `enum-derived-types.spec.ts` mis à jour (PR #1242).

## [2.37.14] - 2026-10-22

### Fixed — `OrigamSelect` : `aria-controls` présent sur le combobox menu fermé, donc aussi en SSR (#1225)

Le combobox (`<input role="combobox">`) ne recevait `aria-controls` que lorsque le menu était ouvert (`menu.value ? listboxId : undefined`), puisque la listbox est téléportée et rendue à la demande. Or WAI-ARIA 1.2 rend cette propriété **requise** pour le rôle `combobox`. Le HTML serveur et le combobox fermé ne la portaient donc jamais.

- `aria-controls` vaut maintenant toujours l'id de la listbox. Le DOM ne change pas : quand le menu est fermé, l'IDREF vise un élément pas encore rendu, ce qu'axe-core ne signale pas lorsque `aria-expanded="false"`.
- Vérifié : TU `select-aria-controls.spec.ts`.
  - SSR + hydratation, menu fermé : `aria-controls` et `aria-expanded="false"` présents ; rouge sur le parent (`null`), vert après.
  - Menu ouvert : l'id correspond au `role="listbox"` du DOM.
  - axe sur l'input : aucune violation.
  - L'assertion #622, qui figeait l'ancien comportement, a été inversée (PR #1248).
- Suivi : le wrapper `origam-field` porte lui aussi `role="combobox"` (rôle dupliqué) sans les propriétés requises (#1247).

## [2.37.13] - 2026-10-22

### Added — `origam/nuxt` : option `icons` (`defaultSet`, `aliases`) (#1228)

Le module Nuxt ne transmettait pas l'option `icons` de `createOrigam()`. Une application Nuxt devait écrire un plugin manuel pour changer le jeu d'icônes par défaut ou déclarer des alias.

- `IOrigamNuxtModuleOptions.icons` accepte `{ defaultSet?, aliases? }` (type `TNuxtIconOptions`, sous-ensemble sérialisable de `TIconOptions` qui réutilise `TIcon`). Le module la place dans `runtimeConfig.public.origam`, et les plugins client et serveur la passent à `createOrigam`.
- Non relayés : `sets` et les alias qui sont des composants. Ils contiennent des fonctions de rendu, que la config Nuxt ne peut pas sérialiser. Ils demandent toujours un plugin manuel.
- Doc : ligne `icons` dans `integrations/nuxt.md`.
- Vérifié : le TU `TU/nuxt/nuxt-icons.spec.ts` passe à 5/5. Avec l'alias `$info`, `OrigamIcon` rend la bonne classe ; sans l'option, rien ne change. Le test de câblage échoue quand on le retire du plugin (PR #1241).

## [2.37.12] - 2026-10-22

### Fixed — `OrigamListItem` : l'opacité de l'overlay actif est lue par jeton (#1230)

L'overlay d'un élément de liste actif utilisait des opacités codées en dur : `0.12` au repos et `0.16` au survol. Contrairement à `OrigamBtn`, aucun thème ne pouvait les régler.

- Deux jetons, nommés comme ceux d'`OrigamBtn` : `--origam-list-item---overlay-opacity-active` (`0.12`) et `--origam-list-item---overlay-opacity-active-hover` (`0.16`). Ils sont déclarés dans `light.css`, dans `dark.css` (bloc explicite et bloc media), dans leurs jumeaux SCSS et dans `tokens.type.ts`.
- Le rendu par défaut ne change pas. Un jeton à `0` supprime le voile.
- Vérifié : le e2e `list-item-overlay-opacity.spec.ts` (Histoire statique) est rouge sur le parent pour le cas « jeton à 0 » et vert après. Le cas « défaut inchangé » est vert des deux côtés (PR #1243).
- Suivi : l'opacité au survol simple (`0.08`) et celle de l'en-tête de `OrigamExpansionPanel` (`0.04`) sont encore codées en dur (#1244).

## [2.37.11] - 2026-10-22

### Fixed — thème : une clé de `components.global` n'avertit plus sur les composants qui ne la déclarent pas (#1227)

`installThemePropsResolver` ajoutait les clés `global` aux clés ciblées de chaque instance, puis `warnUnsupportedProp` avertissait pour toute clé que le composant ne déclarait pas. Une clé `global` comme `density` déclenchait donc un avertissement de dev sur chaque composant sans cette prop, y compris les composants Nuxt, Vue Router et ceux de l'application.

- L'avertissement n'est émis que si la clé est nommée pour CE composant, par le thème ou par un `OrigamDefaultsProvider`. Une clé `global` s'applique là où la prop existe et reste silencieuse ailleurs.
- L'avertissement légitime de #515 est conservé : une clé nommée pour un composant précis qui ne la déclare pas avertit toujours.
- Une clé de preset de variant qu'un composant ne déclarerait pas n'avertit plus non plus. Le typage `TVariantPresets` refuse déjà ce cas à la compilation.
- Vérifié : 2 tests ajoutés à `theme-props-resolver.spec.ts`. Le cas `global` est rouge sur le parent et vert après, et le cas #515 reste vert. `TU/origam` est vert (PR #1240).

## [2.37.10] - 2026-10-22

### Fixed — `OrigamBtn` variante `text` : l'état actif peut peindre un fond (#1222)

`OrigamBtn.vue` déclarait `&--variant-text { background-color: transparent !important }`, sans règle pour l'état actif. Un bouton `text` actif restait donc transparent, quel que soit le jeton ou le style que le consommateur posait dessus.

- Le `!important` est retiré. L'entrée correspondante de la baseline `no-variant-css` est supprimée.
- `.origam-btn--variant-text.origam-btn--active` lit maintenant le nouveau jeton `--origam-btn---background-color-text-active`. Ce jeton est déclaré à `transparent` dans `light.css`, `dark.css` (bloc explicite et bloc media), leurs jumeaux SCSS et `tokens.type.ts`. Le rendu par défaut ne change pas.
- Effet de bord assumé : un `bg-color` personnalisé (style inline) sur un Btn `text` peint désormais, alors que le `!important` l'écrasait jusqu'ici.
- Vérifié : e2e `btn-text-active.spec.ts` (Chromium, Histoire statique), rouge sur le parent (actif `rgba(0,0,0,0)` au lieu de la valeur du jeton) et vert après ; `btn.spec.ts` 31/31 (PR #1237).

## [2.37.9] - 2026-10-22

### Fixed — champs de saisie : `isActive` et `isFocused` ne fuient plus en attributs HTML sur l'`<input>` (#1224)

`OrigamField` transmet `isActive` et `isFocused` dans les props de son slot. `OrigamTextField`, `OrigamTextareaField`, `OrigamPasswordField` et `OrigamFileField` faisaient `v-bind="{...fieldSlotProps, ...inputAttrs}"` sur le contrôle natif. Vue rendait donc les attributs non standard `isactive` et `isfocused` sur l'`<input>`, côté serveur comme côté client.

- Les deux clés sont retirées de ce qui est lié au contrôle natif. Elles restent exposées au slot `default` du composant.
- Le slot d'`origam-field` est inchangé.
- Vérifié : le TU `field-input-state-leak.spec.ts` est rouge sur le parent pour les 5 champs et vert après le fix. Les suites de champs sont vertes (PR #1233).

## [2.37.8] - 2026-10-21

### Fixed — `origam/utils` se charge de nouveau en Node pur (#1208)

Depuis 2.36.0, `utils/CodeGroup/code-group.util.ts` importait `OrigamCode.vue`. Le barrel `origam/utils` ne pouvait donc plus être chargé sans loader Vue (scripts Node, configs, tests). Un second chemin du même défaut passait par `types/Icon/icon.type.ts`, qui importait `OrigamIcon.vue` en valeur alors qu'il n'en utilisait que le type.

- `ICodeGroupResolveOptions` reçoit le composant de code (`codeComponent`) au lieu de l'importer : c'est `OrigamCodeGroup.vue` qui le passe.
- `icon.type.ts` passe en `import type`.
- Vérifié : le TU `utils-barrel-no-sfc-1208.spec.ts` parcourt le graphe d'imports de `utils/index.ts` et refuse tout `.vue`. Il est rouge sur le parent et vert après. `import('dist/src/utils/index.js')` réussit sous Node 24 (PR #1235).

## [2.37.7] - 2026-10-21

### Fixed — champs de saisie : id et props relayées différents entre le rendu serveur et le client (#1226)

`OrigamTextField`, `OrigamSelect`, `OrigamTextareaField`, `OrigamPasswordField` et `OrigamFileField` relayaient leurs props via une ref de template (`childRef.value?.filterProps(…)`). Or cette ref vaut `undefined` au rendu serveur et pendant l'hydratation. L'`id` de l'`<input>`, `aria-describedby`, `density` et `rounded` n'arrivaient donc qu'après le montage, sans avertissement d'hydratation.

- Nouveau `filterPropsOf(Component, props, excludes)` (`composables/Commons/props.composable.ts`) : il lit les noms de props dans la définition statique du composant, sans ref.
- Appliqué aux 5 champs, ainsi qu'à `OrigamColorPickerField`, `OrigamDatePickerField` et `OrigamNumberField`, pour que `rules` et `validationValue` arrivent ensemble au premier rendu.
- Vérifié : TU `field-ssr-relay.spec.ts` (`renderToString` puis hydratation), 4/4 rouges sur le parent, verts après ; suite TU complète verte (PR #1234).
- Suivi : une trentaine d'autres composants relaient encore par ref (#1239).

## [2.37.6] - 2026-10-21

### Fixed — `OrigamDrawer` sans `attach` : contenu absent du rendu serveur et hydratation en erreur (#1223)

Sans `attach`, le tiroir téléportait son contenu dès le rendu serveur. Le HTML serveur ne contenait donc pas ce contenu, et l'hydratation tombait en mismatch : erreur 500 sous Nuxt. Un tiroir `permanent` sans `modelValue` était aussi inactif côté serveur et actif côté client, parce que `onBeforeMount` ne tourne pas en SSR.

- Le contenu reste rendu en ligne jusqu'à l'hydratation (`useHydration()`, comme `OrigamOverlay`), puis il est téléporté.
- `onServerPrefetch` initialise l'état actif côté serveur.
- Vérifié : TU `drawer-ssr-hydration.spec.ts` (`renderToString` puis hydratation), rouge sur le parent, vert après ; TU Drawer 35/35 (PR #1236).
- Non couvert : la branche avec `attach` explicite (#1238) et un e2e Nuxt réel.

## [2.37.5] - 2026-10-21

### Fixed — `OrigamTabPanels` ne relaie plus `transition` à `OrigamTabPanel` (#1207)

`OrigamTabPanels` enveloppait son slot dans un `<origam-defaults-provider>` qui poussait `transition` à `origam-tab-panel`, qui ne déclare pas cette prop et lit déjà la transition depuis le contexte des panneaux. Le résolveur de props de thème émettait donc un avertissement de dev à chaque `OrigamCodeGroup`.

- Le provider et son `slotDefaults` sont retirés ; la transition continue de passer par le contexte.
- Vérifié : TU `tab-panels-transition-no-warn.spec.ts` rouge sur le parent, vert après (PR #1232).

## [2.37.4] - 2026-10-20

### Fixed — `OrigamCode` : une ligne vide tombait à 0 px et un numéro fantôme suivait le saut de ligne final (#1216)

Avec `line-numbers`, la rangée d'une ligne vide avait `min-height: var(--origam-code---line-height)`, or ce token vaut `1.6` sans unité : la déclaration était invalide et la rangée vide mesurait 0 px, son numéro se superposant à celui de la ligne suivante.

- La rangée prend désormais `min-height: 1lh`, la hauteur de ligne calculée.
- Le dernier `<span class="line"></span>` vide que shiki émet après le saut de ligne final n'est plus compté : plus de rangée ni de numéro en trop.
- Vérifié : spec e2e rouge sur le parent, verte après ; TU Code + CodeGroup 49/49 (PR #1219).

## [2.37.3] - 2026-10-19

### Fixed — `v-intersect` lié avec le tuple `withDirectives` : handler jamais appelé (#1205)

`OrigamLazy`, `OrigamTextField`, `OrigamTextareaField` et `OrigamPasswordField` passaient à `v-intersect` le tuple `[{ handler, options }, null, ['once']]` comme valeur. La directive lit `.handler` / `.options` sur la valeur : sur un tableau, elle obtient `undefined`. Aucune intersection n'appelait donc le handler, `once` n'était jamais lu et les `options` n'atteignaient pas l'`IntersectionObserver`.

- **`OrigamLazy`** : le contenu ne s'affichait jamais à l'intersection, et les `options` du consommateur (ex. `rootMargin`) étaient ignorées. C'est corrigé ; mesuré dans Chromium.
- **Champs texte, textarea et mot de passe** : l'appel JS de `focus()` sur intersection (autofocus) n'avait jamais lieu. Dans Chromium, l'attribut natif `autofocus` masquait le défaut. Safari et Firefox n'ont pas été mesurés.
- Liaison désormais en `v-intersect.once="{ handler, options }"`.
- La directive émet un `console.warn` en mode dev (une fois par balise) quand on lui lie un tableau.

## [2.37.2] - 2026-10-19

### Fixed — `OrigamImg` sous SSR : écart d'hydratation `aspect-ratio`, et image montée côté client jamais chargée (#1192)

- **Écart d'hydratation** : sans prop `aspect-ratio`, `useAspectRatio` prend le ratio de la fenêtre (`innerWidth / innerHeight`), une valeur inconnue du serveur. Il était appliqué dès le premier rendu client d'une instance hydratée, d'où un `Hydration style mismatch`. Une instance qui hydrate l'applique désormais après `onMounted`. Une instance montée côté client l'applique tout de suite, comme avant. Un `aspect-ratio` explicite est inchangé.
- **Image montée côté client jamais chargée** : `v-intersect` était lié avec le tuple `withDirectives` comme valeur. La directive lisait `.handler` sur un tableau, si bien que l'intersection ne déclenchait jamais le chargement. L'`<img>` restait en `display:none` + `loading="lazy"`, que Chromium ne charge pas. La directive est désormais liée en `v-intersect.once="{ handler, options }"`, et l'`<img>` passe en `loading="eager"` dès que son chargement est demandé.
- La même forme de liaison subsiste dans d'autres composants : suivi en #1205.

## [2.37.1] - 2026-10-19

### Fixed — `OrigamImg` / `OrigamResponsive` : prop `tag`, `<img>` visible en SSR, fondu en rendu client seul (#1182)

Un `<origam-img>` placé dans un `<p>` (contenu prose) produisait un `<div>` invalide dans un paragraphe, que le parseur HTML expulse : DOM serveur et client divergeaient. Et l'`<img>` était servie en `display:none` jusqu'au `load` côté client, donc invisible tant que le JS n'avait pas tourné.

- **Nouvelle prop `tag`** (défaut `'div'`) sur `OrigamResponsive` et `OrigamImg` (transmise au Responsive et aux conteneurs placeholder / error / gradient). `tag="span"` garde un DOM valide dans un `<p>`.
- **`<img>` visible dans le HTML serveur** : elle n'est plus masquée avant le `load`.
- **Fondu conservé uniquement au montage client** (navigation SPA, `v-if` après hydratation). Une image hydratée depuis le HTML serveur s'affiche sans fondu et sans clignotement.
- ⚠️ Changement de rendu assumé : en rendu serveur puis hydratation, l'image n'apparaît plus en fondu.

## [2.37.0] - 2026-10-19

### Added — module Nuxt : options `locale` transmises à `createOrigam` (#1181)

- Le module accepte `origam: { locale: { locale, fallbackLocale, messages } }` (même forme que `createOrigam({ locale })`, type `ILocaleOptions`). Les options transitent par `runtimeConfig.public.origam.locale` et sont passées à l'identique par les plugins client et serveur : pas d'écart d'hydratation.
- Avant, les deux plugins appelaient `createOrigam({ themes, ssr: true })` sans locale : sous Nuxt, `useLocale().current` valait toujours `en`, et les libellés intégrés (noms accessibles des blocs de code, palette de commandes…) restaient en anglais sur un site ja/ko/zh.
- `messages` est fusionné avec les locales intégrées `en` et `fr` : un site peut fournir `ja` complet ou surcharger quelques clés `fr`. `fallbackLocale` et `messages` deviennent optionnels dans `ILocaleOptions`.
- Doc : section « Ajouter une langue (gabarit de traduction) » dans le guide i18n ; la liste des clés est `origam/assets/locales/en.json`.

## [2.36.0] - 2026-10-19

### Added — `OrigamCodeGroup` : groupe de code à onglets (npm / pnpm / yarn) en une seule surface (#1179)

- Nouveau composant `OrigamCodeGroup`, qui réunit `OrigamTabs` et `OrigamCode` : une seule surface (bordure, rayon et élévation portés par le groupe, blocs internes aplatis et sans en-tête), un seul bouton copier qui copie le code de l'onglet actif (slot `copy` pour le remplacer), `v-model` sur l'onglet actif.
- Deux formes : prop `items` (`{ label, code, lang?, filename?, value? }`) ou slot avec des `<origam-code>` enfants ; le libellé de l'onglet vient de `label`, sinon de `filename`, sinon de la position.
- Chaque zone défilante porte un nom accessible distinct (`{groupe}, {onglet}, code block {n} of {total}, scrollable region`, clés `origam.code_group.*` en `en` et `fr`) : plus de `landmark-unique` axe entre panneaux. Donner un `label` à chaque groupe quand plusieurs se trouvent sur une même page.
- `OrigamCode` gagne `hideHeader`, `flat` et `scrollerAriaLabel`, utilisables seuls.
- Aucun nouveau token : le groupe lit `--origam-code---*`, donc un thème qui restyle `OrigamCode` restyle aussi le groupe.

## [2.35.1] - 2026-10-19

### Fixed — `OrigamCode` : un 2e bloc monté pendant un import de `shiki` en échec restait vide (#1189)

Quand `shiki` n'est pas résolvable, deux `<origam-code>` montés dans le même tick : le premier s'affichait en texte brut, le second restait **vide** (zone défilante de hauteur 0) avec un rejet de promesse non capturé. `loadHighlighter()` ne renvoyait la promesse munie de son repli qu'au premier appelant ; un appelant concurrent recevait la promesse brute, qui rejetait, et `rebuild()` n'avait qu'un `try/finally`.

- `loadHighlighter()` renvoie désormais la même promesse, déjà munie de son repli (`null` → code brut), à tous les appelants.
- `rebuild()` capture en plus un éventuel rejet et peint le code en clair : aucun bloc ne reste vide.
- Prouvé par `packages/tests/TU/components/Code/OrigamCode-concurrent-load-failure.spec.ts` (rouge sur le parent, vert après).

## [2.35.0] - 2026-10-19

### Added — `OrigamCode` : `lang` ouvert, `createOrigam({ code: { langs } })` (#1180)

- `lang` n'est plus limité aux 14 grammaires de `SUPPORTED_LANGS` quand un `code.highlighter` est fourni : la valeur est transmise telle quelle au highlighter, qui sait seul ce qu'il peut servir. S'il échoue, le bloc retombe sur `plaintext` (le `try/catch` existant autour de `codeToHtml`), avec un avertissement dev-only, une fois par langage. Avant, `resolveLang()` repliait tout `lang` inconnu sur `plaintext` avant de consulter le highlighter, donc `dockerfile` ne pouvait jamais être servi.
- Nouvelle option `createOrigam({ code: { langs } })` : liste passée à `createHighlighter` (défaut : `SUPPORTED_LANGS`). Avec le highlighter intégré, un `lang` présent dans `langs` est accepté.
- Typage : la prop `lang` devient `TCodeLangOpen` (`TCodeLang | (string & {})`), l'autocomplétion des 14 valeurs est conservée. `TCodeLang` reste la liste fermée.

## [2.34.0] - 2026-10-19

### Added — `OrigamCommandPalette` : prop `filter` pour afficher des résultats classés en externe (#1184)

- Nouvelle prop `filter` : `true` (défaut, comportement inchangé : correspondance floue intégrée et tri par score), `false` (les `commands` sont affichées telles quelles, dans l'ordre fourni) ou une fonction `(commands, query) => commands` dont le résultat est affiché dans son ordre.
- Destinée à la recherche serveur ou plein texte alimentée par l'événement `query` : un résultat trouvé dans le corps d'un document n'est plus masqué parce que la requête n'est pas une sous-séquence de son libellé, et le classement du moteur est conservé.
- Avec `filter=false` ou une fonction, une liste `commands` vide reste vide : elle ne retombe plus sur le registre `useCommand()` (le repli est conservé avec `filter=true`).

## [2.33.0] - 2026-10-18

### Added — `OrigamCommandPalette` : icônes de recherche et de chargement personnalisables (#1183)

- Nouvelles props `searchIcon` et `loadingIcon`, typées `TIcon` (id mdi, chemin SVG ou composant). Défauts inchangés : `mdi:mdi-magnify` et `mdi:mdi-loading`.
- Nouveaux slots `search-icon` et `loading`, prioritaires sur les props.
- Une application qui fournit un SVG n'a plus besoin de la police `@mdi/font` pour ces deux glyphes : aucun élément `.mdi-magnify` / `.mdi-loading` n'est rendu (prouvé par `packages/tests/e2e/command-palette.spec.ts`).

## [2.32.2] - 2026-10-17

### Fixed — `OrigamBtn` : libellé collé en haut au lieu d'être centré (#1168)

Régression publiée de 2.29.1 à 2.32.1, introduite par #1094. La hauteur du bouton est devenue `height: auto` + `min-height`, et le `height: 100%` de la grille interne `.origam-btn__loader` ne se résolvait plus contre une hauteur automatique. La racine était `inline-block`, donc son `align-items: center` restait sans effet. Résultat : un bouton rendu en `<a>` (`href` / `to`) affichait son contenu d'une ligne collé en haut de la boîte. Mesuré en Chromium : écart de 4 à 21 px entre le centre du contenu et le centre du bouton, 35 boutons `<a>` d'une ligne décentrés sur les 40 de la matrice. Les 5 autres avaient une hauteur fixe (`icon`, prop `height`), étaient en `block` (déjà en flex), ou avaient un contenu aussi haut que le minimum (x-small compact). Un `<button>` natif masquait le défaut, puisque le navigateur centre lui-même son contenu.

- La racine passe de `inline-block` à `inline-flex`, et son `align-items: center` prend enfin effet. Elle reste de niveau inline (#933). Dans un parent flex ou grid, elle est blockifiée en `flex` au lieu de `block`. `block` (`display: flex`, #1095) et `wrap` (le bouton grandit avec son contenu, #1094) sont inchangés.
- `inline-flex` plutôt que `inline-grid`, d'après la mesure : la directive ripple ajoute un `origam-ripple__container` dans le flux pendant l'appui. Avec une racine en grille, ce conteneur prend une rangée implicite et le libellé saute de 4 px à chaque clic.
- Effet de bord mesuré : les boutons perdent environ 1 px de largeur (0,9 à 1,6 px). Ce pixel venait du `letter-spacing` ajouté après la grille interne quand elle était posée dans une ligne inline. Le libellé est maintenant à égale distance des deux bords (12 px / 12 px au lieu de 13,1 px / 12 px). Aucune hauteur ne change.

## [2.32.1] - 2026-10-16

### Fixed — trois avertissements console en dev (#1152)

Relevés pendant les e2e du playground, tous trois venaient de `packages/ds/src`, donc de tous les consommateurs en mode dev :

- **`update:hover` émis sans être déclaré** par `OrigamBtn`, `OrigamBreadcrumbItem`, `OrigamBracketMatch`, `OrigamBracketCompetitor` et `OrigamSheet`. `useStateFlag(props, {state: 'hover'})` écrit dans le v-model `hover` à chaque `mouseenter` / `mouseleave`. Vue avertissait donc à chaque survol, et le handler `onUpdate:hover` restait dans `$attrs`. Les cinq interfaces d'emits étendent maintenant `IHoverEmits`, et chaque story a sa Variant `Events - update:hover`, rangée dans la section EMITS. Les index positionnels des specs qui suivent sont recalés : `btn`, `btn-wrap-height`, `btn-block-flex`, `btn-border`, `btn-cascade-layer-probe`, `vrt/btn-variant` et `breadcrumb`.
- **`[Origam] A clickable icon is a button…`** au montage de chaque `OrigamSelect`, deux fois (sur `OrigamIcon` et sur l'`OrigamClassIcon` où l'écouteur retombait). En cause, le chevron du menu, qui portait un `@click="noop"` hérité de Vuetify. Ce handler sans effet faisait aussi passer le chevron à `aria-hidden="false"` : un glyphe décoratif était exposé aux technologies d'assistance, sans nom ni chemin clavier. Le handler est retiré. Le chevron redevient `aria-hidden="true"`, et le curseur `pointer` est conservé par une règle scopée sur `.origam-select__menu-icon`. Avant, il venait de `.origam-icon--clickable`. Sans la règle, le curseur mesuré passe à `auto`, et avec elle à `pointer`. L'ouverture du menu à la souris passe toujours par `@mousedown`.
- **`onUnmounted is called when there is no active component instance`** venait de `OrigamTextareaField`, qui appelait `useDragResizer` depuis un `watch`. Le nettoyage des écouteurs `window` n'était donc jamais enregistré, et chaque changement de `rows` / `maxRows` ajoutait un `mousedown` de plus sur la poignée (3 écouteurs mesurés après deux changements). `useDragResizer` accepte maintenant un `Ref` pour `el` et des `Ref` / getters pour `min` / `max`, s'appelle une seule fois dans `setup()` et nettoie via `tryOnScopeDispose`. La signature est élargie, sans rupture : les valeurs brutes restent acceptées.

## [2.32.0] - 2026-10-15

### Added — `OrigamCard` : `contentDisplay`, `hover` en objet (#1100)

- Nouvelle prop `contentDisplay` (`block` | `contents` | `flex` | `grid`) et token `--origam-card__content---display` (defaut `block`, declare dans light / dark et leurs jumeaux SCSS) : `contentDisplay="contents"` aplatit le wrapper `.origam-card__content` pour que les enfants du slot deviennent des items directs de la grille / du flex de la carte. Thematisable via `theme.components['origam-card']`. Le nom `flat` est exclu : il signifie deja « pas d'ombre ».
- `ICardProps` etend `IHoverProps` au lieu d'un `hover?: boolean` local : `:hover="{ borderColor: 'var(--origam-color__border---strong)' }"` (`borderColor` est une valeur CSS) est maintenant accepte par TypeScript (le runtime le lisait deja). Aucune prop `outline` / `featured` : `border` + `borderColor` + `active` couvrent la carte mise en avant.
- Doc : la classe `origam-card--rounded-*` est un point d'accroche, c'est la declaration inline qui peint le rayon.

## [2.31.0] - 2026-10-15

### Added — `OrigamChip` : `fontFamily`, `letterSpacing`, `textTransform` (#1101)

`OrigamChip` expose maintenant trois props typographiques supplementaires, **cablees** : sa SCSS lit `--origam-chip---font-family`, `--origam-chip---letter-spacing` et `--origam-chip---text-transform` (repli `inherit`, donc le rendu par defaut est inchange : le chip herite de son contexte). Elles avaient ete retirees par #501 parce qu'inertes ; l'effet est desormais prouve en navigateur par `packages/tests/e2e/chip-typography.spec.ts`.

- `textTransform` est une nouvelle prop **Commons** de `ITypographyProps` (canal passthrough, comme `fontStyle`), typee par `TTextTransform` / `TEXT_TRANSFORM`. Chip en est le premier adoptant.
- `OrigamTitle`, `OrigamTextMask` et `OrigamBlockquote` etendent `ITypographyProps` en entier : ils recoivent donc `textTransform` et le cablent aussi (`--origam-{title|text-mask|blockquote}---text-transform`, repli `inherit`), avec un e2e chacun. `fontStyle` n'est PAS cable sur ces trois composants (defaut existant suivi dans un ticket separe).
- Les trois variables sont declarees `initial` dans les feuilles de tokens (canal theme ouvert, sans figer l'heritage) et ajoutees a `TTokenName`.
- Doc Chip : section « Box model » — `box-sizing: content-box` est conserve (#530), la bordure s'ajoute a `--origam-chip---height-*`.



## [2.30.0] - 2026-10-15

### Changed — `OrigamBtn` `block` : `flex: 0 0 auto` + `width: 100%`, plus de croissance sur l'axe principal (#1095)

`.origam-btn--block` portait `flex: 1 0 auto` : dans un parent flex en colonne le bouton GRANDISSAIT pour remplir la hauteur (une carte etiree a la hauteur de sa voisine, ou une colonne a hauteur fixe). Il passe a **`flex: 0 0 auto` + `width: 100%`** : pleine largeur, aucune croissance. Mesure Chromium (story « Prop — block (flex column) », `size="large"`) : bouton `block` dans une carte etiree 188 px -> **44 px**, dans une colonne de 200 px 168 px -> **44 px** ; largeur = 100 % du parent en colonne et en ligne (inchangee).

**Rupture (assumee, pre-1.0) :** une rangee flex de plusieurs boutons `block` qui se partageaient la largeur par `grow` (`flex-grow: 1`) donne desormais N boutons de 100 % de large. **Migration :** envelopper les boutons dans un `OrigamBtnGroup` ou une grille CSS (`display: grid; grid-auto-flow: column`) ; ou retirer `block` et poser `flex: 1` sur chaque bouton via une classe. **Ecart de rendu mesure au repos** (sonde `pnpm -F @origam/tests audit:btn-height -- --compare`, 54 752 releves, 2 544 configurations au repos, 8 identites x 2 modes, meme code de sonde avant/apres) : **160 ecarts de valeur sur 80 configurations**, TOUS `block` + `density="compact"`, sur 5 tailles : la largeur passe de 296 px a **304 px** dans un conteneur de 304 px (le `min-width: calc(100% + density)` retirait 8 px a un bouton `block` compact ; `width: 100%` le remet a la pleine largeur) et le contenu se decale de 4 px. 0 ecart de hauteur, 0 ecart hors `block` + `compact`, 0 sur `BtnGroup` / `BtnToggle`. `--origam-btn---min-width: 100%` est inchange (`max-width` ne plafonne toujours pas un `block`), `stacked`, `wrap` et la hauteur minimale se comportent comme avant.

## [2.29.2] - 2026-10-15


### Fixed — plus de flash clair -> sombre a la premiere visite : le bloc de theme SSR contient les deux modes (#1103)

`origam-theme-ssr` n'emettait que la marque x le mode actifs ; un visiteur en systeme sombre sans cookie recevait le bloc clair (`data-mode` `light` -> `dark`, `--origam-color__surface---default` `#fff` -> `#0a0a0a`, fond du body blanc -> `rgb(10,10,10)`). Quand aucun mode n'est epingle (pas de cookie `light`/`dark`, `defaultMode: 'auto'`), le serveur omet desormais `data-mode` et inline les deux modes de la marque : le clair sous `@media not (prefers-color-scheme: dark)`, le sombre sous `@media (prefers-color-scheme: dark)`, avec des selecteurs ancres sur la racine et `:not([data-mode])` (marque nommee `:root:root[data-theme="X"]:not([data-mode])` (0,4,0) ; sans nom `html:not([data-theme]):not([data-mode])` (0,2,1)). Un mode epingle (cookie, `defaultMode` `light`/`dark`, ou le `data-mode` ecrit par le client a l'hydratation) l'emporte toujours. Cout : un bloc de theme de plus par theme a mode dans le HTML (+6,8 Ko mesures sur le site marketing).

Les props de composants (`theme.components`) ne suivent pas le `@media` : mode non epingle, elles sont amorcees en CLAIR cote serveur et pour le rendu d'hydratation, puis passent au mode systeme apres l'hydratation (`app:mounted`) — pas de mismatch. Une marque dont les `components` different entre clair et sombre (`editorial`) montre donc ses props claires une frame sur un systeme sombre ; les tokens, eux, ne clignotent pas.

La branche `Sec-CH-Prefers-Color-Scheme` de `resolveServerMode` est retiree (aucun `Accept-CH` n'etait emis : morte en pratique) ; l'overload `useRequestHeaders` du shim `#app` aussi. Le site marketing passe en `defaultMode: 'auto'`, et son bouton de bascule de mode hydrate avec l'icone « clair » avant de passer au mode systeme. Specs : `marketing-ssr-both-modes.spec.ts`, `marketing-theme-honored.spec.ts` (adaptee), `apply-theme-unpinned.util.spec.ts`.

## [2.29.1] - 2026-10-15

### Fixed — publication de rattrapage : 2.28.0 et 2.29.0 n'avaient pas été publiées

Les commits de release 2.28.0 et 2.29.0 ont échoué au quality gate SonarQube du workflow Build (`[CODE_SMELL/CRITICAL] contrast.directive.ts:346 — Remove this use of the "void" operator`, introduit par #1112). Aucune des deux n'a été publiée sur npm. Le défaut est corrigé (#1124 : helper `forceStyleRecalc(el)` dans `v-contrast`, le recalcul de style a toujours lieu), et **2.29.1 livre le contenu des sections 2.28.0 et 2.29.0 ci-dessous**. Depuis 2.27.0, monter directement en 2.29.1. Le trou du quality gate (Sonar ne tourne pas sur les PR) est suivi dans #1123.

## [2.29.0] - 2026-10-15

> **Non publiée sur npm** — bloquée par le quality gate SonarQube ; contenu livré dans **2.29.1**.

### Changed — `OrigamBtn` : prop `wrap`, hauteur MINIMALE, `padding-block` lu (#1093, #1094, #929)

Trois defauts du meme geste : un libelle plus long que le bouton ne pouvait ni passer a la ligne (#1093), ni agrandir le bouton (#1094), ni etre aere par un padding vertical (#929). Mesure : sonde Chromium `pnpm -F @origam/tests audit:btn-height`, meme code de sonde avant (`origin/develop`) et apres, 8 identites x 2 modes.

- **`wrap`** (nouvelle prop booleenne, classe `origam-btn--wrap`) : `__content` passe de `white-space: nowrap` a `normal`, texte centre. Themable par props comme toute prop (`theme.components['origam-btn']`). Mesure, `block` dans 320 px, libelle FR de 445 px : sans `wrap` le contenu depasse de 70 px ; avec `wrap` il tient (0 px de debordement) sur deux lignes.
- **Hauteur = minimum** : `height: auto` + `min-height` = `calc(--origam-btn---height + --origam-btn---density)` (inchange). Un bouton dont le contenu tient garde sa hauteur ; il ne grandit que si le contenu depasse. Mesure, `size="large"` dans 160 px avec `wrap` : 44 px -> 112 px (contenu : 112 px). La racine declare `align-items: center` (effet sur `block`, en `flex`) pour garder le contenu centre dans le minimum.
- **`--origam-btn---padding-block`** est enfin LU (repli `0px`, declare dans `light.css` / `dark.css` et leurs jumeaux SCSS). Les regles `&--size-*` et `&--slim` ne posent plus que `padding-inline` ; un shorthand `padding: 0 …` remettrait le bloc a zero.

**Hauteur au repos, avant/apres** : 2 672 `rect-height` releves (identite x mode x forme x taille x densite, plus Chip, Code, `BtnGroup`, `BtnToggle`), **2 654 identiques, 18 ecarts** — tous `x-small` + `compact` (boite de 12 px) dont le contenu ne tenait deja pas : `border="thick"` 12 -> 14 px (16 configurations), `outlined` sous l'identite `cartoon` 12 -> 16 px (2 configurations, 1 px de debordement avant). Aucun autre ecart de hauteur ni de largeur. `BtnGroup` et `BtnToggle` : 0 ecart.

**Ruptures (assumees, pre-1.0) :**
- Rendu : limite aux boutons dont le contenu depassait deja la hauteur fixe (cf. les 18 cas ci-dessus). Les boutons `icon` gardent une hauteur FIXE (`&--icon { height: calc(token) }`) : leur largeur derive du meme token, aucun libelle ne peut deborder.
- `--origam-btn---min-height: 0` n'est plus sans effet : avec `height: auto` il SUPPRIME le plancher et le bouton retombe a la hauteur de son contenu. Les cinq ecritures de ce `0` dans le DS (`OrigamChip`, `OrigamCode` x2, `OrigamChartCartesian`, `OrigamChartPolar`) etaient sans effet sous une hauteur fixe et ont ete retirees ; un consommateur externe qui l'ecrit doit faire de meme. `--origam-btn---min-height` peut toujours RELEVER le minimum.
- Mesure documentee, non corrigee : sans police d'icones chargee, le contenu d'un bouton avec `prepend-icon` aux tailles `x-small`, `large` et `x-large` se decale de 0,5 px vers le haut (144 releves sur 16 configurations). Je ne sais pas si l'ecart se voit avec la vraie police d'icones.

## [2.28.0] - 2026-10-15

> **Non publiée sur npm** — bloquée par le quality gate SonarQube ; contenu livré dans **2.29.1**.

### Fixed — `useStyle` emet sa regle cote serveur ; `v-contrast` attend la fin reelle de la transition et ne logge plus qu'en dev (#1092)

**`useStyle` (140 composants).** La regle `#id { … }` n'etait ecrite dans `<head>` que depuis `onMounted`, qui ne tourne jamais cote serveur : un composant qui ne se peint que par cette regle (`OrigamBtn`, `OrigamBtnToggle`, `OrigamBtnGroup`, `OrigamAvatar`, `OrigamBreadcrumb`, `OrigamBottomNav`, `OrigamStepper`) sortait nu du HTML servi. Mesure du ticket, site marketing en production, `/contact`, bouton primaire, JS coupe puis actif : fond `rgb(251, 245, 255)` → `rgb(124, 58, 237)`, rayon `8px` → `12px`. Meme page, build corrige : `rgb(124, 58, 237)` / `12px` des le premier paint, identique apres hydratation.

- Cote serveur, `createOrigam()` fournit un collecteur **par app** ; `useStyle` y enregistre sa regle. Nuxt : le plugin serveur du module pousse les regles dans le head (`app:rendered`). Vue SSR sans Nuxt : `renderSsrStyles(app)` / `getSsrStyles(app)` (exports de `origam/utils`), a inserer dans `<head>` apres `renderToString`.
- Chaque `<style>` porte un `id` derive du `useId()` de l'instance (+ l'index de l'appel `useStyle` dans l'instance) : le client **reutilise** le tag du serveur au montage. Un second `useStyle` dans un meme document (deuxieme app) ne partage plus le tag du premier ; `useStyleTag.unload()` retire l'element qu'il detient au lieu de `removeChild(getElementById(id))`, qui levait quand le `<head>` avait ete vide.
- Une valeur de style contenant `</style` est echappee (`<\/style`) : elle ne peut plus fermer le tag.

**Rupture (assumee, pre-1.0) :** l'`id` par defaut du `<style>` d'un `useStyle` passe de `origam_styletag_<N>` (compteur de module) a `origam-style-<composant>-<useId>-<index>`. `styleTagId` change donc de valeur et de forme ; `useStyleTag(css)` appele sans `id` garde son defaut.

**`v-contrast`.** La correction reste active en production, `!important` conserve. Changements :
- le `console.warn` n'est plus emis que sous `import.meta.env?.DEV` (le texte disparait du bundle de production : `Low text contrast` absent de `.output`) ;
- **une seule** mesure, prise une fois les transitions de couleur de l'element et de ses ancetres terminees (`getAnimations()` apres `getComputedStyle` ; repli : timer derive de `transition-duration` + `transition-delay`). Remplace rAF + `setTimeout(250)` : avec la transition de 280 ms du Btn, la 2e passe lisait une couleur en cours de transition (2 avertissements par bouton, le second contre `rgb(125, 60, 237)` pour un fond qui se pose a `rgb(124, 58, 237)`).

## [2.27.0] - 2026-10-15

### Removed — `OrigamSkeleton` : les gabarits `card` et `list-item` (BREAKING, #1073 lot 3, #1083)

Decision 4 de #1073. Les deux gabarits composites figes disparaissent ; il ne reste que les quatre primitives `text`, `rectangular`, `circular`, `pill`. Rupture assumee (pre-1.0, aucun consommateur externe), livree dans un minor.

Retire :

- `SKELETON_VARIANT.CARD` et `SKELETON_VARIANT.LIST_ITEM`, donc `TSkeletonVariant` ne vaut plus que `'text' | 'rectangular' | 'circular' | 'pill'` ;
- les classes `.origam-skeleton-wrapper`, `.origam-skeleton-wrapper--card`, `.origam-skeleton-wrapper--list-item` et `.origam-skeleton__lines`, ainsi que leurs regles scoped. Aucun token n'est retire : `--origam-skeleton---gap` reste lu par `OrigamSkeletonGroup`.

Les consommateurs internes avaient deja migre : `OrigamCard` (#1089, lot 2b) et `wireframe.vue` (#1084, lot 2c) ne passent plus par ces gabarits.

Migration : `<origam-skeleton variant="card" />` et `variant="list-item"` rendaient un `<div class="origam-skeleton-wrapper--…">` de primitives. On compose maintenant ces primitives soi-meme dans un `OrigamSkeletonGroup`, qui porte l'unique annonce `role="status"` de la zone et la meme horloge d'animation :

```vue
<origam-skeleton-group>
    <origam-skeleton variant="circular" />
    <origam-skeleton variant="text" width="60%" />
    <origam-skeleton variant="text" width="40%" />
</origam-skeleton-group>
```

Un `variant="card"` ou `"list-item"` restant n'est plus type (erreur `vue-tsc`) ; a l'execution la classe `origam-skeleton--card` / `--list-item` n'a plus aucune regle CSS associee : il n'y a plus de gabarit.

## [2.26.2] - 2026-10-15

### Fixed — un theme sans `name` avec `mode` l'emporte sur la palette integree du meme mode (#1102)

`themeSelector({ mode: 'dark' })` emettait `[data-mode="dark"]` (0,1,0) face a `[data-mode="dark"]:not([data-theme="light"])` (0,2,0) de `dark.css` : le theme sombre sans nom perdait sur `theme=dark/mode=dark`, `mode=dark` seul et `theme=site/mode=dark` (mesure Chromium : `--origam-color__action--primary---bg` restait a `#7c3aed`). Il peignait aussi sombre sous `data-theme="light" data-mode="dark"` par egalite d'ordre source (regle #807 violee). Le selecteur est desormais `html[data-mode="…"]` (dark : `(0,2,1)`, `:not([data-theme="light"])` conserve ; light : `(0,1,1)`), independant de l'ordre d'injection, et reste sous les blocs `:root:root[data-theme]` des marques nommees. Le doc `theme.interface.ts` (« scoped to `:root` ») est corrige. Spec : `unnamed-theme-specificity.spec.ts`.

## [2.26.1] - 2026-10-14

### Fixed — `warnLegacyColor` : dev uniquement, et plus d'avertissement pour `var()` / `color-mix()` (#1099)

- L'avertissement « received a raw color » est desormais garde par `import.meta.env?.DEV` (meme garde que `warnUnsupportedProp`) : il ne sort plus en production et la chaine disparait d'un bundle de production (`.output` marketing : 0 occurrence).
- `bgColor="var(--brand)"` / `color="color-mix(...)"` ne sont plus traites comme une couleur brute : ce sont le chemin de migration recommande. Le rendu est inchange (canal custom / style inline). `#fff`, `rgb()` etc. avertissent toujours en dev, une fois par valeur.

## [2.26.0] - 2026-10-14

### Changed — `OrigamCard`, `OrigamExpansionPanel(Content)`, `OrigamDataTableRows` : le skeleton suit l'anatomie du conteneur (#1073 lot 2b, #1081, #1076)

Lot 2b de #1073 (decisions 1, 4 et 8). Mesure : sonde Chromium `pnpm -F @origam/tests audit:skeleton-containers`, meme code de sonde avant (`e23bc137e`) et apres, `loading={ type: 'skeleton' }`.

| conteneur | elements DOM | `role="status"` | `aria-hidden` |
|---|---|---|---|
| `OrigamCard` (image, titre, sous-titre, footer) | 9 → 11 | 1 → 1 | 4 → 7 |
| `OrigamExpansionPanel` (ouvert) | 16 → 16 | 3 → 1 | 1 → 4 |
| `OrigamDataTable` (4 colonnes) | 68 → 49 | 20 → 1 (hors des lignes) | 4 → 29 |

La carte gagne 2 elements : elle dessine desormais 7 formes (media, titre, sous-titre, 2 lignes, 2 actions) la ou le gabarit fixe en dessinait 4. Le panneau garde le meme nombre d'elements : un groupe remplace le `div.__loader` vide. La table perd les 20 `<origam-skeleton>` et gagne un seul `<span role="status">` d'annonce.

**Ruptures (assumees, pre-1.0) :**
- `OrigamCard` n'utilise plus `variant="card"` ni le wrapper `.origam-card__loader` pour le skeleton : la silhouette est un `OrigamSkeletonGroup` (une annonce, une horloge) de primitives `aria-hidden`. Seules les parties que la carte possede sont dessinees (media si `image` / `#asset`, actions si `#footer`). Les overrides du `loading` sont repartis : `animation` et `label` vers le groupe, `color` / `bgColor` / `rounded` vers chaque primitive.
- `OrigamExpansionPanelContent` : les 3 lignes sont dans un seul `OrigamSkeletonGroup` — **une** annonce `role="status"` au lieu de trois.
- `OrigamExpansionPanel` ne rend plus le `div.origam-expansion-panel__loader` quand le type est `skeleton` (il etait vide, #1076 point 3).
- `OrigamDataTableRows` : les `<td>` des 5 lignes factices sont l'hote (`.origam--skeleton`), sans `<origam-skeleton>` ; lignes et cellules `aria-hidden`. **Une** annonce pour la table : un `<span role="status">` visuellement masque rendu par `OrigamDataTable` dans le slot `top` de `OrigamTable` (a cote du `<table>`, seul endroit ou un `<span>` est valide ; ni `<tr>` ni `<caption>`, qui appartient au consommateur), et `aria-busy="true"` sur la racine de la table. La barre suit la colonne : plus courte et collee a la fin pour `align: 'end'`, carre pour `data-table-select` / `data-table-expand`, barre de largeur variable sinon. Les `overrides` `animation` et `label` de `TLoaderConfig` sont enfin transmis ; `color` / `rounded` n'ont pas de noeud ou se poser.
- Tokens retires : `--origam-card__loader---min-height-skeleton` (remplace par `--origam-card__skeleton---padding`) et `--origam-data-table-rows--skeleton---cell-padding` (la cellule prend le padding de la table).

**Ajouts :** utilitaires `splitSkeletonOverrides` et `getSkeletonHostClasses` (`utils/Skeleton`), `getSkeletonCellShape` (`utils/DataTable`), enum `DATATABLE_SKELETON_CELL`, interface `ISkeletonOverrides`. Les gabarits `card` / `list-item` de `OrigamSkeleton` ne sont PAS retires ici (#1083).

## [2.25.0] - 2026-10-14

### Changed — `OrigamBtn`, `OrigamSwitch` et `OrigamField` n'ont plus de mode skeleton (#1080, lot 2a de #1073)

Decision n°2 du proprietaire sous #1073 : un controle qui execute une action n'est pas un placeholder. Avant, `loading: { type: 'skeleton' }` **remplacait** le controle : le bouton perdait son nom accessible (`button "Loading..."`) et imbriquait un `<div>` dans un `<span>` dans un `<button>`, l'interrupteur perdait sa case, le champ demontait son `<input>` et son label. Mesure (Chromium, `origin/develop` @ `3750f0791`, etude #1073).

**Ruptures (assumees, pre-1.0) :**
- `loading` n'accepte plus `{ type: 'skeleton', … }` sur `OrigamBtn`, `OrigamSwitch`, `OrigamField` et leurs derives (`OrigamSelect`, `OrigamTextField`, `OrigamTextareaField`, …) : **erreur de compilation**. Nouveaux types `TControlLoadingValue` / `TControlLoaderConfig` et interface `IControlLoaderProps` (`IBtnProps`, `ISwitchProps` et `IFieldProps` l'etendent a la place de `ILoaderProps`). `TLoadingValue` / `ILoaderProps` / `LOADER_KIND.SKELETON` restent inchanges pour les conteneurs (Card, ExpansionPanel, DataTable). Un appelant non type qui passe quand meme `skeleton` obtient le controle normal avec l'indicateur par defaut, jamais un placeholder.
- Tokens supprimes (plus lus par personne) : `--origam-switch__skeleton---width`, `---height`, `--origam-switch__skeleton-track---background-color`, `--origam-switch__skeleton-thumb---background-color`, `--origam-btn--loader-skeleton---min-width`, `---min-height`. Le repli `--origam-field__skeleton---min-height` disparait avec la regle `.origam-field__skeleton`.
- Classes supprimees : `origam-btn--loader-skeleton`, `origam-switch__skeleton*`, `origam-field__skeleton`. `origam-btn--loader-*` ne prend plus que `line` / `circular`.
- `OrigamBtn` : le slot `loader` remplace desormais l'indicateur (spinner ou bande) quel que soit le type de `loading` ; il n'etait atteignable qu'en mode skeleton.

**Comportement pendant une action :**
- `OrigamBtn` : le libelle reste dans le DOM (nom accessible inchange, largeur stable), l'indicateur se superpose. Le bouton porte `aria-busy="true"` **et** `aria-disabled="true"` — jamais `disabled`, donc il garde le focus — et un clic (souris, Entree, Espace, `@click` du consommateur compris) est avale tant que l'action dure. Le spinner est `aria-hidden` : il ne s'ajoute pas au nom du bouton.
- `OrigamSwitch` : valeur et label restent ; l'indicateur (pouce ou bande) accompagne la sauvegarde.
- `OrigamField` : `<input>`, label et valeur restent montes ; la bande `line` (defaut) ou le `circular` s'ajoute.

**Corrige (#1076 point 1, cote controles) :** plus de `<div>` dans `<span>`/`<button>` en mode skeleton, `origam-btn--loading` n'est plus emise deux fois, la racine du spinner de `OrigamBtn` est un `<span>`. **Non corrige :** la bande `line` de `OrigamBtn` rend `OrigamProgressLinear`, dont les barres sont des `<div>` (composant partage, hors perimetre).

**Stories :** un Variant fixe `Loading` par composant (`Btn`, `Switch`, `Field`, `TextField`, `Select`, `TextareaField`) ; l'option `{ type: skeleton }` des selecteurs `Loading Kind` est retiree (#1076 point 6).

## [2.24.0] - 2026-10-14

### Changed — refonte d'`OrigamSkeleton` : primitives, pulse par defaut, `OrigamSkeletonGroup` (#1073 lot 1, #1074, #1075, #1076)

Lot 1 de #1073. Les composants consommateurs (`OrigamBtn`, `OrigamCard`, `OrigamField`, `OrigamSwitch`, `OrigamDataTable*`, `OrigamExpansionPanel*`) ne sont PAS touches : ils continuent d'utiliser `OrigamSkeleton` (gabarits `card` / `list-item` conserves) et migrent au lot 2.

**Ruptures (assumees, pre-1.0) :**
- La prop booleenne `pulse` est **supprimee**. Elle declenchait en realite une vague : son nom mentait. Remplacee par `animation: 'pulse' | 'wave' | 'none'` (enum `SKELETON_ANIMATION`, type `TSkeletonAnimation`). `:pulse="false"` devient `animation="none"`. Defaut : `pulse`.
- Le defaut visuel change : une **pulsation d'opacite de 1,6 s** (1 vers 0,55) remplace la vague par `background-position` a 400 ms. `circular` ne **tourne plus** (il ressemblait a un spinner) : il suit la meme animation que les autres formes.
- Le remplissage est derive de la couleur du texte (`color-mix(in srgb, currentColor 10 %, transparent)`, 13 % en dark) au lieu de `--origam-color__surface---overlay`.
- `OrigamSkeleton` n'injecte plus de `<style id="origam-skeleton-…">` par instance dans `<head>` (double style `:style` + `useStyle()` retire) ; `defineExpose` ne porte plus `css`, `id`, `load`, `unload`, `isLoaded`.
- Un bloc de skeleton n'a plus `role="status"` quand il est dans un `OrigamSkeletonGroup` : il est `aria-hidden`, et c'est le groupe qui annonce.
- Tokens : `--origam-skeleton---animation-duration` lit desormais `--origam-motion__duration---loop` (nouveau palier, `1600ms`) au lieu de `---xslow` (400 ms). `---text-height` passe de `1.2em` a `0.7em`.
- `themes/origam.theme.ts` : `'origam-skeleton'` ne pose plus `rounded: 'sm'`.

**Ajouts :**
- Primitive `pill` ; `text` est une barre en pilule de `0.7em` centree dans la ligne. `width` / `height` passent par `IDimensionProps` (`min*` / `max*` honores).
- `OrigamSkeletonGroup` : une seule annonce (`role="status"`, `aria-busy`) par zone et une seule horloge d'animation pour tous les blocs.
- Mecanisme d'etat CSS sur l'hote : la classe utilitaire `.origam--skeleton` (+ `-wave`, `-none`, `-group-pulse`) peint n'importe quel element en placeholder via `::after`, sans noeud ajoute. Ne fonctionne pas sur `<input>`, `<textarea>`, `<select>`, images.
- Tokens : `---highlight-color` (remplace `---wave-color`, lu mais jamais declare), `---animation-iterations`, `---border-radius-pill`, `---text-margin-block`, `---circular-size`, `---pill-height`, `---pill-width`, `--origam-motion__duration---loop`. `---opacity-min/max` sont maintenant lus par le pulse.

**Corrige :**
- #1074 : sous `prefers-reduced-motion: reduce` toutes les animations du skeleton s'arretent (la regle (0,2,0) perdait contre (0,3,0)).
- WCAG 2.2.2 : l'animation est plafonnee a environ 10 s (6 iterations de 1,6 s), CSS seul.
- #1075 : `circular` rend un vrai cercle sous le theme `origam` (`aspect-ratio: 1`, plus de rayon `sm` impose par le theme).
- #1076 (cote composant) : double style, tokens morts, `wave-color` non declare, documentation (decrivait une pulsation que le code ne faisait pas).

### Fixed — le cache Nitro des routes `/api/reference/**` servait une réponse d'ancien format (#1063)

Sans version de format dans la clé, une entrée de cache écrite avant un changement de forme (`name` -> `label`, #1046) était servie telle quelle par le SWR de Nitro : `/components/alert` répondait 500 au rendu serveur (`Cannot read properties of undefined (reading 'replace')`, reproduit puis supprimé en dev). Les 4 handlers de référence préfixent désormais leur clé de `REFERENCE_CACHE_FORMAT_VERSION` (`server/consts/cache.const.ts`), à incrémenter dans le commit de tout changement de forme d'une de leurs réponses. L'invalidation admin (`PATCH /api/admin/reference/:kind/:slug`) ne supprimait rien — elle visait `nitro:handlers` au lieu de `cache:nitro:handlers` et omettait la locale — : elle supprime maintenant toutes les variantes (locale, `limit`) de la fiche, à partir de la même construction de clé que le handler, et journalise une erreur de stockage au lieu de l'avaler. Les TTL redéclarés en ligne dans 6 handlers sont réunis dans `server/consts/cache.const.ts`. Site marketing uniquement : aucun changement du paquet `origam`.

## [2.23.2] - 2026-10-13

### Fixed — `OrigamBreadcrumbItem` rendait `href="[object Object]"`

Le template ecrivait `:href="link.href"`. `useLink` rend `href` sous forme de ref, et `link` est un objet simple : la ref n'etait pas deballee, donc tout maillon de fil d'Ariane portant `to` ou `href` rendait l'attribut `href="[object Object]"` (mesure navigateur, maillon parent de `/components/bracket-match`). Corrige en `link.href.value`, comme `OrigamListItem`. Le contrat documente (« `href` / `to` — surface de lien standard ») n'a pas change : story et doc inchangees.

## [2.23.1] - 2026-10-13

### Security — `pnpm audit` repasse a `exit 0` (#1065, PR #1068)

Mesure sur `develop` @ `5e1c4d805` : **3 critical, 12 high, 3 moderate, 1 low**. Apres : **0 non couvert**.

- Overrides **releves** (jamais doubles) : `shell-quote` ^1.11.0, `devalue@5` ^5.9.3, `sharp` ^0.35.5, `@nuxt/devtools` ^3.4.2 ; ajoutes : `source-map-js` ^1.2.2, `seroval` ^1.6.3, `simple-git@3` ^4.0.2.
- `vue` / `@vue/*` 3.5.39 -> **3.5.43** (devDependencies). Plafonne a 3.5.43 : 3.5.44 casse 11 tests de `createDisplay` (#1069).
- `vite-plugin-commonjs` retire des devDependencies du DS (jamais importe).
- `simple-git` 4 sort de la plage declaree par `@nuxt/devtools` 3.4.2 : un patch pnpm d'une ligne corrige l'import (`patches/@nuxt__devtools@3.4.2.patch`), il echouera bruyamment a la prochaine 3.x.
- **Waiver** approuve par le mainteneur (2026-10-13, revision 2026-11-13) pour 3 advisories **sans correctif publie**, outillage de build/dev uniquement : node-forge GHSA-86w9-cpqp-85rv, braces GHSA-vfj7-8cjw-p6xm, sprintf-js GHSA-hp3w-g68c-fv3c. Voir `docs/security-waivers.md`, remediation #1070.

Le code publie du DS est inchange ; seul le manifeste (`devDependencies`) bouge.

## [2.23.0] - 2026-10-08

### Added — `createOrigam({ code: { highlighter } })` : l'application fournit son highlighter

`OrigamCode` importait `shiki` par un **specificateur nu** que le navigateur ne sait pas resoudre. Mesure sur le build de production d'une application consommatrice, avec 2.21.0 : `Failed to resolve module specifier 'shiki'`, blocs de code non colorises, et un bloc `yaml` rendu **vide**. Declarer `shiki` en dependance de l'application ne suffisait pas.

⛔ **Le `@vite-ignore` n'etait pas une negligence** : sans lui, Rollup suit le graphe jusqu'au chargeur WASM de shiki et emet un chunk virtuel invalide (`default` est un mot reserve, esbuild rejette). Le retirer aurait casse `packages/docs` (VitePress). L'option contourne les deux : si l'application fournit un highlighter, **le DS ne touche jamais a `shiki`** dans ce chemin — plus d'import, plus de specificateur nu, plus de chunk WASM.

`TShikiModule` n'exige que **`createHighlighter`**, pas la surface entiere de `shiki` : un module allege bati sur `shiki/core` + moteur regex JS fonctionne, et c'est ce qui evite la cause racine du contournement. Mesure du consommateur : **+65 Ko gzip contre +417 Ko** avec shiki complet.

⚠️ **Non cassant** : sans l'option, le chemin par defaut est inchange ; `packages/docs` compile **sans aucune modification de sa part** (verifie, `exit 0`). Et le rattrapage vers le texte brut sur une langue non embarquee est **conserve deliberement** — c'est ce qui rend un highlighter partiel utilisable sans que la page casse.

### Changed — ⚠️ RUPTURE : `IVariantProps` scinde en `IActionVariantProps` / `IInputVariantProps`

**14 composants acceptaient des valeurs de `variant` qui ne faisaient rien.** `IVariantProps` etait un mixin **partage** entre composants d'action et de saisie, exposant l'union des deux vocabulaires (10 valeurs) alors que chaque famille n'en implemente que la moitie. Mesure en navigateur reel, avec contrôle positif :

| famille | implemente | **inerte** |
|---|---|---|
| `OrigamBtn`, `OrigamBtnGroup`, `OrigamBtnToggle` | les 7 de `VARIANT` | **`underlined` `filled` `solo`** — byte-identiques a `flat` sur les 7 longhands |
| `OrigamField` + 9 descendants | les 5 de `VARIANT_INPUT` | **`text` `flat` `elevated` `tonal` `ghost`** — identiques entre eux |

`useVariant()` emet bien la classe `--variant-{valeur}` — il n'a aucune liste blanche — mais **aucune regle CSS ne la cible**.

⚠️ **`outlined` et `plain` sont implementes des DEUX cotes**, avec un rendu different selon le composant. Ce chevauchement est **legitime** (deux patterns UI distincts partageant un nom) et ne change pas. Le defaut etait l'asymetrie, pas le recouvrement.

**`IVariantProps` est SUPPRIME** — mesure : zero consommateur hors des 14 composants, de son composable et de son test. `OrigamConfirmWrapper` recoit `IInputVariantProps` : son `variant` n'est qu'un defaut pousse vers les champs qu'il enveloppe.

**Ce que la restriction a revele** : `OrigamConfirmWrapper.story.vue` proposait `VARIANT_OPTIONS` (les 7 valeurs d'action) alors que ce composant pousse des defauts vers des **champs de formulaire** — faux en silence depuis la creation de la story.

**Cout de la rupture, mesure** : un consommateur qui passe `variant="solo"` a un `OrigamBtn` n'obtient **rien** aujourd'hui. La restriction transforme un silence en erreur de compilation, ce qui l'informe. La seule application cliente connue a audite ses deux etats : **zero occurrence**, et `git grep IVariantProps` y rend **0**.

Epingle par `packages/tests/TU/playground/variant-literal-union.spec.ts`, verifie **ROUGE sur le commit parent** (10/10) et **VERT apres** (7 et 5) — sur le descripteur resolu, pas sur le texte source.

### Fixed — un test unitaire reconstruisait deux fois le programme TypeScript entier

`extractLiteralUnions()` appelle `createChecker()`, qui rebatit tout le programme de `packages/ds/tsconfig.json` depuis zero a chaque appel. Le test l'appelait **une fois par `it()`**, payant ce cout deux fois. Un seul appel partage dans un `beforeAll` suffit aux deux cas.

⚠️ **Ce n'etait pas un defaut produit ni une particularite de Node 22**, et la mesure le montre : **3,73 s** isole, **54,6 s** sur le job CI Node 22 (un timeout), **36,0 s** sur le job Node 24 du **meme run** (vert, mais presque sans marge). Le facteur de 8 a 14 vient de la contention des workers Vitest sur un runner partage — Node 22 n'a pas cause l'echec, il l'a expose le premier.

⚠️ **Ne figure pas dans le paquet publie** : le lot de fondation du playground (`packages/playground`, prive) n'affecte pas le tarball.

## [2.22.0] - 2026-10-07

### Added — `attach` sur `OrigamCommandPalette`, `OrigamSnackbarGroup` et `OrigamDrawer`

Ces trois composants codaient en dur `<teleport to="body">` et n'offraient **aucun moyen de
rediriger** la cible, alors que toute la famille Overlay — Tooltip, Snackbar, Dialog, Menu, via
`IOverlayProps` — portait déjà `attach`. C'était une surface à moitié implémentée, et la directive
d'`adr-007-directional-props.md` est explicite : *si un format existe, il existe partout ; on ne
fait pas moitié*.

La prop est désormais extraite dans `interfaces/Commons/attach.interface.ts` (`IAttachProps`) au
lieu d'être redéclarée sur chaque interface, et consommée par le point unique existant,
`useTeleport`.

**Vérifié sur le parent DOM réel** du nœud téléporté, pas sur l'acceptation de la prop : les 9
tests `attach` sont **9/9 rouges sur le commit parent**, verts sur la branche.

### Added — `--origam-color__text---tertiary`

Troisième niveau de texte sémantique, déclaré dans `light.css` (`neutral-500`) et `dark.css`
(`neutral-400`), leurs jumeaux SCSS, et l'union `TTokenName`.

Il était **lu par 27 fichiers** de `packages/marketing` et déclaré **nulle part** : un canal de
thème mort depuis toujours, qui rendait correctement par son seul repli. Les pages de référence,
`HomeThemes`, `WhyOrigamThemeDemo`, les pages d'administration et `apple.theme.ts` le consommaient
tous dans le vide.

⚠️ **Aplatissement assumé** : en mode sombre, `tertiary` et `secondary` résolvent la même valeur
(`neutral-400`). Il n'existe aucun échelon entre `neutral-400` et `neutral-500`, et `neutral-500`
sur la surface sombre mesure **4,18:1** — sous le seuil AA de 4,5:1. Un niveau de hiérarchie perdu
a été préféré à une violation de contraste.

### Fixed — `useTeleport` ne réévaluait jamais sa cible après l'hydratation

Le `computed` qui résout la cible de téléportation n'avait **aucune dépendance réactive** sur
`document.querySelector`. Sous SSR — et sous Histoire, où chaque story est enveloppée dans un
`<Suspense>` — la première évaluation pouvait tomber **avant** que l'arbre voisin soit commité dans
le DOM, et rien ne la redéclenchait ensuite.

Le symptôme n'était pas théorique : quatre tests e2e du site marketing échouaient sur
« *sans erreur JS console* » et « *pas d'erreur d'hydratation* ».

Le correctif réutilise `useHydration()`, qui porte déjà les deux gardes nécessaires — `IN_BROWSER`
et `ssr` — au lieu d'un compteur de montage local qui les ignorait. Le défaut touchait **toute la
famille Overlay**, pas seulement les trois composants de ce lot ; c'est `OrigamDrawer` qui l'a
révélé.

### Fixed — le thème `origam` sombre posait un `text---tertiary` qui échoue en AA

`origamDarkTheme` fixait `tertiary` à `#737373`, soit **4,18:1** sur la surface sombre. Le défaut
était invisible parce que le canal n'était alimenté par aucune feuille — mais ce bloc runtime
**gagne la cascade** sur la feuille, donc déclarer le token sans corriger ce thème n'aurait rien
réglé en mode sombre. Attrapé par `theme-sheet-parity.spec.ts`, rouge avant / vert après.

## [2.21.0] - 2026-10-01

### Changed — ⚠️ `OrigamBlockquote` : le `variant` est un preset de props, plus un bloc SCSS

Deuxième composant converti après le pilote `OrigamKbd`, et premier de la **famille A** au sens de
la décision D5. Les cinq valeurs — `default`, `elegant`, `quoted`, `minimal`, `pull` — ne sont plus
cinq règles CSS : ce sont cinq `Partial<IBlockquoteProps>` dans
`consts/Blockquote/blockquote.const.ts`, résolus au rang **preset** du resolveur de props.

La garde `no-variant-css` passe de **32 à 27** entrées, sans aucune `Blockquote` restante.

**Ce que ça change pour un consommateur** : une prop écrite au site d'appel **bat désormais le
variant**. Avant, `<origam-blockquote variant="elegant" font-size="sm">` rendait 18px — la taille
du variant — et la prop était **inerte**. Elle peint maintenant.

⚠️ **La classe `--variant-{valeur}` est conservée** et reste émise : c'est un crochet d'override
pour le consommateur. Mais le DS ne livre plus **aucune** règle qui la cible (décision D3), donc une
feuille applicative qui comptait sur la cascade du DS pour la styler ne trouve plus rien à battre.

⚠️ **Deux effets quittent le variant pour une prop comportementale**, parce qu'ils n'étaient pas du
style : le marqueur de citation de `quoted` (il *monte un élément*) et l'alignement par défaut de
`pull`. L'exemption est désormais documentée **sur la prop**, au lieu d'être implicite dans une
règle CSS.

### Removed — ⚠️ 8 tokens typographiques de variant

`--origam-blockquote__{elegant,minimal,pull}---{font-family,font-size,font-weight,line-height}`
sont retirés des 4 feuilles et de `TTokenName`. Ils n'avaient **plus aucun lecteur** une fois les
règles supprimées, et **aucun thème ne les lisait** : chaque échelon visé par le preset est
byte-pour-byte l'alias que la feuille portait déjà. Le canal de personnalisation n'est pas perdu,
il a changé de nature — il passe par `theme.variants['origam-blockquote']`, ce que D4 prévoit.

⛔ **Le canal de thème des filets d'accent est préservé, et c'était la contrainte dure du lot.**
Vérifié en navigateur sur les 8 identités × 2 modes : le thème `editorial`, qui pose
`--origam-blockquote__accent---width: 3px`, rend **3px avant comme après**, les sept autres
identités rendant 4px — **zéro écart** sur les variants nus. Le preset porte la chaîne
`var(--origam-blockquote__accent---width, 4px)` et non une largeur en dur, précisément pour ça.

### Fixed — une non-régression qui affirmait le contraire de ce qu'elle garantissait

`utility-cascade-padding-margin-950.spec.ts` échangeait la **classe** de variant et attendait que
le style suive — l'inverse de la décision D3, qui veut que cette classe ne porte aucun style du DS.
Réécrit sur le canal **inline**, avec le contrôle d'actuation qu'il n'avait jamais eu : la garantie
de #950 tient désormais par un mécanisme plus fort que la spécificité.

## [2.20.0] - 2026-10-01

### Added — la grille de props LOGIQUES PAR CÔTÉ, les 20 qui manquaient

Trois grilles de props directionnelles coexistent dans ce DS. Deux étaient complètes — la
**physique par côté** (`borderLeft`, `paddingLeft`, `marginLeft`, `roundedTopLeft`) et la
**logique par axe** (`borderInline`, `borderBlock`, `paddingInline`, `paddingBlock`,
`marginInline`, `marginBlock`). La troisième, **logique par côté**, était vide : **0 occurrence
sur 20**, mesurée.

C'était le dernier endroit où le dépôt faisait « moitié », ce que la directive conservée dans
`adr-007-directional-props.md` interdit : *« si un format existe, il existe partout »*.

| interface | props ajoutées | n |
|---|---|---|
| `IBorderProps` | `borderInlineStart/End`, `borderBlockStart/End` + leurs 4 `*Color` | 8 |
| `IPaddingProps` | `paddingInlineStart/End`, `paddingBlockStart/End` | 4 |
| `IMarginProps` | `marginInlineStart/End`, `marginBlockStart/End` | 4 |
| `IRoundedProps` | `roundedStartStart/StartEnd/EndStart/EndEnd` | 4 |

Câblage par **extension de table** : les cinq maps existantes (`BORDER_POSITION_MAP`,
`BORDER_LOGICAL_AXIS_MAP`, `PADDING_POSITION_MAP`, `MARGIN_POSITION_MAP`, `ROUNDED_CORNER_MAP`)
sont uniformément façonnées et leur corps de boucle fonctionne verbatim avec un côté logique.
Aucune grammaire nouvelle. Le vocabulaire partagé (`TLogicalSide`, `TLogicalCorner`) dérive des
enums existants `START_END` et `BORDER_LOGICAL_AXIS` — aucun enum créé.

**Précédence** : une arête physique et son équivalent logique sont deux orthographes de la même
arête, donc à spécificité identique. Les composables accumulent des déclarations rendues en style
**inline**, donc l'ordre de `push` *est* la précédence — le physique passe en dernier et gagne,
reproduisant le seul précédent déjà écrit dans le dépôt (`spacing.const.ts:85-88`).

### Changed — ⚠️ `OrigamBracket` n'expose plus les props logiques qu'il n'honore pas

Rupture assumée, et elle ne retire rien qui peignait quoi que ce soit.

`OrigamBracket` ne peint pas sa propre racine : il route sa surface vers la carte de match par une
cascade de custom properties **entièrement physique, sans gestion RTL**. Le fait bloquant :
**aucune chaîne `var()` ne peut exprimer « le physique bat le logique »**, parce que la
substitution `var()` est aveugle au mode d'écriture alors que le mapping de la propriété ne l'est
pas. Les quatre combinaisons ont été dépliées ; chacune casse soit une prop physique existante,
soit le RTL.

Les interfaces à **zéro appel réel** sont donc restreintes par `Omit<>` — plutôt que de déclarer
une prop que la couche laisse tomber en silence, ce que le dépôt interdit nommément.

⛔ **Restreindre par famille de composant aurait retiré des props qui fonctionnent** :
`OrigamBracketCompetitor` appelle réellement `useStateEffect`, et `OrigamBracketMatch` /
`OrigamBracketCompetitor` appellent `useRounded` côté rayon. Seules les interfaces sans aucun
appel sont touchées ; les autres gardent la surface complète.

**L'axe bloc est câblé, pas retiré.** `block-start` / `block-end` valent invariablement `top` /
`bottom` en `horizontal-tb`, Bracket ne déclare jamais `writing-mode`, et sa feuille faisait déjà
cette hypothèse pour `borderBlock` : les 4 props d'axe bloc sont donc **honorées**, pas omises.

La complétude de Bracket — convertir sa cascade en longhands logiques avec une vraie gestion RTL
— est suivie séparément. Un commentaire dans l'interface indique que *retirer l'`Omit<>` suffira*.

### Documentation — le pattern `variant` = preset de props est figé

L'ADR-005 exigeait, après validation du pilote `OrigamKbd`, de *« freeze the pattern in
`CLAUDE.md` »*. Cette seconde moitié n'avait jamais été faite. Elle l'est, dérivée du pilote
réellement mergé et non de l'intention de l'ADR, avec la convention d'emplacement tranchée : une
table de preset vit dans le **fichier de consts existant** du composant.

⚠️ **Quatre clauses de D7 étaient fausses** et sont corrigées, l'ancien état conservé en toutes
lettres. La principale : l'ADR pose un harnais de régression visuelle en « hard prerequisite »
pour `OrigamBtn` et affirme qu'il n'existe pas. **Il existe depuis le commit `876d675d9` du
2026-08-12** et couvre les 7 valeurs de `variant` de Btn avec leurs baselines committées — soit
quatre mois avant la rédaction de la clause qui le déclare absent.

Les chiffres dérivés sont remesurés : **262** specs e2e (et non 175), **14** specs assertant sur
une classe `--variant-*` (et non 8), **7** baselines PNG committées (et non zéro).

## [2.19.0] - 2026-09-30

### Changed — ADR-005 lot 2 : `OrigamKbd` converti, ⚠️ deux ruptures

Le lot 1 avait posé le mécanisme et laissé le registre **vide**. Premier
composant converti : le variant de Kbd n'est plus un bloc SCSS, c'est
`KBD_VARIANT_PRESETS`. La garde `no-variant-css` passe de **36 à 32**.

Kbd n'était pas convertible mécaniquement, et la cause tient en une phrase :
**une propriété custom hérite.** `&--combination` posait
`--origam-kbd---border-width: 0` pour désépaissir l'enveloppe, la valeur
descendait dans chaque `__key` — dont le mixin `key-surface` lit précisément
`var(--origam-kbd---border-width, …)` — et les touches perdaient leur bordure.
C'est **pour la rattraper** que chaque règle de variant devait se redéclarer une
seconde fois en `&--variant-x &__key`, et c'est ce doublon qui rendait le variant
inconvertible : une prop de racine ne peut pas peindre un descendant. La
neutralisation passe donc par `border-width: 0`, propriété physique, qui n'hérite
pas ; et le composant lie ses déclarations de surface à l'élément qui **est** une
touche — la racine en forme simple, chaque `__key` en combinaison, les deux ne
coexistant jamais.

Bénéfice non prévu, relevé par une garde : la règle `&--variant-outlined`, **toujours
active** puisque `outlined` est le défaut de `withDefaults`, **confisquait**
`--origam-kbd---border-width` à tout thème de marque.
`theme-channel-confiscation` passe de **37 à 36**.

⚠️ **Rupture 1** — sur une combinaison, les props de surface (`bgColor`, `color`,
`border`, `elevation`) peignent désormais **les touches** et non l'enveloppe.
`<origam-kbd :combination="['Ctrl','S']" bg-color="primary">` rendait un cadre
coloré autour de touches non colorées ; il colore les touches.

⚠️ **Rupture 2** — `--origam-kbd--outlined---border-width`,
`--origam-kbd__filled---border-width` et `--origam-kbd__tonal---border-width`
sont **supprimés**. Ils ne portaient aucune valeur propre : les deux premiers
valaient `{border.width.thin}`, déjà le défaut de `--origam-kbd---border-width`,
et le troisième `{border.width.0}`. Pour régler la largeur d'un variant, passer
par `--origam-kbd---border-width` ou par le prop `border`.

`OrigamKbd` gagne `elevation` (`IElevationProps`) — c'est le canal sur lequel
voyage l'ombre d'embossage de chaque variant.

Non-régression **mesurée** et non affirmée : un harnais neuf
(`pnpm -F @origam/tests audit:kbd-preset`) monte le composant sous les **8
identités × 2 modes** et relève 11 longhands sur chaque surface peinte, `__key`
compris — Histoire étant épinglé `data-theme="light"` et n'enregistrant aucune
marque, l'axe des identités y est immesurable. Sur le variant **nu**, zéro écart
sur `background-color`, `border-*`, `color`, `border-radius`, `padding`,
`font-size` et `min-width`. Seul `box-shadow` bouge, en deux familles **prouvées
non-peignantes au pixel** : la sérialisation du blanc
(`rgba(255,255,255,a)` → `color(srgb 1 1 1 / a)`, même couleur) et, sur `tonal`,
le mot-clé `none` → `rgba(0,0,0,0) 0px 0px 0px 0px` — étendue et alpha nuls,
`elevation` ne pouvant pas émettre le mot-clé.

⚠️ La limite du canal `border` découverte en chemin — un
`border="var(--…---border-width, 1px)"` matchait le groupe `color` de
`BORDER_REGEX` et émettait un `border-color` — **a été corrigée depuis, en
2.18.21** (section juste en dessous). Ce qui reste : `IBorderProps` n'expose
toujours pas de `borderWidth` autonome, et une largeur `var()` **contenant une
espace** ne voyage que par une prop par côté ou d'axe, la prop globale `border`
la coupant à son `split(' ')`. Ajouter `borderWidth` avait par ailleurs été
rejeté sur la mesure, indépendamment de la regex : 24 composants déclarent
`IBorderProps` sans consommer ses props autonomes, et `unconsumed-props` passait
de 0 à 24. La suppression des trois tokens de largeur ne repose de toute façon
pas sur cette limite, mais sur le fait qu'ils ne portaient **aucune valeur
propre**.
## [2.18.21] - 2026-09-30

### Fixed — `useBorder` supprimait silencieusement une largeur en `var()`

`BORDER_REGEX` n'acceptait en largeur que des chiffres suivis d'une unite,
tandis que son groupe **couleur** accepte `var(--…)`. Une chaine comme
`borderLeft="var(--x) solid var(--y)"` etait donc happee **entierement par le
groupe couleur** : `parseBorderPositionValue` renvoyait une largeur vide,
`formatBorderPositionStylesVar` sautait la declaration, et le navigateur
jetait le `border-left-color` invalide. Resultat rendu : un bord `medium`
(~3px) en `currentColor` au lieu de la largeur et de la couleur demandees.

⛔ **Aucun diagnostic.** Le type-check passait, rien n'etait leve, rien
n'etait logue. Le chemin booleen (`borderLeft: true`) emettait pourtant un
`var()` correctement — seul l'analyseur de chaine refusait.

Le groupe `width` accepte desormais une alternative `var()`, **conditionnee
par un lookahead sur un mot-clé de style**. Ce garde n'est pas decoratif : les
trois groupes de la regex peuvent matcher vide, donc une alternative `var()`
nue aurait happe `var(--ma-couleur)` — une couleur SEULE, cas courant qui
fonctionnait — et aurait inverse la panne. Le lookahead tire sa liste de
`BORDER_STYLE`, pour qu'elle ne puisse plus deriver de celle du groupe `style`.

⚠️ **Limite connue, pinnee par trois tests et non corrigee ici.** Une largeur
`var()` **contenant une espace** (`var(--x, 4px)`) ne passe que par les props
PAR COTE. La prop globale `border` fait un `split(' ')` et coupe la valeur en
fragments invalides. Avant ce lot la meme valeur tombait entiere dans `color`
et y etait scindee en quatre — aucun bord dans les deux cas, donc pas de
regression, mais pas repare. **Un preset portant une largeur tokenisee doit
viser une prop par cote ou d'axe, jamais `border`.**

### Added — `fontStyle` en passthrough sur `ITypographyProps`

`font-style` n'avait ni prop, ni groupe de tokens, ni classe utilitaire
(`0` occurrence dans `interfaces/Commons/` et `composables/Commons/`, `0` pour
`font__style` dans `primitive.css`). `useTypography` enveloppant toute valeur
en token, `italic` / `normal` — des mots-clés CSS, pas des echelons — devaient
passer **litteralement**. Aucun canal nouveau : `--origam-blockquote---font-style`
etait deja declare et deja lu.

### Internal — ce que la campagne zero-changement ne prouve pas

`BORDER_REGEX` sert la prop `border` sur ~100 composants sans baseline VRT, et
la verification exigee etait donc : aucune valeur du depot ne change de
decoupage. Verdict — **81 valeurs `border*` distinctes, 81 decoupages
identiques, delta zero**.

⛔ Mais la regex **naive** que ce garde-fou existe pour eviter ne diverge, elle
non plus, **sur aucune des 81 valeurs reelles** : aucun fichier du depot ne
passe une couleur `var()` seule a une prop de bordure. **Le corpus reel
n'aurait pas attrape la regression inverse** — seul le controle negatif
synthetique `var(--c)` l'attrape. Une campagne sur valeurs reelles prouve
moins qu'elle n'en a l'air ; les controles negatifs sont ce qui la rend
concluante. Consigne dans `border.const.ts`.

Hors paquet publie, dans le meme intervalle : `pnpm audit` est repasse de
**7 high / 7 moderate / 3 low** a **0**, par relevement de trois `overrides`
(`brace-expansion@2`, `brace-expansion@5`, `undici@8`). Aucun fichier de
`packages/ds` touche, donc le tarball est inchange par cette partie.

## [2.18.20] - 2026-09-30

### Added — surfaces de props `opacity` et `backdrop`, et les deux trous de `IStateEffectConfig`

**Aucun composant converti.** Ce lot pose les surfaces de props sans lesquelles
les variants `plain` et `ghost` d'`OrigamBtn` ne peuvent pas devenir des presets
ADR-005 — c'est du déblocage, la conversion vient après.

- `IOpacityProps` + `useOpacity`, `IBackdropProps` + `useBackdrop` — quatre
  absences vérifiées à **0 occurrence** avant ce lot.
- `IStateEffectConfig` gagne **`opacity` ET `borderColor`**. L'audit D6 de
  l'ADR-005 ne citait que le premier : `outlined --active` pose un
  `border-color`, que le raccourci `border` ne peut pas porter. Trouvé à la
  mesure, consigné en commentaire sur la prop elle-même.
- Nouvelle échelle primitive de flou — `--origam-blur---{xs,sm,md,lg,xl}` =
  `4 / 6 / 8 / 16 / 24px`. Les échelons viennent d'un **comptage des littéraux
  `blur(Npx)`** sur `packages/ds/src` + `packages/marketing/src`
  (`8px ×25, 16px ×21, 6px ×17, 20px ×14, 24px ×7, 12px ×7, 28px ×5`), d'où
  `sm = 6px` plutôt qu'un doublement régulier.
- 30 classes utilitaires, dans la feuille CSS **et** son jumeau SCSS.

### Internal — réutilisé plutôt que créé

Deux des quatre manques annoncés par l'ADR n'en étaient qu'à moitié :

- **L'échelle primitive d'opacité existait déjà** — `--origam-opacity---{0,12,
  26,32,50,60,70,87,100}`, déclarée dans `primitive.css` et **déjà lue** par la
  règle `--variant-plain` de Btn. D6 proposait « `IOpacityProps` + un groupe de
  tokens » : seule la première moitié manquait. Aucune seconde échelle n'a été
  déclarée.
- **Le canal `--origam-{cmp}---backdrop-filter` était déjà en place sur 12
  composants** (Alert, Card, Chip, Field, Menu, Sheet, Snackbar, Tooltip,
  Toolbar, Overlay, CommandPalette, Btn). Ce qui manquait vraiment, c'était
  l'échelle de flou ci-dessus.

`borderColor` et `opacity` sur `IStateEffectConfig` empruntent leurs types à
`IBorderProps['borderColor']` et `IOpacityProps` — comme `border` le faisait
déjà. `useStateEffect` transmettait **déjà** `borderColor` à `useBorder`, mais
en le lisant sur `props` et documenté « non state-swappable » : le getter passe
désormais par `pickEffective`, sans nouveau chemin de code.

## [2.18.19] - 2026-09-30

### Changed — ⚠️ RUPTURE : `useLayout` renommé `useLayoutMain`

Le DS exportait `useLayout`, **le même nom que l'auto-import natif de Nuxt**
(`#app/composables/layout`). Chez tout consommateur Nuxt, c'est le nôtre qui
gagnait et celui du framework qui était ignoré — relevé dans le journal d'un
serveur de dev, pas par un test :

```
WARN [NUXT_B6002] useLayout is already auto-imported by Nuxt as a built-in
WARN Duplicated imports "useLayout", the one from "#app/composables/layout"
     has been ignored
```

⛔ Ce n'était pas cosmétique : notre version **lève une exception** sans provider
Origam (`throw new Error('[Origam] Could not find injected layout')`). Tout code
Nuxt appelant `useLayout` hors d'un `OrigamLayout` plantait au lieu de recevoir
le composable du framework.

Le nouveau nom dit ce qu'il fait — il expose la zone **main** (`mainRect`,
`mainStyles`, `mainId`) — et s'aligne sur `useLayoutItem` et `useCreateLayout`,
avec lesquels il partage le contrat `ORIGAM_LAYOUT_KEY`. Rupture d'API publique
assumée, livrée en mineure conformément à la politique du dépôt.

### Added — ADR-005 lot 1 : le variant devient un preset de props

Le mécanisme que l'ADR décrivait depuis des mois **n'avait jamais été
construit** : ni `variant-preset.type.ts`, ni table de presets, ni code
d'application. Seule la garde `no-variant-css` existait, et elle ne faisait que
**geler** 36 violations sans jamais en retirer une.

Ce lot pose le mécanisme, pas les conversions : le type, le registre, le **rang
dans le resolver** (site d'appel > thème > preset > `withDefaults`, l'ordre
arbitré en round 2 de l'ADR), la clé `IOrigamTheme.variants` et sa fusion à
l'installation. 19 specs, dont deux qui épinglent des **no-op silencieux** que le
lot risquait : l'early-out qui ne patchait rien sans thème enregistré — le cas
par défaut depuis #360 — et l'union des clés limitée au variant actif, qui gelait
un basculement à l'exécution.

La preuve de non-régression est une VRT : les 7 variants d'`OrigamBtn` restent
**pixel-identiques** à leurs références.

Mesure conservée dans l'en-tête de la garde : chaque `!important` d'un bloc
variant n'existait que pour battre la déclaration **inline**, jamais l'utilitaire
tokenisé que la règle scopée battait déjà sur la spécificité. Une fois le variant
résolu au rang des props, la bataille de cascade **n'a plus lieu**.

### Fixed — le menu de navigation était disproportionné sur les 8 identités

Signalé par le propriétaire. Mesuré sur la section « Features » (10 items), en
mesurant la **pastille** et non le texte :

| | avant | après |
|---|---|---|
| rangée | 48px | **36px** |
| côtés gauche/droite | 12-15px | **8-11px** |
| haut/bas | 5-7px | **8-11px** |
| écart entre pastilles | **0px** sur 7 identités sur 8 | **2px** |
| largeur du menu | **180px fixes** pour 114px de contenu | **128-140px** |
| hauteur du menu | ~590px | **394px** |

Quatre causes distinctes :

- `--origam-list---padding-block-*` valait **0 sur sept identités** — la matrice
  runtime l'émet à zéro pour chaque marque, et `origam` n'y échappait que par le
  reset généré qu'elle traîne encore (#609) ;
- l'indent `-8px` du mode nav ne s'applique qu'au côté *start*, d'où une
  asymétrie gauche/droite sur cinq identités ;
- aucun écart entre items, et la liste étant un conteneur **bloc**, `gap` n'était
  pas disponible sans la passer en flex — ce qui toucherait ~200 consommateurs ;
- `layouts/default.vue` posait `min-width: 180px` **et** `width: 180px`, une
  largeur figée pour 114px de contenu utile.

⚠️ La rangée à 36px passe **sous la cible tactile 44×44** de WCAG 2.5.5.
Compromis assumé par le propriétaire pour un menu d'en-tête pointé à la souris,
et confiné à `&--nav` : une liste de contenu garde ses 48px. Les trois valeurs
sont des **tokens déclarés**, pas des littéraux.

### Fixed — le catalogue marketing vendait un pipeline supprimé (#960)

Le tableau de tokens de **chaque** page composant affichait une légende
promettant `--origam-<composant>---<propriété>` au-dessus d'un bouton **Copier**
qui livrait `alert.background-color` pour `{color.surface.disabled}`.

523 des 603 lignes re-dérivées ; **80 abandonnées sans qu'aucune soit inventée**
— repointer vers un token voisin aurait remplacé un nom qui ne résout rien par un
nom qui résout *la mauvaise chose*. Vérifié par un second analyseur de feuilles
écrit indépendamment : 3204 déclarations des deux côtés, 0 divergence.
`pipelineNote` supprimé partout, baseline 230 → 0.

### Fixed — trois attributs ARIA morts sur tout `OrigamSelect` (#938)

`OrigamTextField` appelait `filterInputAttrs(attrs)` **une seule fois dans le
corps de `setup()`**, ce qui **copie** les clés hors du proxy `$attrs` et fige la
distribution au montage. `aria-expanded` restait donc à `"false"` listbox ouvert,
et `aria-controls` / `aria-activedescendant` n'étaient **jamais posés** : un
lecteur d'écran annonçait le select comme toujours replié, et la navigation
clavier était muette de bout en bout.

C'est la règle « un prop lu *eagerly* dans `setup()` ne voit jamais le thème »
appliquée aux `$attrs`. Le spec qui gardait ce contrat expirait à **45,7 s** sans
jamais atteindre son assertion ; il passe en **796 ms** et tient 25/25 en
`--repeat-each=5`.

⛔ Ce spec **ne tournait pas en CI** : il figurait parmi les 174 enregistrées
comme non exécutées. La garantie n'existait donc pas. Il entre dans `GREEN_SPECS`
(81 → 82 specs réellement exécutées).

### Fixed — #597, #596 : 58 canaux de thème morts résorbés

Btn, DataTable, Grid, List (#597) puis Tabs, Toolbar, Pagination (#596).
**Aucune** variante ni état de `Tabs` n'était déclaré — 17 canaux, donc toute
édition de thème sur eux était un **no-op silencieux**.

13 alias de nommage DataTable **renommés au lieu d'être dupliqués** : net nul au
lieu de +13 tokens, confirmé par l'ensemble émetteur passant de 3142 à 3129.

## [2.18.18] - 2026-09-30

### Fixed — #596 : Tabs, Toolbar et Pagination (26 canaux morts)

299 → 273 canaux de thème morts. Le constat qui justifie le tag à lui seul :
**aucune** des variantes ni des états de `Tabs` n'était déclarée (17 canaux), donc
toute édition de thème sur eux était un no-op silencieux.

Zéro changement de rendu, **mesuré par canal** : Playwright/Chromium contre le
Histoire statique, light et dark, A (livré) vs B (token neutralisé à `initial`,
donc le repli reconstitue le rendu d'avant) vs C (sonde) — 52 lignes, A==B
partout, C!=A partout.

### Fixed — six versions publiées sans entrée de changelog

`v2.18.12` à `v2.18.17` étaient **taguées et publiées sur npm** mais absentes de
ce document — et donc de la page publique `/changelog`, qui annonçait 2.18.11
quand npm servait 2.18.16.

⚠️ Le job « Changelog drift check » ne pouvait pas le voir : il vérifie que la
constante marketing colle au document, **jamais que le document couvre les
tags**. Angle mot documenté dans l'en-tête de `generate-changelog.mjs`.


## [2.18.17] - 2026-09-29

Dix-huit commits, dont la réparation qui débloquait `Type-check (vue-tsc)` sur
`develop` et bloquait donc toute PR. Deux des quatre PR du lot ne sont **pas**
dans le tag, faute de toucher le paquet publié : #986 (barrière e2e du catalogue)
et #989 (commentaire seul).

### Fixed — #597 : 32 canaux de thème morts résorbés sur Btn, DataTable et Grid, zéro changement de rendu

Le périmètre annoncé par le ticket — « 55 tokens morts » — n'a pas résisté à la
mesure : il en restait **48**. List avait déjà été traitée en PR #586 (il n'en
reste que les 3 laissées délibérément) et Btn en portait 17, pas 16.

Et ces 48 n'avaient pas une cause mais **trois**, établies avant d'écrire une
ligne — ce qui interdisait le traitement uniforme que la campagne #550 suggère :

| famille | entrées | cause réelle |
|---|---|---|
| DataTable | 16 | moitié manquante de la migration #503 : le 1er échelon nomme la grammaire par sous-composant, que seules 3 familles déclaraient |
| Grid | 12 | les vars sont écrites **en style inline par instance**, repli mot-clé CSS constant — personne ne les déclarait, simplement |
| Btn | 17 | aucun jumeau ; 7 replis littéraux, les 10 autres relatifs à l'élément (`currentColor`, `calc()` de densité) donc indéclarables sans changer le rendu |

**31 noms déclarés** à la valeur exacte du repli déjà rendu, dans les 4 feuilles
et dans `TTokenName` ; **16 entrées laissées en baseline**, chacune avec sa raison
écrite **à son site de lecture**. Deux lectures sont renommées au passage parce
que leur nom ne désignait aucun composant réel
(`--origam-data-table-sortable---cursor` → `-header-cell--sortable---cursor`), et
un échelon intermédiaire inatteignable est retiré du SCSS plutôt que déclaré.

Compteur de la garde, **recompté sur la baseline elle-même** et non repris d'un
message : `token-var-channels` dead **299 → 267**, dormant **460 → 460**, le diff
de la baseline ne contenant que des suppressions.

⚠️ Le corps de `e83a1fbf1` annonce « dead 438 → 406 ». C'est une mesure
**pré-rebase**, prise sur une branche qui portait Bracket + Card mais pas encore
Chart ; elle ne décrit aucun état de l'historique final. Les chiffres retenus
ci-dessus sont ceux des fichiers de baseline aux tags concernés.

Preuve de non-régression, en trois instruments plutôt qu'un :
**1 927 584 lectures** de longhands calculés (20 stories, tous leurs Variants,
2 modes, `::before` / `::after` inclus) rejouées avant/après — hors les couples
`(élément, propriété)` d'animations en vol, **1 926 702 lectures comparées,
`diff` exit 0, zéro ligne**. Le contrôle négatif est ce qui donne sa valeur au
résultat : deux passes sur le **même** bundle produisent 148 lignes de diff sur
exactement le même ensemble de couples — ce bruit est l'instant
d'échantillonnage, pas un changement de style. S'y ajoutent une sonde
d'équivalence de 83 expressions `var()` × 2 modes (une seule différence, `0` →
`0px`, valeur calculée identique) et 28 captures dont 27 byte-identiques.

### Changed — #597 : les 13 alias DataTable sont renommés, pas dupliqués

Correction portée sur la première passe du lot lui-même. Elle déclarait 13
tokens DataTable pour éteindre la garde **en laissant en place leur jumeau
historique** lu en repli : 13 doublons introduits par la PR, et un second
échelon que la chaîne ne consultait plus jamais.

Deux mesures établissent qu'il s'agit de purs alias : chaque nom historique a
**exactement 1 site de lecture** — la position de repli de sa chaîne, aucun autre
consommateur — et les deux échelons portent la **même valeur** en clair comme en
sombre (26 comparaisons, 0 divergence). Les chaînes sont donc effondrées
(`var(NEUF, var(HISTORIQUE, T))` → `var(NEUF, T)`) et les déclarations
historiques retirées des 4 feuilles : **net nul**, 13 ajoutés et 13 retirés, au
lieu de +13. Ensemble émetteur 3142 → 3129, soit exactement −13.

Le principe du lot, jusque-là nulle part écrit, est consigné : on déclare
l'échelon 1 quand l'échelon 2 est un token **statique** de feuille ; on refuse et
on documente quand l'échelon 2 est écrit **par instance** (Grid en style inline,
List par le parent) ou relatif à `currentColor` (Btn ghost), parce qu'une
déclaration `:root` y figerait le rendu.

### Fixed — `develop` était rouge : un import cassé par la scission des interfaces

`Type-check (vue-tsc)` échouait sur `develop`, donc bloquait toute PR :
`theme.interface.ts(3,15) TS2305`, `IThemeVars` introuvable. Le commit
`4fc7fcd92` avait déplacé le symbole vers
`interfaces/Commons/semantic-tree.interface.ts` sans mettre à jour ce seul import
resté en arrière — `apply-theme.util.ts` pointait déjà au bon endroit.
`type-check` passe de `exit 2` à **exit 0**.

Même cause pour la garde `comment-format`, qui rougissait à **30/31** : les blocs
de commentaire ont suivi les symboles, et trois chemins neufs se sont retrouvés
sans allocation. La baseline est re-dérivée, conservation vérifiée à l'unité sur
les trois paires concernées, et les quatre autres lignes ne font que **baisser**
(−14, exactement le delta du total) : la baseline sort plus **stricte**, jamais
plus laxiste.

### Fixed — #953 : le catalogue de composants entre dans la barrière CI, et l'assertion qui l'en empêchait était fausse

`components.spec.ts` existait depuis longtemps sans être exécuté par **aucun
job**. `/components` — la vitrine du DS — pouvait donc rendre une page **vide**
sans une seule ligne rouge : `useReferenceCatalog` déclare `default: () => []`,
et « 0 famille sur 0 catégorie » passe pour un succès.

⛔ Le dernier défaut qui bloquait la promotion était **dans le test**, pas dans le
produit. L'assertion de la section « Design tokens » comptait des `tbody tr` — or
cette section n'a **jamais** contenu de `<table>` : c'est un `<dl class="prop-list">`
dont chaque ligne est un `<div class="prop-list__item">`. Elle rendait donc
toujours 0, quelle que soit la donnée, et masquait une fonctionnalité qui
marchait. Les assertions voisines du même fichier utilisaient déjà le bon
sélecteur ; seule celle-ci divergeait.

Mesure sur un seed frais (2733 entrées) : `btn` rend 8 lignes de tokens, et
**127 des 218** composants en ont au moins une. Barrière complète
`MARKETING_GREEN_ONLY` : **109 passed** contre 80 avant promotion.

⚠️ #960 n'est pas fermé par là : il porte sur le **contenu** du seed (notation
DTCG à accolades, chemins pointés de l'ancien format), pas sur la forme du DOM.

### Changed — #544 : la conclusion du ticket est inversée, `useDefaults` reste

#544 classait `useDefaults` « doublon du résolveur ADR-005, plus aucun appelant,
à retirer ». **Sa prémisse factuelle est juste, sa conclusion est fausse** — et
l'entrée est ici parce que le composable a été à deux doigts d'être supprimé.

Juste : zéro appelant interne, les 40 derniers partis sous #363. Faux : ce n'est
pas un doublon. `installThemePropsResolver` a une limitation **structurelle**,
déjà documentée dans son propre fichier et qui n'est pas un oubli mais le
séquencement de Vue — le hook écrit dans `beforeCreate`, qui s'exécute **après**
le retour de `setup()`. Un prop lu une fois, synchroniquement, au top level de
`setup()` capture donc la valeur d'**avant** le patch : le thème ne l'atteint
jamais et rien n'avertit. `useDefaults` n'a pas cette lacune, le getter de son
`computed` s'évaluant à l'accès `.value`. C'est le **seul échappatoire** pour un
prop qui doit être lu tôt.

La preuve est exécutable et **existait avant le ticket** — une paire appariée
dans `TU/origam/setup-level-prop-reads.spec.ts` dont les deux titres disent
exactement la différence. Deux faits que le ticket demandait de vérifier et que
personne n'avait mesurés : la surface publique est **réelle** (page de doc dédiée
`docs/composables/useDefaults.md`, plus deux citations), et **35 fichiers** sous
`packages/tests/TU` le référencent — pas « 3 specs, 23 tests », chiffre de
mémoire qu'une note de session avançait.

### Documentation

- `CLAUDE.md` présentait **#964 et #966 comme vivants** alors que les deux sont
  fermés, et l'un contredisait la note écrite deux lignes plus haut. Le
  paragraphe #964 était de surcroît **charcuté** — une note française insérée au
  milieu d'une phrase anglaise, ressemant l'affirmation fausse dans la moitié
  restée en anglais. Recousu, et la leçon qui survit au correctif est conservée :
  une garde qui énumère le disque mesure la machine, pas le dépôt.
- Compteurs de gardes remis à jour, **sixième fois** : `guards` 31/31,
  `guards:self` 25/25. Le 17 → 25 n'est **pas** huit tests neufs mais un
  sous-comptage corrigé — un glob sur `lib/` seul en rate six.
- Deux justifications C2 fausses **en prémisse** corrigées, conclusions
  inchangées : les jumeaux `ghost` de Btn ne portent pas « une couleur
  d'intention opaque » (`action--ghost---bg` vaut `rgba(0,0,0,0)`), et l'exception
  Grid ne tient pas à « un repli mot-clé constant » mais à **qui le repli
  désigne** — `column-gap` / `row-gap` lisent le token du voisin, les déclarer
  ferait cesser d'agir la prop `gap`.

### Tooling

- La transition `min-height` du subheader de liste est sanctionnée comme
  **exception assumée** et non comme défaut : `transform` ne fait pas refluer les
  frères, et `grid-template-rows` suppose un conteneur grid quand le subheader est
  en `display: flex`. 6 composants du DS animent une propriété de layout, dont 2
  exactement `min-height` — le second emploie la construction **identique**.
  L'ignore est porté au seul fichier, et la config dit explicitement que c'est un
  jugement d'agent, non une décision validée.


## [2.18.16] - 2026-09-27

⚠️ Ce tag couvre **deux merges**, pas un — dérogation assumée à la règle « un
ticket = un merge = un tag ». Les PR #983 (#592 Bracket, #593 Card) et #984
(#591 Chart) sont le même lot de campagne, mergées à une heure d'intervalle, et
#984 a dû être rebasée sur #983 pour un conflit sur un artefact généré.

### Fixed — #591, #592, #593 : 221 canaux de thème rendus au DS, zéro changement de rendu

`token-var-channels` (direction *dead*) **520 → 299**, direction *dormant*
**460 → 460** — inchangée dans les deux sens. Chiffres recomptés sur les fichiers
de baseline aux tags `v2.18.15` et `v2.18.16`, pas repris des messages de commit.

| famille | avant | après | cause réelle |
|---|---|---|---|
| Chart | 147 | 8 | le SCSS lisait **97 noms que personne ne déclarait** |
| Bracket | 65 | 24 | direction dormante à 0 : aucun jumeau à renommer, les lectures nommaient des tokens jamais écrits nulle part |
| Card | 42 | 1 | second échelon d'une chaîne de replis dont le premier est déclaré — l'alias plat est **inatteignable** |

⛔ **Rien n'a été supprimé**, et les trois familles avaient **trois causes
différentes** dont aucune n'était celle qu'annonce la campagne #550 (le désaccord
de grammaire). C'est le point de l'entrée : traiter les trois de la même façon
aurait cassé quelque chose à chaque fois.

Côté Card, 33 des 42 entrées sont le second échelon d'une chaîne à deux niveaux
dont le premier est bien déclaré. Mesure en navigateur : **29 des 33** tokens
externes résolvent une valeur non vide, leur échelon interne ne peut donc jamais
être consulté ; les 4 qui lisent vide sont exactement ceux déclarés `inherit`.
Ces 33 échelons sont donc du **code mort retiré du SCSS** plutôt que déclaré —
déclarer l'alias plat aurait créé un second nom public perpétuellement masqué
par le nom BEM canonique.

Les tokens déclarés le sont **à la valeur exacte du repli déjà rendu**, littéral
pour un littéral et référence de token pour une référence, afin que le mode
sombre continue de suivre. C'est ce qui garantit l'absence de changement visuel.

⚠️ Trois pièges mesurés plutôt que supposés, et chacun aurait été une régression :

- **Déclarer un échelon d'une cascade de replis détruit le bouton général** — une
  custom property est substituée sur l'élément qui la déclare, donc une
  déclaration `:root` figerait les quatre côtés à la valeur racine. Vérifié :
  régler le seul bouton général agit toujours sur les 4 côtés.
- **`--origam-chart-path---length` n'est pas un token** : c'est la longueur
  *mesurée* de chaque tracé, écrite en inline par instance. La déclarer aurait
  été inerte **et** aurait cassé l'animation de dessin partout.
- **`inherit` en repli ne peut pas être gravé tel quel** dans la feuille : un
  mot-clé CSS-wide rend la custom property *guaranteed-invalid*, donc le token
  serait non déclaré **tout en ayant l'air corrigé**. Les deux tokens concernés
  passent à `currentColor`, et l'équivalence sur la propriété `color` est mesurée
  en navigateur, pas supposée.

Non-régression : Bracket + Card, **13 272 lectures** de propriétés calculées
comparées avant/après (2 modes, 12 Variants, pseudo-éléments inclus) → **0
différence**, 14 paires de captures dont 12 byte-identiques. Chart, **31 mesures
absolues** sur 7 variantes → **31/31 identiques**, 7 captures byte-identiques, et
l'assertion « les tokens réconciliés sont déclarés par la feuille » vérifiée
**rouge sur le commit parent**.

8 entrées Chart restent en baseline délibérément, dont
`--origam-chart__axis-label---font-size` (7 fichiers) parce que les replis **ne
s'accordent pas** — `0.75rem` sur cinq fichiers, `0.6875rem` sur trois : une
déclaration unique changerait le rendu d'un des deux camps. C'est un choix de
design, remonté plutôt que tranché en passant.

### Fixed — #855 : l'état « introuvable » des 8 pages de détail était structurellement mort

`useReferenceDoc` levait un `createError({ fatal: true })` sur **toute** erreur,
404 comprise. Les huit pages de détail portent pourtant chacune un bloc
`v-if="!catalogEntry"` avec son `data-cy` dédié — et ce bloc ne pouvait jamais
s'afficher, le composable levant avant que la page rende quoi que ce soit.

Sur un slug inconnu : `/components/<inconnu>` et `/types/<inconnu>` rendaient
**HTTP 500**. Après, les **huit** familles — components, types, enums,
interfaces, consts, composables, utils, directives — rendent **HTTP 200** avec
leur état not-found, **8/8**.

⛔ Les autres statuts continuent de lever. Un 500 ou un 503 (base absente) n'est
pas « cette entrée n'existe pas », c'est une panne — la masquer derrière un joli
« introuvable » mentirait au visiteur comme au développeur. C'est d'ailleurs ce
503 qui donnait un 500 au lieu d'un 404 sans base.

Vérifié sur un **build de production** et non en mode dev : le worker vite-node
du serveur de dev mourait en boucle sur `IPC connection closed` (famille #853),
et trois tentatives de mesure ont été perdues avant le changement d'outil.

### Fixed — contraste WCAG du libellé des métadonnées de tokens (4,24:1 → conforme sur 16/16)

axe le levait sur `/components/btn` : `.component-tokens__meta-label`, `#7e5fb0`
sur `#efe8fc`, **4,24:1** en 12 px **gras**. Douze pixels gras restent du « texte
normal » au sens de WCAG 1.4.3 — le seuil est 4,5:1, pas 3:1.

⚠️ Le token n'était **pas** mort, contrairement au premier diagnostic :
`geek.theme.ts` déclare bien `tertiary: '#7e5fb0'`, émis à l'exécution par la
matrice de thème. C'est sa **valeur** qui ne passe pas, pas son nom.

Mesure des deux encres candidates contre le fond **réel** du panneau
(`surface---sunken` **composite** sur `surface---default`), 8 identités × 2 modes :
`tertiary` échoue **6 fois sur 16** (pire cas apple sombre à 2,75) ; `secondary`
**0 fois sur 16**, minimum 5,42.

⛔ La composition n'est pas un détail : sans elle, `glass` sortait 1,58 et 1,30 —
des chiffres absurdes, son `sunken` étant à 3 % d'alpha. Composite, il donne 8,91
et 14,56. La conclusion inverse — « `secondary` est pire » — a failli être tirée.

⚠️ `--origam-color__text---tertiary` reste lu à ~72 endroits du marketing et
échoue sur 6 configurations partout où il sert de texte lisible. Hors périmètre
ici, noté dans le code.

### Tooling

- Le job `test-e2e-marketing` **n'avait pas de base** (#953) : `/api/reference/*`
  répondait 503 en CI, et toute page lisant le catalogue rendait du **vide** sans
  qu'aucun check ne rougisse. Trois étapes copiées de `docs-fixtures.yml` où
  elles tournent déjà — service `postgres:16`, `db:migrate`, `docs:seed`. Recette
  vérifiée en local avant d'être écrite : 2733 entrées semées,
  `/api/reference/component` = 218, `/components/btn` = 200 contre 500 sans base.
  La seconde moitié de #953 — l'assertion qui rougit — arrive en 2.18.17.


## [2.18.15] - 2026-09-26

Un correctif de DS et deux de marketing. Le correctif DS est la moitié
**invisible** d'un défaut signalé sur capture : la puce se voyait, l'indentation
de 40px qui l'accompagnait non.

### Fixed — `OrigamGrid` neutralise la puce et l'indentation que le navigateur pose sur un `ul`

Signalé sur capture : un petit cercle apparaissait à gauche de chaque élément de
grille. La cause est **dans le DS**, pas dans la page : le thème de base
(`themes/origam.theme.ts`) impose `tag: 'ul'` aux grilles et `tag: 'li'` aux
items — choix sémantique volontaire — mais une grille n'est pas une liste à
puces, et le navigateur appliquait quand même ses styles de `ul`.

| | avant | après |
|---|---|---|
| `list-style-type` | `circle` sur **9** items visibles | **0** |
| `padding-inline-start` | **40px** sur 3 des 7 grilles de la page | **0** |

⚠️ L'indentation de 40px **n'était pas dans le signalement** — trouvée en
mesurant. C'est la moitié invisible du même défaut. Et les autres pages du site
ne montraient rien parce qu'elles remettaient `list-style: none` **à la main,
page par page** : exactement le signal que le manque était dans le DS.

⛔ `:where()` n'est pas décoratif, il met la spécificité à **zéro**. Une règle
scopée ordinaire vaudrait (0,2,0) et **confisquerait le canal `padding`**, les
classes utilitaires émises par `usePadding` valant (0,1,0) — c'est le défaut de
#950, corrigé sur 21 composants dans la 2.18.14 juste avant. Le réintroduire
dans la version suivante aurait été absurde.

Vérifié sur la CSS **réellement servie**, pas sur l'intention :
`:where(.origam-grid[data-v-711d86d8]) { list-style: none; padding-inline-start: 0 }`.
La règle bat l'origine navigateur et perd contre tout ce qu'un consommateur écrit.

⚠️ Note de méthode conservée parce qu'elle a failli produire un faux défaut : une
première sonde ajoutant `.origam--p-6` à la grille rendue lisait `0px` et
suggérait une confiscation. Faux — un `div` neuf avec la même classe reçoit bien
24px, et l'énumération de règles utilisée renvoyait **0 règle au total**, les
feuilles cross-origin étant avalées par un `try/catch`. L'artefact était dans la
mesure, pas dans le code.

### Fixed — #955 : le menu du site lit enfin son canal de thème (et le retrait seul aurait tout cassé)

`padding: 4px` en dur sur `.appbar-menu .origam-menu__content` écrasait
`--origam-menu__content---padding`, que sept thèmes déclarent : quatre en
demandaient 6px et obtenaient 4px.

⛔ Mais le simple **retrait** du littéral — ce que le ticket prescrivait — ne rend
pas la main au thème. Mesure, 8 identités × 2 modes : le panneau tombe à **0px
partout**. La régression a failli être livrée.

| | résultat |
|---|---|
| avant | 4px partout — 4 thèmes sur 7 ignorés |
| retrait seul | **0px partout** — régression |
| après | **16/16 conformes**, zéro débordement |

La cause, trouvée en énumérant les règles qui matchent l'élément : **aucune** ne
pose de padding sur `.origam-menu__content`. Le DS applique
`var(--origam-menu__content---padding, 4px)` sur `.origam-menu__list`, un élément
rendu **uniquement dans le repli du slot par défaut**. Dès qu'un consommateur
fournit son contenu — ce que fait toute la navigation du site — l'élément
n'existe pas et le panneau ne reçoit aucun padding du DS. **Le token porte donc
le nom d'un élément et peint sur un autre, qui n'est presque jamais rendu.**

Le vrai défaut reste côté DS et n'est pas corrigé ici : le corriger changerait la
géométrie de tous les consommateurs d'`origam-menu`, ce qui n'est pas une PR
marketing. Consigné dans le commentaire, à côté du code.

### Fixed — wireframe pricing : les CTA alignés en bas quelle que soit la longueur du contenu

Deux causes distinctes, et la seconde ne s'est vue **qu'en regardant le rendu**.

1. La chaîne d'étirement était rompue au milieu. La grille étire bien les trois
   cartes à la même hauteur (184px chacune), mais `.origam-card__content` est en
   `display: block` et ne remplit pas la carte (159px dans une carte de 184) : le
   `block-size: 100%` de l'inner résolvait donc sur 159. Corrigé en chaînant
   `flex: 1` + `min-block-size: 0` sur toute la profondeur, au lieu de demander
   « 100% » à un parent qui ne fait pas 100%.
2. ⛔ Le premier correctif a produit des **chiffres parfaits et un rendu faux**.
   Écart entre les bas de boutons : 0. Et pourtant les CTA des cartes courtes
   faisaient **51px** de haut contre **28px** pour celui du milieu — ils
   s'étiraient. Cause : `origam-btn` avec la prop `block` pose `flex-grow: 1`,
   donc en colonne flex le bouton absorbe l'espace libre.

⚠️ Deux manques du DS notés au passage, non corrigés : une carte à hauteur
imposée dont le contenu ne s'étire pas, et `block` qui implique `flex-grow: 1` —
un comportement qui surprendra quiconque pose un `origam-btn block` dans une
colonne flex.


## [2.18.14] - 2026-09-26

Un seul correctif, sur deux props que **21 composants** ignoraient en silence
depuis toujours — la classe était émise, et rien ne bougeait.

### Fixed — #950 : `:where(&)` sur les défauts `padding` / `margin`, 21 composants, 93 déclarations

La forme d'échelle de `padding` / `margin` (`padding="6"`) n'appliquait **rien**
sur 21 composants : la classe utilitaire était bien émise, et le longhand calculé
ne bougeait pas d'un pixel.

**La cause n'est pas celle que le ticket nommait d'abord.** La spécificité et
« longhand > raccourci » sont vraies mais ne discriminent rien — elles valent
pour toutes les familles d'utilitaires. Le filtre décisif est l'absence de
*companion inline* sur le chemin tokenisé : `usePadding` / `useMargin` sautent le
rung inline, quand `rounded`, `elevation`, `border`, `bg` et `fg` en émettent un,
et l'inline bat toujours une règle scopée. Ces deux familles n'avaient donc plus
aucun canal capable de gagner la cascade.

**93 déclarations** passent sous `:where(&)`, soit 31 couples (composant × prop)
sur **21 composants**. Les deux chiffres sont vérifiés sur le diff : 21 fichiers
de composant touchés, et 85 déclarations *longhand* plus 8 *raccourcis* = 93,
avec autant de lignes retirées qu'ajoutées — un déplacement pur, ce qui est
cohérent avec l'absence de changement de rendu.

Vérifié via `@vue/compiler-sfc` : le compilateur scopé insère l'attribut **à
l'intérieur** de la pseudo-classe, `:where(.origam-sheet[data-v-abc123])` =
(0,0,0).

⛔ **Seuls les défauts descendent.** Les 495 déclarations modificatrices ou d'état
(`:hover` à (0,3,0), `--variant-flat` à (0,2,0), `+ .origam-row` à (0,3,0)) sur
154 composants gardent leur poids — c'est précisément ce qui a fait écarter
`@layer`, et trois contrôles au navigateur le confirment (`--compact` 8px,
`--inset` 16px, `--variant-minimal` 0px peignent toujours). La réserve de la
décision — « une règle interne comptant sur l'ordre source peut changer de
gagnant » — est levée et vérifiée au compilateur : aucun gagnant ne change nulle
part.

⚠️ **Trois composants restent morts, sciemment** : Btn, Chip et Stepper. Chez eux
un modificateur **toujours présent** (`--size-default`, `--density-default`)
déclare la propriété à (0,2,0) ; il bat l'utilitaire quoi qu'on fasse au défaut,
et Chip n'a même aucune déclaration racine à abaisser. Les ressusciter exigerait
d'abaisser une règle modificatrice, ce que la décision interdit. Mais la prop
n'est pas morte pour autant — seule sa forme d'**échelle en chaîne** l'est :
`:padding="6"` (nombre), `padding="6px 8px"` (custom) et les formes
directionnelles peignent.

Partiels et nommés dans le code : Blockquote (`--variant-default` garde
`padding-inline-start`) et Row (la gouttière `+ .origam-row` garde
`margin-block-start`).

Épinglé par `utility-cascade-padding-margin-950.spec.ts` — 34 tests, dont 3 de
non-régression qui vérifient qu'un modificateur continue de battre l'utilitaire.
A/B fait : **34 failed à `HEAD~1`, 34 passed à `HEAD`**.

Au passage, story Sheet/Design : `style="padding: 16px"` remplacé par
`padding: '4'`. Ce hatch rendait le contrôle « Padding » de la variante
définitivement inerte — `OrigamSheet` reverse son binding `:style` dans une règle
générée portant l'**id** de l'élément, soit (1,0,0), qui battait l'utilitaire, la
règle scopée, et le retrait de l'attribut `style` lui-même.


## [2.18.13] - 2026-09-26

Deux correctifs, dont la cause racine du journal de 5,5 Go de #853. Dans les deux
cas la **mesure a corrigé le périmètre du ticket** — en le réduisant de 15 à 12
composants pour l'un, en l'étendant d'une surface à quatre pour l'autre.

### Fixed — #916 : `inheritAttrs` sur 12 racines fragment/teleport — pas 15, et 4 auraient été cassés

Vue ne peut pas fusionner les attributs de *fallthrough* sur une racine qui n'est
ni élément ni composant — fragment, texte, ou `<teleport>`. En dev il logue alors
« Extraneous non-props attributes », et la trace de ce warning **sérialise les
props de chaque ancêtre**, dont le `vnode` de `RouteProvider` : **~4,4 Mo par
occurrence**. C'est la cause racine de #853, le journal de 5,5 Go qui finissait en
worker mort et 500 sur toutes les routes.

⛔ **Le ticket annonçait 15 composants. Il y en avait 12, et 4 de ses entrées
étaient fausses** — `OrigamChart`, `OrigamNumberField`, `OrigamSliderField`,
`OrigamSwitch`, mesurés à **0 avertissement**. Les « réparer » aurait fabriqué le
défaut de #492 quatre fois : sur une racine à élément unique,
`inheritAttrs: false` avale **en silence** tous les attributs du consommateur.

La différence vient de la méthode, et c'est l'enseignement du lot. Le relevé du
ticket comptait les **balises de profondeur 0** ; ici la question est posée au
**compilateur Vue** (forme du `codegenNode` racine), puis confirmée au runtime en
montant chaque composant avec un attribut non déclaré et un écouteur non émis :

| méthode | verdict |
|---|---|
| comptage à profondeur 0 | 15 candidats, **4 faux, 2 manques** |
| `codegenNode` du compilateur | **12**, tous reproduits au runtime |

Une paire `<template v-if>` / `<template v-else>` compte pour deux nœuds et en
rend **un** : le fallthrough marche, et il n'y a pas de défaut.

Effet mesuré : **34 avertissements → 0**, sur 27 montages, chacun dans la
configuration qui **atteint** sa branche fragment — un montage par défaut aurait
donné un faux vert sur les 4 racines mixtes.

⚠️ Aucun changement d'API. Les attributs atterrissent exactement où ils
atterrissaient : table identique ligne pour ligne sur les 8 branches, et chacun
des 7 `v-bind` retiré un par un produit un rouge, donc chacun est porteur. Où ils
vont a été décidé composant par composant — forward explicite sur la racine
visible (5), drapeau seul là où le forward existait déjà (2), et **nulle part,
délibérément**, pour les 5 dont toutes les branches sont des fragments.

⚠️ Non touché volontairement : le `<tr>` `--loading` de `DataTableRows`. Il
ressemble à son jumeau `--no-data` mais n'est **pas** une racine — le compilateur
donne `COND{ FRAGMENT | COND{ element(tr) | FRAGMENT } }` — donc y lier `$attrs`
aurait introduit un comportement nouveau sous couvert d'un correctif de warning.
L'asymétrie est préexistante et désormais mesurée.

Une nouvelle garde ferme la récidive, parce que **le symptôme est un fichier de
journal, pas un test rouge** : aucune autre vérification du dépôt ne le voit, et
#853 a vécu des mois. Ses 26 fixtures couvrent le rappel (les 12 formes réelles)
et la précision — les 4 faux positifs sont des **témoins négatifs**, les poser en
violation enverrait quelqu'un « réparer » quatre composants sains. Un contrôle de
**cécité** exige qu'un template que le compilateur refuse nomme sa raison au lieu
de se lire « propre ». Sa portée est **statique** et le dit : elle prouve que
l'option est déclarée, jamais que les attributs atteignent encore le bon élément —
c'est la moitié dangereuse, et elle vit dans le spec TU.

⚠️ `v-bind="{ ...$attrs }"` et non `v-bind="$attrs"` sur les 5 forwards ajoutés,
et ce n'est pas cosmétique : la garde `id-forwarding` crédite un `v-bind="$attrs"`
littéral comme preuve que la prop `id` atteint le DOM. L'inférence est fausse dès
que `id` est une prop **déclarée**, puisque Vue la retire de `$attrs`. Avec la
forme nue, la garde annonçait `SnackbarGroup:no-id-reach` comme « déjà corrigée »
et demandait sa suppression, sur un composant où l'`id` du consommateur n'atteint
toujours aucun nœud — supprimer cette entrée aurait masqué un défaut vivant.

Un test de #550 est renversé en l'assumant : il affirmait que « Vue **avertit** au
lieu d'avaler » et présentait cet avertissement comme « tout le gain ». Le
raisonnement tenait tant qu'on ignorait son coût. Il assert désormais les **deux**
moitiés — plus d'avertissement (#916) **et** toujours pas de classe sur ces lignes
(#550, inchangé).

### Fixed — #924 : sous `cartoon` clair, l'anneau de focus était invisible sur toutes ses surfaces claires

`cartoon` clair déclarait `border.focus: '#ff8fa3'` — le rose de
`action.primary.bg`, qui ne se détache d'**aucune** de ses surfaces claires. Le
ticket en nommait une ; la mesure en trouve **quatre**, toutes sous le seuil de
3:1 de WCAG 2.1 SC 1.4.11 :

| surface | contraste |
|---|---|
| page | 2,07:1 |
| `surface.raised` | 2,16:1 |
| `overlay` / `sunken` | 1,96:1 |
| `feedback.danger.bgSubtle` | **1,53:1** |

Le token est **global** : 38 des 96 familles de composants peignent leur anneau
avec — 10 le lisent directement, 28 y accèdent via Btn / Field /
SelectionControl. **L'identité entière était inutilisable au clavier.**

Correctif : `border.focus` → `#c0174a`, qui est `action.primary.fgSubtle` de
cette même palette — la réponse que cartoon donne déjà à « le rose, à une valeur
qui se lit sur un fond clair ». **Valeur dérivée, pas choisie à l'œil.** L'anneau
passe à **4,30–6,06:1** sur ces quatre surfaces, dans la bande des 7 autres
identités (3,82–12,56).

La couche retenue est la **sémantique** (`vars.color.border.focus`) et non les
props : vérifié, aucun composant du DS ne déclare de prop exprimant la couleur de
l'anneau — elle n'est lue que comme `var(--origam-color__border---focus)` depuis
le SCSS. Les props ne peuvent pas l'exprimer ; les `cssVars` seraient un
contournement d'un tier qui nomme déjà la valeur.

⚠️ Le bloc **sombre** de cartoon garde `#ff8fa3` **à dessein** : mesuré conforme
(6,09–8,05:1). Corriger les deux par symétrie est l'erreur de #829.

Un anneau se mesure contre **ce qu'il entoure** : `outline-offset` est positif sur
Btn et SelectionControl, donc la couleur adjacente est le fond du **conteneur** —
une carte, un menu, une alerte — pas « le fond de la page ». L'outil est élargi en
conséquence, de un composant sur un fond à **8 identités × 2 modes × 6 fonds
sémantiques × 5 familles focusables**, soit 448 lignes. A/B du spec, vrai `$?`
hors pipe : sans le correctif **1 échec / 17 verts**, l'échec étant
`cartoon/light … = 2.07:1` ; avec, **18/18**.

### Tooling

- **La garde 30 balayait le disque, pas l'index git** (#966), donc
  `packages/marketing/public/stories/` — 35 Mo de bundle Histoire, **zéro fichier
  suivi par git**. La pollution allait dans les **deux sens**, ce qui rend le
  symptôme dangereux : le bundle *déclare* des `--origam-*`, donc il entrait aussi
  dans l'ensemble émetteur et des lectures réellement mortes apparaissaient
  corrigées. Une seule déclaration dans un faux fichier de trois lignes faisait
  passer **8 entrées de baseline** en « déjà corrigée » : un mainteneur suivant le
  message de la garde aurait supprimé 8 lignes décrivant de **vrais défauts**.
  L'énumération passe par `git ls-files --cached --others --exclude-standard` — la
  source de vérité connaît déjà les artefacts, là où une liste de noms ne peut pas
  contenir le nom du **prochain** artefact. ⛔ La variante minimale du ticket
  (exclure `public/`) aurait été fausse : ce répertoire porte 25 fichiers suivis.
- **`guards:self` ne découvrait qu'un niveau sur trois** (#964) : cinq self-tests
  vivent au niveau `guards/` et n'étaient invoqués par **rien** — ni le runner, ni
  la CI, ni un script npm. Leurs seules « références » étaient les lignes
  `Run: node …` de leurs propres en-têtes, dont celui de `token-var-channels`, la
  garde la plus sollicitée du dépôt. **Lancés à froid avant tout câblage, les cinq
  passent** : aucune garde muette en production. Un **sixième orphelin** que le
  ticket n'avait pas recensé a été trouvé par le contrôle anti-récidive
  lui-même. Compteur **17/17 → 24/24**, et la récidive est fermée par un balayage
  qui fait échouer le runner **avant exécution** sur tout `*.selftest.mjs` que la
  découverte raterait.
- **#902 est invalidé par la mesure, dans l'autre sens.** Le ticket annonçait
  5 faux positifs de la garde 29 ; la sonde montre qu'elle ne les **signale** pas,
  elle les **rate** — aucun n'est dans la baseline. Et ils doivent continuer à
  être ratés, car les 5 sont **porteurs** : le `!important` protège la barre de
  transport contre un thème posant `density: 'comfortable'` sur chaque bouton, et
  les 4 `calc(24px / 2)` sont **dérivés** et non dupliqués — l'égalité avec `12px`
  n'est vraie qu'à l'échelon comfortable, et retirer les lignes casserait
  `gutter="none"`. La correction prescrite par le ticket, appliquée telle
  qu'écrite, produit **2 FAIL** sur les deux fixtures étiquetées « faux positif ».
  Les deux exclusions deviennent **explicites et testées** au lieu d'être
  accidentelles — aujourd'hui `'0px !important' !== '0px'` sauve la garde par
  hasard, et un accident n'est pas une décision.

### Documentation

- Le commentaire de `_shared.css` justifiait un override **vivant** par une
  prémisse fausse (#961). ⚠️ Et le ticket se trompait aussi : il affirmait que
  `--origam-radius---btn` n'était « déclaré nulle part », conclusion tirée d'un
  grep sur `light.css` seul. Il est déclaré dans `_shared.css`. **Une seule des
  deux prémisses était fausse, pas deux** ; le code reste, le commentaire dit
  désormais la vraie raison.


## [2.18.12] - 2026-09-25

Un seul des 19 commits touche `packages/ds/src`, donc le **code publié** : le
reste est marketing, outillage et documentation. Deux autres touchent bien
`packages/ds/` mais sous `scripts/`, que le tarball n'embarque pas. Les
compteurs de gardes cités dans les corps de commit de ce lot divergent (29/29
puis 30/30) : la garde 30 est **arrivée au milieu du lot**.

### Fixed — #957 : `OrigamChip` n'ouvrait aucune gouttière pour `prepend` / `append`

`__close` possédait ses deux canaux de marge depuis toujours ; `__prepend` et
`__append` n'en avaient **aucun**. Une puce avec icône rendait donc son icône
collée au texte — mesuré **0 px**, `margin-inline-end: 0px`, `gap: normal`, sur
les 8 identités — et **aucun thème ne pouvait corriger l'espacement puisque le
canal n'avait jamais été ouvert**.

La valeur par défaut, 6 px, n'est pas un nouveau chiffre de design : c'est celle
de `--origam-chip__close---margin-inline-start`, le précédent du composant
lui-même.

⛔ La gouttière est **conditionnelle au libellé non vide**, et c'est le cœur du
correctif. `__content` n'a pas de `v-if` : une puce icône-seule rend quand même
un `<div class="…__content">` portant le nœud texte vide que Vue émet pour
`{{ text }}`. Une marge inconditionnelle y accrocherait un **fantôme de 6 px**.
Mesuré en Chromium, ce qui fait de `:empty` le bon discriminant :

| contenu de `__content` | `:empty` | gouttière |
|---|---|---|
| `"texte"` | false | 6px |
| `<div></div>` | true | 0px |
| nœud texte vide (le cas Vue) | true | **0px** |
| `" "` (une espace) | false | 6px |

`__prepend` dépend de son frère **suivant**, d'où `:has(+ …)` ; `__append` de son
frère **précédent**, d'où un simple `+`. Les deux gardent la déclaration sur
l'élément que le token **nomme**. Là où `:has()` manque, la gouttière prepend est
simplement absente — le rendu d'aujourd'hui, pas une régression.

⚠️ **Effet visuel assumé** : toute puce portant un libellé **et** un
`prepend-icon` / `append-icon` s'élargit de 6 px (mesuré 105 → 111 px). Les puces
icône-seule et sans affixe ne bougent pas.

⚠️ Le ticket — et le corps du commit après lui — chiffrent l'exposition à
**« 217 emplacements »**. Ce nombre n'a pas pu être reproduit : huit méthodes de
comptage sur l'arbre au tag `v2.18.12` donnent 145, 233, 241, 272, 373 ou 413
selon qu'on compte les lignes ou les occurrences et selon le périmètre de
fichiers, jamais 217. L'ordre de grandeur — plusieurs centaines de sites d'appel
— est juste ; le chiffre exact reste **non établi**, et il n'entre dans aucune
décision du correctif.

Les deux nouveaux noms sont déclarés dans `light.css` / `dark.css` (bloc
explicite **et** bloc `prefers-color-scheme`) et leurs jumeaux SCSS, et ajoutés à
`tokens.type.ts`. Aucun changement d'API — ni prop, ni emit, ni slot.

### Fixed — #958 : 151 lectures de deux tokens qui n'existent pas

Le site lisait `--origam-font-family---mono` (87×) et `--origam-font-size---base`
(64×) — **151 lectures dans 28 fichiers**, sur deux noms qu'aucune feuille ne
déclare. La grammaire du dépôt sépare le bloc BEM par un **double tiret bas** ; le
marketing écrivait un tiret simple. Chaque lecture portait un repli littéral, donc
**rien ne cassait à l'écran** : le repli peignait toujours, et le canal de thème
était mort sans qu'aucun test, aucun lint, aucune console ne le dise.

⛔ **L'échelon retenu n'est pas celui que le ticket proposait, et c'est une mesure
qui l'a décidé.** Le ticket suggérait `--origam-font__size---md`. Or
`primitive.css` pose `md: 0.875rem`, tandis que le repli effectivement rendu par
les 64 lectures était `1rem`, c'est-à-dire l'échelon `lg`. Substituer `md` aurait
**rétréci le texte de 12,5 %** dans 27 fichiers en croyant faire un renommage.

151 lignes ajoutées, 151 retirées, toutes des déclarations CSS dans un bloc
`<style>` : aucun `.ts`, aucun template, aucune clé i18n touchés.

**La vraie demande du ticket était la garde.** `token-var-channels` pose exactement
la bonne question depuis #435, mais ne balayait que `packages/ds/`. Le site
marketing, plus gros consommateur de tokens du dépôt et sa vitrine, était regardé
par **personne**. La nouvelle garde délègue son **verdict** à l'analyse existante
— aucun doublon de la logique de décision — et seule la **collecte** est neuve,
parce que trois différences interdisaient d'élargir simplement le périmètre :
l'ensemble émetteur est **double** (le marketing déclare légitimement ses propres
`--origam-…`), la portée de ces déclarations est **globale** et non locale au
fichier, et les consommateurs ne sont pas que des `.vue`.

La direction « dormant » n'est **pas** reprise, délibérément : « ce token du DS
n'est lu par personne » est un défaut dans une bibliothèque publiée et le cas
**normal** chez un consommateur. Reporter les ~2 900 autres serait du bruit, et
une garde bruyante se fait désactiver.

⚠️ **L'extension révèle 50 autres noms morts**, laissés en baseline et **non
corrigés** — recensement remis pour arbitrage plutôt que corrigé en silence :
841 lectures mortes / 52 noms distincts / 292 paires, dont **44 sans aucun
repli** — la déclaration entière est alors jetée par le navigateur, donc rendu
réellement cassé et pas seulement canal mort.

### Fixed — #922 : les résidus du pipeline supprimé que la première passe avait laissés

Complément à une première correction qui avait traité les 4 valeurs de locale
nommées par le ticket mais laissé trois résidus. Les appels `t(clé, fallback)`
portaient encore le texte d'origine mot pour mot — invisibles à l'écran
puisque la clé existe, mais lisibles dans un dépôt public, **ce qui est
précisément l'argument du ticket**.

Un **chiffre gravé dans une locale** est retiré : `218 components` figurait dans
deux valeurs. Recompté à 218 le jour même, mais un nombre dans une locale se
périme tout seul — reformulé sans chiffre, sur la propriété vérifiée qui porte
vraiment l'argument (« no per-component wiring », ADR-005).

Deux commentaires citaient des chemins **supprimés le 2026-08-31**. Pour l'un,
l'affirmation restait **vraie** et seule sa source était morte : les 10 barreaux
ont été re-vérifiés un à un contre `primitive.css`, tous identiques, commentaire
repointé.

⚠️ La ligne « Pipeline » du détail de composant est **masquée, pas corrigée** —
décision du propriétaire en attendant #960. La donnée vit **en base** : 129
entrées, dont **125 vendent encore** « Built with Style Dictionary v4 ». Rendue,
cette ligne contredisait le paragraphe juste au-dessus, sur **chaque** composant
du catalogue. Restaurer la ligne fait partie de #960, et le commentaire laissé
dans le template le dit.

Non touché volontairement, et c'est ce qui rend le lot honnête : les entrées de
changelog des versions qui ont **réellement** livré avec Style Dictionary, et la
note sur la conformité DTCG de PrimeVue, qui est vraie.

### Fixed — #951, #944, #946, #294 : quatre défauts de menu mesurés sur les 8 identités

- **`/why-origam` lisait `---fg` comme une teinte.** Trois déclarations peignaient
  une surface **neutre** avec `--origam-color__feedback--{success,warning}---fg`.
  `fg` n'est pas la teinte de l'intention : c'est le premier plan posé **sur** son
  aplat, et hors de cet aplat il rend un neutre. Avant, `fg` ne rendait une teinte
  **nulle part** sur les 16 configurations ; 9 sur 16 passaient sous 1,6:1, et
  `glass` sombre à **1,00** — exactement la couleur de son fond. Après : **0
  configuration sous 3:1**, les 16 entre 4,38:1 et 13,22:1. Le point 3 du ticket
  (la nomenclature invite à l'erreur, une garde vaudrait mieux qu'un quatrième
  correctif) **n'est pas traité** et #951 reste ouvert dessus.
- **Le menu déroulant portait la forme de tiroir M3** — 28px de rayon sur un
  conteneur et des lignes de 48px de haut, donc une pilule. Vérifié **dans les
  sources de tokens Material**, pas de mémoire : un conteneur de menu déroulant
  est `corner-extra-small` = 4px, un item de liste `corner-none` = 0, et
  `corner-extra-large` = 28px est la forme d'une destination de **tiroir**.
  ⛔ Au passage, un fait qui circulait est corrigé : **il n'y a pas de rognage**.
  La ligne ne déborde jamais de son conteneur (`scrollWidth === clientWidth`), et
  forcer `overflow: visible` ne change pas un pixel — deux captures du coin à
  `deviceScaleFactor` 8 sont identiques. Deux arcs de **même rayon** laissaient un
  croissant très fin qui se lit comme une coupe à l'échelle 1×.
- **Conteneurs de `glass` et `cartoon` alignés sur leur rung `sm`**, et la valeur
  **vient du thème** et non de l'œil : ces deux identités déclarent `sm`, `md`,
  `lg` mais **pas** `xs`, donc `rounded: 'xs'` retomberait sur le primitif DS à
  2px, une valeur qu'aucune des deux n'a choisie. Après : **0 vignette au-delà de
  18px contre 6 avant**.
- **Le dropdown d'`origam-select` ne suivait pas**, et le mécanisme est correct :
  `rounded` sur `origam-menu` est un **défaut de composant** que trois surfaces
  héritent, tandis que `menuProps` est un binding **explicite** qui bat le défaut
  de thème. Canal séparé, donc correction séparée — il fallait régler la valeur là
  où elle est écrite, pas retirer le canal. Recensement complet fait pour ne pas y
  revenir une troisième fois : **quatre** thèmes portent un `menuProps`, dont deux
  déjà alignés qui servent de **témoins négatifs**. Le **champ** garde
  `rounded: 'lg'` : c'est un contrôle de formulaire, pas un menu.
- **La taille du texte des menus suit enfin celle de l'activateur.** Les items
  rendaient 16px quand le lien qui les ouvre en rend 13px, sur **7 identités sur
  8**. `geek` était la seule alignée, et pour une raison qui n'avait rien à voir :
  une règle posée pour sa police monospace fixait aussi `font-size: 0.8125rem`.
  L'exception cachée devient la règle générale, portée par **une seule**
  déclaration que l'activateur et les items lisent tous deux. ⛔ Déclarée sur
  `:root` et non sur la barre : le contenu d'`origam-menu` est **téléporté** hors
  d'elle, une variable posée sur la barre ne l'atteindrait jamais.
- **La liste du menu `material` avait 8px de `padding-inline` en trop.** ⛔ Corrigé
  par la **prop**, pas la cssVar, et ce n'est pas un goût : sur un
  `origam-list nav`, `OrigamList` **re-déclare** le token sur l'élément lui-même
  depuis sa règle scopée, et une cssVar de thème posée à la racine est **héritée**
  — elle ne peut pas battre une déclaration locale.

### Changed — /roadmap refondue sur wireframe validé, et 8 affirmations fausses corrigées

Page ramenée de **11 892 à 6 868 px** en desktop 1440 (**−42,2 %**) et de 20 058 à
11 279 px en mobile 390 (**−43,8 %**), mesuré sur la même machine et un serveur
isolé. La section des phases, qui pesait 4 203 px à elle seule, tombe à 1 326 px
(**−68,5 %**) **sans qu'aucun item soit coupé ni raccourci** : les 38 chantiers
gardent titre et description complets, seulement repliés.

Chaque chiffre de la page a été **re-mesuré, jamais recopié** : npm 2.18.8 →
**2.18.11**, tests 7 187/563 → **7 192/564**, specs e2e 254 → **256**, monorepo
« 6 paquets » → **5**. La barrière CI était annoncée par deux textes qui **se
contredisaient** — « 81 de 254 » d'un côté, « 58 de 229 » de l'autre, tous deux
faux ; un seul survit, **81 de 256**, compté en interrogeant Playwright lui-même
plutôt qu'en recomptant les littéraux de la liste blanche. Un composant annoncé
sous le nom `OrigamSound` **n'a jamais été un export** : la page décrivait un
import qui échouerait.

⛔ Et la page annonçait « CHANGELOG à jour ». **Faux**, passé à `done: false` — le
document s'arrêtait alors à 2.18.8 quand npm servait 2.18.11. C'est le même trou
que la présente entrée comble, et il avait déjà été identifié ici.

La section « livré » annonçait « 15 components & features » au-dessus de 15 tuiles
écrites à la main : un lecteur en déduisait que le DS ne livre que 15 composants,
alors que **tout** le catalogue est publié. Elle rend désormais le catalogue
complet **lu en direct** sur les mêmes endpoints que `/components`. ⛔ **Aucun
compte n'est gravé**, nulle part — ni titre, ni fallback, ni commentaire présenté
comme un fait : la taille du catalogue **dépend de l'environnement**, mesuré à
218 entrées en local contre **194** sur l'env déployé. Un littéral corrigé aurait
donc déjà été faux sur l'un des deux.

Cinq constats **internes** que la page publiait sont retirés, dont « la CI ne
barre que 81 des 256 specs » et « pas encore de communauté » — la comptabilité
interne d'un dépôt n'a pas à être publiée, et l'un des cinq était déjà devenu
faux.

⚠️ Trois défauts du DS trouvés **en implémentant**, signalés et non corrigés là :
`<origam-sheet padding="6">` est une **prop morte** (cause de #950, corrigé en
2.18.14), `feedback--success---fg` vaut `#000000` sous `geek`, et les liens
d'ancrage atterrissaient **sous** l'app bar fixe.

### Tooling

- `marketing-primary-nav.spec.ts` existait de longue date **sans être exécuté par
  aucun job** : il était inscrit dans la baseline `spec-coverage` comme non
  exécuté, donc la garde restait verte et rien ne le signalait. Avant de le
  brancher, la stabilité du **fichier entier** a été mesurée et pas seulement
  celle des cas ajoutés — brancher un fichier qui contient des cas instables
  rendrait la CI rouge en permanence, ce qui est **pire** que pas de garde :
  110/110 en `--repeat-each=5 --retries=0`, machine au repos, serveur isolé.
- Quatre captures d'écran committées par accident à la racine sont retirées. Elles
  étaient arrivées dans un commit qui n'avait rien à voir, balayées par un
  `git add`, et **déjà supprimées du disque sans que la suppression soit
  enregistrée** — l'arbre restait donc sale et un `git add -A` distrait les aurait
  re-committées. `/*.png` rejoint `.gitignore` : une image ne se relit pas dans
  une revue, elle passe.

### Documentation

- La règle « pas de tag pour un lot qui ne touche pas `packages/ds/` » est
  consignée, avec sa raison **mécanique** : `release.yml` publie depuis
  `packages/ds/` exclusivement, donc un lot hors de ce dossier produit un tarball
  **byte-identique**. ⚠️ Le paragraphe disait auparavant l'**inverse** — « when in
  doubt, tag: a redundant patch costs nothing ». C'était faux : un patch redondant
  coûte un numéro de version qui ne veut rien dire, sur un registre où une version
  publiée ne se retire jamais.
- Deux pièges de mesure ajoutés, tous deux payés sur le terrain : **le serveur
  Nuxt ne recharge pas les thèmes** (imports de `nuxt.config.ts`, hors du graphe
  HMR), donc une remesure après édition rend les **anciennes** valeurs et
  ressemble à une prop morte ; et **une sonde qui clique en aveugle** dans la barre
  d'actions tombe sur la bascule de mode et mesure le mode **opposé** — chiffres
  inversés, cohérents entre eux, parfaitement crédibles.


## [2.18.11] - 2026-09-24

### Fixed — #935 : l'anneau `focus-visible` du Switch débordait de la piste, peint sur un frère non clippé

Ce n'est pas le pouce qui débordait — mesuré sur **32 configurations**
(8 identités × 2 modes × coché/décoché) en Chromium réel, sans exception. Ce
qui débordait est l'**anneau de focus**, peint par le `&--focus-visible`
d'`OrigamSelectionControl` sur `.origam-selection-control__input` : un carré
de ~28px, **frère** de `.origam-switch-track`, donc jamais clippé par son
`overflow: hidden`.

Avant correctif, Chromium réel (`/why-origam`, sélecteur d'identité cliqué,
`Tab` réel), état coché :

| identité | débord haut/bas | débord (côté opposé au pouce) |
|---|---|---|
| origam, apple, cartoon, ecom, editorial, geek, material | 8px | 8px |
| glass (inset) | 4px | 4px |

Après : **`0px` sur les 16 configurations** (8 identités × 2 modes), pouce et
anneau tous deux contenus.

Le correctif déplace l'anneau sur `.origam-switch-track` — le contrôle
réellement visible — en réutilisant les deux tokens déjà lus par la règle
partagée. `OrigamSelectionControl.vue` n'est **pas** modifié : pour Checkbox
et Radio, le carré EST le contrôle visible, ils ne sont pas concernés.

Deux pistes écartées avant celle-là, et pourquoi. Clipper via `overflow` sur
le wrapper commun : il est déjà plus grand que la piste (formule de densité
indépendante des tokens de piste), donc ça ne résout rien à la racine et ça
risque de tronquer l'indicateur de focus selon les combinaisons de props
(WCAG 2.4.11). Agrandir la piste pour englober le carré de hit-area : ça
changerait la taille visuelle du switch sur les 8 marques pour un problème de
**référence** — l'anneau vise le mauvais élément — et non de taille.

3 nouveaux tests e2e (`packages/tests/e2e/switch.spec.ts`, describe
`Focus-visible ring`), vérifiés **rouges sur le commit parent**.
`switch.spec.ts` 38/38, `checkbox.spec.ts` 34/34, `radio.spec.ts` +
accumulation + a11y 57/57, Vitest 7187/7187, `guards` 29/29, `guards:self`
16/16, `pnpm audit` propre — `$?` réel hors pipe. PR #936.

### Fixed — #933 : `.origam-btn` ne déclarait **aucun** `display` — un CTA rendu 984 × 15 px

Le root retombait sur le défaut UA du tag rendu — `inline` pour le `<a>` que
`useLink` produit dès qu'on passe `href`. Une boîte inline ignore `height`,
`min-width` et le padding vertical, et s'étale sur toute sa ligne.

| | avant | après |
|---|---|---|
| CTA « Build your own identity » (`/why-origam`, dans un `<p>`) | **984 × 15** (`display: inline`) | **199 × 28** (`inline-block`) |

Vérifié sur les **8 identités** (984–986 → 199–201 px).

**`inline-block` et non `inline-flex`, exprès** : dans un parent flex/grid il
se blockifie en `block`, c'est-à-dire byte pour byte la valeur calculée
d'avant — donc aucune instance saine ne bouge. Balayage A/B de **181 instances
de `.origam-btn`** sur 8 pages marketing (serveur pré-fix contre serveur
post-fix) : **2 changements de géométrie**, tous deux les instances cassées
(`/why-origam`, et `themes-cta-builder` sur `/`, 168 × 17 → 167 × 28). 178 des
181 ont un parent flex/grid et sont inertes au changement.
`vertical-align: middle`, déjà déclaré dans la même règle, n'a de sens que sur
une boîte de niveau inline : c'est la valeur que le reste de la règle supposait
déjà.

⚠️ **Effet visible à valider** : le CTA était *visuellement* centré sous la
démo — par accident, la grille interne `__loader` flottant dans une boîte 5×
trop large. À la bonne taille il s'aligne à gauche, comme le titre et les
légendes de la même section. Si le centrage était voulu, c'est un
`text-align: center` sur `.why-demo__outro`, une ligne.

⛔ **La première version de `btn-display.spec.ts` était verte contre le commit
parent, donc sans valeur.** Elle visait le Variant Design, qui rend un
`<button>` — dont le défaut UA de Chromium est déjà `inline-block` : le spec
mesurait le navigateur, pas la règle. Réécrit pour passer par `href`, donc par
le `<a>` que `useLink` produit — le seul tag qui distingue les deux mondes, et
exactement la forme du CTA cassé sur le site. PR #939.

### Fixed — #934 : `--*---padding-inline`, un nom que rien ne lit — la gouttière `nav` n'a jamais existé

`.origam-list--nav` et `.origam-list-item--nav` déclaraient
`--origam-*---padding-inline`. Les règles de base consomment les longhands
`-start` / `-end`, et **une custom property n'est pas un raccourci** : elle ne
se décompose pas. Même famille que **#440**, sens inverse.

| | avant | après |
|---|---|---|
| `padding-inline` de la liste du menu (8 identités) | **`0px / 0px`** | **`8px / 8px`** |
| largeur de ligne dans un menu de 180px | 170–172 | **154–156** |

Conséquence corrigée du même coup : sous **material / glass / cartoon**,
`.origam-menu__content` porte `overflow: auto` et un rayon supérieur à sa
propre gouttière de 4px — la pastille de survol de la première et de la
dernière ligne était donc **rognée à plat par le coin arrondi du menu**. Les 4
menus de la barre (`Introduction`, `Getting started`, `Features`, sélecteur
d'identité) : **0 titre tronqué, 0 débordement horizontal**, avant comme
après.

`list-nav-padding.spec.ts` vérifié **rouge sur le commit parent** (liste
`0px`, ligne `16px`). Rayon d'impact e2e (btn × 8, list × 5, menu × 2,
select) : **193 passed / 1 failed** — l'échec est **#938**, pré-existant,
reproduit à l'identique sur le commit parent. `guards` 29/29, `guards:self`
16/16, `test:unit:run` 7192 passed / 3 expected fail / 78 skipped,
`pnpm -F origam build` et `pnpm audit` à `$?` = 0. PR #939.

### Fixed — #937 : la bande de messages vide (22px) et le bouton à 12px de la carte de démo — deux zéros côté marketing

`origam-input__details` est réservée par défaut, même sans message, et c'est
**voulu** côté DS (`hasDetails`, `OrigamInput.vue:222`) : réserver la bande
évite qu'une erreur qui apparaît fasse sauter la mise en page. Mais le switch
et le champ de la carte de démo ne portent **aucune** `rules`, aucun `error`,
aucun `messages` — leur bande ne pouvait qu'être vide, pour toujours. Mesuré
sur les **8 identités** : `min-height: 22px`, `padding-top` 6–8px,
`textContent` **`""`** partout. C'est elle qui portait le switch à 70px et
écrasait la rangée de contrôles.

Corrigé par **`hide-details="auto"`** sur les deux contrôles — `"auto"` et non
`true` : la bande **revient** dès qu'un message existe, donc aucun message
avalé. Épinglé par 5 tests unitaires (`OrigamInput.hide-details.spec.ts`), dont
« la restitue sur `messages` » et « la restitue sur une erreur de validation ».

| | champ | switch | pied de carte | carte |
|---|---|---|---|---|
| avant | 58 | 70 | 144 | 297 |
| après | **36** | **48** | **100** | **253** |

⚠️ **Arbitrage laissé au propriétaire** : replier la bande **par défaut dans
le DS** changerait le comportement de tous les consommateurs et créerait
partout le saut de 22px à la première erreur. Non pris ici ; les quatre états
sont rendus et mesurés dans #937 pour trancher sur pièce.

**Le bouton à 12px — le second zéro.** `--origam-btn---min-height` n'est
déclarée nulle part, `--origam-btn---height` vaut `28px`, et
`--origam-btn---density` valait `0` **sans unité** : `calc(28px + 0)` est
invalide, donc `min-height` retombait sur `auto` et le bouton rendait 12px.
Mutation à une seule variable en navigateur réel — `0` → `0px` — rend
`min-height` auto → **28px**, `min-width` auto → **50px**, hauteur 12 → **28**.
Le `0` venait de `origam-reset.generated.ts`, le `cssVars` du thème `origam`.
**Signature décisive : le défaut ne touchait que l'identité `origam`** ; les 7
autres rendaient déjà 28px. Si la règle DS était en cause, les 8 le seraient.

⛔ **Ce n'est PAS une régression de #904 / 2.18.8.** `git show 8e2937df7^`
porte **déjà** `"--origam-btn---density": "0"`, 12 jours plus tôt. Le fichier
était figé au 2026-09-11 (`630755c35`), la feuille DS corrigée le 2026-09-17
(#568 / PR #799) — et les deux versions de la règle, avant comme après #904,
traversent `var(--origam-btn---density)`.

**Le générateur (#609).** `generate-origam-reset.mjs` localisait son bloc par
`indexOf`, qui tombait sur la **citation du sélecteur dans le commentaire
d'en-tête** de `dark.css` (l. 16) au lieu de la vraie règle (l. 175). Le script
écrivait `dark: 0 vars` **en sortant 0** : une régénération de bonne foi aurait
amputé tout le bloc sombre (−3 398 lignes). Même famille que **#903**. Corrigé
par un sélecteur ancré en début de ligne sur une source dont les commentaires
sont neutralisés, **plus un garde-fou** qui refuse d'écrire un bloc de moins de
500 variables. La régénération resynchronise **13 jours de dérive** : 731 clés
ajoutées / 671 retirées (des **renommages** de la campagne de grammaire) et 60
valeurs corrigées, dont les deux familles mortes de #609
(`--origam-grids__*` 36 → 0, `--origam-inline-edit--error---*` 16 → 0). Elle
fait au passage suivre le playground sur
`--origam-switch__track---background-color`, qui passe de
`var(--origam-color__surface---disabled)` au `color-mix()` de #919 : c'est **la
valeur que le DS livre réellement**, là où le playground affichait un
instantané figé sous une légende disant *« Live components from the published
origam package. Not a screenshot. »* PR #939.

### Fixed — #931 : `border: true` retiré du switch sur 5 identités — la prop ne peignait pas l'élément que le ticket mesurait

`cartoon`, `ecom`, `editorial`, `geek` et `glass` déclaraient
`border: true` sur `'origam-switch'`. Mesuré en Chromium réel sur
`/why-origam` — sonde qui **clique le vrai sélecteur d'identité** et vérifie
`track.closest('.origam-theme-provider').getAttribute('data-theme')` avant
chaque lecture, ce qui écarte par construction le piège du cookie de page —
la prop **ne peint pas le track**. Elle peint deux autres éléments :
`.origam-input.origam-switch`, le wrapper racine qui entoure tout le contrôle,
et `.origam-selection-control__input`, l'anneau autour du pouce. Sur le track
elle n'ajoute que `.origam--border-thin`, qui déclare
`border-width: var(--origam-border__width---thin)` — **exactement la valeur du
défaut DS déjà en place**.

| identité (mode clair) | wrapper racine | anneau pouce | track (non touché) |
|---|---|---|---|
| origam | 0px → 0px | 0px → 0px | 0px |
| apple | 0px → 0px | 0px → 0px | 1px |
| **cartoon** | **1px → 0px** | **1px → 0px** | 1px |
| **ecom** | **1px → 0px** | **1px → 0px** | 1px |
| **editorial** | **1px → 0px** | **1px → 0px** | 1px |
| **geek** | **1px → 0px** | **1px → 0px** | 1px |
| **glass** | **1px → 0px** | **1px → 0px** | 1px |
| material | 0px → 0px | 0px → 0px | 1px |

Mode sombre remesuré après correctif : les 8 identités à 0px sur le wrapper et
l'anneau. Diff complet du sous-arbre (`border-*`, `background-color`,
`box-shadow`, `outline`, style inline, élément par élément) : les seules
valeurs qui bougent sont `border-width` / `border-style` sur ces deux éléments
et ces 5 identités. `rounded` et `elevation` ne bougent **nulle part**.

L'« anomalie 1 » du ticket — *« deux identités rendent une bordure qu'elles ne
déclarent pas »* — se dissout : le 1px du track vient de **#727**
(`b6a0a5fa7`), `--origam-switch__track---border-width:
var(--origam-border__width---thin)`, peint à spécificité **(0,0,0)** par
`:where(.origam-switch-track[data-v-…])` dans `OrigamSwitchTrack.vue`. C'est un
défaut DS partagé par tout le monde — voilà pourquoi `apple` et `material`
rendaient déjà 1px sans rien déclarer. Le tableau du ticket mesurait
`border-top-width` du track alors que la prop agit ailleurs.

La bordure était délibérée (`3ac20d506`, 2026-07-17, *« les switch devraient
être plus proches du design des input »*) : à l'époque le track valait
`surface---disabled`, contraste **1,06:1**, invisible, et la bordure le
délimitait seule. Depuis **#919** le track est à **3,06:1** et se délimite tout
seul — les deux faisaient doublon.

⛔ **L'anomalie 2 du ticket est diagnostiquée mais non corrigée** : le track
d'`origam` rend `rgb(230, 230, 230)` (l'ancien `surface---disabled`) et 0px de
bordure, parce que le bloc `:root:root[data-theme="origam"], [data-theme="origam"]`
injecté par `createOrigam()` depuis `origam-reset.generated.ts` bat
`:root, [data-theme="light"], [data-mode="light"]` (0,1,0) avec des valeurs
antérieures à #727 **et** à #919. Aucun fichier de `packages/ds` n'est touché
par ce lot ; le ticket reste ouvert. PR #932.

### Added — `/why-origam` : la refonte validée intégrée dans la vraie page

Nouveau hero (badge, titre sur deux lignes, sous-titre, nav d'action, bandeau
des 8 identités dont chaque point est peint par son propre
`<OrigamThemeProvider>`), nouvelle démo de thème vivante
(`WhyOrigamThemeDemo` : un radiogroup marque × mode pilote 6 composants DS
réels d'un côté et un extrait `components: {…}` **lu depuis l'objet de thème**
de l'autre, jamais retapé), les 8 forces en un tableau à filets au lieu de 8
cartes séparées, les faiblesses en liste à filets, et un troisième lien de CTA
vers le Theme Builder.

Le contenu vient **exclusivement** des `en.json` / `fr.json` de `develop` — la
copie de la maquette n'a jamais servi de source : 81 clés `why_origam.*`
pré-existantes reprises telles quelles, ~37 clés nouvelles (EN + FR) pour la
section de démo et les éléments de hero/CTA sans équivalent. `i18n:check` : 0
chaîne en dur, 0 écart de parité EN/FR, 0 `@` non échappé.

Deux références périmées de la maquette, écrite avant que #921 ne renomme
`IComparison.designTokens` → `themingPropsFirst` et
`comparison.col_design_tokens` → `comparison.col_theming_props_first`, sont
corrigées : `lib.designTokens` (champ inexistant) et `col_theming_props` (clé
sans son suffixe `_first`).

Deux correctifs a11y remontés en exécutant réellement les contrôles plutôt
qu'en les supposant verts : l'`aria-label` d'un avatar de démo était invalide
sur un `<div>` sans rôle (axe `aria-prohibited-attr`) → `aria-hidden` ; et la
note par bibliothèque et le disclaimer du tableau comparatif utilisaient
`--origam-color__text---tertiary`, mesuré par axe entre **4,03 et 4,24:1**
contre le fond de cette section — **défaut pré-existant vérifié** en
rechargeant la page de `develop` telle quelle dans le même serveur (1 violation
avant que cette PR ne touche quoi que ce soit), dont la refonte a fait
apparaître 6 instances de plus. Passé à
`--origam-color__text---secondary`, déjà utilisé une section plus haut.

`why-origam.spec.ts` mis à jour pour le nouveau DOM : **16/16**, axe-core 0
critical / 0 serious inclus. PR #930.

### Documentation — les comptes de gardes du `CLAUDE.md` étaient périmés pour la quatrième fois

`pnpm -F origam guards` → **29/29** et `pnpm -F origam guards:self` →
**16/16**, remesurés, `$?` réels hors pipe. Ces deux lignes ont lu `17/17`,
puis `25/25`, `27/27`, `28/28` : chaque lot qui ajoute une garde les périme
mécaniquement, ce qui est exactement pourquoi *« recount, never quote »* est
dans la même phrase que le chiffre. L'historique des valeurs précédentes est
conservé dans le fichier — il montre la vitesse de péremption mieux qu'un
avertissement. Remonté spontanément par un agent qui avait recompté au lieu de
citer, hors de son périmètre et hors de son brief. PR #940.

## [2.18.10] - 2026-09-24

### Fixed — #919 : le track et le pouce d'`OrigamSwitch` étaient illisibles contre la page — les 16 couples identité × mode

`--origam-switch__track---background-color` valait
`var(--origam-color__surface---disabled)`, une teinte trop proche de la page
dans les **8 identités**. Mesuré en Playwright / Chromium réel, switch par
défaut (aucune prop `color`) :

- **track contre page** : 16/16 sous le seuil AA 3:1 (WCAG 1.4.11), pire cas
  `glass|light` à **1,06:1** ;
- **pouce contre track (décoché)** : 14/16 sous le seuil, pire cas
  `glass|light` à **1,11:1**.

Le défaut se reproduisait à l'identique sous `origam` seule, sans aucune
marque : c'est le composant, pas un thème.

Correctif :
`color-mix(in srgb, var(--origam-color__text---primary) 60%, var(--origam-color__surface---default))`
— contrasté contre la page **par construction** (`text---primary` doit déjà
être lisible sur la page, sinon tout le texte du DS serait illisible). Le pouce
par défaut vaut déjà `surface---default`, donc la page : il hérite
automatiquement du même contraste contre le nouveau track, et **un seul token
corrigé répare les deux paires**. `glass` et `ecom` (sombre) redéfinissent ce
token avec un pouce **fixe** plutôt que `surface---default` — dosage
théma-spécifique de **48 %**, vérifié sur les deux contraintes pour chacun
(commentaires dans `glass.theme.ts` / `ecom.theme.ts`).

Track contre page, Chromium réel :

| identité | mode | avant | après |
|---|---|---|---|
| origam | clair | 1.25 | **5.25** |
| origam | sombre | 1.31 | **7.04** |
| apple | clair | 1.51 | **4.45** |
| apple | sombre | 1.79 | **6.84** |
| cartoon | clair | 1.20 | **3.90** |
| cartoon | sombre | 1.68 | **6.88** |
| ecom | clair | 1.28 | **4.48** |
| ecom | sombre | 1.32 | **4.77** |
| editorial | clair | 1.24 | **4.57** |
| editorial | sombre | 1.31 | **7.30** |
| geek | clair | 1.14 | **4.64** |
| geek | sombre | 1.31 | **6.20** |
| glass | clair | **1.06** | **3.06** |
| glass | sombre | 1.23 | **4.96** |
| material | clair | 1.23 | **4.43** |
| material | sombre | 1.83 | **5.56** |

Pouce contre track (décoché) suit la même paire de valeurs, le pouce valant la
page dans ce mode — sauf `ecom` et `glass`, qui ont leur pouce fixe :
`ecom|dark` 2,75 → **3,95**, `glass|light` **1,11 → 3,59**, `glass|dark`
12,6 → **3,13**.

⛔ **Trouvé en mesurant les états que la QA ne couvrait pas : l'état `error`
posait le pouce et le rail sur le MÊME token**
(`--origam-color__feedback--danger---bg`) — **1,00:1 sur les 16
configurations, pouce littéralement invisible**.
`--origam-switch__thumb---background-color-error` ramené à
`surface---default`, le même token que le pouce non coloré : remesuré, 16/16
≥ **3,55:1**.

Les autres états, mesurés et non supposés. `disabled` : WCAG 1.4.11 exempte
les contrôles inactifs, donc pas un défaut, mais mesuré quand même en
corrigeant pour l'opacité 0.32 — la valeur brute lue par `getComputedStyle`
n'est **pas** la couleur réellement peinte — et il reste sous 3:1
(**1,37–1,84:1**). `indeterminate` : aucun changement de couleur, hérite du
correctif de base. **Anneau de focus** : mesuré sur les 16 configurations via
un vrai `Tab` clavier (nouveau
`packages/tests/audit/focus-ring.audit.mjs`, alors nommé
`switch-focus-ring.audit.mjs` et élargi depuis par #924), 15/16 ≥ **4,43:1** ;
`cartoon|light` échoue à **2,07:1**, mais la cause est le token de thème global
`border.focus` (`#ff8fa3`, un rose pastel) qui pilote l'anneau de **tous** les
composants focusables sous ce thème — hors périmètre, à traiter par un ticket
dédié plutôt qu'en aveugle sur un seul composant.

⛔ **Régression connue, assumée, non corrigée ici.** Le cas *coché + couleur
explicite* (`color="primary"`) passe de « majoritairement bon » à **FAIL sur
12/16 configurations**. Vérifié mathématiquement qu'**aucun** pourcentage de
mélange ne satisfait simultanément track-contre-page et pouce-accent-contre-track
pour les 8 thèmes : le meilleur compromis plafonne à ~2,1:1 de marge minimale,
jamais 3:1 — l'accent d'`ecom` notamment a une luminance trop proche du point
milieu entre page et texte. Le vrai correctif est de teinter le **rail** avec
la couleur d'intention quand il est coché (pattern iOS / Material / Ant) et de
découpler le pouce, ce qui déplace des pixels sur tous les switches
cochés-colorés du DS : un lot à part entière, pas une retouche.

⚠️ Ce changement déplace des pixels sur **tous** les switches non colorés
(track plus foncé ou plus clair selon le mode) — assumé, cf. la règle des
ruptures pré-1.0. ⛔ Note technique : Chromium sérialise le résultat d'un
`color-mix()` en `color(srgb …)` et non en `rgb()` legacy, même quand chaque
canal reste du sRGB plat — une assertion e2e figée sur
`rgb(230, 230, 230)` a dû être mise à jour en conséquence.

Périmètre : `packages/ds/src/assets/css/tokens/{light,dark}.css` et leurs
jumelles SCSS (`token-twins` vérifié, diff vide après chaque édition),
`packages/marketing/src/themes/{glass,ecom}.theme.ts`,
`packages/tests/e2e/switch.spec.ts`, et le harnais de mesure de
`packages/tests/audit/` — committé pour la première fois, étendu à
`disabled` / `error` / `indeterminate` / anneau de focus. `guards` 29/29,
`guards:self` 16/16, `test:unit:run` **7187 passed**, les 3 spécs Switch
**43/43** en Playwright réel contre Histoire statique, `pnpm audit` à `$?` = 0
hors pipe. PR #923.

### Fixed — #922 : le site vendait encore le pipeline Style Dictionary / Tokens Studio, supprimé le 2026-08-31

Les feuilles de tokens sont des fichiers CSS/SCSS tenus à la main depuis le
2026-08-31, sans étape de build. Le marketing continuait à annoncer le
contraire sur quatre écrans — `/why-origam` traité par PR #921, le reste ici,
dans `en.json` et `fr.json` au même commit :

| clé | avant | après |
|---|---|---|
| `home.features.tokens.description` | « Multi-theme via Tokens Studio… » | multi-thème via un objet de thème props-first, résolu par `createOrigam()` sur les 218 composants |
| `home.themes.subtitle` | « DTCG-compliant design tokens… zero flicker » | conformité DTCG retirée (fausse pour nous) et « zero flicker » retiré (invérifiable) |
| `home.themes.style_dictionary` | « → Style Dictionary v4 » | « → hand-maintained CSS/SCSS, no build step » |
| `home.themes.tokens_studio` | « → tokens.studio compatible » | « → props-first theming (218 components) » |
| `components.detail.tokens.desc` | « DTCG token excerpt… Built with Style Dictionary v4. » | décrit ce que la section affiche réellement : les `--origam-<component>---<property>` de la feuille tenue à la main du composant |

**« zero remount » est conservé** dans les deux premières : c'est vrai et
vérifié (`theme.composable.ts:129`). `home.themes.tokens_studio` n'était pas
listée dans le ticket, mais c'est le **pill jumeau** de
`home.themes.style_dictionary` dans le même tableau `THEMES_TOOLING_TEXT` et
elle portait exactement la même affirmation désormais fausse — laisser l'une
juste à côté de l'autre corrigée aurait été incohérent.

Non touché volontairement : `changelog.versions.v210.h1` / `v200.h1`
(légitimes, ces versions ont réellement livré ça), les ADR
`adr/adr-00{1,2,3,4}-*.md` (historique de décision), et
`packages/docs/integrations/theming-authoring.md`, qui mentionne l'export
Tokens Studio comme **format d'entrée possible** du champ `tokens` — une
capacité d'`IOrigamTheme`, pas notre pipeline de build.

⚠️ **Signalé, plus massif, non traité** :
`packages/marketing/server/db/seed/component.json` porte **129 occurrences** de
`pipelineNote` mentionnant « Style Dictionary v4 + @tokens-studio/sd-transforms »
— un champ affiché en direct dans la ligne « Pipeline » de la page de détail de
**chaque** composant. Une correction de données, un lot à part. `i18n:check`
PASS : 0 violation bloquante, 0 écart de parité EN/FR, 0 `@` non échappé.
Le ticket reste ouvert. PR #926.

### Fixed — `/why-origam` affirmait six choses fausses ou invérifiables

Audit factuel de la page, corrigé dans les locales, `why-origam.const.ts`,
`why-origam.interface.ts` et la page elle-même — aucun design, layout ni CSS
touché.

- **« Design tokens DTCG / Style Dictionary v4 »** — pipeline supprimé le
  2026-08-31. Remplacé par le mécanisme réel : theming props-first
  (`IOrigamTheme.components`), résolu pour les 218 composants par un unique
  installeur sans opt-in (ADR-005). L'affirmation vérifiée « 8 thèmes
  commutent à l'exécution sans remount » est conservée. Clé
  `why_origam.strengths.tokens` renommée → `.theming` : changement de sens
  complet, pas de formulation.
- **« < 50 kb tree-shakable »** — mesuré **faux** : Divider ≈ 7 ko, Btn
  ≈ 35 ko, DataTable ≈ 172 ko gzip, builds Vite réels. Remplacé par « pay for
  what it does », avec les chiffres et la raison (icônes / transitions /
  loader sur Btn ; tri / pagination / regroupement sur DataTable).
- **« Certified / WCAG 2.1 AA verified »** — **aucun audit tiers, aucun
  VPAT**. Remplacé par l'affirmation vérifiable : 218/218 composants balayés
  par axe-core + Playwright (variante par défaut + 7 variantes d'intention),
  baseline à zéro violation depuis le 2026-09-23 — avec son périmètre énoncé
  honnêtement (la variante par défaut, pas chaque état ; moderate/minor ne
  bloquent pas la porte).
- **« Every component exposes its logic as a standalone composable »** —
  faux : **122 des 218** n'ont aucun composable dédié. Réécrit sans
  l'absolu.
- **Carte CSS-first** : elle citait `:has()`, `color-mix()`, les container
  queries et `view-transition-name` comme utilisés en interne ; seuls les deux
  premiers le sont. Les deux autres sont détectés via `useCssSupport()` et
  exposés aux consommateurs, pas appliqués dans le CSS du DS — la description
  le dit désormais.
- **Tableau comparatif** : colonne « DTCG tokens » renommée « Theming
  props-first » (`col_design_tokens` → `col_theming_props_first`,
  `IComparison.designTokens` → `themingPropsFirst`) — origam oui, les cinq
  concurrents listés non, aucun ne livre de résolveur de thème props-first. La
  conformité DTCG réelle de PrimeVue (PrimeOne 3.0) est préservée dans sa note,
  puisque le tableau ne suit plus cette dimension.
- **Cas d'usage « design-token-driven team » supprimé** (`token_team`) : il
  décrivait une intégration qui n'existe plus.
- **Faiblesses** : « Smaller community » sous-entendait qu'une communauté
  externe existe. Remplacé par l'état honnête — aucune communauté externe à
  ce jour, aucun consommateur externe.

`i18n-check.mjs` PASS (0 chaîne en dur bloquante, 0 écart de parité EN/FR),
eslint propre sur les 5 fichiers, grep dépôt entier sur `designTokens`,
`col_design_tokens`, `why_origam.strengths.tokens` et
`why_origam.use_cases.token_team` : aucune référence périmée restante. Diff
chirurgical, 46 insertions / 56 suppressions sur exactement 5 fichiers. PR
#921.

## [2.18.9] - 2026-09-23

### Fixed — #853 : `OrigamOverlay` sans `inheritAttrs: false` — un warning Vue qui sérialisait le `vnode` de `RouteProvider`, ~4,4 Mo par occurrence

`OrigamOverlay` a un template **multi-racine** (le slot `activator` est frère
du bloc `<template v-if>` qui enveloppe le `<Teleport>`) et forwarde déjà
`$attrs` à la main sur le `<div>` téléporté
(`v-bind="{ ...scopeId, ...$attrs }"`). Sans `inheritAttrs: false`, Vue tente
quand même sa vérification de fallthrough automatique en dev, la trouve
impossible sur une racine fragment/teleport, et émet un
**« Extraneous non-props attributes »** à chaque rendu portant un attribut non
déclaré (`role`, `data-cy`, l'attribut de scope CSS).

La trace de composant de ce warning sérialise les props de chaque ancêtre — y
compris `RouteProvider` (Vue Router), dont le prop `vnode` est **tout le graphe
réactif de la page**, ~4,4 Mo par occurrence, dominé par des `"[Circular]"`
répétés. C'est ce qui gonflait le journal du serveur dev de 1,1 à 5,5 Go,
mesuré pendant #835.

`OrigamOverlay` sert de base à **tout** composant flottant ou téléporté — Menu,
Dialog, Tooltip, Snackbar, Drawer, OtpInputField… — donc un seul
`defineOptions({ inheritAttrs: false })` élimine le mécanisme à sa source
plutôt que chez chaque consommateur. Même famille que #818, où un seul
`inheritAttrs` manquant produisait 12 violations `aria-allowed-attr`.

Serveur `pnpm -F @origam/marketing dev` sans Postgres (le cas le plus
facilement reproductible du ticket), navigation Playwright réelle vers
`/theming` puis 3 clics réels (menu langue, menu thème, bouton Import) :

| | avant | après |
|---|---|---|
| occurrences « Extraneous non-props » | **32** | **1** |
| octets de journal attribuables | **45 967** | **2 111** |
| dumps `RouteProvider` / `vnode` | **7** | **0** |

**Contrôle positif tenu** : le code d'avant a été rejoué avec exactement la
même méthode — même séquence de clics, même serveur, même port — et reproduit
bien le défaut (32 occurrences, 7 dumps), donc la disparition après correctif
n'est pas un artefact de mesure. L'unique occurrence résiduelle ne porte **pas**
sur `RouteProvider` : c'est un warning `data-cy` sans rapport sur
`OrigamCommandPalette`, déjà présent avant.

⚠️ **L'hypothèse initiale du ticket pointait `OrigamSelect` — établie fausse**
en reproduisant en réel : `OrigamSelect` a une racine unique
(`<origam-text-field>`), donc n'est jamais concerné par ce warning. Le
composant fautif est `OrigamOverlay`, atteint ici par les menus langue/thème du
header et le dialogue « Import a theme » de `/theming`.

Non re-mesuré, et dit comme tel : le run « avec base Postgres » (5,5 Go),
coûteux à rejouer — le ticket note déjà que la version sans Postgres est la
plus reproductible et porte le même mécanisme (94,6 % du volume).
`guards` 29/29, `guards:self` 16/16, `vue-tsc --noEmit` sur `packages/ds` 0
erreur, tests unitaires des 10 consommateurs d'`OrigamOverlay` 237/238 (1 skip
pré-existant). Aucune prop, slot ni emit public modifié — donc pas de story ni
de doc à synchroniser. Le ticket reste ouvert. PR #915.

### Fixed — #913 : `/roadmap` affichait 2.17.1 à côté de sa propre version vivante, `/changelog` s'arrêtait à 2.18.0, et le détecteur de dérive était rouge et branché nulle part

Trois retards d'un seul ticket.

**`CHANGELOG.md` — huit sections publiées manquaient.** `[Unreleased]`
empilait ~930 lignes couvrant `2.18.1` → `2.18.8`, toutes déjà sur npm.
Découpées en huit sections datées des tags réels. **L'attribution ne vient pas
du texte** : elle vient de `git diff <tagA>..<tagB> -- CHANGELOG.md` pour
chaque plage, puis d'un `git blame` ligne à ligne du bloc entier — chaque ligne
rattachée au commit qui l'a écrite, chaque commit à sa version. Aucune entrée
reformulée, uniquement déplacée. Comptage, lignes non vides triées et diffées :
**4 012 → 4 020**, le delta expliqué exactement par les 8 en-têtes ajoutés,
un `### Fixed` ajouté pour le lot #871 de la 2.18.4, moins un `---` orphelin.
**Zéro ligne de contenu perdue, zéro ligne réécrite.** Deux défauts de
structure corrigés au passage : le paragraphe « Récolte de deux déprécations »
était séparé de ses deux sections BREAKING par **77 lignes appartenant à un
autre lot** — le défaut « un titre à 60 lignes de son corps » déjà vu ici.

**#411 et #535, publiés dans la 2.18.8, documentés nulle part.** Trouvés en
découpant `[Unreleased]` : les deux lots ont mergé dans la 2.18.8
(`eda18226e` / PR #908, `94e1574c6` / PR #909) sans jamais écrire une ligne de
changelog — `grep -cE '#411|#535' CHANGELOG.md` rendait **0** sur `develop`.
Les deux touchent `packages/ds` : un consommateur les reçoit dans le paquet npm
sans qu'aucune note ne les annonce. Contrairement au reste du ticket, ces deux
entrées sont **rédigées** — depuis les commentaires de fermeture, les PR, et
une relecture du code livré pour chaque affirmation.

**`changelog:generate:check` branché en CI.** Rouge et appelé par aucun
workflow ni hook — **troisième détecteur de dérive non câblé trouvé le même
jour**, après `presets:generate:check` (#903) et le Tier 1 de
`theming-feedback-tokens`. Nouveau job `changelog-check` dans `ci.yml`, son
**propre** job plutôt qu'une étape d'`i18n-check` : celui-là garde la surface
de traduction, celui-ci une constante générée face à un document racine. Il
peut réellement tourner là : le générateur n'importe que `node:fs`,
`node:path` et `node:url` — ni DB, ni build, ni réseau.

**`/roadmap` consomme `useVersion()`.** Le titre rendait la chaîne littérale
« Where 2.17.1 » quinze lignes sous un badge qui lisait déjà `useVersion()` :
**c'est #743 qui recommence**, ce ticket avait corrigé le badge et laissé le
titre. Remplacer le numéro aurait redémarré la même dérive — le titre et la
ligne npm interpolent désormais `{version}`. La valeur `fr` a été remodelée
pour que le placeholder tombe sur la **même ligne** dans les deux langues, la
parité EN/FR d'`i18n:check` restant à **0 écart** (elle passait à 2 avec la
découpe naïve). La **taille de l'archive quitte la phrase où la version est
vivante** : apparier une valeur live et une valeur gelée dans une même phrase
est exactement le défaut de ce ticket.

**Les chiffres de `roadmap.const.ts`, tous datés du 2026-09-15, remesurés** le
2026-09-23, vrais `$?` hors pipe :

| | fichier | mesure |
|---|---|---|
| `guards` | 21/21 | **29/29** |
| `guards:self` | absent | **16/16** |
| tests unitaires | 6 953 / 532 fichiers | **7 187 / 563** |
| couverture | 78 % / 79.9 % | **77.81 % instr. / 79.86 % lignes** |
| spécs e2e | 229 | **254** |
| spécs barrées en CI | 58 | **81** |
| npm | 2.17.1, 1 733 668 o | **2.18.8, 1 858 354 o** |
| composables | 138 | **139** |
| jobs CI | 17 | **20** |

Les `done: false` ont été revérifiées une par une. Une seule ne nommait plus un
manque réel : le balayage a11y par composant **tourne en CI depuis #765** et
`a11y-violations.baseline.json` est désormais `{}` — l'entrée est recadrée sur
ce qui manque vraiment, la couverture focus-trap des overlays, **un seul
composant** (`OrigamDialog`) sur toute la famille. Les cinq autres tiennent,
vérifiées.

Rendu réel, serveur isolé puis tué : `/roadmap` affiche « v2.18.8 — Wave 4
shipped », « Where 2.18.8 / stands. », « origam 2.18.8 » ; `/fr/roadmap`
« Où en est la 2.18.8 / aujourd'hui. » ; **zéro occurrence de `2.17.1`** sur les
deux pages ; `/changelog` part désormais sur 2.18.8 et non 2.18.0. Tous `$?` = 0
hors pipe : `changelog:generate:check`, `guards` 29/29, `guards:self` 16/16,
`lint --max-warnings 0`, `i18n:check`, `pnpm audit`, suite unitaire 7 187
passed. Le ticket reste ouvert. PR #914.

### Internal — #910 : `marketing-no-third-party` sondait `/` PENDANT sa redirection de locale

`packages/tests/e2e/marketing-no-third-party.spec.ts:94`, cas `/`, échouait par
intermittence en CI **sans qu'aucune assertion ne tourne** :
`net::ERR_ABORTED; maybe frame was detached?` et
`Execution context was destroyed, most likely because of a navigation`.
`nuxt.config.ts` déclare `i18n.detectBrowserLanguage.redirectOn: 'root'` — `/`
n'est pas une page finale, c'est le point d'entrée qui déclenche la détection
de locale ; une navigation client peut survenir juste après le `load` initial
pendant que cette détection se termine.

`gotoAndWaitForFonts()` capture les deux signatures transitoires **exactes**
sur `goto` et sur `evaluate`, et attend `page.waitForLoadState('load')` — une
barrière sur l'état de la frame, valable quel que soit l'URL final — avant de
rejouer l'opération **une seule fois**. Une deuxième course, ou une erreur
différente, remonte normalement. ⛔ Aucun `waitForTimeout` ajouté, aucun
timeout relevé — conformément à la mise en garde du ticket sur #889.

Même worktree, même serveur `nuxt dev` isolé, même config que la CI
(`workers: 1`, `fullyParallel: false`), `uptime` relevé avant et après chaque
série :

| | N | échecs | charge (load avg 1 min) |
|---|---|---|---|
| **avant** (3 séries) | 100 | **1** (1 %) | ~5.1 → 7.9 → 6.7 |
| **après** (2 séries) | 250 | **0** | ~5.5 → 6.0 |

**Contrôle positif tenu** : l'unique échec relevé « avant » porte la signature
exacte du ticket. ⚠️ **Écart assumé avec les taux rapportés ailleurs sur ce
flake (20 %, 56 %, 96 % selon les séries citées)** : la mesure locale tombe à
1 %. Le mécanisme est confirmé identique, l'amplitude non — très probablement
parce qu'un serveur `nuxt dev` local déjà chaud élargit beaucoup moins la
fenêtre de course qu'un serveur CI démarré à froid sous charge concurrente.
Le taux CI réel reste **non mesuré**. `/` est délibérément conservée dans
`PAGES`, avec un commentaire disant pourquoi : c'est la seule entrée qui
exécute réellement le chemin de détection de locale, `/fr` étant déjà préfixé.
PR #917.

### Internal — le faux positif `side-tab` sur `OrigamCode`, acté plutôt que laissé à redécouvrir

Le contrôle design signalait `OrigamCode.vue:637` comme « side-tab accent
border ». `.origam-code__row--highlighted` porte
`box-shadow: inset 3px 0 0 var(--origam-code__line-highlight---accent-color)`
— ce n'est pas l'accent latéral d'une carte, c'est le **marqueur de gouttière
d'une ligne de code surlignée**, la convention de tout afficheur de code
(GitHub, Shiki, Prism) ; le retirer supprimerait la seule indication visuelle
qu'une ligne est mise en avant. Deux éléments confirment le déclenchement
collatéral : la ligne date de `9f5a4eea1` (2026-05-16), et le lot #535 qui a
fait réagir le contrôle n'a touché **ni ce fichier ni ce bloc**. Ignore le plus
étroit disponible : `side-tab` sur **ce seul fichier**, via `ignore-value` —
pas un `ignore-rule`, pas un `ignore-file`, qui demandent l'accord du
propriétaire. PR #912.

## [2.18.8] - 2026-09-23

### Fixed — #901 `OrigamBtn` — `calc(auto + 0px)` ramenait `min-width` à `0` sur tous les boutons

`OrigamBtn.vue`, second bloc `<style scoped>`, déclarait sans condition sur
`.origam-btn` `--origam-btn---min-width: calc(var(--origam-btn---width, 36px)
+ var(--origam-btn---density, 0px))`. La feuille (`light.css`/`dark.css`)
déclare `--origam-btn---width: auto`, donc le repli `36px` n'était jamais
atteint et la valeur devenait `calc(auto + 0px)` — invalide au moment de la
substitution dans `min-width` (ligne 563), pas au parse : la propriété
retombait sur sa valeur initiale (`auto` → `0` hors flex), jamais sur le
repli `64px`. Même spécificité `(0,2,0)` que les modificateurs `&--size-*`,
mais déclaré APRÈS eux : les 5 échelons de `size` et `&--icon` étaient donc
tous écrasés — famille de la garde 29 `unitless-zero-in-calc` / #607.

Mesuré en navigateur réel (Playwright + Histoire statique, chromium) :

| | avant | après |
|---|---|---|
| `size=x-small` | `0px` | `36px` |
| `size=small` | `0px` | `50px` |
| `size=default` | `0px` | `64px` |
| `size=large` | `0px` | `78px` |
| `size=x-large` | `0px` | `92px` |
| `density=comfortable` (size=default) | `0px` | `72px` |
| `icon=true` | `28px` (dépendait de `--origam-btn---height` résolue, pas de 0 voulu) | `0px` |

Correctif : `min-width` (l.563) lit désormais directement
`--origam-btn---min-width` (repli `64px`) plutôt que `--origam-btn---width`,
et le second bloc `<style scoped>` ne réécrit plus ce canal (ni
`--origam-btn---min-height`, strictement identique au repli déjà présent
l.566 et jamais déclaré par aucune feuille — retrait vérifié sans effet).

⛔ **Corollaire découvert en réparant** : le nouveau `calc(var(--origam-
btn---min-width, 64px) + var(--origam-btn---density, 0px))` fait
maintenant participer `--origam-btn---min-width` à une addition — et
`&--icon` le posait à `0` NU (`<number>`, pas `<length>`), le même défaut
que celui réparé ici. `OrigamCode.vue` déclarait le même canal en `0` nu
pour son bouton de copie compact (`.origam-code__copy`,
`.origam-code__copy--compact`). Les trois déclarations passent à `0px` —
changement sémantiquement neutre (`0` == `0px` en CSS), guard
`unitless-zero-in-calc` self-testé vert. `token-var-channels` gagne 1 entrée
« canal mort connu » pour `--origam-btn---min-height` (jamais alimenté par
le pipeline de tokens, extension locale volontaire — baseline mise à jour).

**VRT** : mesuré (pas supposé) via `pnpm -F @origam/tests test:vrt:docker`
(image `mcr.microsoft.com/playwright:v1.59.1-jammy` pinnée, seule verdict
valable — cf. `vrt/VRT.md`) — `vrt/btn-variant.spec.ts`, 7/7 verts, **aucune
capture ne bouge**. Les 7 libellés de la matrice (`Text` … `Outlined`, 4 à
8 caractères) dépassent déjà le plancher `size=small` (`50px`) une fois le
padding `12px`×2 ajouté, donc le nouveau plancher ne change la largeur
d'aucun bouton de ce pilote. Aucune baseline à régénérer dans cette PR.

### Fixed — #411 : `OrigamChartMap` faisait **disparaître** contours et pays sous un thème de marque

Ce n'est pas « la couleur ne suit pas le thème ». `borderColor` **était** une
prop déclarée, donc le résolveur d'ADR-005 l'atteignait déjà : un thème
nommant `components['origam-chart-map'].borderColor` posait bien sa valeur.
Le défaut est en aval — la valeur partait **verbatim dans le `stroke` inline
du SVG, sans passer par `resolveColor()`**, contrairement à sa voisine
`lineColor` qui y passait déjà.

Or un intent comme `'success'` **n'est pas du CSS valide pour `stroke`** : le
navigateur ne repeint pas en gris, il **jette la déclaration entière**. Une
marque nommant cette prop ne recevait donc pas un contour mal thémé — elle
n'avait **plus de contours de pays du tout**.

```
- :style="{ fill: country.fill, stroke: borderColor }"
+ :style="{ fill: country.fill, stroke: resolveColor(borderColor) }"
```

**Le jumeau, trouvé en réparant et livré dans la même PR** :
`defaultCountryFill` portait le défaut identique une ligne plus bas
(`fill = props.defaultCountryFill` sans `resolveColor()`, typé `string` nu
face au `TIntent | string` de `lineColor`) — donc les pays **absents du jeu
de données** disparaissaient de la même façon. Vérifié dans le code avant de
le traiter, pas déduit par symétrie.

Les deux props sont retypées `TIntent | string` et passent par
`resolveColor()`, qui laisse traverser les littéraux CSS.

⚠️ **Le défaut de `defaultCountryFill` reste le littéral
`rgba(0,0,0,0.08)`, délibérément.** `resolveColor()` ne rend qu'une couleur
**opaque fixe**, là où ce littéral est un **voile semi-transparent composité
sur le `bgColor` que le graphique peint lui-même** : il s'adapte donc au
clair, au sombre et à un `bgColor` personnalisé. Aucun intent ne reproduit
ça — le retyper « pour la symétrie » aurait échangé un comportement
adaptatif contre un comportement figé. Consigné dans le JSDoc de
`IChartMapProps` et dans la table de la doc. Le défaut de `borderColor`,
lui, passe de `rgba(0,0,0,0.2)` à l'intent `'neutral'`.

⚠️ **Le ticket était périmé aux deux tiers**, revérifié avant d'écrire une
ligne : des trois composants qu'il nomme, `OrigamSelect` était déjà réparé
par `331d9b62` (#456) et `OrigamDatePickerField` par `374858be5` — lequel
citait déjà #411 sans le fermer. Son périmètre à 3 était en revanche exact :
grep des littéraux cités, aucune 4ᵉ occurrence dans le DS.

A/B contre le commit parent, en Vitest (chaîne `style` littérale) **et** en
Chromium réel (`getComputedStyle`) : `borderColor` stable **10/10** ;
`defaultCountryFill` **2/4 rouge avant, 4/4 vert après** en unitaire, rouge
puis vert en navigateur, stable 10/10 sous `--repeat-each=5`. Story, doc,
2 specs TU et 2 specs e2e (ajoutées à `GREEN_SPECS`).

### Fixed — #535 : le contraste syntaxique de `OrigamCode` était sous AA, deux fois plus bas que le ticket ne le disait

⚠️ **Le `4,27:1` du ticket ne se reproduit plus** — `HomeHero` a migré vers
un extrait `bash` qui ne touche que 2 des 8 catégories shiki, toutes deux
déjà conformes. Le défaut sous-jacent, lui, est réel et bien plus large.

Remesuré sur **8 catégories shiki** (mots-clés, ponctuation, chaînes,
commentaires, nombres/variables, fonctions, paramètres, balises) × **8 fonds**
(DS par défaut + 7 thèmes de marque) × **2 modes**, depuis les valeurs hex
littérales réelles (shiki 4.3.1, `*.theme.ts`) :

| | avant | thème shiki seul | **livré** |
|---|---|---|---|
| clair, pire cas | **2,93:1** *(paramètre, `geek`)* | 4,23:1 | **4,77:1** *(commentaire, `glass`)* |
| sombre, pire cas | **2,55:1** *(commentaire, `material`)* | 5,79:1 | **6,77:1** *(mot-clé, `material`)* |

**Le pire cas réel était à 2,55:1 : le ticket sous-estimait son propre défaut
d'un facteur deux.**

**D'où vient la couleur, établi et non supposé.** Shiki peint chaque token via
`--shiki-light` / `--shiki-dark` **inline sur chaque `<span>`**, depuis deux
thèmes figés déclarés dans `consts/Code/code.const.ts`. **Aucun token
`--origam-code---syntax-*` par catégorie n'existe** — déjà établi par #399 /
#661, reconfirmé en relisant le code. La fausse piste signalée dans le ticket
tient toujours : `--origam-color__feedback--success---fgSubtle` (touché par
#524) alimente bien `--origam-code__syntax---string`, mais **ce n'est pas ce
que shiki peint**.

**Aucun token créé, et l'arbitrage a été évité plutôt que contourné.** La
question « faut-il des tokens de syntaxe par catégorie ? » était posée comme
point d'arrêt ; le calcul a montré qu'aucune décision d'architecture n'était
nécessaire :

1. `CODE_LIGHT_THEME` / `CODE_DARK_THEME` → `github-light-high-contrast` /
   `github-dark-high-contrast` — **mêmes paquets shiki, coût de bundle
   inchangé**.
2. `--origam-code---background-color` : `surface---sunken` →
   `surface---raised`, **un token sémantique qui existe déjà par thème**.

Le thème shiki seul ne suffisait pas (4,23:1 en clair) : **il fallait les
deux**.

Nouveau `describe` `Syntax contrast (#535)` dans `code.spec.ts`,
`getComputedStyle` réel sur chaque couleur shiki distincte, clair + sombre —
**3/3 vert**.

**Non vérifié** : les 7 thèmes de marque **via Playwright contre le site
marketing lui-même** — calcul déterministe sur les valeurs source à la place,
le mécanisme CSS étant, lui, vérifié en navigateur réel. VitePress a son
propre pipeline shiki indépendant, hors périmètre. Le seed marketing
(`server/db/seed/const.json`) garde une copie figée des anciens noms de
thème : signalé, **non resynchronisé**, ça demande un re-sync de base séparé.

**Trouvaille annexe** : le `#29` cité dans les commentaires « bugs DS
connus » de `code.spec.ts` ne correspond à aucun ticket — `gh issue view 29`
est une PR dependabot sans rapport. Corrigé dans le commentaire. Même motif
que le `#46` qui a circulé des mois dans la doc de ce dépôt.

## [2.18.7] - 2026-09-23

### Fixed — #607 / #569 : 19 canaux de thème confisqués par le bloc du composant

Un composant qui redéclare un token que les feuilles déclarent déjà rend ce
canal **inatteignable par tout `IOrigamTheme` de marque**. Une custom property
est substituée sur l'élément **qui la déclare**, et l'héritage depuis
`[data-theme="brand-x"]` perd contre n'importe quelle déclaration directe — la
spécificité n'entre même pas en jeu.

**Le motif dominant, mesuré, n'est pas celui que les tickets décrivaient.** Sur
les 503 déclarations scopées visant un token de feuille, **434 sont portées par
un modificateur que le consommateur doit demander** (`&--rounded-large`,
`&--density-compact`) : `useRounded` / `useDensity` n'émettent rien quand la
prop est absente, donc ces règles ne confisquent rien — c'est la logique
PROPS-FIRST du DS en train de fonctionner. La vraie cause commune est plus
étroite : **un modificateur dont la valeur est aussi le défaut de la prop dans
`withDefaults`** (`&--size-default` sur `size: SIZES.DEFAULT`,
`&--density-default` sur `density: DENSITY.DEFAULT`). La classe est alors posée
sur **chaque** instance, et la règle épingle le token à vie.

Les 19 déclarations retirées résolvent toutes **exactement** la valeur de la
feuille, chaîne de `var()` déroulée — `12px` = `var(--origam-space---3)`,
`0.875rem` = `var(--origam-font__size---md)`, `48px` = `var(--origam-space---12)`.
Le rendu par défaut est donc inchangé ; seul le canal redevient atteignable.
(3 seulement sont littéralement identiques : une comparaison de chaînes ne voit
rien, d'où le résolveur.)

- `OrigamAlert`, `OrigamBtn`, `OrigamList`, `OrigamTable`, `OrigamTabs`,
  `OrigamToolbar` — `&--density-default`
- `OrigamBtn`, `OrigamStepper` — `&--size-default`
- `OrigamKbd` — `&--variant-outlined` (`border-color`)
- `OrigamChip` — second bloc `<style scoped>` entier, qui épinglait `density`
- `OrigamTabs` — plus son bloc `<style>:root{}` (#569)

**Preuve navigateur, A/B contre le commit parent** (Chromium, Histoire statique,
thème de marque injecté par `addInitScript` avant le document). Même story, même
liste de classes, sur `--origam-btn---density` que `.origam-btn--density-default`
épinglait à `0px` :

| | avant | après |
|---|---|---|
| `--origam-btn---density` | `0px` | **`24px`** |
| hauteur calculée | 28px | **52px** |

**Changed** — `--origam-btn---height` et `--origam-toolbar---height` lisent
désormais leur échelon (`…---height-md` / `…---height-default`) depuis les
feuilles, dans les quatre fichiers miroirs css/scss. Sans ça l'échelon restait
sans lecteur après le retrait et `token-var-channels` rougissait ; les deux
canaux sont vivants.

**Added** — garde 29 `theme-channel-confiscation` : il ne lève que
l'intersection « règle toujours active » × « valeur identique après résolution
des `var()` », les deux discriminants pinnés par 13 témoins de rappel **et de
précision**. Baseline à **37** entrées : 14 blocs `<style>:root{}` restants
(#569) et 22 surcharges parent→enfant où le canal est **renommé** et non mort
(`OrigamSnackbarGroup` expose `--origam-snackbar-group__item---*` depuis #436,
la famille Media configure ses `.origam-btn` imbriqués). Livraison
**volontairement partielle** : chacune de ces deux familles demande une
migration de feuille composant par composant, avec risque de rendu — donc un
arbitrage, pas un correctif.

### Fixed — #829 : `geek` ET `glass` déclaraient `surface.sunken` PLUS CLAIR que `surface.default` (mode clair)

`sunken` et `default` ne sont pas deux couleurs interchangeables, ce sont des
**rôles** : `sunken` promet une surface encaissée. En mode **clair**, `geek`
déclarait `#fbf5ff` — un ton plus clair que son `default` `#f6f0ff` — donc
tout consommateur demandant un creux recevait un ton **surélevé**.

Mesuré en navigateur réel (Chromium, `/installation`, `data-theme="geek"`,
valeur peinte sur une sonde, pas le littéral du fichier) :

| | avant | après |
|---|---|---|
| `surface---default` | `rgb(246, 240, 255)` L=0.891 | inchangé |
| `surface---sunken` | `rgb(251, 245, 255)` **L=0.930** | `rgb(239, 232, 252)` **L=0.831** |
| relation | **surélevé** ❌ | **encaissé** ✅ |

**Valeur choisie par la grammaire du dépôt, pas à l'œil.** Sur les 5 autres
thèmes clairs corrects, la « profondeur du creux » — contrast(default,
sunken) — va de 1.0487 (`material`) à 1.1001 (`editorial`). `#efe8fc` place
`geek` à **1.0686**, dans cette bande, conserve la teinte lavande et
respecte l'ordre `disabled < sunken < default`.

**Consommateurs** : 41 occurrences de `surface---sunken` dans 20 fichiers de
`packages/marketing/src` (le ticket annonçait « ~30 » ; recompté). La plus
large est `assets/css/themes/_shared.css:88`, qui alimente
`--origam-code---background-color` : vérifié sur les **13** blocs
`.origam-code` de `/installation`, qui passent de `rgb(251,245,255)` à
`rgb(239,232,252)`.

⛔ **La moitié « mode sombre » du ticket n'est pas reproduite, et rien n'y a
été changé.** En mode sombre un creux se lit plus CLAIR que la page, et c'est
déjà le cas : `sunken` L=0.009 > `default` L=0.002. Le ticket la signalait au
motif que `sunken` y dépasse `raised` ; sur cette relation le dépôt n'est pas
uniforme (`apple`, `cartoon`, `editorial`, `material` et `geek` font ainsi,
seuls `ecom` et `glass` l'inversent), donc elle ne constitue pas une règle.

`overlay` n'a **pas** suivi `sunken` : c'est un rôle de remplissage de
composant (chip, avatar, kbd, btn tonal, lignes survolées — 58 occurrences),
pas une surface encaissée, et le bloc sombre de `geek` découplait déjà les
deux.

#### `glass` — même défaut, même mode

Trouvé en relevant les 7 marques pour choisir la valeur de `geek`. `glass`
déclarait `sunken: rgba(255, 255, 255, 0.85)` — **la même valeur que son
`overlay`**. Mesure des pixels **rendus** (capture relue via canvas, donc
compositing réel) :

| | avant | après |
|---|---|---|
| `default` | `rgb(233, 236, 255)` L=0.8453 | inchangé |
| `raised` | `rgb(247, 248, 255)` L=0.9413 | inchangé |
| `sunken` | `rgb(252, 252, 255)` **L=0.9754** | `rgb(226, 229, 249)` **L=0.7905** |

⛔ **« Un verre dépoli éclaircit ce qu'il couvre » ne l'excusait pas, et c'est
le mode SOMBRE de `glass` lui-même qui le prouve.** En sombre, l'identité place
déjà `sunken` (blanc 4 %) ENTRE `default` et `raised` (blanc 5 %) — une
élévation plus faible. En clair elle le plaçait AU-DELÀ de `raised` (blanc 85 %
contre 65 %). La thèse prédirait le même sens dans les deux modes : l'identité
se contredisait elle-même. Ce n'est pas un idiome assumé.

Le correctif **garde la translucidité** sur laquelle l'identité est bâtie (les
consommateurs de `backdrop-filter` voient toujours au travers) et remplace le
blanc par l'encre de la palette à 3 % : `rgba(26, 21, 56, 0.03)`. Profondeur
rendue **1.0653**, contre **1.0591** pour le mode sombre de `glass` lui-même —
la valeur est celle que l'identité utilise déjà, et elle est dans la bande du
dépôt. `overlay` garde le blanc dépoli : c'est un rôle de remplissage de
composant, où « plus opaque qu'une carte » est la bonne lecture glassmorphism.

Non-régression : `audit:dark-contrast` reste à **0 / 1 664**.

Ajouté `packages/tests/TU/marketing/brand-surface-elevation.spec.ts` — **14 cas
(7 marques × 2 modes), tous arbitrés**, aucun sauté : les surfaces translucides
sont **compositées** sur le `default` de leur propre thème, avec l'opération
`over()` de `audit/dark-contrast.audit.mjs`. Accord avec le navigateur à 3
décimales (composite 0.9757 contre pixel rendu 0.9754). Vérifiée ROUGE sur les
valeurs du commit parent, une fois par marque : `geek/light` puis `glass/light`.

## [2.18.6] - 2026-09-23

### Fixed — #818 baseline shrink : les 8 `color-contrast` du DS (8 → 0)

⚠️ **Ce lot porte sur le DS lui-même, pas sur une palette marketing** : il
part dans le paquet npm publié, un consommateur le reçoit.

Recompté sur `a11y-violations.baseline.json` (aucun chiffre repris
d'ailleurs) : **18 violations / 17 clés**, dont **8 `color-contrast`**.
Mesurées par axe-core en navigateur réel (Playwright + Histoire statique,
thème `origamTheme` — celui que `histoire.setup.ts` installe via
`createOrigam()`), elles valaient **15 nœuds** en défaut. Ce ne sont pas 8
défauts : ce sont **3 causes**.

**Cause 1 — une `opacity` décorative délave le TEXTE qu'elle contient**
(3 entrées : `OrigamNumberField`, `OrigamDatePickerField`,
`OrigamDataTableRows`). `opacity` crée un groupe de composition qui
s'applique à tout le sous-arbre, pas au seul trait qu'on visait.
- `OrigamField` : le label flottant est monté DANS
  `.origam-field__outline--notch`, dont l'`opacity: .38` ne visait que la
  bordure. Mesuré : `#6d28d9` à .38 sur blanc → `#c8adf1`, soit **1.96:1**.
  L'alpha passe sur `border-color` (`color-mix`) — trait identique, label à
  pleine opacité : **7.10:1**. Appliqué aux trois variantes (`outlined`,
  `underlined`, `filled`).
- `OrigamDataTable` : `.origam-data-table--loading .origam-data-table-cell`
  voilait aussi les en-têtes. Mesuré : `#6d28d9` à .5 → `#b694ec`,
  **2.38:1**. Remonter l'opacité ne sauve pas la règle (il faudrait ≥ .82,
  ce n'est plus un voile) : le voile épargne désormais les en-têtes, qui
  sont la structure du tableau et non la donnée rafraîchie → **6.52:1**.

**Cause 2 — un premier plan choisi sans regarder la surface réellement
peinte** (4 entrées : `OrigamPicker`, `OrigamDatePicker`,
`OrigamUtilities` ×2). Même famille que #777 (Card) et #514.
- `--origam-picker-title---color` épinglait `text---secondary` (`#525252`)
  quel que soit le fond ; sur un en-tête `bgColor="primary"` (`#7c3aed`)
  cela donnait **1.37:1**. Le token vaut désormais `currentColor` : le
  titre suit le premier plan de sa surface → **5.70:1** sur primary, et il
  s'aligne visuellement sur le reste de l'en-tête.
- `.origam--color-{intent}` lisait `---fg`, le premier plan *sur* la
  couleur (blanc) — donc `.origam--color-primary` peignait blanc sur
  `#fafafa`, **1.04:1** : 5 des 7 pastilles étaient littéralement
  invisibles. Ces classes miroitent désormais `tokenForegroundForIntent()`
  (`---fgSubtle`), c'est-à-dire **la valeur que la déclaration inline du
  même prop `color="{intent}"` applique déjà et qui l'emporte sur la
  classe** : la correction fait converger les deux canaux (cf. #514, « 7
  intents sur 8 rendaient une couleur différente »). 4.81:1 à 6.81:1 selon
  l'intention.
- `.origam--bg-{intent}` porte désormais son premier plan apparié
  (`---fg`), l'appariement que `useColor()` effectue déjà sur le canal
  inline pour `bgColor`. Sans lui, du markup nu héritait de l'encre de la
  page. Les 7 paires sont ≥ 4.5:1 (4.83 → 19.80).

**Cause 3 — un couple en dur réellement insuffisant** (1 entrée :
`OrigamChartRangeSelector`). Le bouton actif peignait blanc sur `#3b82f6`,
**3.68:1**. `#3b82f6` n'appartient à **aucune échelle du DS** (bleu
Tailwind) : c'était une valeur isolée, et c'est elle qui produisait la
violation. Corriger le contraste en gardant une valeur hors échelle aurait
réglé le symptôme en laissant la cause — l'état actif rejoint donc la
convention que `chip--selected`, `pagination__item---active` et `stepper`
appliquent déjà, **la paire complète** :
`--origam-color__action--primary---bg` + `---fg` (**5.70:1**), survol
`---bgHover` + `---fg` (**7.10:1**). Le premier plan passe du token brut
`--origam-color---white` au sémantique `---fg` : l'état sélectionné
devient **atteignable par le theming**, ce qu'un `#3b82f6` en dur ne serait
jamais. Mesuré rendu : `rgb(124, 58, 237)` sur `rgb(255, 255, 255)`.

Baseline : **18 → 10 violations, 17 → 10 clés, zéro `color-contrast`**.
Aucune autre entrée touchée. Formule de contraste reprise telle quelle de
`packages/tests/e2e/token-intent-contrast.spec.ts` (témoins rejoués :
noir/blanc **21.00**, `#767676` **4.54**, `#777777` **4.48**).

⚠️ **Rupture visuelle assumée** (les ruptures sont gratuites sur ce dépôt,
mais celles-ci se voient) : `.origam--color-{intent}` passe du blanc à la
couleur de l'intention ; `.origam--bg-{intent}` impose son premier plan ;
le titre de Picker suit sa surface (sur un Picker neutre il passe du gris
`#525252` à l'encre héritée) ; le bouton actif de `OrigamChartRangeSelector`
passe du bleu au violet de l'identité (`action--primary`), comme tout autre
état sélectionné du DS.

### Fixed — #818 baseline shrink : structure ARIA — `aria-required-parent`/`aria-required-children`/`listitem`/`aria-prohibited-attr` (4 entrées)

Recompté sur `a11y-violations.baseline.json` **après rebase sur `develop`**
(le lot `button-name`/`scrollable-region-focusable` ci-dessous, #892, est
passé pendant ce travail et a déjà fait bouger le compteur : 18/17 → 12/12
avant ce commit) : **12 violations / 12 clés → 8 violations / 8 clés** avec
ce lot. Les quatre entrées traitées ici sont la même famille de défaut vue
sous quatre angles : un rôle ARIA exigeant un parent ou des enfants d'un
rôle précis, et l'arbre rendu ne les fournissait pas.

- **`OrigamCalendar` — `aria-required-parent`** (`role="row"` sans parent
  `grid`/`rowgroup`/`table`/`treegrid`). La ligne d'en-tête des jours
  (`.origam-calendar__weekdays`, `role="row"`) était un SIBLING de
  `.origam-calendar__month-grid` (qui seul portait `role="grid"`), jamais un
  descendant. `role="grid"` + l'`aria-label` du mois sont montés d'un cran,
  sur `.origam-calendar__body--month` (qui enveloppe déjà les deux) ; la
  grille interne redevient un simple conteneur de mise en page. Les lignes du
  mois (`role="row"`, déjà correctement rattachées) ne changent pas de statut.
- **`OrigamListGroup` — `aria-required-children`** (`<origam-list>` /
  `role="list"` ou `"listbox"` sans AUCUN `listitem`/`option` descendant
  lorsque le groupe est fermé — l'activateur porte délibérément aucun rôle,
  ce n'est pas une ligne de la liste). Le groupe entier (activateur + sous-
  liste) est désormais lui-même compté comme UNE ligne de la liste ambiante,
  via un nouveau `groupRole` calculé sur `list.itemRole` : `listitem` en mode
  `list` (seul rôle que `list` autorise comme enfant — vérifié empiriquement
  contre `axe-core@4.13`, `role="group"` y est refusé), `group` en mode
  `listbox` (rôle explicitement autorisé là). Sans liste ambiante (composant
  autonome), aucun rôle n'est posé — un `listitem` hors de tout `list`
  aurait simplement déplacé la violation vers `aria-required-parent`.
  `OrigamListGroupActivator.story.vue` plaçait ses lignes hors du slot
  `#items` (bug de story pré-existant, invisible tant que le wrapper ne
  portait aucun rôle) ; corrigé dans le même commit — sans quoi le nouveau
  rôle aurait cassé la ligne réelle imbriquée (`aria-required-parent` par
  ricochet, capturé en re-testant la suite complète après le fix).
- **`OrigamFileFieldListItem` — `listitem`** (un `<li>` isolé sans `<ul>`
  parent). Le composant réel est toujours monté par `OrigamFileField` dans
  un vrai `<ul>` — la violation venait uniquement de la story qui démontre
  le sous-composant seul, enveloppé dans un `<div>`. Les six Variants de
  `OrigamFileFieldListItem.story.vue` enveloppent désormais le `<li>` dans un
  `<ul role="list">` (le `role="list"` explicite est une marge de sécurité
  contre le bug WebKit qui retire la sémantique de liste implicite quand
  `list-style: none` est appliqué — présent aussi sur le vrai
  `OrigamFileField.vue`, non corrigé ici, aucun outil de la suite ne le
  détecte).
- **`OrigamChartMap` — `aria-prohibited-attr`** (`aria-label` sur un
  `<path>` SVG sans rôle). `:role="country.hasData ? 'button' : undefined"`
  gérait déjà le cas « pays sans donnée », mais `:aria-label` restait posé
  sans condition — un `<path>` sans rôle a un rôle implicite `generic`, qui
  interdit `aria-label`. `aria-label` suit désormais la même condition que
  `role`.

**Preuve** : porte a11y ciblée (`OrigamCalendar`/`OrigamListGroup`/
`OrigamFileFieldListItem`/`OrigamChartMap`/`OrigamListGroupActivator`
Default Variant) verte, `axe-core` réel via Playwright + Histoire statique
(`E2E_STATIC=1`). Contrôle positif exécuté sur `OrigamListGroup` : rôle
retiré → `aria-required-children` NOUVELLE (non baselinée) → `exit 1` réel ;
rôle restauré → vert. Suite a11y complète (218 stories + 8 Variants
d'intention) rejouée après le lot : **226 passed, 0 failed**. Suite unitaire
complète : **7149 passed**. `pnpm -F origam guards` 28/28, `guards:self`
15/15, `type-check` et `pnpm audit` propres.

## [2.18.5] - 2026-09-23

### Fixed — `button-name` et `scrollable-region-focusable` (6 des 18 violations laissées de côté par le lot précédent)

Recompté sur `a11y-violations.baseline.json` avant de commencer (pas repris
d'un chiffre cité ailleurs) : **18 violations / 17 clés**, dont deux familles
explicitement laissées de côté par le lot ci-dessus.

**`button-name` (3, cause commune)** — `OrigamDataTableGroupHeaderRow`,
`OrigamDatePicker`, `OrigamDatePickerControls` rendaient chacun un
`<origam-btn icon="…">` sans `aria-label`/`aria-labelledby`/`title` : un
bouton icône réel, annoncé "button" et rien d'autre par un lecteur d'écran
(`OrigamBtn` avertit déjà de ce cas précis en dev depuis #653, mais ne
fabrique jamais de libellé — cf. son commentaire `isUnnamedIconOnly`, à
raison : un libellé deviné tairait axe sans rien dire à l'utilisateur).
Corrigé à la source de chaque bouton (pas dans `OrigamBtn`, qui n'a pas
l'information sémantique) :
- `OrigamDataTableGroupHeaderRow` — le bouton d'expand/collapse du groupe
  reçoit `aria-expanded` + `aria-label` dynamique (`origam.data_table_group_header_row.{expand_group,collapse_group}`),
  même motif que le correctif `data_table_row.{expand_row,collapse_row}`
  déjà en place sur `OrigamDataTableRow`.
- `OrigamDatePickerControls` — les 3 boutons icône (bascule mois/année,
  précédent, suivant) reçoivent chacun un `aria-label` via `useLocale()`
  (`origam.date_picker_controls.{toggle_year,prev,next}`).
- `OrigamDatePicker::default` en héritait sans bouton icône propre — sa
  Variant par défaut rend `OrigamDatePickerControls`, donc le correctif
  ci-dessus l'assainit aussi ; son AUTRE violation (`color-contrast`,
  hors périmètre) reste dans la baseline.

Nouvelles clés ajoutées à `en.json` ET `fr.json` dans le même commit,
`snake_case` minuscule, aucune chaîne en dur dans les templates.

**`scrollable-region-focusable` (3, cause commune)** — `OrigamInfiniteScroll`,
`OrigamInfiniteScrollIntersect` (dont la story monte elle-même un
`OrigamInfiniteScroll`) et `OrigamSlideGroup` rendent chacun un conteneur
`overflow: auto` sans jamais être atteignables au clavier quand leur contenu
n'a aucun descendant focusable — axe-core l'exige (technique WAI WCAG
SCR29).

⚠️ `tabindex="0"` inconditionnel a été essayé et écarté : `OrigamSlideGroup`
a un seul consommateur réel (`OrigamChipGroup`), qui slotte toujours des
puces focusables — y poser `tabindex` sans condition aurait inséré un arrêt
de tabulation redondant AVANT les items, dégradant le parcours clavier réel
pour corriger un cas de story synthétique. Le correctif retenu conditionne
donc le `tabindex` sur l'ABSENCE de descendant focusable (`focusableChildren()`,
déjà utilisé ailleurs dans le DS) :
- `OrigamInfiniteScroll` — `hasFocusableDescendant` (recalculé par
  `MutationObserver` sur la racine, le contenu s'accumulant en continu via
  `@load`) pilote un `:tabindex` conditionnel sur la racine.
- `OrigamSlideGroup` — `hasFocusableContent` (recalculé dans le même
  `requestAnimationFrame` qui mesure déjà `isOverflowing`) pilote un
  `:tabindex` conditionnel sur `.origam-slide-group__container`, l'élément
  RÉELLEMENT scrollable — distinct de la racine, qui porte déjà son propre
  `tabindex` conditionnel pour un mécanisme sans rapport (proxy de focus
  vers le premier item, cf. `handleFocus`) qu'axe ne peut pas lire ici
  puisque `__container` n'est pas un ancêtre de la racine.
- `OrigamInfiniteScrollIntersect::default` en héritait sans conteneur
  scrollable propre — sa Variant par défaut monte un `OrigamInfiniteScroll`,
  donc le correctif ci-dessus l'assainit aussi.

**Bilan mesuré** : baseline **18 clés/17 violations → 12 clés/12 violations**
(6 clés retirées : `OrigamDataTableGroupHeaderRow`, `OrigamDatePickerControls`,
`OrigamInfiniteScroll`, `OrigamInfiniteScrollIntersect`, `OrigamSlideGroup`,
et `button-name` retiré de l'entrée `OrigamDatePicker` qui garde son
`color-contrast`). Suite `pnpm -F @origam/tests test:a11y` complète (226
tests, catalogue 218/218) : **226 passed**, aucune régression sur les 36
composants à baseline vide. Contrôle positif exécuté sur
`OrigamDataTableGroupHeaderRow` : retirer `aria-expanded`/`aria-label` fait
échouer la porte avec `1 violation(s) a11y NOUVELLE(S) non baselinée(s) —
button-name` (`REAL_EXIT=1`) ; le correctif remis, la suite ciblée repasse
au vert. `pnpm -F origam guards` (28/28), `guards:self` (15/15),
`pnpm -F @origam/tests test:e2e:audit` (3/3) et `pnpm run lint`
(`--max-warnings 0`) verts sur le dernier commit.

**Laissé de côté, délibérément** (12 clés / 12 violations restent dans
`a11y-violations.baseline.json`) : `color-contrast` (8 instances, périmètre
d'autres agents), `aria-required-parent`/`aria-required-children`/`listitem`/
`aria-prohibited-attr` (un défaut chacun, cause non partagée avec ce lot).

## [2.18.4] - 2026-09-23

### Fixed — #818 baseline shrink : `aria-allowed-attr`/`aria-prohibited-attr`/`aria-valid-attr-value` (12 des 25 entrées)

Recompté sur `a11y-violations.baseline.json` (pas repris d'un chiffre cité
ailleurs) : la baseline #818 portait **25 clés / 33 violations** sur 24
composants, dont **12 `aria-allowed-attr`** concentrées sur la famille
`OrigamDataTable*`. Cause commune, pas 12 défauts distincts :
`OrigamTextField` ne posait pas `inheritAttrs: false` alors qu'il
redistribue déjà explicitement chaque attr de fall-through
(`filterInputAttrs` → `rootAttrs` sur `<origam-input>`, `inputAttrs` sur le
vrai `<input>`). Sans ce flag, Vue appliquait EN PLUS le `$attrs` brut sur
la racine `<origam-input>`, qui ne s'y soustrayait pas non plus — doublant
`aria-haspopup`/`aria-expanded`/`aria-controls`/`aria-valuenow`/… sur le
`<div>` wrapper, qui ne porte aucun rôle les autorisant. `role` (prop
déclarée sur `OrigamTextField`) n'atteignait par ailleurs que
`<origam-field>`, jamais le vrai `<input>` — c'est ce défaut exact que le
commentaire `KNOWN_FAILURES` documentait déjà pour `OrigamSelect` (test
`fixme`).

**Correctif à la source** (`packages/ds/src/components/TextField/OrigamTextField.vue`) :
`defineOptions({ inheritAttrs: false })` + `role` désormais aussi lié sur le
`<input>` réel. Élimine, mesuré axe-core en navigateur réel (Playwright +
Histoire statique) :
- `OrigamSelect` — sort de `KNOWN_FAILURES` (`components.spec.ts`), test
  `fixme` → vert.
- `OrigamDataTable`, `OrigamDataTableFooter`, `OrigamDataTableHeaderCell`,
  `OrigamDataTableHeaders`, `OrigamDataTableHeadersCell`,
  `OrigamDataTableRow` — `aria-allowed-attr` disparaît, entrée de baseline
  retirée entièrement.
- `OrigamDataTableGroupHeaderRow`, `OrigamDataTableRows`, `OrigamNumberField`
  — `aria-allowed-attr` disparaît, l'entrée reste pour leur AUTRE violation
  (`button-name` / `color-contrast`), non touchée par ce lot.
- `OrigamDataTableHeadersCellMobile` — `aria-allowed-attr` ET
  `aria-prohibited-attr` disparaissent (même fuite, deux règles axe
  différentes), entrée retirée entièrement.

**Deuxième cause, distincte, deux composants** —
`packages/ds/src/components/ColorPickerField/OrigamColorPickerField.vue` et
`.../DatePickerField/OrigamDatePickerField.vue` posaient un
`aria-haspopup` avec une valeur inventée (`'colorpickerbox'` /
`'datepickerbox'`, jamais un token ARIA valide) sur l'élément
`.origam-field` (via `activator="parent"` d'`OrigamMenu`), sans `role` le
justifiant. Remplacé par `aria-haspopup: 'dialog'` (motif WAI-ARIA « Date
Picker Dialog ») + `role: 'combobox'` sur le même élément — même principe
que `comboboxAriaAttrs` d'`OrigamSelect`. `aria-allowed-attr` ET
`aria-valid-attr-value` disparaissent pour les deux ; `OrigamColorPickerField`
est intégralement retiré de la baseline, `OrigamDatePickerField` y reste
pour son `color-contrast` (non touché).

**Bilan mesuré** : baseline #818 25 clés/33 violations → **17 clés/18
violations**. Suite `pnpm -F @origam/tests test:a11y` complète (226 tests,
catalogue 218/218) : **226 passed**, aucune régression sur les 36
composants à baseline vide. Contrôle positif exécuté : réintroduire l'ancien
comportement fait échouer `a11y — OrigamSelect Default Variant` avec
`aria-allowed-attr`/`aria-prohibited-attr` NON baselinés — la porte capte
la régression, pas seulement l'édition du JSON.

**Laissé de côté, délibérément** (17 clés / 18 violations restent dans
`a11y-violations.baseline.json`, cf. #818) : `color-contrast` (8 instances —
plusieurs agents dédiés au contraste travaillent déjà sur ce périmètre),
`button-name` (3, boutons icône sans libellé — famille distincte),
`scrollable-region-focusable` (3), `aria-required-parent`/`aria-required-children`/
`listitem`/`aria-prohibited-attr` (`OrigamChartMap`, sans lien avec ce
correctif) — un défaut chacun, cause non partagée avec ce lot, non
instruit ici.

### Fixed

- **#871 (clôture) — les 7 dernières violations AA étaient UN défaut de
  palette répété, pas sept défauts de composant.** Mesuré avec
  `packages/tests/audit/dark-contrast.audit.mjs` : **7 / 1 664 → 0 / 1 664**,
  les 8 identités × 2 modes × 2 portées, quatre contrôles verts des deux
  côtés. Exactement **7 lignes changent, aucune ne se dégrade**, et le ratio
  minimum de toute la surface passe de 3.65 à **4.70**.

  Les 7 se répartissaient en deux causes, toutes deux dans
  `packages/marketing/src/themes` — **aucune dans le DS**, qui était déjà à
  zéro :

  | cause | marque · mode | couple | avant | après |
  |---|---|---|---|---|
  | encre héritée du mode clair | `apple` sombre | `#ffffff` → `#000000` sur `#0a84ff` | 3.65 | **5.76** |
  | encre héritée du mode clair | `ecom` sombre | `#ffffff` → `#1a0f0a` sur `#f43f5e` | 3.67 | **5.12** |
  | jeton de rôle inversé | `ecom` clair | `action.primary.bg` → `.fgSubtle` sur la crème | 4.43 | **5.93** |

  **La cause commune.** Le mode sombre ÉCLAIRCIT l'accent de marque — c'est
  la bonne pratique pour une grande surface (`#0071e3` → `#0a84ff` chez
  `apple`, rose-600 → rose-500 chez `ecom`) — mais les deux palettes gardaient
  l'encre `#ffffff` de leur jumeau clair. Or chacune applique **déjà** la règle
  inverse à ses intentions `feedback` : les 4 d'`ecom` et 3 des 4 d'`apple`
  encrent leur accent éclairci avec le `text.inverse` de la palette.
  `action.primary` était la dernière exception. Le badge n'était pas en cause :
  `--origam-badge__badge---{background-color,color}` lit exactement ce couple —
  tout comme `--origam-btn--primary---*`, qui n'est pas dans la sonde et était
  donc en défaut sans être mesuré.

  ⚠️ **On n'a PAS foncé l'accent**, bien que ce soit l'autre levier : chez
  `apple`, `action.primary.bg` sert aussi d'ENCRE (le bloc `components` passe
  ce `var()` en `color` sur `origam-breadcrumb-item`). Le ramener à `#0071e3`
  donnait 4.70 sous du blanc mais faisait tomber le fil d'Ariane à **4.47** sur
  le fond noir — un défaut échangé contre un autre. Vérifié par calcul avant
  d'écrire la moindre ligne.

  La 3ᵉ cause est une erreur de RÔLE : `bg` est un jeton de surface, `fgSubtle`
  la teinte prévue pour être LUE sur une surface neutre. `ecomDarkTheme` posait
  déjà `fgSubtle` ; seul le bloc clair se trompait de jeton. Les deux modes sont
  désormais symétriques.

- **#871 — une 8ᵉ violation, que la sonde ne pouvait pas voir** :
  `material` sombre, `feedback.success`, `#1b5e20` sur `#81c784` = **3.91**
  → `#0d3b10` = **6.32**. La sonde de `dark-contrast.audit.mjs` ne rend qu'UNE
  intention par famille de composant, donc elle ne peint jamais
  `feedback.success`. Trouvée par la spec statique ajoutée ci-dessous. C'est
  l'encre qui était l'intruse, pas le conteneur : les trois autres intentions
  sombres de `material` tiennent 5.79 / 7.70 / 7.71 avec des encres bespoke
  très profondes, `success` était la seule à se contenter du green-900 de la
  rampe.

- **#871 — l'audit lui-même ne démarrait plus.** Son `npx vite build` résolvait
  vite par le PATH, via un lien `node_modules/.bin` qu'un peer auto-installé
  ne garantit pas : sur un `pnpm install --frozen-lockfile` propre,
  `packages/tests/node_modules/.bin/` ne contient que `playwright` et `vitest`,
  et la commande mourait en `127 — sh: vite: command not found`. **L'audit ne
  rendait plus aucun chiffre**, et rien ne le signalait puisque rien ne le
  rejoue en CI. `resolveViteBin()` passe désormais par le realpath de
  `@vitejs/plugin-vue`, ce qui ne dépend ni du PATH ni du hoisting et
  sélectionne la copie de vite que le plugin utilise réellement (deux majeures
  coexistent dans le magasin). Les commentaires qui affirmaient le contraire
  dans les deux fichiers ont été corrigés.

- **#871 — l'état SURVOL était en défaut plus grave encore, et le correctif
  d'encre l'a réglé sans qu'on y touche.** Le survol n'a pas d'encre à lui :
  `--origam-btn--primary---background-color-hover` bascule la surface, mais il
  n'existe **aucun** `--origam-btn--primary---color-hover` (ni de
  `--origam-badge__badge---color-hover`) — l'encre reste `action.primary.fg`
  dans les deux états. Sous l'encre blanche, `apple` sombre y tombait à
  **2.19:1** et `ecom` sombre à **2.69:1** : *pires que n'importe laquelle des
  7 violations comptées*, et invisibles parce que la sonde de
  `dark-contrast.audit.mjs` ne rend que l'état au repos.

  **Aucun `bgHover` n'a été modifié.** La direction du survol n'était pas le
  problème — l'encre l'était. Mesuré sur les deux marques :

  | mode · encre | direction du survol | ratio repos → survol |
  |---|---|---|
  | clair · blanche | fonce | 4.70 → **6.95** / **6.29** ↑ |
  | sombre · blanche *(avant)* | éclaircit | 3.65 → **2.19** / 3.67 → **2.69** ↓ |
  | sombre · foncée *(après)* | éclaircit | 5.76 → **9.60** / 5.12 → **6.99** ↑ |

  La règle n'est donc pas *« le survol doit foncer »* mais **« le survol doit
  déplacer l'accent à l'opposé de la clarté de son encre »**. Les palettes la
  respectaient déjà dans 3 quadrants sur 4 ; le seul cassé l'était par son
  encre. L'idiome « le survol éclaircit », qui est le bon en mode sombre, est
  conservé dans les deux marques.

- **#871 — non-régression : `packages/tests/TU/marketing/brand-palette-contrast.spec.ts`.**
  Les couples `{bg, fg}` littéraux des 7 palettes de marque (14 thèmes) doivent
  tenir AA. L'audit de #871 est un script qu'on lance à la main : rien ne le
  rejoue, donc rien n'empêchait une retouche de palette de ramener ces couples
  en silence. La spec lit les hex **dans l'objet `IOrigamTheme`**, avant toute
  indirection CSS — la règle jsdom/`var()` du `CLAUDE.md` ne s'y applique pas,
  et le navigateur reste l'arbitre de ce qui est peint. Elle embarque ses
  propres garde-fous : les 3 témoins de la formule, un contrôle négatif sur les
  3 couples corrigés, et un plancher de couverture qui rend bruyante une dérive
  du filtre. **Vérifiée ROUGE sur `origin/develop`** : 3 échecs / 14 succès.
  C'est elle qui a trouvé la 8ᵉ violation ci-dessus.

## [2.18.3] - 2026-09-23

#### `v-contrast` était silencieusement inerte sur fond opaque (#869)

La directive `v-contrast`, câblée sur 30 composants, n'émettait **jamais**
rien — ni classe, ni `color: !important`, ni `console.warn` — dès que fond
**et** texte étaient tous deux OPAQUES, c'est-à-dire la configuration par
défaut du DS. Deux ruptures indépendantes dans le code partagé, corrigeant
l'une ne suffisait pas sans l'autre :

1. **`toRgb()`** faisait **toujours** passer la couleur par un aller-retour
   `canvas.fillStyle`, même quand `getComputedStyle` avait déjà rendu une
   chaîne `rgb()/rgba()` exploitable. Le getter `fillStyle` de Chromium
   sérialise toute couleur OPAQUE en hexadécimal `#rrggbb` (seul l'alpha < 1
   ressort en `rgba(…)`), ce qui transformait une valeur déjà utilisable en
   une valeur morte pour `rgbaParts`/`channelsOf`.
2. **`channelsOf()`** extrayait les canaux via `match(/[\d.]+/g)`, taillé
   pour `rgb(r, g, b)` — une suite de chiffres hexadécimaux SANS séparateur
   (ex. `#777777`, six chiffres) s'agrège en UN seul grand nombre au lieu de
   trois, donc `channelsOf` rend `null` sur exactement la forme hex que la
   rupture 1 pouvait encore produire (couleur nommée, `hsl()`, …
   nécessitant légitimement le détour par le canvas).

**Correctif** : `toRgb()` court-circuite désormais le canvas quand l'entrée
est déjà `rgb()/rgba()` (le cas de la quasi-totalité des appels, puisqu'ils
lisent `getComputedStyle`), et le chemin canvas restant convertit son
résultat hexadécimal en `rgb()/rgba()` via un nouveau `hexToRgb()` avant de
le rendre — `toRgb()` ne rend plus jamais de hex. La mécanique de correction
elle-même (forcer noir/blanc, poser `data-origam-contrast-fixed`, journaliser
le ratio) n'est pas modifiée : elle fonctionnait déjà, elle n'était
simplement jamais atteinte.

**Preuve** — `packages/tests/e2e/contrast-directive.spec.ts` (Playwright,
Chromium réel — jsdom n'a pas de `canvas.getContext('2d')` fonctionnel dans
ce dépôt, donc ne peut ni reproduire ni vérifier ce bug) : contrôle positif
(`#777777` sur blanc, 4.48:1, opaque des deux côtés) déclenche désormais la
correction + le `console.warn` ; contrôle négatif (noir sur blanc, 21:1) ne
déclenche rien ; non-régression du chemin translucide (fond composé via
`resolvePaintedBackground`) inchangée. **A/B contre le commit parent** : 4
des 5 tests rougissent sur le code d'avant (le contrôle négatif reste vert
des deux côtés, comme attendu).

⚠️ **Rayon mesuré séparément, pas hérité de #871 — et le chiffre publié par
#871 contenait un artefact, corrigé depuis par #883.** Le chiffrage initial
du ticket (346 violations en mode sombre) datait d'avant #876. #876 avait
d'abord publié **189 → 11** ; en rejouant `audit/dark-contrast.audit.mjs`
avec la VRAIE directive (redirect du stub désactivé) au lieu de sa
reformulation mathématique, seuls **7 `console.warn` réels** se
déclenchaient sur les 32 configurations (30 composants × 8 identités × 2
modes, portées racine + sous-arbre) — écart signalé à l'auteur de #876, qui
l'a reproduit, creusé et corrigé sous #883 : **les bornes AVANT et APRÈS
étaient toutes les deux fausses (185 → 7, pas 189 → 11)**, la même erreur de
mesure existant déjà dans le comptage "avant". Le delta réel (178) n'a
jamais changé.

L'écart venait d'`origam-tooltip__content` (identité `apple`, root + subtree,
light + dark) et, découvert par #883, également d'`origam-bottom-nav` sur la
même identité. Fond réel : `color(srgb 0.898039 0.898039 0.905882 / 0.94)`
(translucide) ; `toRgb()` le résout correctement en `rgb(215, 215, 217)` une
fois composé sur son ancêtre opaque, contre du texte noir : **ratio 14.61:1,
conforme** — vérifié en appelant directement `toRgb()`/
`resolvePaintedBackground()` de la vraie directive sur cette page. La
fonction `parse()` de `dark-contrast.audit.mjs` (une réimplémentation
distincte, pas la directive) ne reconnaissait que `rgba?\(…\)` — elle
ignorait silencieusement cette couche `color(srgb …)`, sautait jusqu'à
l'ancêtre opaque suivant et rapportait à tort un faux "noir sur noir"
(ratio 1.00). **Ce n'était pas un défaut du DS ni de `v-contrast`** — la
même classe de lacune que ce ticket corrige, mais dans un autre fichier. Les
7 restantes (4 `origam-badge__badge`, 3 `origam-breadcrumb-item`) sont
confirmées identiques entre les deux mesures, et `sous 2:1` passe à **0** une
fois l'artefact retiré : plus rien de ce qui reste n'est proche d'invisible.

Non corrigé ici : `dark-contrast.audit.mjs` appartenait à #871/#876, pas à ce
ticket — signalé, reproduit et corrigé séparément sous #883 (ne pas citer
189 → 11, c'était faux des deux côtés).

**Rupture d'API** : aucune — `toRgb`/`channelsOf`/`hexToRgb` restent des
fonctions privées du module, non exportées ; la surface publique
(`setContrastConfig`, `v-contrast` par défaut) est inchangée.

## [2.18.2] - 2026-09-23

### Fixed

- **#871 — le harnais de contraste ne savait pas lire `color(srgb …)`, et
  FABRIQUAIT donc des violations.** Son `parse()` ne reconnaissait que
  `rgb()` / `rgba()`. Un fond qu'il ne sait pas lire n'est pas « ignoré » : il
  est traité comme **non peint**, la remontée d'ancêtres saute l'élément et
  composite contre une couche qui n'est pas celle que voit l'œil. Sur le
  tooltip `apple` — `color(srgb 0.898 0.898 0.906 / 0.94)` sur une surface
  noire — cela donnait du noir sur noir à **1.00** là où le rendu réel est
  ~`rgb(215,215,217)` sur noir. 4 instances (root + sous-arbre × clair +
  sombre), des deux côtés de la mesure.

  `parse()` reconnaît désormais `color(srgb r g b [/ a])`, avec **la même
  expression régulière que `srgbToRgb` dans `contrast.directive.ts`** — la
  vraie directive gérait déjà cette forme, et son commentaire le disait :
  *« design tokens resolve to exactly this form in several themes »*.

  ⛔ **Un quatrième contrôle, parce que le correctif ponctuel ne suffit pas.**
  Le harnais échoue maintenant (`$? = 1`) dès qu'une chaîne de couleur non
  vide lui est illisible, en listant les formes rencontrées. Sans lui, la
  prochaine syntaxe (`oklch()`, `lab()`, résidu de `color-mix()`) décalerait
  le chiffre en silence exactement de la même façon. Contrôle positif du
  garde lui-même : branche `srgb` désactivée → `$? = 1`, 8 formes listées, et
  le compte réaffiche l'ancien **11** ; branche active → `$? = 0`, tout lu,
  **7**.

  ⚠️ #871 listait déjà ce risque sous « non vérifié » — *« les couleurs
  `oklch()` / `color(srgb …)` — aucun token actuel n'en emploie, mais un futur
  thème invaliderait l'instrumentation »*. Un thème le faisait **déjà** au
  moment où la phrase a été écrite. Écart signalé en marge de la **PR #882**
  (#869, `v-contrast`) par l'agent qui rejouait ce harnais avec la vraie
  directive au lieu du stub ; reproduit, remesuré et corrigé ici. Aucun ticket
  propre n'a été ouvert : le défaut est dans l'instrumentation de #871, donc
  il se règle sous #871.

- **#371 (point 3) — le sélecteur « Items per page » du footer
  DataTable n'avait aucun nom accessible**, déjà corrigé par `3f063d727`
  (2026-09-10) — ce commit **citait #371 sans le fermer**, sixième
  occurrence cette semaine du même motif (cf. #570, #682, #537, #371
  point 1, #371 point 2/ADR-005). Re-mesuré ici avant tout travail sur les
  points restants du ticket : le `<span>` visible est désormais associé au
  `<origam-select>` via `aria-labelledby`, et la suite unitaire complète
  reste verte (7120/7120) — aucun code de production retouché sur ce point,
  seule la mesure manquait au tableau.

- **`<OrigamDataTableRow>` ne fuit plus `index` / `mobile` en attributs DOM**
  (#371, point 4). `itemSlotProps()` (`OrigamDataTableRows.vue`) construisait
  la ligne d'item avec deux clés qu'`IDataTableRowProps` ne déclare pas —
  `index`, jamais lu par le composant, et `mobile`, un résidu d'avant
  l'ajout du forwarding de `mobileBreakpoint` (chaque ligne calcule déjà son
  propre `mobile` à partir de ce dernier). Une clé non déclarée tombe dans
  `$attrs`, et le `v-bind="$attrs"` du `<tr>` racine la posait en attribut
  DOM littéral sur **chaque** ligne rendue — `index="0" mobile="false"`.
  Même mécanisme que le point 1 de ce ticket (déjà corrigé, `08c30693a`),
  une famille plus loin. `aria-rowindex`, seul attribut voulu de ce canal,
  continue de passer.

### Added

- **`mobileBreakpoint` a désormais un contrôle de story sur
  `<OrigamDataTable>`** (#371, point 5). La prop — dont le défaut `'xs'`
  corrige un bug de production documenté en commentaire
  (`OrigamDataTable.vue:190-199` : sans lui, `useDisplay` retombait sur le
  seuil global `'lg'` et forçait le rendu mobile empilé sur tout viewport
  sous 1280px) — n'apparaissait dans aucune des 30 Variants de
  `OrigamDataTable.story.vue`. Ajout de la Variant « Prop —
  mobileBreakpoint » (même jeu d'options que celui déjà utilisé par
  `OrigamDataTableRow.story.vue`) et d'une section « Responsive » +
  ligne de table dans `OrigamDataTable.md`.

## [2.18.1] - 2026-09-22

Récolte de deux dépréciations posées "pour la prochaine majeure" avant que le
`CLAUDE.md` n'acte que `3.0.0` est réservé à la séparation en modules et que
les ruptures, elles, ne le sont pas — voir "Work priorities and versioning"
du `CLAUDE.md`. `origam` n'a aucun consommateur : les deux ruptures
ci-dessous partent en **mineure**, sans shim ni période de grâce.

### ⚠️ BREAKING — `click:prepend` / `click:append` retirés d'`IBtnEmits` (#443, #577)

`<OrigamBtn>` n'émet plus `click:prepend` ni `click:append` — ni au niveau du
type, ni au niveau de l'exécution. `IBtnEmits` n'`extends` plus
`IAdjacentEmits`, et les `<span>` `origam-btn__prepend` / `__append` ne
portent plus de `@click` du tout : un clic souris dessus ne déclenche plus
rien.

**Pourquoi cette paire précisément, et pourquoi une suppression plutôt qu'un
correctif.** Les deux émissions n'ont jamais été atteignables au clavier :
l'événement partait d'un `<span>` descendant, alors qu'une activation clavier
synthétise son clic sur la RACINE du composant — l'écouteur posé sur le
descendant ne le voit jamais. Le correctif générique appliqué aux dix autres
consommateurs d'`useAdjacent` (promouvoir la zone en `role="button"` + arrêt
de tabulation) est **illégal** ici : `<OrigamBtn>` rend un `<button>` ou un
`<a>`, et le modèle de contenu HTML interdit à tous deux un descendant de
contenu interactif *et* tout descendant portant `tabindex`. Un
`<button type="button">` imbriqué y est tout aussi invalide. La forme était
fausse, pas seulement le balisage : un contrôle qui possède déjà une action
ne peut pas en héberger une seconde — deux actions sont deux boutons,
composés via `<origam-btn-group>`.

**Ce qui NE bouge PAS** : les slots `prepend` / `append` (`IBtnSlots extends
IAdjacentSlots`) restent intacts, ainsi que les props `prependIcon` /
`appendIcon` / `prependAvatar` / `appendAvatar` — un contenu décoratif ou
informationnel en prepend/append reste parfaitement légitime, seule
l'émission d'un clic disparaît.

**Preuve du comportement retiré** — A/B contre le commit parent, fonctionnel
et pas seulement typé : `packages/tests/TU/components/Btn/OrigamBtn.adjacent-emit-removed.spec.ts`
monte `<OrigamBtn>` avec un écouteur `onClick:prepend` / `onClick:append` et
déclenche un vrai `click` DOM sur la zone. Sur le commit parent, ce même test
appellerait l'écouteur (l'émission déclarée par `IAdjacentEmits` partait
encore) ; sur ce commit, l'écouteur n'est jamais invoqué — vérifié en
rejouant le fichier de spec avant/après le changement, pas seulement en le
lisant une fois vert.

Nettoyage induit : le helper `warnDeprecatedEmit` (`color.util.ts`) et la
constante `ADJACENT_EMIT_REPLACEMENT` (`consts/Btn/btn.const.ts`) sont
retirés — `<OrigamBtn>` était leur seul appelant, et le fichier `btn.const.ts`
devenu vide est supprimé.

**Migration.** Aucun consommateur interne (DS, marketing, stories, docs,
tests) n'utilisait `click:prepend` / `click:append` sur `<OrigamBtn>` —
balayage exhaustif, zéro résultat. Un consommateur externe qui les écoutait
doit remplacer l'action posée sur la zone prepend/append par un second
`<origam-btn>` dans un `<origam-btn-group>`.

### ⚠️ BREAKING — `createOrigam()` nu n'installe plus le thème par défaut (#360)

`createOrigam()` préfixait inconditionnellement chaque install avec le thème
neutre interne `origamTheme` (`[...origamTheme, ...suppliedThemes]`) : même un
appel nu, ou un `themes: []` explicite, recevait quand même les variables CSS
et — surtout — les **props par défaut par composant** (ADR-005,
`components: { 'origam-avatar': { rounded: 'full' }, … }`) de ce thème. Une
application qui n'en voulait pas ne pouvait pas s'en défaire. Ce préfixage est
retiré : `createOrigam()` installe désormais exactement ce qu'on lui passe,
rien de plus.

**Ce qui change concrètement.** Sans `themes`/`theme` explicite,
`createOrigam()` n'injecte plus aucune variable `--origam-*` et le résolveur
de props par défaut (`installThemePropsResolver`, ADR-005) n'a plus rien à
résoudre — chaque composant retombe uniquement sur ses propres valeurs
`withDefaults()`. Concrètement : un `<origam-avatar>` sans prop `rounded`
explicite n'est plus automatiquement circulaire (`rounded="full"` venait du
thème, pas du composant).

**Le thème par défaut reste disponible, à la demande** — `origamTheme`,
exporté par `origam/themes` (déjà public avant cette rupture, aucun nouvel
export nécessaire) :

```ts
// AVANT (2.x) — enregistrait implicitement le thème origam par défaut
import { createOrigam } from 'origam'
app.use(createOrigam())

// APRÈS — le thème par défaut est un choix explicite
import { createOrigam } from 'origam'
import { origamTheme } from 'origam/themes'
app.use(createOrigam({ themes: origamTheme }))
```

**Rayon de souffle mesuré, corrigé dans le même lot** — quatre consommateurs
directs de `createOrigam()` nu trouvés par balayage exhaustif (DS, marketing,
stories, docs, tests) :
- `packages/ds/src/nuxt/module.ts` — le module Nuxt officiel. **Non cassé** :
  son propre `DEFAULT_THEMES` (utilisé quand l'option `origam.themes` du
  consommateur est omise) passe désormais `origamTheme` explicitement à
  `createOrigam()`, préservant à l'identique le comportement de tout
  consommateur Nuxt existant (marketing compris) qui ne configurait rien.
  Seul un `createOrigam()` direct, hors module Nuxt, doit s'adapter.
- `packages/marketing/nuxt.config.ts` — configure `origam.themes`
  explicitement (7 thèmes de marque + un thème `origam` renommé pour le
  playground `/theming`), ce qui **contourne** le fallback du module. Le vrai
  thème neutre non-nommé (celui que `activeDefaultsFor` fusionne toujours en
  premier, avant la marque active) était fourni jusqu'ici par le préfixage
  implicite de `createOrigam()` — invisible dans la config marketing. Il est
  désormais listé explicitement, en premier, dans le tableau `themes`.
- `packages/stories/histoire.setup.ts` — Histoire (utilisé par les ~208
  stories de composants) appelait `createOrigam()` nu ; sans correction,
  chaque story aurait silencieusement perdu les props par défaut du thème
  (avatars carrés au lieu de circulaires, etc.). Passe désormais
  `{ themes: origamTheme }`.
- `packages/docs/.vitepress/theme/index.ts` — les démos de composants live de
  la doc VitePress appelaient `createOrigam()` nu ; même correction.

Les échantillons de code montrés au consommateur (`installation.const.ts` /
`installation.vue` sur le marketing, `guide/usage.md` côté docs) sont mis à
jour pour montrer la forme correcte — un utilisateur copiant l'ancien
exemple aurait obtenu des composants non stylés selon le thème.

**Tests adaptés** (comptés avant correction, comme demandé) — 3 fichiers /
5 assertions reposaient sur l'enregistrement implicite et ont été corrigés
pour installer `origamTheme` explicitement là où le test vérifie précisément
une valeur par défaut issue du thème, ou réécrits pour pinner le NOUVEAU
contrat plutôt que l'ancien :
- `theme-props-resolver.spec.ts` (2 assertions — `origam-radio`/`origam-text-field`
  vs `origam-input` density) ;
- `installed-themes.composable.spec.ts` (describe block entier renommé
  `origam baseline — explicit opt-in only (#360)`, 2 assertions corrigées et
  2 nouvelles ajoutées pour couvrir explicitement le nouveau contrat) ;
- `OrigamChip.spec.ts` (1 assertion — `components['origam-chip'].size`).

**Preuve fonctionnelle** (pas seulement structurelle) —
`packages/tests/TU/origam/createOrigam-bare-no-theme-360.spec.ts` monte un
vrai `<OrigamAvatar>` : sans thème, la classe `origam--rounded-full` est
absente ; avec `origamTheme` passé explicitement, elle est présente — la
même monteuse prouve donc que le harnais peut actionner la prop avant de
conclure qu'elle ne l'est plus par défaut.

### Fixed

- **#871 — le mode sombre ne peignait qu'à moitié dans un sous-arbre thémé.**
  Les feuilles de tokens portent ~1 761 déclarations **dérivées**
  (`--origam-title---color: var(--origam-color__text---primary)`). Une custom
  property est substituée **sur l'élément qui la déclare** ; ce qu'un
  descendant hérite est la valeur DÉJÀ substituée. Le bloc sombre étant ancré
  à la racine (`:root:not([data-theme])[data-mode="dark"]`), un sous-arbre
  `<OrigamThemeProvider mode="dark">` basculait bien les ~60 tokens
  sémantiques — le bloc runtime, lui, émet `[data-mode="dark"]` — mais laissait
  les 1 761 dérivés **gelés** sur les valeurs claires de la racine. Motif
  dominant mesuré : `rgb(10,10,10)` sur `rgb(10,10,10)`, texte et fond
  identiques.

  Les deux feuilles s'accrochent désormais aussi à l'axe `data-mode` :

  ```css
  :root, [data-theme="light"], [data-mode="light"]      { /* clair */ }
  [data-theme="dark"], [data-mode="dark"]:not([data-theme="light"]) { /* sombre */ }
  ```

  Rejoué sur 30 composants × 8 identités × 2 modes × 2 portées (racine ET
  sous-arbre), soit **1 664 instances**, Chromium, contrôles positif et négatif
  verts : **185 → 7 violations AA**, dont sombre **182 → 4** et clair
  **3 → 3** (aucune régression). Les 7 restantes appartiennent toutes aux
  palettes de marque de `packages/marketing`, aucune au DS, et aucune ne
  descend sous 2:1. Harnais : `pnpm -F @origam/tests audit:dark-contrast`.

  ⚠️ **Ces bornes ont d'abord été publiées à `189 → 11`, et les deux étaient
  fausses de 4.** Le parseur de couleurs du harnais ne connaissait pas
  `color(srgb …)`, que la palette `apple` émet : le fond translucide du
  tooltip était pris pour « pas de fond », la remontée d'ancêtres sautait
  jusqu'à la surface opaque et rapportait du noir sur noir à 1.00 — quatre
  violations **fabriquées**, présentes des DEUX côtés de la mesure. Le
  **delta de 178 n'a jamais été faux** ; seules les bornes l'étaient. Détail
  et garde de non-récidive plus bas.

- **#871 — `system-bar` et `tooltip` illisibles en sombre.** Les deux peignent
  une surface sombre dans les DEUX modes (`neutral---700` / `neutral---800`)
  et lisaient `text---inverse`, qui vaut blanc en clair et **encre** en
  sombre : 1.91:1 et 1.31:1. `dark.css` lit maintenant `text---primary` ;
  `light.css` est inchangé.

- **#871 — `bottom-nav` peignait une dalle claire dans une UI sombre.** Son
  fond était épinglé à la primitive `neutral---200` (#e6e6e6) dans les deux
  modes, sous un `text---primary` presque blanc (1.03:1). En sombre il passe
  au token sémantique `surface---overlay`. Le clair est inchangé.

### Changed — ⛔ RUPTURE (documentée, assumée)

- **Les feuilles de tokens ne sont plus ancrées à `:root`.** Un consommateur
  qui avait contourné le gel ci-dessus en re-déclarant lui-même des variables
  de composant dans un sous-arbre `[data-mode]` voit désormais la feuille les
  déclarer aussi, en (0,1,0) côté clair et (0,2,0) côté sombre. Son bloc de
  contournement doit donc être au moins aussi spécifique, ou être retiré.

  Concrètement dans ce dépôt : `packages/marketing` embarque
  `ORIGAM_COMPONENT_RESET_LIGHT/DARK` (`themes/origam-reset.generated.ts`),
  une re-déclaration GÉNÉRÉE de ~2 700 variables de composant, écrite
  exactement pour ce défaut. Elle est maintenant redondante — **elle n'a pas
  été retirée ici**, faute de mesure sur le rendu du site.

  Ce qui NE change pas : `data-theme="light" data-mode="dark"` reste clair
  (l'axe marque gouverne quand les deux se contredisent, règle #807),
  `data-mode="light"` sous un OS sombre reste clair (#794), et une marque
  claire continue de gagner sur la feuille par l'ordre source.

### Documentation

- `CLAUDE.md`, section *Multi-theme* : la note qui affirmait que le bloc
  auto-mode ne porte que **11** déclarations est **fausse** — recompté en
  parsant la feuille le 2026-09-22, les deux blocs en portent **2 731**
  chacun. L'affirmation décrivait un état antérieur à #794 que plus rien ne
  remesurait.

## [2.18.0] - 2026-09-19

80 commits depuis `v2.17.1`. L'essentiel est du **correctif** : des tokens qui
ne peignaient rien, des props déclarées et inertes, et une famille de défauts
d'accessibilité où le clavier n'actionnait pas ce que la souris actionnait.

> ### ⛔ DÉROGATION, LA DEUXIÈME — cette version MINEURE porte 2 ruptures d'API
>
> Comme la `2.17.0` avant elle, cette version mineure embarque des ruptures :
> `BG_FG_ROLE.DISABLED` et le retrait du sous-chemin `origam/services`, toutes
> deux détaillées ci-dessous. Le versioning sémantique imposerait une
> **majeure**. C'est de nouveau une **décision explicite du mainteneur** —
> le numéro `3.0.0` est réservé à la séparation en modules.
>
> Ce bandeau ne demande aucune permission : **il documente**. Un consommateur
> épinglé en `^2.17` reçoit ces deux ruptures **sans les avoir demandées**, et
> il doit pouvoir le lire ici plutôt que de le découvrir à l'exécution.
>
> Les deux recettes de migration sont dans leurs entrées. Elles sont vides
> toutes les deux — rien ne pouvait peindre, rien ne pouvait résoudre — mais
> l'une resserre un type pour de bon, et l'autre retire une porte déclarée.
>
> Le décompte cumulé est désormais de **10 ruptures entrées par deux versions
> mineures**. La note rétrospective plus bas les énumère une par une.
>
> Suivi de remédiation : **#717** (ouvert, non tranché).

### ⚠️ BREAKING — `BG_FG_ROLE.DISABLED` removed (#823)

`BG_FG_ROLE` is part of the published surface — it is re-exported by
`origam/enums` (and reachable directly as `origam/enums/Commons/color.enum`
through the `./*` catch-all). Verified on the BUILT artefact, not inferred
from the export map: `import { BG_FG_ROLE } from 'origam/enums'` now yields
`['default', 'hover', 'active']`. The derived `TBgFgRole` (`origam/types`)
narrows with it, so a consumer annotating a variable `TBgFgRole` and
assigning `'disabled'` stops compiling.

**No rendering changes.** The member was declared and **never passed**:
`useColorEffect` and `useStateEffect` both derive `bgRole` from `isHover` /
`isActive` alone, and every other call site passes the literal `'default'`.
Measured in Chromium against the prebuilt Histoire — 70 story/variant
captures, 801 computed `background-color` / `color` readings across the ten
component families that consume those composables — the before and after
dumps are byte-identical, with a hover positive control that moves
(`rgb(124,58,237)` → `rgb(109,40,217)`) in both.

**Why remove rather than declare the eight missing tokens.** The `disabled`
rung resolved `--origam-color__feedback--{success,warning,danger,info}---bgDisabled`
and `---fgDisabled` — eight names **no sheet declares**, with **no fallback**.
`docs/integrations/theming-authoring.md` already documents `feedback.*` as
having no `*Disabled` slot; only `action.*` does. A `var()` that fails at
computed-value time does not yield: the declaration has already won the
cascade, becomes `unset`, and **erases** the surface (the #813 / #568
mechanism). The member was therefore an armed trap — the first caller to
pass `'disabled'`, which the `tokenStylesForIntent(intent, role)` signature
openly invited, would have wiped eight surfaces with every guard green.
Disabled is an opacity veil in this DS, never a token swap.

Guard 28 `ts-token-refs` drops from **20** baselined dead-channel entries to
**12**. Negative control run: pre-fix code against the trimmed baseline
reports exactly those 8 as NEW and exits 1.

**Migration.** There is none to write, because nothing could have been
painting: any consumer passing `'disabled'` was already emitting undeclared
`var()` references. Use the disabled opacity veil the components already
apply, or declare the eight `feedback.*` slots in your own theme and pass a
bespoke `bgColor`.

### ⚠️ BREAKING — le sous-chemin `origam/services` est retiré de la map `exports`

**Il ne résolvait déjà plus.** C'est une rupture de *contrat déclaré*, pas de
comportement : la map annonçait une porte qui ne menait nulle part, et elle
cesse de l'annoncer.

`packages/ds/package.json` déclarait
`"./services": "./dist/src/services/index.js"` alors que
`packages/ds/src/services/` n'existe plus. Le répertoire a été **renommé en
`classes/`** par `63120a402` (`refactor(ds)!: services/ -> classes/`, le
2026-08-19) : les trois fichiers sont devenus
`src/classes/Commons/{box,circular-buffer,date-adapter}.class.ts` et
`src/services/index.ts` a été supprimé. **L'entrée `exports`, elle, est
restée** — et a donc été publiée morte dans `2.16.0`, `2.17.0` et `2.17.1`.

Mesuré contre le `dist` construit, avant retrait : `import 'origam/services'`
lève `MODULE_NOT_FOUND` sur `dist/src/services/index.js`. Le `build` le
signalait d'ailleurs à chaque passage, dans un avertissement que personne ne
lisait : `Potential missing package.json files: … dist/src/services/index.js`.
Cet avertissement **disparaît** avec l'entrée — c'est le témoin du retrait,
et il est passé de 1 occurrence à 0 sur le build de cette release.

**Migration.** Aucune, au sens strict : un `import 'origam/services'` échouait
déjà, donc aucun code en état de marche ne peut en dépendre. Vérifié sur le
dépôt entier avant le retrait — `packages/marketing`, `stories`, `docs` et
`tests` compris : **zéro import réel**. La seule référence restante était un
alias Vite inerte dans le `nuxt.config.ts` du site vitrine, qui pointait lui
aussi sur le répertoire disparu ; il est retiré dans le même commit.

⚠️ Et il faut être précis sur ce qui change, parce que l'attente naturelle est
fausse : **le code d'erreur ne change pas**. On pourrait croire qu'un
sous-chemin retiré d'`exports` lève désormais `ERR_PACKAGE_PATH_NOT_EXPORTED` ;
mesuré, ce n'est pas le cas — le catch-all `"./*"` **reprend** le sous-chemin
et le renvoie vers `dist/src/services`. Le consommateur voit donc toujours
`MODULE_NOT_FOUND`, seule la cible résolue change :

| | sous-chemin résolu vers | code |
|---|---|---|
| `2.17.1` | `dist/src/services/index.js` (l'entrée déclarée) | `MODULE_NOT_FOUND` |
| `2.18.0` | `dist/src/services` (le catch-all) | `MODULE_NOT_FOUND` |

C'est exactement le comportement observé sur `themes-all`, retiré en `2.17.0`.
Ce qui est rompu ici est donc le **contrat déclaré**, rien d'autre : le paquet
cesse d'annoncer une porte qu'il n'a pas.

⚠️ **À savoir, et non corrigé ici** : la surface qui a remplacé `services/`
n'est pas exportée non plus. `origam/classes` ne résout pas — le catch-all
l'envoie vers `dist/src/classes`, un **répertoire**, et l'ESM refuse l'import
de répertoire (`ERR_UNSUPPORTED_DIR_IMPORT`). Seul `origam/classes/index.js`,
explicite, fonctionne. Déclarer proprement `"./classes"` est un **ajout** de
surface, pas un retrait : ça ne relève pas de cette release.

### ⛔ NOTE RÉTROSPECTIVE — écrite le 2026-09-19 : les 10 ruptures d'API entrées par des versions MINEURES

Cette note est ajoutée **après coup**, et ne modifie aucune entrée passée.

**Ce qu'il faut dire d'emblée : la `2.17.0` n'aurait pas dû être une mineure.**
Elle a embarqué **8 ruptures d'API**, et la `2.18.0` en ajoute **deux** — la
neuvième et la dixième. Un consommateur épinglé en `^2.16` a reçu les huit
premières **automatiquement, sans action de sa part**, et son build a pu casser
sans avertissement. Les deux dérogations sont documentées et assumées (note en
tête de chaque section, ticket de remédiation **#717**) — mais une dérogation
documentée reste une dérogation, et un `^2.16` qui casse reste un `^2.16` qui
casse.

Le détail complet de chaque rupture, avec ses mesures navigateur, vit dans la
section `[2.17.0]` plus bas. Ce qui suit est l'**index vérifié** : chacune a été
recontrôlée sur le code de cette release (`HEAD` = `2aca4db6d`) avant d'être
écrite ici, parce que plusieurs tickets de ce dépôt portaient des chiffres
périmés.

| # | Rupture | Vérifiée sur le code de 2.18.0 |
|---|---|---|
| 1 | `aspect-ratio` CSS remplace le hack `__sizer` | confirmée |
| 2 | `inline` retirée d'`IResponsiveProps` | confirmée |
| 3 | `label` retirée d'`IValidationProps` | confirmée |
| 4 | échelle `max-width` d'`OrigamContainer` réalignée | confirmée |
| 5 | 88 paires typographiques mortes retirées | confirmée, le 88 se recompte |
| 6 | props plates `hover*` / `active*` retirées | confirmée, **titre d'origine inexact** |
| 7 | `origam/tokens/{css,scss}/themes-all` retirés | confirmée sur le `dist` construit |
| 8 | 206 custom properties retirées des feuilles livrées | confirmée, **octets d'origine faux** |
| 9 | `BG_FG_ROLE.DISABLED` retiré (2.18.0) | confirmée sur le `dist` construit |
| 10 | `origam/services` retiré d'`exports` (2.18.0) | confirmée sur le `dist` construit |

**1. `aspect-ratio` CSS remplace le hack `__sizer`.**
L'enfant `__sizer` (`padding-block-end` en pourcentage) et la marge de rappel
sur `__content` ont disparu de `OrigamResponsive`, `OrigamImg`,
`OrigamCarouselItem` et `OrigamVideo` ; `aspect-ratio` résout désormais l'axe
manquant **dans les deux sens**. *Ce que vous devez faire* : si vous posez une
`height` explicite et que vous vouliez garder la pleine largeur, posez aussi
`width` (`width="100%"`) — sinon la largeur est maintenant contrainte par le
ratio.

**2. `inline` retirée d'`IResponsiveProps`** (donc de `<OrigamResponsive>`,
`<OrigamImg>`, `<OrigamCarouselItem>`). *Ce que vous devez faire* : rien dans le
cas courant. L'attribut résiduel retombe dans `$attrs` et atterrit inerte sur la
racine. La prop réduisait la largeur à `0` : elle ne peignait rien qu'on puisse
regretter.

**3. `label` retirée d'`IValidationProps`** (donc de `<OrigamInput>`).
*Ce que vous devez faire* : rien pour Checkbox, Switch, TextField, RatingField,
SliderField, RadioGroup — ils gardent leur `label`. Si vous passiez `label` à un
`<origam-input>` nu, c'était déjà un no-op (zéro `<label>` rendu) : déplacez-le
sur le contrôle placé dans le slot.

**4. Échelle `max-width` d'`OrigamContainer` réalignée sur les tokens.**
`900/1200/1800/2400px` → `768/992/1280/1440px`, aux mêmes seuils de viewport
(`960/1280/1920/2560px`). *Ce que vous devez faire* : c'est un **changement
visible de largeur**, pas un no-op. Si vos maquettes reposaient sur l'ancienne
échelle, surchargez `--origam-container---max-width-{md,lg,xl,xxl}`.

**5. 88 paires (composant, prop) typographiques mortes retirées sur 40
interfaces.** `fontFamily` / `fontWeight` / `lineHeight` / `letterSpacing` là où
aucune règle CSS ne les relisait. `fontSize` n'a pas été touché.
*Ce que vous devez faire* : le rendu ne bouge pas (ces props ne peignaient rien),
mais **le type se resserre** — un `<origam-btn font-family="…">` cesse de
compiler. Passez par les tokens de typographie, ou par `:style`.
*Recompté pour cette note* : 84 retraits déclarés en direct + 4 hérités par
`IOtpInputFieldProps` (passé à `Omit<…>`) = **88**. Le total de paires
typographiques déclarées passe de **212 à 129**. Rien n'est revenu depuis.

**6. Props plates par état retirées.** ⚠️ **Le titre de l'entrée `[2.17.0]` est
inexact** et cette note le corrige plutôt que de réécrire l'entrée : il liste
`hoverBgColor` **deux fois** et omet `hoverColor`. Les quatre props réellement
retirées sont `hoverColor`, `hoverBgColor`, `activeColor`, `activeBgColor` — le
corps de l'entrée, lui, les cite bien toutes les quatre.
⚠️ Deuxième correction : le corps annonce `Pagination`, `Field`, `DataText`,
`DataTitle` comme « les derniers déclarants » — il y en avait **cinq** :
`ISelectionControlProps` déclarait `activeColor` / `activeBgColor` en `2.16.0`
et n'est pas mentionné. *Ce que vous devez faire* : passez l'override comme clé
des props objet `hover` / `active`.

**7. `origam/tokens/css/themes-all` et `origam/tokens/scss/themes-all`
retirés.** *Ce que vous devez faire* : importez les feuilles nommées
(`origam/tokens/css/light`, `.../dark`, `.../primitive`, `.../utilities`) ou
`origam/styles`, qui les agrège. ⚠️ Le catch-all `"./*"` de la map `exports` ne
rattrape pas ces sous-chemins : il les envoie vers `dist/src/tokens/…`, qui
n'existe pas. Vérifié par résolution réelle contre le `dist` construit de cette
release : les deux lèvent `MODULE_NOT_FOUND` sur
`dist/src/tokens/{css,scss}/themes-all`.

**8. 206 custom properties retirées des feuilles de tokens livrées.**
Ces propriétés venaient de 12 fichiers `tokens/component/*.json` qu'aucun
composant ne lisait. ⚠️ **C'est bien une rupture pour un consommateur**, et non
un remaniement de sources internes : mesuré nom par nom, **206/206 étaient
déclarées dans `light.css` et dans `dark.css` en `2.16.0`, et 0/206 le sont
aujourd'hui** — or ces deux feuilles sont dans le paquet publié. *Ce que vous
devez faire* : si vous surchargiez l'une d'elles, la déclaration n'a plus de
base ; redéclarez-la dans votre propre thème.
⚠️ Troisième correction : les tailles d'octets annoncées dans l'entrée
`[2.17.0]` (`light.css 187293 → 171736`, `dark.css 380189 → 348663`) **ne se
reproduisent pas**. Remesuré : `2.16.0` = 187 468 / 380 549 octets ; aujourd'hui
= 193 455 / 376 376. `light.css` a même **grossi** depuis, d'autres travaux
ayant touché les feuilles entre-temps. Le chiffre qui tient est 206/206 → 0/206,
pas les octets.

**9. `BG_FG_ROLE.DISABLED` retiré** — la neuvième, livrée par cette `2.18.0`.
Détail complet en tête de cette section. *Ce que vous devez faire* : rien au
rendu ; retirez `'disabled'` de toute variable annotée `TBgFgRole`.
⚠️ Le numéro **#823 cité par le commit est indirect** : ce ticket porte sur les
références `var()` assemblées en TypeScript qu'aucune garde ne voyait. Le
retrait de ce membre est une **trouvaille** de la garde livrée sous ce ticket,
pas son objet. Aucun ticket dédié n'existe pour cette rupture.

**10. `origam/services` retiré de la map `exports`** — la dixième, livrée par
cette `2.18.0`. Détail complet en tête de section. *Ce que vous devez faire* :
rien. Le sous-chemin ne résolvait déjà pas, et le dépôt entier a été balayé
avant le retrait — zéro import réel. C'est le contrat déclaré qui est rompu,
pas un comportement.

**Ce que cette note ne fait pas.** Elle ne publie pas de guide de migration
`v2.16 → v2.18` consolidé, ne déprécie pas `2.17.0` sur npm, et ne mesure pas le
nombre de consommateurs externes réellement exposés. Ces trois options sont
listées dans **#717**, qui reste **ouvert** et attend une décision.

### Added

- **Cinq symboles publics redeviennent importables** (#844). `useHotkey` et
  `useAudioPlayer` depuis `origam/composables`, `IMessageProps` depuis
  `origam/interfaces`, `TOrigamAvatarGroup` et `TOrigamSystemBar` depuis
  `origam/types`. Ils existaient dans les sources mais aucun barrel ne les
  réexportait : un `import { useHotkey } from 'origam/composables'` échouait en
  `MISSING_EXPORT` au bundling, et les trois types en `TS2724` / `TS2305`.
  Vérifié par import réel contre le `dist` construit, pas par lecture de la map
  `exports`.
  Le sixième réexport que demandait le ticket, `IHotkeyOptions`, n'a **pas** été
  ajouté : il est atteignable depuis `origam/interfaces` depuis 2025, l'ajouter
  aurait dupliqué un export existant.
  ⚠️ Au passage, le fichier vide `types/Commons/locale.type.ts` (1 octet, zéro
  symbole) a été supprimé : le sous-chemin profond
  `origam/types/Commons/locale.type` ne résout plus. Il n'exportait rien, donc
  aucun symbole ne disparaît.

- **Nouveau type public `TAnyString`** (`origam/types`), qui remplace l'idiome
  `(string & {})` sur 6 unions exportées (`data-table-header`, `theme.type`,
  `sheet.type`, `activator` ×2, `scroll`, `date-picker-month`). Purement
  nominatif : la sémantique de l'union est identique, l'autocomplétion des
  littéraux nommés est préservée.

- **`<OrigamRatingFieldItem>` émet `change` et `keydown`**, deux emits publics
  nouveaux, nécessaires pour que la navigation clavier native atteigne le modèle
  (#812).

- **La référence des composables couvre enfin `Commons`** (#599, #600, #601).
  Trois lots, 80 symboles documentés sur 39 pages : thème / couleur / style,
  dimension / espacement / forme, puis état / interaction / cycle de vie. Chaque
  table est **mesurée** sur les symboles réels, jamais recopiée d'une bannière —
  ce qui a mis au jour des pièges d'API que la documentation annonçait à
  l'envers, et qui valent pour tout consommateur :
  `useRounded` — `rounded-top-left="0"` est un **no-op** (la chaîne `"0"` n'a pas
  d'unité), `rounded="4px 8px"` n'émet rien, et l'ordre à 4 valeurs est
  TL/TR/BL/BR — ni celui de CSS, ni celui de `useMargin` ;
  `useMargin` / `usePadding` — `margin="1.5rem"`, `margin="auto"` et
  `margin="8px 16px 24px"` n'émettent **rien**, en silence, alors que
  `margin-top` accepte les trois ;
  `useBorder` — la forme tableau émet une classe portant la virgule
  d'`Array.toString` et aucune largeur ;
  `useSize` — `useSize(ref(24))` est inerte, `size="zzz"` émet `width: zzz`
  sans avertir.
  Ces comportements ne changent pas dans cette release : ils sont désormais
  **écrits**. La documentation n'est pas livrée dans le paquet npm.

### Fixed

#### Thème et tokens — des déclarations qui ne peignaient rien

- **Le bundle publié n'avait aucun mode sombre automatique** (#794).
  `dark.css` portait bien son bloc `@media (prefers-color-scheme: dark)`, mais
  son jumeau `_dark.scss` ne l'avait pas — or `origam/styles` résout vers
  `main.css`, **compilé depuis le SCSS**. Un consommateur qui importait
  `origam/styles` et n'épinglait rien restait en clair sur un système en
  sombre, pendant que la documentation affirmait le contraire. Le bloc est
  désormais dans les deux sources, et une garde (`token-twins`) échoue
  maintenant sur toute divergence CSS/SCSS. Mesuré sur le `dist` de cette
  release : `main.css` contient
  `@media(prefers-color-scheme: dark){:root:not([data-theme]):not([data-mode]){…}}`,
  et ce bloc porte **2 731 déclarations** — exactement autant que le bloc
  explicite. C'est un thème sombre complet, pas un sous-ensemble.
  Le correctif hérité a été **resserré** en cours de route : `:root:not([data-theme])`
  seul repeignait en sombre une page ayant épinglé le clair sur l'axe
  `data-mode`, c'est-à-dire la forme exacte que produit `useTheme()`. D'où le
  second `:not([data-mode])`.

- **`data-mode="dark"` seul peint désormais le thème sombre** (#807).
  Les feuilles statiques n'émettaient **aucune** règle `[data-mode]` : seule la
  matrice de thème injectée en JS par `createOrigam()` en produisait. Un
  consommateur appelant `useTheme().setMode('dark')` sans thème de marque
  enregistré obtenait `<html data-mode="dark">` et **restait en clair**.
  Le sélecteur du bloc `[data-theme="dark"]` est élargi à
  `:root:not([data-theme])[data-mode="dark"]` — même spécificité, disjoint sur
  l'attribut, donc jamais en concurrence avec le bloc `@media`.
  `data-theme` reste prioritaire dès qu'il est posé : `data-theme="light"` +
  `data-mode="dark"` reste clair. Mesuré en Chromium, `rgb(255,255,255)` →
  `rgb(10,10,10)`. Vérifié à nouveau sur le `dist` de cette release : la règle
  est là, et elle porte **2 731 déclarations** de tokens — le jeu sombre
  complet, obtenu en élargissant la liste de sélecteurs plutôt qu'en dupliquant
  un troisième bloc de 170 Ko.

- **`elevation="2xl"` et `"3xl"` n'effacent plus l'ombre du composant** (#813).
  `ORIGAM_SHADOW_RUNGS` accepte huit échelons, les feuilles n'en déclarent que
  six : ces deux-là émettaient un `var()` **nu** sur un token inexistant. Un
  `var()` qui échoue au calcul ne cède pas la main — la déclaration a déjà gagné
  la cascade, devient `unset`, et **efface** l'ombre du composant. Une prop
  censée renforcer l'ombre détruisait celle qui existait : `none` →
  `rgba(0,0,0,.2) 0 11px 15px -7px…`, `md` et `xl` inchangés comme témoins.
  ⚠️ **Contrat assumé** : `2xl` et `3xl` rendent désormais **exactement comme
  `xl`**. Ils cessent d'effacer, ils ne deviennent pas deux échelons
  supplémentaires. Le repli deviendra inerte de lui-même le jour où ces deux
  tokens seront déclarés.

- **Un `0` sans unité ne jette plus la déclaration qui le contient** (#568,
  #800). `calc(36px + 0)` est **invalide** en CSS — le zéro nu est un `<number>`,
  pas une longueur — et quand la valeur transite par un `var()`, la déclaration
  gagne la cascade puis devient `unset` : elle **écrase** au lieu de céder.
  Mesuré en Chromium, avant → après : hauteur d'`<OrigamBtn>` et
  d'`<OrigamBtnGroup>` `0px` → `36px` ; `max-width` du label de champ `none` →
  `100%` (largeur rendue `1000px` → `300px`) ; `row-gap` du field `normal` →
  `8px`. Le cas du label **n'était pas latent** : son `max-width` était mort
  pour tous les champs du catalogue.
  ⚠️ Le ticket #800 annonçait **trois** champs vivant de cette erreur ; la mesure
  en trouve **un** (`<OrigamOtpInputField>`, `0px` → `4px`). `ColorPickerField`
  et `NumberField` tirent leur `padding` d'une règle sans `max()`, où un zéro nu
  est valide. Le plancher de dégagement des coins devient un canal explicite
  (`--origam-field---corner-clearance`) plutôt qu'un effet de bord.

- **L'en-tête collant de `<OrigamDataTable>` colle** (#840). Le calcul du `top`
  lisait `--origam-table-header-height`, déclaré nulle part et sans repli : le
  `var()` nu **effaçait** le `top`, donc `sticky` n'accrochait rien. La hauteur
  est désormais dérivée du remplissage sensible à la densité — mesuré
  `compact` 32 px, `default` 44 px, `comfortable` 56 px — avec un repli explicite.
  À savoir : `sticky` n'agit que si `<OrigamDataTable>` reçoit sa propre
  `height` ou `maxHeight`, ce qui est désormais documenté.

- **`--origam-color__text---primary` résout la valeur qu'il annonce** (#615).
  Il rendait `#0a0a0a` alors que toutes ses déclarations pointaient
  `neutral-900` (`#171717`) : la déclaration gagnante n'était pas une feuille,
  mais le thème runtime injecté en JS. Ce n'était pas un simple écart de
  documentation — sous `<OrigamThemeProvider theme="light">`, le sous-arbre ne
  matche plus `:root`, et **le même thème peignait deux couleurs de texte**
  (`#0a0a0a` à la racine, `#171717` dans le sous-arbre). Sur les 2 892 tokens
  comparés entre thème runtime et feuilles, 268 divergeaient ; ce seul correctif
  en règle 89.

- **Cinq paires couleur de texte / fond d'intention repassent au-dessus de
  4,5:1** (#789), et dans **les deux sources** — feuilles `origam/styles` **et**
  bloc runtime injecté par `createOrigam()` : n'en corriger qu'une n'aurait rien
  changé pour l'autre moitié des consommateurs. Mesuré, avant → après :
  `success` 2,78 / 3,30 → 5,02 ; `warning` 2,37 / 3,19 → 5,02 ; `info` 3,12 →
  5,17 ; `primary` en sombre 4,23 → 5,70 ; `primary | bgHover` en sombre 2,72 →
  7,10 — cette dernière n'était signalée nulle part.
  ⚠️ L'intention `ghost` (3,69 annoncé) est un **artefact de la sonde**, pas un
  défaut : son fond est `rgba(0,0,0,0)` et une mesure sans composition alpha le
  prend pour du noir opaque. Sa vraie valeur est 5,70, conforme. Elle n'a donc
  **pas** été « corrigée ».
  Contrepartie mesurée et assumée : `primary | bgHover` en sombre descend à 2,79
  en contraste **non textuel** (WCAG 1.4.11), seule paire sous 3:1, sur un état
  transitoire.

- **`<OrigamAvatar>` dérive son texte de son `bgColor` d'intention** (#819).
  `useStateEffect` appliquait une couleur de premier plan fixe, issue du thème,
  sans égard au `bgColor` réel — or `bgColor` est justement la prop qu'un avatar
  fait varier par instance. Mesuré sur 8 marques × 2 modes × 8 intentions :
  **3 combinaisons** tombaient entre 1,25:1 et 1,86:1, c'est-à-dire **texte
  invisible**. Les trois passent AA ; les 91 autres sont **identiques au bit
  près**.
  ⚠️ #819 reste **ouvert** : 4 échecs résiduels sont des paires de tokens sous AA
  indépendamment d'Avatar, hors périmètre de ce correctif.

- **`<OrigamListItem>` : la ligne fait autorité sur sa densité** (#571). Le
  composant émettait des classes `origam-list-item--density-*` qu'aucune règle
  ni token ne lisait : la hauteur ne venait que de la liste, alors que la
  documentation annonçait « hérité de la liste parente **sauf si défini** » —
  la moitié « sauf si défini » était fausse. Matrice mesurée après correctif
  (liste `compact` / liste `comfortable` / hors liste) : ligne sans densité
  48 / 64 / 56 px, ligne `compact` 48 / 48 / 48 px, ligne `comfortable`
  64 / 64 / 64 px. Le défaut `'origam-list-item': { density: 'compact' }` a été
  retiré des deux blocs du thème livré : une fois la ligne prioritaire, un
  défaut posé sur **chaque** ligne battrait le `density` qu'un consommateur pose
  sur sa **liste**.

#### Accessibilité — le clavier actionne enfin ce que la souris actionne

- **`<OrigamRatingField>` est opérable au clavier** (#812). Mesuré avant : huit
  `Tab` d'affilée laissaient `activeElement` sur `<body>` à chaque fois ; ni les
  flèches, ni `Home`/`End`, ni `Espace`, ni `Entrée` ne bougeaient quoi que ce
  soit. Après : un seul arrêt de tabulation pour tout le groupe, entrée sur la
  radio cochée, flèches avec bouclage, `Home`/`End`, `Espace`. Trois causes
  distinctes — un `tabindex="-1"` qui rendait les radios focusables mais hors
  tabulation, un modèle qui n'écoutait que le `click` du `<div>` étoile alors
  que la navigation native émet sur l'`<input>`, et un focus qui n'aurait rien
  éclairé (`height: 0; width: 0; opacity: 0`). L'anneau de focus est peint en
  CSS pur via `:has(:focus-visible)`.
  ⚠️ **Changement de rendu** : la **radio fantôme** `value=0` — sixième radio de
  taille nulle, jamais cochée, atteignable aux flèches et annoncée « Rating 0 of
  5 » comme une option qui n'existe pas — n'est plus rendue. Le composant rend
  **5** radios natives, pas 6.

- **`<OrigamRatingField>` nomme son groupe** (#810) : sur le rendu **par
  défaut**, sans aucun `id` consommateur, le `<label for>` ne résolvait vers
  rien, la racine n'avait pas de rôle, et **aucun groupe n'existait dans l'arbre
  ARIA**. Passage à `role="radiogroup"` + `aria-labelledby`.

- **`<OrigamCheckboxGroup>` et `<OrigamRadioGroup>` nomment leur groupe**
  (#814). Le défaut le plus grave n'était pas celui du ticket : avec le slot
  `#label` surchargé et sans prop `label` — le cas nominal de la variante
  « Slots - Label » livrée dans les deux stories — **le groupe n'avait aucun nom
  accessible du tout**. `aria-labelledby` vise désormais un conteneur dédié en
  `display: contents` (boîtes englobantes identiques au pixel sur les
  4 variantes), et l'`id` dupliqué disparaît.
  ⚠️ Le relevé du ticket annonçait le même `id` sur **trois** éléments ; la mesure
  en trouve **deux**.

- **`<OrigamTabs>` : le focus suit les flèches** (#786). Il suivait en réalité
  **avec un cran de retard** — il refocalisait l'onglet qu'on venait de quitter
  — parce que le gestionnaire relisait la sélection après l'avoir changée, or
  sous `v-model` le getter rend encore l'ancien identifiant.

- **`InlineEdit` : Confirmer et Annuler sont atteignables et actionnables**
  (#614). ⚠️ **Le ticket se trompait de cause** : ce n'est pas un motif
  `nested-interactive`, c'est qu'un seul `Tab` déclenchait le `blur`, lequel
  **démontait** les deux boutons avant que le focus les atteigne. Deux défauts
  voisins corrigés au passage : `Entrée` sur **Annuler** confirmait, et `Espace`
  sur l'un ou l'autre ne faisait rien. Le focus revient désormais sur
  l'affordance d'affichage au lieu de retomber sur `<body>`.

- **Le DS n'émet plus un rôle ARIA qu'il ne peut pas nommer** (#747, #660,
  #653) : 54 nœuds en violation `aria-command-name` (impact `serious`, WCAG
  4.1.2) sur **17 composants**, où le DS posait `role="button"` et un `tabindex`
  sur des éléments dont il n'avait aucun nom. Un nouveau composable arbitre :
  nom disponible → rôle + tabulation + `aria-label` ; pas de nom → **aucun rôle,
  aucun arrêt de tabulation**, plus un avertissement en développement nommant la
  prop à ajouter. Aucun libellé n'est fabriqué, et le `@click` continue de
  partir à la souris. `<OrigamSvgIcon>` était la seule feuille de la famille
  Icon à n'avoir jamais appelé `useIconAccessibility()` : `aria-hidden="true"`
  en dur, à vie.
  ⚠️ **Changement de rendu** : une zone `prepend` / `append` sans nom n'émet plus
  de rôle. Voir la section `Changed`.

- **Trois violations `axe` réelles corrigées sur le catalogue** (#777) :
  le sous-titre de `<OrigamCardHeader>` passe de **1,37:1 à 5,69:1** — il était
  figé sur un neutre absolu pendant que le titre héritait du premier plan résolu
  par la carte, soit du gris sur du violet saturé, pour **tout** consommateur
  passant un `bgColor` d'intention ; la page courante d'un fil d'Ariane passe de
  3,69:1 à 19,79:1 (elle était marquée « désactivée », donc à `opacity: .5`, et
  l'exemption WCAG 1.4.3 ne couvre pas un contenu) ; et la légende de graphique
  redevient une vraie liste. Le niveau `serious` devient bloquant dans la suite
  d'accessibilité.

- **Neuf emplacements d'accessibilité supplémentaires** mesurés un par un
  (#781), dont des `aria-label` construits à partir d'un nom de série absent —
  un graphique radar annonçait littéralement « undefined, x: 1 ». ⚠️ #781 reste
  **ouvert** : c'est un lot partiel d'une famille bien plus large.

- **La prop `id` du consommateur atteint le DOM** sur **2 des 5** composants
  signalés (#790) : `<OrigamOtpInputField>`, dont la racine ne portait aucun
  `:id` — un `getElementById` ou un `aria-describedby` externe était mort — et
  `<OrigamDataTableHeadersCell>`, où chaque ligne recevait un `id` **dérivé**, si
  bien que la valeur exacte demandée n'existait nulle part.
  ⚠️ Contrairement à ce qu'annonçait le titre du ticket, **`<OrigamInput>` n'est
  pas concerné** : mesuré, il remet l'`id` exact à son slot. `<OrigamSnackbarGroup>`
  ne l'est pas non plus — son `id` est une clé logique de pile, pas un `id` DOM.
  Les trois cas ont été mesurés non défectueux ou hors de portée, et c'est dit
  plutôt que corrigé à tort.

#### Comportement des composants

- **La frappe clavier atteint enfin le modèle** sur `<OrigamColorPickerField>`
  et `<OrigamDatePickerField>` (#859). Les deux portaient le même défaut par
  copier-coller : aucun `v-model` ni événement entre le champ texte interne et
  le modèle, un `handleChange` en talon vide, et `modelValue` exclu du
  forwarding. **Seul le popover écrivait le modèle** ; tout ce qui était tapé
  restait dans le DOM. La valeur est validée avant d'être écrite, pour ne jamais
  committer une saisie partielle (`#ab` n'est pas une couleur, `09/1` n'est pas
  une date). Portée volontairement limitée au mode date unique — `range` et
  `multiple` restent pilotés par le popover.
  Défaut latent corrigé au passage : après un `Clear` suivant une saisie
  clavier, le champ couleur affichait **littéralement**
  `{ "h": 0, "s": 0, "v": 0, "a": 1 }`, la constante « pas de couleur » étant un
  objet, donc `truthy`. La constante elle-même reste inchangée — c'est un export
  public.

- **`<OrigamRatingField>` respecte un parent qui contrôle et refuse la valeur**
  (#827). Cliquer une étoile laissait `:checked` avancer dans le DOM pendant que
  le modèle restait en arrière — et la radio correctement cochée se retrouvait
  **décochée par le navigateur**, sans le moindre événement pour le signaler.
  Vue ne re-patche une prop DOM que si sa valeur calculée diffère ; quand le
  parent refuse, elle ne diffère pas. Les radios sont désormais resynchronisées
  sur le modèle après tout `click` / `change`. ⚠️ #827 reste **ouvert**.

- **`<OrigamSelect>` et `<OrigamMenu>` défilent au lieu de déborder** (#742).
  Le plafond de hauteur était sur une boîte et l'`overflow` sur une autre — or
  **une boîte ne défile que si les deux sont sur elle**. Mesuré avant, 30 options,
  molette à fond : les trois boîtes à `scrollTop` 0, 20 options inatteignables.
  Après, la 30ᵉ option est atteignable dans tous les cas.
  ⚠️ Effet de bord assumé : le contenu passe de `inline-block` à `block`, ce qui
  **retire la bande transparente de 5 px** que le descendeur de ligne imposait à
  chaque panneau. A/B géométrique sur 9 panneaux : 8 rectangles identiques au
  pixel, seul le menu long change (`596×580` → `596×310` — le plafond est enfin
  tenu).

- **`<OrigamDialog>` : la boîte qui porte le plafond porte le défilement**
  (#563). Le contenu placé hors de la zone de contenu de la carte était
  inatteignable, aucun ancêtre ne défilant : le pied tombait 1 112 px sous la
  fenêtre. Une seule déclaration ajoutée.
  ⚠️ Deux affirmations du ticket **mesurées fausses** et corrigées dans la
  documentation : la zone de contenu de la carte ne défilait pas non plus, et le
  slot `#asset` n'est pas concerné.

- **Un attribut booléen nu résout à `true`** (#644) — et la portée réelle
  dépasse largement le titre du ticket : **aucun** attribut booléen nu ne
  résolvait à `true` sur **aucune** prop qu'un thème enregistré nomme.
  `<origam-card flat>` ne valait pas `flat="true"`, tandis que `:flat="true"`
  fonctionnait. Le mécanisme : un attribut nu compile en `flat: ''` et c'est
  **Vue** qui le transforme en `true` pendant la normalisation — le résolveur de
  thème rendait l'instantané brut d'avant cette normalisation, et défaisait donc
  le casting de Vue. Ce qui rendait le défaut illisible, c'est qu'il ne frappe
  que les props qu'un thème **nomme**, que la forme attribut nu, et qu'il est
  indépendant du thème actif — il suffit qu'un thème soit enregistré.

- **Déclarer `class` comme prop ne tue plus le fallthrough** (#620) : relevé
  refait au résolveur plutôt qu'au `grep` — 192 composants déclarent `class`
  transitivement, 189 la re-bindent, **3** ne le faisaient pas.
  `<OrigamChartBullet>` et `<OrigamChartStreamgraph>` perdaient la `class`,
  `<OrigamDialogConfirmation>` perdait **la `class` et le `style`**, ce que le
  ticket n'annonçait pas.

- **Aucun travail asynchrone ne survit à son propriétaire** (#719, #753, #779).
  Des `requestAnimationFrame` et `setTimeout` non annulés au démontage, sur une
  vingtaine de sites : `useAudio`, `scrollTo`, `useLocationStrategies`,
  `OtpInputField`, `Menu`, les transitions `ExpandX` / `ExpandY` /
  `TranslateScale`, `clickOutside`, `ripple`, `Carousel`, `parallax`,
  `activator`, `stack`, `InfiniteScroll`, `Select`, `Field`, `useSsrBoot`,
  `useVirtual`, `useMasonry`, `Img`. Une boucle qui se reprogramme ne s'annule
  pas, elle s'**arrête** : d'où le couple systématique drapeau + annulation au
  démontage. Mesuré en A/B contre `develop` : 11 des 24 tests rouges sur le
  parent, verts après ; les 13 autres sont les témoins.
  Sur #779, 6 sites ont été relevés un par un : **4 corrigés, 2 écartés avec la
  mesure qui le justifie**.
  ⚠️ Un lot intermédiaire avait introduit une **coalescence** de frames non
  mesurée ; elle a été retirée dans le même chantier. Chaque portée suit
  désormais l'ensemble de ses frames armées : le correctif ajoute l'annulation
  au démontage et **ne change rien d'autre**.

- **La validation redéclenche ses règles sur un modèle devenu nullish sans
  focus** (#702). Une des trois branches du `watch` était **vide** : les
  messages d'erreur restaient périmés et `isValid` restait `true`. Dans l'autre
  sens, un champ en erreur vidé par le code gardait son message. L'agrégat du
  formulaire parent est touché aussi — il restait valide sur un champ vide. Le
  report au `blur` **quand le champ a le focus** est délibéré et conservé.

- **Quinze chaînes en dur passent par `t()`** (#764), dans 9 composants —
  `<OrigamVideo>` (`Playback error`, mot pour mot le défaut qui avait fait
  naître #567 sur `<OrigamAudio>`, la clé existait déjà dans les deux locales et
  le composant ne la lisait pas), `CommandPalette`, `SliderField`, et cinq
  familles de graphiques. `<OrigamChartCartesian>` portait **déjà** la prop et
  ses deux traductions : seul le texte visible ne les consultait pas, si bien
  qu'en français le bouton affichait « Reset zoom » pendant que son propre
  `aria-label` disait « Réinitialiser le zoom ». La pilule de ce bouton était un
  rectangle de largeur codée en dur, dimensionnée pour l'anglais : mesuré, le
  texte français débordait de 34 px. La boîte a été élargie — **la traduction
  n'a pas été raccourcie**.

- **Quatorze remontées critiques de qualité de code** corrigées dans le DS
  (#771). Aucun changement de comportement attendu, et c'est **prouvé** là où le
  risque était réel : la refonte de `useColorEffect`, qui alimente 101 des 216
  composants, a été comparée à l'ancienne implémentation sur **6 272 cas**
  (28 couleurs × 28 fonds × 8 combinaisons d'état) — **zéro divergence**, avec
  un harnais vérifié par mutation.

- **Deux divergences d'hydratation**, de deux causes distinctes (#741). Un
  compteur d'identifiants vivait **au niveau module**, jamais remis à zéro, sous
  un commentaire affirmant que cet identifiant n'atteignait jamais le DOM — il
  l'atteignait, via `<OrigamTab>` et `<OrigamTabPanel>`. Sur un processus SSR
  persistant, le serveur rendait `id="origam-tab-285"` et le client
  `id="origam-tab-9"`. Mesuré : 1 erreur console / 1 erreur d'hydratation /
  4 avertissements → 0 / 0 / 0.
  ⚠️ **Changement de DOM** : l'attribut `data-origam-tab-id` est supprimé. Il
  portait le même compteur, et un `data-*` échappe à la rectification que Vue
  applique en production — il divergeait donc en silence.

### Changed

⚠️ Aucune de ces entrées n'est une rupture de type — rien ne cesse de compiler.
Toutes changent en revanche ce qui **sort dans le DOM ou à l'écran**, et méritent
d'être relues avant de monter de version.

- **Un repère ARIA anonyme n'est plus annoncé comme un repère.** `<OrigamWindow>`
  et `<origam-carousel>` sans nom accessible cessent d'émettre `role="region"` et
  `aria-roledescription` (#781) ; une zone `prepend` / `append` sans nom cesse
  d'émettre `role="button"` et son arrêt de tabulation (#747, #660, #653). C'est
  volontaire : un repère qu'on ne peut pas nommer n'est pas navigable, et un
  `role` sans nom est une violation `serious`. Si vous comptiez sur l'un de ces
  rôles, passez un nom (`aria-label`, ou la prop que l'avertissement de
  développement vous indique).
  Au passage, `aria-roledescription` était une **chaîne anglaise en dur**, lue
  telle quelle par les lecteurs d'écran ; elle passe par une clé de traduction.

- **`<OrigamRatingField>` rend 5 radios natives et non 6** (#812) — la sixième,
  de taille nulle, était annoncée comme une option inexistante.

- **`elevation="2xl"` et `"3xl"` rendent comme `xl`** (#813), au lieu
  d'effacer l'ombre. Voir `Fixed`.

- **L'attribut `data-origam-tab-id` disparaît du DOM** (#741). Voir `Fixed`.

- **`IGroupProvide.prev()` / `.next()` renvoient l'identifiant retenu**
  (`() => number | undefined`) au lieu de `void` (#786). Additif : les cinq
  autres appelants ignorent la valeur.

- **Montées de dépendances** : `typeorm` 0.3.31 → 1.1.1, `pg` 8.22.0 → 8.23.0,
  et 6 outils de développement (PR #559, #558, #539 — ce sont des numéros de
  *pull request*, pas de tickets).
  ⚠️ **Aucune n'atteint le paquet publié.** Mesuré : entre `v2.17.1` et cette
  release, `packages/ds/package.json` ne change que dans son bloc `scripts` —
  ni `dependencies`, ni `peerDependencies`, ni la map `exports` ne bougent.
  `typeorm` n'est déclaré que par le site vitrine, qui est `private`.

### Security

- **Les 19 avis de `pnpm audit` sont corrigés par montée de version, sans aucun
  waiver** (#718, #796).
  `pnpm audit --prod` : 9 vulnérabilités (2 `moderate`, 7 `high`, 2 ignorées) →
  `No known vulnerabilities found`. `pnpm audit` sur l'arbre **complet** :
  10 vulnérabilités (4 `moderate`, 6 `high`) → idem. Codes de sortie `1` → `0`,
  capturés **hors pipe**. Remesuré sur cette release : les deux répondent encore
  `No known vulnerabilities found`, exit `0`.
  Le bloc `pnpm.auditConfig.ignoreGhsas` est **supprimé**, pas élargi, et la
  dérogation accordée à `image-size` est **révoquée** : son critère de sortie —
  la publication d'un correctif — avait joué, et le waiver avait survécu un mois
  à son propre correctif. Vérifié dans le **code** des paquets et non dans la
  plage `semver`, l'avis annonçant toujours `first_patched_version: null`.
  Aucune montée de majeur. `docs/security-waivers.md` passe à « aucun waiver
  actif ».
  ⚠️ **Le paquet npm `origam` n'était pas concerné.** Ces avis vivaient dans
  l'arbre de **build et de développement** du dépôt, et les 6 paquets de
  production incriminés n'arrivaient que par le site vitrine, qui est `private`.
  Les dépendances déclarées du paquet publié n'ont pas changé depuis `2.17.1` :
  un consommateur n'était pas exposé, et ne gagne ici qu'une chaîne de
  construction propre.

### Internal

**42 des 80 commits ne touchent pas `packages/ds/src/`** et sont invisibles pour
un consommateur du paquet. Quatre thèmes :

- **Site vitrine** — 117 pages sorties du 404 (`/privacy` et `/contact`
  créées), 34 liens de navigation et de pied de page qui suivent enfin la langue
  du visiteur, polices auto-hébergées (plus aucun hôte tiers sur les 19 pages),
  une fuite mémoire du worker SSR de développement (~3,7 Mo par rendu), et une
  garde contre une migration de base destructive.
- **Fiabilité des tests e2e** — la garde de couverture a mesuré que **177 specs
  sur 242 n'étaient exécutées par aucun job de CI**, sans le moindre signal ;
  une spec rouge 5 fois sur 5 était repeinte en vert par les `retries` ; treize
  attentes codées en dur ont été remplacées par des attentes d'état.
- **Gardes d'architecture** — de 17 à **28 gardes**, et **15 auto-tests qui
  s'exécutent enfin** (rien ne les lançait). Parmi les nouveaux : `ts-token-refs`
  (garde 28), qui rejoue chaque gabarit `var()` assemblé en TypeScript un chemin
  d'exécution à la fois — **158 références qu'aucune garde ne regardait**, et
  c'est par là que #813 était passé.
- **Outillage de documentation** — le générateur de référence des composables
  tronquait 56 signatures sur 179, puis aplatissait 20 types de retour objet :
  ces deux défauts sont à zéro.

## [2.17.1] - 2026-09-14

Hotfix. Quatre correctifs, **aucune rupture d'API**. Trois des quatre ont
invalidé le diagnostic du ticket qui les demandait — les causes réelles sont
consignées ci-dessous, parce qu'elles sont plus instructives que les correctifs.

### Fixed

- **`border` / `outlined` sur les champs ne coupe plus le label flottant** (#726).
  La hiérarchie DOM est l'inverse de ce que les noms suggèrent : `origam-input`
  est l'élément EXTÉRIEUR, `origam-field` est à l'intérieur. `useBorder` peignait
  donc un rectangle SANS encoche dont le bord haut traversait le label.
  `IFieldProps` étend désormais `IBorderProps` et route largeur / style / couleur
  vers le canal de tokens que lisent les trois pattes `__outline` — l'encoche
  s'ouvre d'elle-même. Mesure de l'aire d'intersection label × bande de bordure,
  Chromium : TextField `61,41 px² → 0`, Select sans aucune prop `35,59 px² → 0`,
  Select `border="thick"` `71,19 px² → 0`.
  ⚠️ `OrigamSelect` déclare `border: true` dans son propre `withDefaults` : il
  était donc cassé PAR DÉFAUT, sans qu'un consommateur passe quoi que ce soit.
  Les 12 consommateurs d'`OrigamInput` ont été audités : 4 emboîtent un field
  (corrigés), 8 n'en ont aucun et gardent `useBorder` sur leur racine.
  Les valeurs directionnelles (`border="top"`, `borderBlock`…) ne peignent plus
  rien sur les champs à encoche : un trait horizontal y couperait le label.

- **Le track de `OrigamSwitch` a de nouveau une bordure par défaut** (#727).
  Les deux tokens étaient déclarés et LUS PAR PERSONNE — ils figuraient dans la
  baseline `token-var-channels-dormant`. Changer leurs valeurs seules n'aurait
  rien produit ; il fallait ajouter la déclaration qui les lit. Défaut :
  `1px solid var(--origam-color__border---default)`, donc le switch suit le thème
  actif. Mesure : `0px / none → 1px / solid`. La surcharge reste entière
  (`border="thick"` → 2px, `border="top"` ramène les autres côtés à 0).

- **`OrigamMasonry` patche ses enfants au lieu de les reconstruire** (#735).
  `:is="{ render: () => child }"` reconstruisait un objet littéral à CHAQUE passe
  de rendu : Vue voyait un type différent et détruisait / recréait tout le
  sous-arbre. Mesure Chromium sur UN SEUL redimensionnement, 9 enfants :
  117 nœuds ajoutés, 117 retirés, 0 enfant conservant son nœud DOM. Les enfants
  perdaient focus, scroll, lecture média, transitions et état de composant, et
  rejouaient leurs `onMounted`. Corrigé par `:is="child"` — branche `isVNode` de
  `createVNode`. Survivants `0/9 → 9/9`. Présent depuis la naissance du
  composant (2026-05-15), ce n'est pas une régression.

- **`OrigamVirtualScroll` rend de nouveau** (#736).
  L'erreur `$setup.convertToUnit is not a function` désignait la victime, pas le
  coupable : `convertToUnit` était bien importé ET exposé. `items?` était
  optionnelle SANS défaut, `useVirtual` lit `items.value.length` synchroniquement
  dans le `setup()`, le setup tombait, Vue n'assemblait jamais `__returned__`, et
  le template échouait sur le premier symbole rencontré. Corrigé par
  `items: () => []`. La doc annonçait déjà ce défaut — elle dit enfin vrai.
  Balayage : 0 composant sur 218 appelle un symbole absent de son setup ;
  sur la famille réelle (prop optionnelle lue sans garde), 35 → 34, les 34
  restants étant 18 refus délibérés et 16 props `required: true`.


## [2.17.0] - 2026-09-14

> ### ⛔ DÉROGATION ASSUMÉE — cette version MINEURE porte 8 ruptures d'API
>
> Le versioning sémantique, et la règle de ce dépôt (`CLAUDE.md`, « Work
> priorities and versioning »), imposent une **majeure** pour une rupture.
> Les 8 entrées `⚠️ BREAKING` ci-dessous en sont, et elles sortent malgré
> tout en `2.17.0`.
>
> **C'est une décision explicite du mainteneur**, prise le 2026-09-14 après
> que la recommandation inverse (`3.0.0`, ou `3.0.0-rc.1` validée par le
> site marketing) lui ait été présentée avec ses conséquences.
>
> **Ce que ça implique concrètement** : un consommateur épinglé en
> `^2.16.0` reçoit ces 8 ruptures **automatiquement**, sans action de sa
> part, et son build peut casser sans avertissement. Les recettes de
> migration sont dans chaque entrée ci-dessous — il n'y a pas de
> `docs/migration/v2-to-v3.md`, la ROADMAP le prévoyait pour une v3.
>
> Suivi de remédiation : voir le ticket ouvert le jour de cette release.


### ⚠️ BREAKING — aspect ratio now uses CSS `aspect-ratio`; an explicit `height` also constrains the width

`<OrigamResponsive>`, `<OrigamImg>`, `<OrigamCarouselItem>` and `<OrigamVideo>`
held their ratio through a `__sizer` child (`padding-block-end` as a
percentage) paired with a pull-back `margin-block-start: -N%` on `__content`.
That pair is replaced by the native `aspect-ratio` property.

**Why it had to change.** The pull-back margin cancelled the sizer's own
contribution to the container height — but only when the default slot was
filled (`__content` is `v-if="slots.default"`). `<OrigamImg>` renders into
`#additional`, never `#default`, so it never emitted the margin and appeared
healthy. Measured in Chromium, parent `max-width: 480px`:

| case | before | after |
|---|---|---|
| `<OrigamResponsive>` 16/9 | **`480 × 26`** | **`480 × 270`** |
| `<OrigamResponsive>` prop `aspectRatio` 16/9 | aspect **1.473** | aspect **1.778** |
| `<OrigamResponsive>` prop `aspectRatio` 4/3 | aspect **1.070** | aspect **1.334** |
| `<OrigamImg>` (3 cases) | — | **identical to the pixel** |
| `<OrigamCarouselItem>` | `596 × 500` | `596 × 500` |

Both ratios resolved to the **same height** before: the `aspectRatio` prop of
`<OrigamResponsive>` did nothing at all.

**What changes for you.** `aspect-ratio` resolves the *missing* axis in both
directions; the padding hack could only derive height from width. An explicit
`height` therefore now constrains the width too:

```
height: 120px on a 16/9 box    before: 480 × 120    after: 213.33 × 120
```

**Migration** — if you set a height and want the full width (a banner, for
instance), set the width explicitly as well:

```vue
<origam-responsive :aspect-ratio="16 / 9" height="120px" width="100%"/>
```

This was a deliberate decision: the component's job is to hold its ratio, and
honouring it in both axes is the faithful behaviour. Measured:
`height` + `width: 400px` renders `400 × 120`.

**Removed:** the `__sizer` child and its SCSS rule, `contentStyles` (the
pull-back margin), the 4 `__sizer` tokens across the 4 token sheets, and the
dead `.origam-img--booting :deep(.origam-responsive__sizer)` rule with its
local token. The `aspect-ratio-{default,square,portrait}` tokens stay —
already dormant beforehand, separate debt.

`<OrigamVideo>` was a fourth consumer, not listed in the ticket. It carried a
`test.fail` describing this exact fix word for word; removed, the test passes.

### ⚠️ BREAKING — `inline` removed from `IResponsiveProps` (so from `<OrigamResponsive>`, `<OrigamImg>`, `<OrigamCarouselItem>`)

**The prop made the component disappear.** It is not a tuning problem, it is
a design contradiction: `inline` painted `display: inline-flex`, which makes
the root resolve its width *shrink-to-fit*. `<OrigamResponsive>` holds its
aspect ratio through a `__sizer` whose height is a `padding-block-end`
expressed as a **percentage** — and percentages resolve against the **width**.
Width `auto` → `0` → padding `0` → height `0`.

Measured in Chromium against Histoire (one story rendering the three
consumers side by side, `aspect-ratio` 16/9, parent `600px`, **no explicit
width** — the realistic case), bounding box of the rendered content and the
sizer's resolved `padding-block-end`:

| Component | `inline` off | `inline` on |
|---|---|---|
| `<OrigamResponsive>` | `600 × 0`, sizer `337.5px` | **`0 × 0`**, sizer `0px` |
| `<OrigamImg>` | `600 × 338`, sizer `337.5px` | **`0 × 0`**, sizer `0px` |
| `<OrigamCarouselItem>` | `600 × 500`, sizer `1054.69px` | **`0 × 500`**, sizer `0px` |

All three collapse the **width** to `0`. On `<OrigamCarouselItem>` the height
survives only because the carousel imposes it (`height: inherit` on the
slide) — the image is still `0` wide, so still invisible.

The two stories that appeared to demonstrate the prop both passed an explicit
`:width`/`:height` alongside it (`40px`), which is precisely the workaround
the collapse forces. The e2e test that covered it asserted only that
`display` *contained* `"inline"` — a bar a plain `inline` clears too — so it
never measured the consequence.

**Removed:**

- `inline?: boolean` from `IResponsiveProps` (reaches `IImgProps` and
  `ICarouselItemProps` by extension);
- the `.origam-responsive--inline` modifier class and its SCSS rule in
  `OrigamResponsive.vue`;
- the two now-dead tokens `--origam-responsive--inline---display` and
  `--origam-responsive--inline---flex`, in `light.css`, `dark.css` (both the
  `[data-theme="dark"]` block and the `prefers-color-scheme` one),
  `_light.scss`, `_dark.scss`, and the regenerated `main.css`. They were
  never listed in `tokens.type.ts`, so nothing to remove there;
- `'inline'` from the `pick(...)` whitelist `OrigamImg` forwards to
  `<origam-responsive>`;
- the story controls (Img `Functional` + `Default`, Responsive `Functional` +
  `Default`) and the Responsive `Prop — inline` Variant;
- the doc sections and rows (`OrigamResponsive.md` "Inline mode", props
  interface, anatomy, token table; `OrigamCarouselItem.md` props row);
- the marketing API-reference seed entries for `responsive` (prop, anatomy
  class, playground switch, "Inline mode" example).

**Migration:** nothing to do in the common case. A leftover `inline`
attribute is no longer a declared prop, so it falls through to `$attrs` and
lands on the root `<div>` as an inert HTML attribute — measured, mount + one
tick: `<div id="origam-responsive-v-0" class="origam-responsive"
inline="true">`. It paints nothing, and no pixel moves, because the prop
already painted a zero-sized box. The root simply goes back to
`display: flex`, i.e. block-level in the flow instead of an invisible inline
box.

⛔ **Not offered here: a "wrap it in an inline-block" recipe.** It was tried
and **measured wrong**, so it is not documented as a workaround: a bare
`<OrigamResponsive aspect-ratio="1/1">` inside a
`<span style="display:inline-block;width:40px">` renders `40 × 0` — the sizer
resolves correctly (`padding-block-end: 40px`) but the root box does not take
its height. That is a **separate, pre-existing** behaviour of
`<OrigamResponsive>` used standalone, unrelated to `inline` and unchanged by
this removal — measured identically before it, with `inline` off: `Design`
`480 × 26` for a sizer of `480 × 270`, `Slots - Default` idem. `<OrigamImg>`
is unaffected (`600 × 338`), because it sets its own height. Opened as
**#709**, not fixed here.

Tracked as **#703**.

### ⚠️ BREAKING — `label` removed from `IValidationProps` (so from `<OrigamInput>`)

**No rendered output changes.** The prop painted nothing: measured at mount
plus one tick with `label="PROBE_LABEL"`, `<OrigamInput>` produced **zero**
`<label>` elements. What changes is the type — `<origam-input label="…">` is
no longer a declared prop and now falls through to `$attrs`.

A validation mixin has no display surface. `useValidation` never read
`label`, and the one component whose prop set comes from this mixin —
`<OrigamInput>` — is layout chrome: a four-area grid (prepend / control /
append / messages) whose accessible name belongs to the control handed in
through its `#default` slot, not to the wrapper `<div>`.

The two alternatives were tried and **measured wrong**, not argued away:

- **Wiring it** would have given six components a DUPLICATE label. Each
  already renders its own — Checkbox 1, Switch 1, TextField 2 (static +
  floating), RatingField 1, SliderField 1, RadioGroup 1.
- **Warning on it** fired on `<OrigamCheckbox label>`, `<OrigamTextField
  label>` and `<OrigamSwitch label>` — **correct** calls. Each forwards its
  own props into `<origam-input>` through `filterProps`, which carries
  exactly the keys the wrapper declares. Dropping the declaration is what
  stops that forwarding at its source.

**Migration:** none for the six components above — they keep their `label`,
which now lives on the interfaces whose components actually render one:
`IFieldProps`, `ISelectionControlProps`, `ISliderFieldProps`, and
`IRatingFieldProps` (added here, since the mixin was its only source).
A consumer passing `label` to a bare `<origam-input>` was passing a no-op and
should move it to the control inside the slot.

### ⚠️ BREAKING — `<OrigamContainer>` breakpoint `max-width` scale realigned to the design tokens

The component's responsive `max-width` ladder was hardcoded as SCSS literals
(`900/1200/1800/2400px`) that had silently drifted away from
`component/container.json`'s `max-width-{md,lg,xl,xxl}` tokens
(`768/992/1280/1440px`) — the token file even carried its own comment
flagging the gap. The fix makes the component read the tokens (with a
matching literal fallback), which is a **visible breakpoint-value change**
for every consumer, not a null-op:

| Min viewport | Old `max-width` | New `max-width` |
|---|---|---|
| `>= 960px` | `900px` | `768px` |
| `>= 1280px` | `1200px` | `992px` |
| `>= 1920px` | `1800px` | `1280px` |
| `>= 2560px` | `2400px` | `1440px` |

The viewport thresholds themselves (`960/1280/1920/2560px`) are unchanged —
only the resulting `max-width` at each rung. A 5th token,
`max-width-sm` (`576px`), is declared in the same token file but was
**not** wired into the ladder: `OrigamContainer`'s own doc has always
documented `< 960px → 100%` (no cap), never a `576px` tier — the token
stays dormant by design (naming-scale completeness with the Bootstrap-style
`sm/md/lg/xl/xxl` set, not a missing rung).

Any consumer relying on the exact prior pixel values (custom layouts tuned
to `900/1200/1800/2400px` breakpoints) should audit their layout after
upgrading.

### ⚠️ BREAKING — 88 dead typography (component, prop) pairs removed across 40 components

`useTypography(props, prefix)` writes an inline CSS custom property per
typography prop passed (`fontFamily` / `fontSize` / `fontWeight` /
`lineHeight` / `letterSpacing`) — but writing the variable paints nothing
until some stylesheet rule reads it back. Issue #501 measured 94 (component,
prop) pairs across 40 components where no rule ever did: typed, offered by
autocompletion, documented — and completely inert. The arbitrated fix is the
opposite of wiring 94 SCSS rules to force an effect: these props are
**removed** from the components that never painted them. `fontSize` is
untouched everywhere (98 % already painted); it was never part of this cut.

**The real count is 88, not 94** — re-measuring found the ticket's own
scanner had 2 false positives, both from the SAME blind spot: it checks
whether a component's OWN CSS-var prefix is read, but cannot see a prop
value reaching ANOTHER component's prefix through prop-forwarding.
`<OrigamField>` forwards its full prop set to a nested `<OrigamLabel>`
(`useProps().filterProps()`), and `OrigamLabel` has its own
`useTypography(props, 'label')` call that DOES read `fontWeight` /
`lineHeight` / `letterSpacing` — confirmed with `@vue/test-utils` +
`nextTick()` (the forward lands on the second render; `useTypography`'s own
doc explains why that's still what a real paint sees). `<OrigamTextareaField>`
forwards to both `<OrigamInput>` and `<OrigamField>` (which forwards again to
`<OrigamLabel>`), so it inherits the same three, plus `fontSize`, plus a
second live path: `fontWeight` cascades from `<OrigamInput>`'s own painted
root `font-weight` into the `mode="rich"` contenteditable div (an ordinary
CSS-inherited property, unblocked — confirmed via `getComputedStyle` against
a live Histoire render, 400→700 on both elements). Only `fontFamily` is
genuinely dead on every path for both components. `OrigamOtpInputField` was
independently verified NOT to share this leak (it forwards only to
`<origam-field>` with `label` excluded, so no nested `<OrigamLabel>` renders
in the default case) — its 4 dead props stand as measured. See
`packages/ds/scripts/audit-unconsumed-props.mjs` for the parser bug this
also surfaced (a `Pick<X, 'a' | 'b'>` heritage clause was mis-split on its
internal comma, corrupting sibling parents — fixed alongside this removal).

**GLOBAL vs SPECIFIC** — the triage the removal follows:
- **`fontFamily` (37 of the 88) is a project-level setting**: every origam
  app is wrapped in `<OrigamApp>`, so the font family is configured once,
  globally — never per component instance. All 37 dead `fontFamily`
  occurrences are removed without a case-by-case visual-effect argument;
  the architecture argument alone is sufficient. Migration: set the family
  via your theme's `vars.typo.family.*` (see
  `packages/ds/src/themes/origam.theme.ts`), not via a component prop.
- **`fontWeight` (8) / `lineHeight` (20) / `letterSpacing` (23) are
  component-specific** and were judged one at a time: a pair is removed
  only where no stylesheet rule — including through a forwarding chain —
  ever reads the resulting CSS variable. Migration: there is no drop-in
  prop replacement; restyle via the component's own semantic tokens
  (`--origam-{component}---*`) in your theme, or via the component's
  `color`/`variant`/`density` props where the effect is actually themeable.

**Removed, by component:**

| Component | Removed props |
|---|---|
| `OrigamAlert` | `fontFamily` |
| `OrigamAudio` | `fontFamily`, `letterSpacing` |
| `OrigamAvatar` | `fontFamily` |
| `OrigamBadge` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamBracket` | `fontFamily`, `lineHeight` |
| `OrigamBracketCompetitor` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamBracketRound` | `fontFamily`, `lineHeight` |
| `OrigamBtn` | `fontFamily` |
| `OrigamCardHeader` | `fontFamily` |
| `OrigamCardText` | `fontFamily`, `lineHeight` |
| `OrigamChip` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamClipboard` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamCode` | `fontWeight`, `letterSpacing` |
| `OrigamCommandPalette` | `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` |
| `OrigamDataList` | `fontFamily` |
| `OrigamEmptyState` | `letterSpacing` |
| `OrigamExpansionPanelHeader` | `fontFamily`, `fontWeight`, `letterSpacing` |
| `OrigamField` | `fontFamily` |
| `OrigamFileFieldDragNDropItem` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamFileFieldListItem` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamForm` | `fontFamily` |
| `OrigamInfiniteScroll` | `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` |
| `OrigamInlineEdit` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamInput` | `fontFamily`, `letterSpacing` |
| `OrigamKbd` | `lineHeight`, `letterSpacing` |
| `OrigamLabel` | `fontFamily` |
| `OrigamListItem` | `fontFamily` |
| `OrigamListSubheader` | `fontFamily`, `letterSpacing` |
| `OrigamMessages` | `fontFamily`, `fontWeight`, `letterSpacing` |
| `OrigamOtpInputField` | `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` |
| `OrigamPagination` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamPickerTitle` | `fontFamily`, `lineHeight` |
| `OrigamSnackbarItem` | `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` |
| `OrigamSystemBar` | `fontFamily` |
| `OrigamTab` | `fontFamily`, `lineHeight` |
| `OrigamTable` | `fontFamily`, `lineHeight`, `letterSpacing` |
| `OrigamTextareaField` | `fontFamily` |
| `OrigamToolbar` | `fontFamily` |
| `OrigamTooltip` | `fontFamily`, `letterSpacing` |
| `OrigamVideo` | `fontFamily`, `fontWeight`, `lineHeight`, `letterSpacing` |

**Migration:**

```diff
- <OrigamBtn font-family="mono">Copy</OrigamBtn>
+ <!-- fontFamily is a project-level setting — configure it once via -->
+ <!-- your theme's vars.typo.family, not per component instance. -->
+ <OrigamBtn>Copy</OrigamBtn>
```

```diff
- <OrigamBadge line-height="tight" letter-spacing="wide">3</OrigamBadge>
+ <!-- no drop-in replacement — line-height/letter-spacing on Badge never -->
+ <!-- read a stylesheet rule on any surface. Restyle via a theme override -->
+ <!-- of --origam-badge__badge---line-height / ---letter-spacing directly. -->
+ <OrigamBadge>3</OrigamBadge>
```

**Not affected** — `OrigamCode` (`fontFamily`/`fontSize`/`lineHeight`
kept), `OrigamKbd` (`fontFamily`/`fontSize`/`fontWeight` kept), `OrigamTitle`,
`OrigamBlockquote`, `OrigamTextMask` (fully painted, untouched) all keep
their full typed surface — every prop on those genuinely reaches a
stylesheet rule. `OrigamField` / `OrigamTextareaField` keep `fontSize` /
`fontWeight` / `lineHeight` / `letterSpacing` (see above) — only
`fontFamily` was removed from either.

Ref: issue #501.

### ⚠️ BREAKING — `activeBgColor` / `hoverBgColor` / `activeColor` / `hoverBgColor` removed

The flat per-state color override props — `activeBgColor`, `hoverBgColor`,
`activeColor`, `hoverColor` — no longer exist on any component
(`Pagination`, `Field`, `DataText`, `DataTitle` were the last ones still
declaring them, all marked `@deprecated`). They were folded into the
`hover` / `active` object props during the `useStateFlag` refactor, and
the deprecated flat props were left behind by mistake instead of being
purged in the same pass.

**Migration** — pass the override as a key on the `hover` / `active`
object prop instead of a separate flat prop:

```diff
- <Btn hover-color="success" />
+ <Btn :hover="{ color: 'success' }" />

- <Btn active-color="success" />
+ <Btn :active="{ color: 'success' }" />

- <Card hover-bg-color="success" />
+ <Card :hover="{ bgColor: 'success' }" />

- <Card active-bg-color="success" />
+ <Card :active="{ bgColor: 'success' }" />
```

(See `packages/ds/src/interfaces/Commons/color.interface.ts` for the
canonical documentation of this mapping.)

**No functional regression measured**: every real call site was audited
individually before removal. `Field` was the only component where the
override still painted something live (focus + active state); its
`color` / `bgColor` axis now reads from the `active` object instead of
the removed flat props, with the exact same `isActive && isFocused` gate
preserved. Every other declared instance (`Pagination`, `DataText`,
`DataTitle`) had already gone dead independently of this removal —
either forwarded to a child that no longer read the prop, or gated by an
`isHover` flag that was never actually toggled — so no visible behaviour
changes there. `useColorEffect`'s own flat-prop resolution path is also
removed: its only two real callers (`OrigamAudio`, `OrigamVideo`) never
declared these props and call the composable without `isHover`/`isActive`
refs, so the path was unreachable in practice; the only place it was
still exercised was a unit test using `as any` to bypass the type system.

**Known pre-existing gaps surfaced, not fixed by this change** (tracked
separately): `OrigamRadio` has no prop that colors the checked glyph
per active state (only a static `bgColor`); `OrigamSwitch`'s track never
visually distinguished the active/checked state via the removed props
either, in this DS version or the marketing themes that configured it.

### ⚠️ BREAKING — `origam/tokens/css/themes-all` and `origam/tokens/scss/themes-all` removed

Both export subpaths, their two generated files
(`dist/src/assets/css/tokens/themes-all.css`,
`dist/src/assets/scss/tokens/_themes-all.scss`), and the dead aggregation
step in `build-tokens.mjs` that produced them are gone.

**Why**: `$themes.json` has held only 2 entries (`light`, `dark`) for a
while, with zero `<brand>-<mode>` combos — the generator's aggregation
branch only ran when at least one combo existed, so it had become a
silent no-op. The ~2.1 MB CSS file and ~2.1 MB SCSS file left on disk
were a stale hand-edited snapshot from when brand combos still existed,
not a build output: no `tokens:build` run touched them, and nothing in
the codebase actually loaded them (`grep`'d for `@import` / `href` /
`url()` — zero hits; the two "references" found were comments). Shipping
them cost every install ~4.5 MB of dead weight (`files: ["dist/src/", …]`
embeds the whole directory) for zero runtime benefit.

**Migration** — anyone who imported the aggregate switches to the
per-theme sheets, which are current and still generated on every
`tokens:build`:

```diff
- import 'origam/tokens/css/themes-all'
+ import 'origam/tokens/css/light'
+ import 'origam/tokens/css/dark'
```

```diff
- @use 'origam/tokens/scss/themes-all';
+ @use 'origam/tokens/scss/light';
+ @use 'origam/tokens/scss/dark';
```

Ref: issue #497.

### ⚠️ BREAKING — 12 unused `tokens/component/*.json` files removed (206 CSS custom properties)

`checkbox`, `checkbox-btn`, `radio`, `select`, `contextual-menu`, `img`,
`rating-field`, `dialog-confirmation`, `highlight`, `date-picker-field`,
`lazy` and `transition` are gone from `packages/ds/tokens/component/` and
from `$themes.json`. Also removed: `qrcode` and `watermark` (handed over
from #436-A — registered nowhere, zero lines emitted either way) and
`sound` (same, plus the component itself no longer exists).

**Why**: measured, component by component, that none of the 206 CSS
custom properties these files declared was read by any component under
`packages/ds/src`, under any name — not the declared name, not a
plausible rename, not a nested `var()` fallback. `highlight.json` and
`sound.json` are more extreme still: `OrigamHighlight` and `OrigamSound`
do not exist anywhere in the repo (the same shape as the already-closed
`section.json` precedent). `dialog-confirmation.json`'s target component
(`OrigamDialogConfirmation`) has no `<style>` block at all. Full
per-component investigation, including the 3 files that turned out to be
divergences (real bugs) rather than vestiges and were therefore **not**
removed, is in #436.

Measured effect on the generated stylesheets:

```
light.css   187293 → 171736 bytes  (-15557, -8.3%)
dark.css    380189 → 348663 bytes  (-31526, -8.3%)
```

**This is a breaking change if you overrode any of these variables** —
whether from inside this repo (nothing did, verified) or from an external
consumer we have no visibility into. If you did, the property no longer
exists; there is no fallback to migrate to, because nothing in the DS
ever painted with it. The full list, for anyone auditing a diff against a
previous `origam` version:

<details><summary><code>checkbox.json</code> — 26 variables</summary>

```
--origam-checkbox---flex
--origam-checkbox---min-height
--origam-checkbox---transition-duration
--origam-checkbox---transition-easing
--origam-checkbox__icon---color
--origam-checkbox__icon---color-disabled
--origam-checkbox__icon---color-error
--origam-checkbox__icon---color-unchecked
--origam-checkbox__icon---opacity
--origam-checkbox__input---background-color
--origam-checkbox__input---background-color-checked
--origam-checkbox__input---background-color-disabled
--origam-checkbox__input---background-color-error
--origam-checkbox__input---background-color-indeterminate
--origam-checkbox__input---border-color
--origam-checkbox__input---border-color-checked
--origam-checkbox__input---border-color-disabled
--origam-checkbox__input---border-color-error
--origam-checkbox__input---border-color-focused
--origam-checkbox__input---border-radius
--origam-checkbox__input---border-style
--origam-checkbox__input---border-width
--origam-checkbox__input---opacity-disabled
--origam-checkbox__label---color
--origam-checkbox__label---color-disabled
--origam-checkbox__label---color-error
```
</details>
<details><summary><code>checkbox-btn.json</code> — 20 variables</summary>

```
--origam-checkbox-btn---background-color
--origam-checkbox-btn---background-color-checked
--origam-checkbox-btn---background-color-disabled
--origam-checkbox-btn---background-color-hover
--origam-checkbox-btn---border-color
--origam-checkbox-btn---border-color-checked
--origam-checkbox-btn---border-color-error
--origam-checkbox-btn---border-radius
--origam-checkbox-btn---border-style
--origam-checkbox-btn---border-width
--origam-checkbox-btn---color
--origam-checkbox-btn---color-checked
--origam-checkbox-btn---color-disabled
--origam-checkbox-btn---font-size
--origam-checkbox-btn---font-weight
--origam-checkbox-btn---opacity-disabled
--origam-checkbox-btn---padding-block
--origam-checkbox-btn---padding-inline
--origam-checkbox-btn---transition-duration
--origam-checkbox-btn---transition-easing
```
</details>
<details><summary><code>radio.json</code> — 23 variables</summary>

```
--origam-radio---opacity-disabled
--origam-radio__dot---background-color
--origam-radio__dot---background-color-disabled
--origam-radio__dot---background-color-error
--origam-radio__dot---border-radius
--origam-radio__dot---scale-from
--origam-radio__dot---scale-to
--origam-radio__dot---size
--origam-radio__input---background-color
--origam-radio__input---background-color-disabled
--origam-radio__input---border-color
--origam-radio__input---border-color-checked
--origam-radio__input---border-color-disabled
--origam-radio__input---border-color-error
--origam-radio__input---border-radius
--origam-radio__input---border-width
--origam-radio__input---size
--origam-radio__input---transition-duration
--origam-radio__label---color
--origam-radio__label---color-disabled
--origam-radio__label---color-error
--origam-radio__label---font-size
--origam-radio__label---padding-inline
```
</details>
<details><summary><code>select.json</code> — 39 variables</summary>

```
--origam-select---min-width
--origam-select---no-data-color
--origam-select---no-data-font-size
--origam-select---no-data-padding
--origam-select---no-data-text-align
--origam-select__chevron---color
--origam-select__chevron---color-active
--origam-select__chevron---transition-duration
--origam-select__chevron---transition-timing-function
--origam-select__chip---background-color
--origam-select__chip---border-radius
--origam-select__chip---color
--origam-select__chip---gap
--origam-select__chip---max-width
--origam-select__chip---padding-block
--origam-select__chip---padding-inline
--origam-select__item---background-color
--origam-select__item---background-color-active
--origam-select__item---background-color-hover
--origam-select__item---background-color-selected
--origam-select__item---color
--origam-select__item---color-selected
--origam-select__item---min-height
--origam-select__item---opacity-disabled
--origam-select__item---padding-block
--origam-select__item---padding-inline
--origam-select__item---transition-duration
--origam-select__list---background-color
--origam-select__list---border-radius
--origam-select__list---box-shadow
--origam-select__list---color
--origam-select__list---max-height
--origam-select__list---padding-block
--origam-select__list---padding-inline
--origam-select__list---z-index
--origam-select__search---background-color
--origam-select__search---border-bottom-color
--origam-select__search---padding-block
--origam-select__search---padding-inline
```
</details>
<details><summary><code>contextual-menu.json</code> — 16 variables</summary>

```
--origam-contextual-menu---background
--origam-contextual-menu---border-radius
--origam-contextual-menu---box-shadow
--origam-contextual-menu---color
--origam-contextual-menu---max-height
--origam-contextual-menu---offset-bottom
--origam-contextual-menu---offset-left
--origam-contextual-menu---offset-right
--origam-contextual-menu---offset-top
--origam-contextual-menu---position
--origam-contextual-menu---transition-duration
--origam-contextual-menu---transition-timing-function
--origam-contextual-menu---z-index
--origam-contextual-menu__content---max-width
--origam-contextual-menu__content---overflow
--origam-contextual-menu__content---padding
```
</details>
<details><summary><code>img.json</code> — 14 variables</summary>

```
--origam-img---background-color
--origam-img---border-radius
--origam-img---border-radius-circle
--origam-img---border-radius-rounded
--origam-img---color
--origam-img---opacity-loaded
--origam-img---opacity-loading
--origam-img---transition-duration
--origam-img---transition-timing-function
--origam-img--error---background-color
--origam-img--error---color
--origam-img__placeholder---background-color
--origam-img__placeholder---color
--origam-img__placeholder---font-size
```
</details>
<details><summary><code>rating-field.json</code> — 13 variables</summary>

```
--origam-rating-field---gap
--origam-rating-field---opacity-disabled
--origam-rating-field---transition-duration
--origam-rating-field__item---color
--origam-rating-field__item---color-active
--origam-rating-field__item---color-disabled
--origam-rating-field__item---font-size
--origam-rating-field__item---scale-active
--origam-rating-field__item---scale-hover
--origam-rating-field__item---transition-duration
--origam-rating-field__label---color
--origam-rating-field__label---font-size
--origam-rating-field__label---padding-inline
```
</details>
<details><summary><code>dialog-confirmation.json</code> — 12 variables</summary>

```
--origam-dialog-confirmation---actions-gap
--origam-dialog-confirmation---description-color
--origam-dialog-confirmation---description-font-size
--origam-dialog-confirmation---icon-color-danger
--origam-dialog-confirmation---icon-color-default
--origam-dialog-confirmation---icon-color-info
--origam-dialog-confirmation---icon-color-success
--origam-dialog-confirmation---icon-color-warning
--origam-dialog-confirmation---icon-size
--origam-dialog-confirmation---title-color
--origam-dialog-confirmation---title-font-size
--origam-dialog-confirmation---title-font-weight
```
</details>
<details><summary><code>highlight.json</code> — 12 variables</summary>

```
--origam-highlight---background-color
--origam-highlight---border-radius
--origam-highlight---color
--origam-highlight---font-weight
--origam-highlight---padding-block
--origam-highlight---padding-inline
--origam-highlight--danger---background-color
--origam-highlight--danger---color
--origam-highlight--info---background-color
--origam-highlight--info---color
--origam-highlight--success---background-color
--origam-highlight--success---color
```
</details>
<details><summary><code>date-picker-field.json</code> — 6 variables</summary>

```
--origam-date-picker-field---max-width
--origam-date-picker-field---menu-offset
--origam-date-picker-field---min-width
--origam-date-picker-field__icon---color
--origam-date-picker-field__icon---color-error
--origam-date-picker-field__icon---color-hover
```
</details>
<details><summary><code>lazy.json</code> — 4 variables</summary>

```
--origam-lazy---placeholder-background-color
--origam-lazy---placeholder-min-height
--origam-lazy---transition-duration
--origam-lazy---transition-timing-function
```
</details>
<details><summary><code>transition.json</code> — 21 variables</summary>

```
--origam-transition---dialog-bottom-duration
--origam-transition---dialog-bottom-easing
--origam-transition---dialog-bottom-translate-distance
--origam-transition---slide-x-duration
--origam-transition---slide-x-easing
--origam-transition---slide-x-translate-distance
--origam-transition---slide-y-duration
--origam-transition---slide-y-easing
--origam-transition---slide-y-translate-distance
--origam-transition__default---duration
--origam-transition__default---easing
--origam-transition__dialog---duration
--origam-transition__dialog---easing
--origam-transition__expand---duration
--origam-transition__expand---easing
--origam-transition__expand---max-height-from
--origam-transition__fade---duration
--origam-transition__fade---easing
--origam-transition__scale---duration
--origam-transition__scale---easing
--origam-transition__scale---scale-from
```
</details>

Ref: issue #436.

## [2.16.0] - 2026-08-19

A release about **things that were declared but did nothing**. Seven
components emitted events they never declared; one prop had been inert since
it shipped; another prop had no reason to exist at all. None of it was
visible — that is precisely why it lasted.

### Fixed

- **Seven components emitted `update:*` without declaring it.** `OrigamForm`,
  `OrigamSheet`, `OrigamBracketCompetitor`, `OrigamBracketMatch`,
  `OrigamDialogConfirmation`, `OrigamRadioGroup` and `OrigamSnackbar` write
  through a `useVModel` held by a composable they hand their `props` to — so
  the emit exists without any `emit(...)` appearing in the component. Vue
  warned on every mount, and the `onUpdate:*` handler stayed in `$attrs`,
  where `inheritAttrs` pinned it onto the root element instead of wiring it
  as an event. `v-model` on these components now behaves as documented, with
  no console noise.

- **`density` did nothing on `OrigamCounter`.** `ICounterProps` has extended
  `IDensityProps` since it shipped, but the component never called
  `useDensity` — the story even exposed a control for it. The three density
  classes are now emitted.

  ⚠️ Known limitation, tracked in
  [#356](https://github.com/Elyseranet/origam/issues/356): the counter's font
  size does not currently respond to **any** channel — not a prop, not a
  token, not a theme, not even an inline style. The class is emitted and the
  SCSS rule matches; the rendered size does not follow, and the cause is not
  yet identified. The prop→class link is proven; the visual effect is not
  claimed.

### Removed

- **`disabled` is gone from the whole `Icon` family** — `OrigamIcon`,
  `OrigamClassIcon`, `OrigamComponentIcon`, `OrigamLigatureIcon`,
  `OrigamSvgIcon`.

  **Migration: delete it, nothing else changes.** None of the five components
  ever read it — no class, no attribute, no style — so `<origam-icon
  disabled>` was already a no-op. Your rendering is identical before and
  after; only the TypeScript signature narrows, so a stale `disabled` now
  raises a compile error instead of failing silently.

  An icon renders a glyph; it does not respond to input. Paint the disabled
  state on the control that **owns** the icon — the button, the field, the
  list item — and the icon inherits its opacity and cursor. That is also what
  keeps one control from showing two divergent disabled treatments.

### Tooling

- **New architecture guard: `emits-completeness`.** Any reachable `update:*`
  must be declared. Precision measured at 5/5 with zero false positives —
  every baselined entry was mounted and made to emit. What makes it work is
  the *reachability* filter (is `onActive` actually destructured? is the
  `useVModel` ref written or bound to a `v-model`?), not relay detection: a
  guard without it would push you to declare emits "just in case", which
  changes `$attrs` behaviour rather than being neutral hygiene.

  Five real defects are recorded in its baseline and deliberately **not**
  fixed in this release — `OrigamDrawer`, `OrigamColorPickerField`,
  `OrigamDatePickerField`, `OrigamContextualMenu`, `OrigamSelect`. Tracked in
  [#358](https://github.com/Elyseranet/origam/issues/358).

## [2.15.0] - 2026-08-14

A structural release. Most of it is invisible at runtime — public typing
surface that was missing, and internal files moved to where you would expect
to find them. The visible part is four bugs, one of which had been inert
since the component shipped.

### Added

- **Every component now exposes its instance type.** `TOrigamXxx =
  InstanceType<typeof OrigamXxx>` is what you need to type a template ref
  (`const btnRef = ref<TOrigamBtn>()`). Before this release 63 components had
  none, so you fell back to `any` or rebuilt the type by hand. All 217 have
  one now.

- **Emit and slot interfaces.** 129 components rendered a `<slot>` without a
  `defineSlots<IXxxSlots>()`, so the slot scope was untyped and you wrote
  those templates blind. Six more declared emits with an inline type instead
  of a named `IXxxEmits`. Both are now consistent across the catalogue, with
  the scope actually typed — `OrigamVirtualScroll` needed four distinct scope
  interfaces because its indexed slot and its fallback slot genuinely do not
  expose the same data.

- **`INTENT` enum** (`enums/Commons/intent.enum.ts`). The most-used vocabulary
  of the design system — `neutral | primary | secondary | ghost | success |
  warning | danger | info` — had no enum. It lived in three parallel places,
  one of which was a runtime `Set` carrying a comment asking you to keep it in
  sync by hand. `TIntent` now derives from the enum; the type is character-
  for-character identical, only its source changed.

### Fixed

- **`borderBlock` and `borderInline` did nothing.** Declared on
  `IBorderProps`, never consumed. Passing them produced no border and no
  warning. The fix turned out to have two floors: `useBorder` ignored them,
  and beneath it `useStateEffect` — the path ~32 components take — rebuilt
  its props through a hardcoded getter list that never learned about them. So
  fixing `useBorder` alone would still have left those components inert.

- **`OrigamBadge` dropped its prepend and append content.** The interface
  inherited `IAdjacentProps` but the component never consumed `useAdjacent`,
  reimplementing the detection by hand. A `#prepend` slot passed without an
  icon prop never rendered at all, and no click was ever emitted.

- **`<origam-parallax event="orientation">` never moved.** The guard for the
  orientation branch tested `props.event === 'move'` — a condition that
  cannot hold inside a branch only reached when the event is `orientation`.
  The listener was registered and did fire; the movement was simply never
  applied. Present since the component's first implementation (2025-07-18),
  and just as inert on a real device with a real sensor as in a test.

- **`useSnackbarGroup` ignored a story-level default.** Unrelated to consumer
  code — see *Known issues* below for the remaining half of that one.

### Changed — internal file layout

Enum, type and const files are now named after the **component** that owns
them, one file per component, with the concept living in the symbol name
rather than the filename. `tabs-variant.enum.ts` became `tab.enum.ts`;
`chart-honeycomb-color-mode.enum.ts` and
`chart-honeycomb-orientation.enum.ts` merged into `chart-honeycomb.enum.ts`.
The intent is that finding a component's surface means opening one file, not
hunting several differently-suffixed ones. A CI guard now enforces it.

Ownership was decided by reading which component actually consumes each
symbol, not by the filename. Two cases were counter-intuitive: the `Mask/`
files belong to `OrigamTextField` (input masking) and not to `OrigamTextMask`
(a text-rendering component that consumes none of them); and the toolbar
enums belong to `OrigamRichToolbar`, a component in its own right — there is
no `OrigamTextarea`.

Several transverse symbols moved to `Commons/` — `mdi`, and the duplicated
`horizontal | vertical` declarations that had accumulated under eight
different names. Where a component-specific name was worth keeping, it now
derives from the Commons one (`TStepperOrientation = TDirection`) rather than
redeclaring the same values.

### Deep import paths are not a supported API

`package.json` exposes a `"./*"` wildcard, so `origam/enums/Audio/audio-variant.enum`
resolved in 2.14.1. **74 such paths no longer exist** after the reorganisation
above (48 types, 15 enums, 11 consts).

If you import from `origam` — the path documented everywhere — nothing
changes. If you import a deep path into a source file, it may break. Those
paths are internal structure, not API, and they will keep moving.

**`"./*"` will be removed from the exports map in 3.0.0**, which turns
today's ambiguity into an explicit contract. The declared entry points
(`origam`, `origam/styles`, `origam/tokens/*`, `origam/nuxt`,
`origam/components`, `origam/composables`, …) are unaffected.

The 41 renames git could track:

| Before | After |
|---|---|
| `origam/consts/Chart/pictorial-icons.const` | `origam/consts/Chart/chart-pictorial.const` |
| `origam/consts/Chart/world-geographic.const` | `origam/consts/Chart/chart-map.const` |
| `origam/consts/Icon/mdi.const` | `origam/consts/Commons/mdi.const` |
| `origam/consts/Parallax/parallax-container.const` | `origam/consts/Parallax/parallax.const` |
| `origam/consts/Sheet/sheet-snap-points.const` | `origam/consts/Sheet/sheet.const` |
| `origam/consts/Textarea/textarea.const` | `origam/consts/TextareaField/textarea-field.const` |
| `origam/enums/Blockquote/blockquote-variant.enum` | `origam/enums/Blockquote/blockquote.enum` |
| `origam/enums/Bracket/bracket-match-status.enum` | `origam/enums/Bracket/bracket-match.enum` |
| `origam/enums/Bracket/bracket-variant.enum` | `origam/enums/Bracket/bracket.enum` |
| `origam/enums/Chart/chart-cartesian-kind.enum` | `origam/enums/Chart/chart-cartesian.enum` |
| `origam/enums/Chart/chart-honeycomb-orientation.enum` | `origam/enums/Chart/chart-honeycomb.enum` |
| `origam/enums/Chart/chart-map-mode.enum` | `origam/enums/Chart/chart-map.enum` |
| `origam/enums/Chart/chart-pictorial-mode.enum` | `origam/enums/Chart/chart-pictorial.enum` |
| `origam/enums/Chart/chart-polar-kind.enum` | `origam/enums/Chart/chart-polar.enum` |
| `origam/enums/Chart/chart-pyramid-kind.enum` | `origam/enums/Chart/chart-pyramid.enum` |
| `origam/enums/Chart/chart-sparkline-kind.enum` | `origam/enums/Chart/chart-sparkline.enum` |
| `origam/enums/Chart/chart-streamgraph-offset.enum` | `origam/enums/Chart/chart-streamgraph.enum` |
| `origam/enums/Chart/chart-treemap-algorithm.enum` | `origam/enums/Chart/chart-treemap.enum` |
| `origam/enums/Chart/chart-word-cloud-rotation.enum` | `origam/enums/Chart/chart-word-cloud.enum` |
| `origam/enums/Code/code-lang.enum` | `origam/enums/Code/code.enum` |
| `origam/enums/EmptyState/empty-state-preset.enum` | `origam/enums/EmptyState/empty-state.enum` |
| `origam/enums/Icon/mdi.enum` | `origam/enums/Commons/mdi.enum` |
| `origam/enums/InlineEdit/inline-edit-action.enum` | `origam/enums/InlineEdit/inline-edit.enum` |
| `origam/enums/SliderField/slider-field-variant.enum` | `origam/enums/SliderField/slider-field.enum` |
| `origam/enums/Tabs/tab-variant.enum` | `origam/enums/Tabs/tab.enum` |
| `origam/enums/Textarea/textarea-output.enum` | `origam/enums/TextareaField/textarea-field.enum` |
| `origam/enums/Textarea/textarea-toolbar-command.enum` | `origam/enums/RichToolbar/rich-toolbar.enum` |
| `origam/types/Bracket/bracket-round-side.type` | `origam/types/Bracket/bracket-round.type` |
| `origam/types/Chart/chart-cartesian-kind.type` | `origam/types/Chart/chart-cartesian.type` |
| `origam/types/Chart/chart-legend-position.type` | `origam/types/Chart/chart-legend.type` |
| `origam/types/Chart/chart-map-mode.type` | `origam/types/Chart/chart-map.type` |
| `origam/types/Chart/chart-polar-kind.type` | `origam/types/Chart/chart-polar.type` |
| `origam/types/Chart/chart-pyramid-kind.type` | `origam/types/Chart/chart-pyramid.type` |
| `origam/types/Chart/chart-sparkline-kind.type` | `origam/types/Chart/chart-sparkline.type` |
| `origam/types/Chart/chart-treemap-algorithm.type` | `origam/types/Chart/chart-treemap.type` |
| `origam/types/CommandPalette/command-palette-hotkey.type` | `origam/types/CommandPalette/command-palette.type` |
| `origam/types/Grid/grid-align.type` | `origam/types/Grid/grid.type` |
| `origam/types/InlineEdit/inline-edit-input-type.type` | `origam/types/InlineEdit/inline-edit.type` |
| `origam/types/Masonry/masonry-align.type` | `origam/types/Masonry/masonry.type` |
| `origam/types/NumberFormat/number-format-format.type` | `origam/types/NumberFormat/number-format.type` |
| `origam/types/QrCode/qr-code-error-correction.type` | `origam/types/QrCode/qr-code.type` |

The remaining 33 were merged into an existing file rather than renamed; the
symbols kept their names and are all still exported from `origam`.

### Known issues

Found while repairing the test suite, documented rather than rushed into this
release:

- **Theme-level component defaults reach only part of the catalogue.** The
  `components` block of a theme is delivered through `useDefaults()`, which a
  component must opt into — 173 of 217 do not, so setting a prop there does
  nothing for them, silently. On top of that, a component that does opt in
  reads the merged value in its script but the template sees the raw props,
  so `<origam-selection-control>` inside its group renders an `<input>`
  without a `type` attribute and never emits. Both are being addressed
  together; the 2.14.1 fix to `usePassedProps` was a third failure of the same
  path.

- **`defaultDuration` on `<origam-snackbar-group>` is decorative.** Declared,
  defaulted, never read — `notify()` always uses the built-in 5 000 ms.

- **`<origam-snackbar-item>` never renders its prepend area,** including a
  custom `#prepend` slot. `icon` is typed `TIcon | false` with no explicit
  default, so Vue resolves an unpassed prop to `false` rather than
  `undefined`, and the template hides the whole area.

- **Transitions ignore `group` when it changes after mount.** The tag is a
  flat `shallowRef` read once at setup instead of a computed, so
  `<component :is>` never re-evaluates. Affects the 12 components built on
  `useCssTransition` / `useWindowTransition`. Setting `group` statically works.

## [2.14.1] - 2026-08-13

Two fixes, both found while converting variants to props presets on the v3
line. Neither is caused by that work — they predate it and affect this 2.x
line, so they are shipped here rather than held back for a major.

### Fixed

- **A theme default could be silently ignored.** `usePassedProps` counted a key
  present in `vnode.props` with the value `undefined` as "passed". Vue does not
  drop a dynamically-bound key just because its current value is `undefined`, so
  the most ordinary consumer pattern — `:bg-color="state.bgColor"` — reported
  the prop as declared while it was empty, and the theme default was skipped.

  The symptom was a component that appeared not to follow its theme, with
  nothing logged and no error. Requiring a non-`undefined` value brings this in
  line with Vue's own `withDefaults()`, where an `undefined` prop falls back to
  its default.

- **`color-mix()` was not recognised as a CSS colour.** `isCssColor` matched
  `color(...)` (Color Level 4) but not `color-mix(...)`, which is a full
  `<color>` function and one the design system uses itself. Values passed that
  way fell through silently. Purely additive — no caller could have depended on
  a `color-mix(...)` string being dropped. `useElevation` already listed
  `color-mix` in its equivalent detector; this brings `isCssColor` in line.

### Notes for consumers

No API change, no visual change by default. If a component of yours looked like
it was ignoring a theme default while you bound a possibly-`undefined` value to
one of its props, that is the first fix above.

## [2.14.0] - 2026-08-07

Reported from a real integration, not from a code review. Each item was
reproduced before being fixed, and the fix verified against the running
component.

### ⚠️ BREAKING — `<origam-avatar>` is now a circle by default

The base theme sized avatar corners with `rounded: 'lg'` — a 16px rounded
square. Every avatar that does not set `rounded` explicitly now renders as a
circle (`rounded: 'full'`).

**Why**: an avatar is round in the overwhelming majority of interfaces, and
until now obtaining one required knowing that a second, undocumented radius
scale existed (see the `rounded` fix below). The mismatch showed: a
rounded-square avatar dropped into a circular trigger left a visible ring
around it — reported from the field as *"a square inside a circle"*.

**Migration** — restore the previous shape app-wide in one line, through the
theme layer:

```ts
createOrigam({ theme: { components: { 'origam-avatar': { rounded: 'lg' } } } })
```

or per instance with `<origam-avatar rounded="lg">`.

### Fixed — dead `aria-describedby` on input fields (accessibility)

A screen reader announced **no validation message at all**. The defect was
invisible to the eye: the message rendered correctly.

`<origam-text-field>` filtered `id` out of the props it forwarded, so
`<origam-input>` never received it and invented its own. It then derived
`<id>-messages` and pointed `aria-describedby` at it — but `<origam-messages>`
declared an `id` prop and applied it to **no element**, giving each message a
different id instead. The reference resolved to nothing.

`<origam-messages>` now applies the received `id` to its root, and
`<origam-text-field>` no longer filters `id` out. Verified in a browser:
`aria-describedby` resolves to an element that exists.

**Second effect of the same fix**: an `id` passed to a text field now actually
reaches its `<input>`. `document.getElementById(...)` finds it, and an
external `<label for>` associates correctly — both previously failed silently.

### Fixed — `<origam-avatar size>` ignored outside a flex container

The root element declared no `display`, so with `tag="span"` it inherited the
browser's `inline` — and an inline box ignores `width`/`height`. The avatar
collapsed to its content and `size` did nothing, with no warning.

It appeared to work only when the parent happened to be a flex container,
which blockifies its children. Measured on one real page: the same component
rendered 32×32 under `inline-flex` but **30×30 under `position: relative`**
for a requested size of 72.

The root now declares `display: inline-flex` — `inline-flex` rather than
`block` because `tag="span"` exists so an avatar can sit in phrasing content,
inside a `<button>` whose content model rejects block-level elements. Consumers
who worked around this with `.origam-avatar { display: inline-flex }` can drop
the override; it remains harmless.

### Fixed — `rounded` rejected the token scale, hiding the circular variant

`TRounded` only described the component scale (`x-small` … `x-large`,
`shaped`), none of which produces a circle. The radius rungs — `none`, `xs`,
`sm`, `md`, `lg`, `xl` and **`full`**, the one that yields a circle — were
already honoured at runtime (the brand themes have shipped `rounded: 'md'` for
a while) but failed to type-check and never appeared in autocompletion.

A round avatar was therefore undiscoverable: it required knowing that a second,
undocumented scale existed. Reported from the field as *"a square inside a
circle"* — a rounded-square avatar in a circular trigger leaves a visible ring.

The rungs are now a first-class `ROUNDED_TOKEN` enum and part of `TRounded`.
`rounded="full"` type-checks. The two scales stay separate on purpose: one
names an intent (`shaped`), the other a radius rung — `x-small` and `xs` are
not interchangeable.

### Fixed — the published package shipped no changelog

`files` listed `CHANGELOG.md`, but the file lives at the monorepo root and had
no counterpart in `packages/ds/`, so npm silently packed nothing. Consumers had
no way to tell what a release contained. A `prepack` step now copies it in —
verified: 96 kB of changelog in the tarball.

## [2.13.0] - 2026-08-05

### ⚠️ BREAKING — `<origam-select>` dropdown rows now follow the control

A `<origam-select>` opened a menu whose rows measured 48px whatever the
control was set to. The most common case — a select with **no** `size` prop —
was the worst: a 48px row under a 36px control. Rows now match the control
exactly at every size (36/36 unsized, 28/28 small, 44/44 large, 60/60
x-large + comfortable).

**Why this is breaking**: the fix corrects how `density` is applied to
**every** list, not only dropdowns. Density becomes a coherent ±8px offset
aligned on the field model, where it previously amounted to −24px in
`compact` and did nothing at all in `comfortable`:

| standalone list row, no `size` | before | after |
|---|---|---|
| `default` | 56px | 56px |
| `compact` | 32px | **48px** |
| `comfortable` | 56px | **64px** |

The old 32px came from counting density three times (−8 on `min-height`,
−8 on each block padding). `comfortable` had no rule at all and was a no-op.
Anything relying on `density="compact"` on an `<origam-list>` will render
8–16px taller.

`ISizeProps` is added to `IListProps` (a forwarding prop — the list paints
nothing from it) and to `IListItemProps` (which paints the row height).

### ⚠️ BREAKING — `useStyle()` no longer overwrites a consumer `id`

`useStyle()` generated its own id and the component put it on its root,
silently overwriting an `id` passed as a prop. On `<origam-btn>` this broke
every `<label for>`, `aria-labelledby`, `aria-controls` and
`aria-describedby` pointing at a button. The consumer's `id` now wins and the
generated rule follows it.

**Why this is breaking**: components previously always carried a generated
id. Anything keyed on that generated id (a CSS selector, a test locator)
will no longer match when the consumer supplies an `id`.

### Fixed

- **The generated stylesheet was being discarded entirely.** `StyleValue`
  includes `false`, and Vue resolves an unpassed prop whose declared type
  contains Boolean to `false`, never `undefined` — so every component
  exposing the shared `style` prop emitted `#id {false}`, which is not a
  declaration. Browsers dropped it through error recovery; jsdom dropped the
  **whole** sheet. Nested style arrays were also flattened one level only,
  landing an object in the sheet as `[object Object]`.
- **CSS injection through the `id` prop.** Now that the id comes from the
  consumer and is interpolated verbatim into a `<style>` element, an id such
  as `a { } body { display: none }` appended arbitrary rules to the document.
  A new `escapeCssIdent()` utility delegates to native `CSS.escape`, with a
  spec-conformant fallback for jsdom and SSR, which expose no `CSS` global.
- **Interpolation placeholders silently rendered empty.** `t()` is variadic
  — `t(key, ...params)` — but five call sites passed it an **array**, so the
  array landed in `params[0]` where the template expected the value itself.
  This stayed invisible while `stringifyParam` accepted any value (`[3]`
  stringified to `"3"`); once it was narrowed to primitives, an array began
  rendering as an **empty string** and the placeholder vanished. Visible
  effects: `<origam-file-field display="counter">` displayed `" files"`
  instead of `"3 files"`, and the `max_length` validation message of
  `<origam-text-field>` / `<origam-textarea-field>` showed an empty limit.

### Security

`brace-expansion` overrides were pinned to the **vulnerable** versions
(`^2.1.2` / `^5.0.8`) — set for an earlier advisory and never moved since.
They are raised to the patched floors (`^2.1.4` / `^5.0.9`), which clears
the three `high` DoS advisories (unbounded expansion) that `pnpm audit`
reported through `minimatch`.

Nuxt advisories published during this release cycle are cleared too:
`@nuxt/devtools` (**critical**), and five `high` on `nuxt` itself
(server-side RCE via Runtime, unauthenticated OOM crash, CPU exhaustion
while parsing). `nuxt` moves to `^4.5.1` and `typeorm` to `^0.3.31`,
staying on the `0.3.x` line — the fix landed there, and `1.x` is a
breaking change. Every advisory listed above is cleared as of this release.

Advisories are a moving target, so this is stated as of a date rather than as
a standing guarantee: on 2026-08-11, `pnpm audit --prod` surfaced three new
`high` advisories unrelated to the ones above (`image-size` ICNS and JXL/HEIF
parsers, `nanoid` custom generators). They arrived after this release and are
tracked separately — run `pnpm audit --prod` yourself for the current state.

Scope note for consumers: the published `origam` package depends only on
`@mdi/font` and `qrcode-generator`, with `shiki` / `vue` / `vue-i18n` /
`vue-router` as peers. None of the packages above ship with it — they all
come from `@origam/marketing`, which is `private` and never published. You
were never exposed; the deployed site was.

One change does reach the published package. Nuxt 4.5 made TypeScript
unable to name the type `defineNuxtModule` returns, so the default export
of the `origam/nuxt` sub-export is now explicitly annotated as
`NuxtModule`. Behaviour is unchanged — it is a declaration-emit fix.

### ⚠️ BREAKING — i18n locale keys migrated to `snake_case`

All locale keys shipped by the DS (`packages/ds/src/assets/locales/en.json`,
`fr.json`) now follow the project-wide i18n convention: every key **segment**
is `snake_case` (`a-z`, `0-9`, `_`). Nested structure is unchanged — only the
casing of each segment changes (e.g. `dataTable.ariaLabel.sortBy` →
`data_table.aria_label.sort_by`).

**Why this is breaking**: `createOrigam({ messages })` lets a consumer
override any locale message by key path. Any override keyed on an old
camelCase path (e.g. `'origam.dataTable.sortBy'`) will silently stop applying
— the DS falls back to its own bundled (English) string with **no error**,
which is easy to miss until a French (or other locale) screen renders in
English.

**All 65 `t()` call sites and their indirect prop-default equivalents were
updated in the same commit** — verified with a cross-reference script (every
literal `origam.*` key still referenced in `packages/ds/src` was checked
against both locale files; zero leftover old-casing key strings remain
anywhere in `packages/ds/src`). Fallback strings (the second argument to
`t(key, fallback)`) are unchanged — only the key paths moved.

If you override any DS locale key, update the key path using the table below.

| Old key | New key |
|---|---|
| `origam.bottomNav.ariaLabel` | `origam.bottom_nav.aria_label` |
| `origam.calendar.ariaLabel` | `origam.calendar.aria_label` |
| `origam.calendar.monthGrid` | `origam.calendar.month_grid` |
| `origam.calendar.moreEvents` | `origam.calendar.more_events` |
| `origam.calendar.viewSwitcher` | `origam.calendar.view_switcher` |
| `origam.carousel.ariaLabel.delimiter` | `origam.carousel.aria_label.delimiter` |
| `origam.clipboard.copiedAriaLabel` | `origam.clipboard.copied_aria_label` |
| `origam.clipboard.copyAriaLabel` | `origam.clipboard.copy_aria_label` |
| `origam.code.copiedAriaLabel` | `origam.code.copied_aria_label` |
| `origam.code.copyAriaLabel` | `origam.code.copy_aria_label` |
| `origam.colorPicker.canvas.ariaLabel` | `origam.color_picker.canvas.aria_label` |
| `origam.colorPicker.canvas.value` | `origam.color_picker.canvas.value` |
| `origam.confirmEdit.cancel` | `origam.confirm_edit.cancel` |
| `origam.confirmEdit.ok` | `origam.confirm_edit.ok` |
| `origam.dataFooter.firstPage` | `origam.data_footer.first_page` |
| `origam.dataFooter.itemsPerPageAll` | `origam.data_footer.items_per_page_all` |
| `origam.dataFooter.itemsPerPageText` | `origam.data_footer.items_per_page_text` |
| `origam.dataFooter.lastPage` | `origam.data_footer.last_page` |
| `origam.dataFooter.nextPage` | `origam.data_footer.next_page` |
| `origam.dataFooter.pageText` | `origam.data_footer.page_text` |
| `origam.dataFooter.prevPage` | `origam.data_footer.prev_page` |
| `origam.dataIterator.loadingText` | `origam.data_iterator.loading_text` |
| `origam.dataIterator.noResultsText` | `origam.data_iterator.no_results_text` |
| `origam.dataTable.ariaLabel.activateAscending` | `origam.data_table.aria_label.activate_ascending` |
| `origam.dataTable.ariaLabel.activateDescending` | `origam.data_table.aria_label.activate_descending` |
| `origam.dataTable.ariaLabel.activateNone` | `origam.data_table.aria_label.activate_none` |
| `origam.dataTable.ariaLabel.sortAscending` | `origam.data_table.aria_label.sort_ascending` |
| `origam.dataTable.ariaLabel.sortDescending` | `origam.data_table.aria_label.sort_descending` |
| `origam.dataTable.ariaLabel.sortNone` | `origam.data_table.aria_label.sort_none` |
| `origam.dataTable.itemsPerPageText` | `origam.data_table.items_per_page_text` |
| `origam.dataTable.sortBy` | `origam.data_table.sort_by` |
| `origam.dataTableRow.collapseRow` | `origam.data_table_row.collapse_row` |
| `origam.dataTableRow.expandRow` | `origam.data_table_row.expand_row` |
| `origam.datePicker.header` | `origam.date_picker.header` |
| `origam.datePicker.input.placeholder` | `origam.date_picker.input.placeholder` |
| `origam.datePicker.itemsSelected` | `origam.date_picker.items_selected` |
| `origam.datePicker.range.header` | `origam.date_picker.range.header` |
| `origam.datePicker.range.title` | `origam.date_picker.range.title` |
| `origam.datePicker.title` | `origam.date_picker.title` |
| `origam.datePickerRangeField.text` | `origam.date_picker_range_field.text` |
| `origam.fileField.browse` | `origam.file_field.browse` |
| `origam.fileField.counter` | `origam.file_field.counter` |
| `origam.fileField.counterSize` | `origam.file_field.counter_size` |
| `origam.fileField.dropzoneSubtitle` | `origam.file_field.dropzone_subtitle` |
| `origam.fileField.dropzoneTitle` | `origam.file_field.dropzone_title` |
| `origam.fileInput.counter` | `origam.file_input.counter` |
| `origam.fileInput.counterSize` | `origam.file_input.counter_size` |
| `origam.fileUpload.browse` | `origam.file_upload.browse` |
| `origam.fileUpload.divider` | `origam.file_upload.divider` |
| `origam.fileUpload.title` | `origam.file_upload.title` |
| `origam.infiniteScroll.empty` | `origam.infinite_scroll.empty` |
| `origam.infiniteScroll.loadMore` | `origam.infinite_scroll.load_more` |
| `origam.input.appendAction` | `origam.input.append_action` |
| `origam.input.prependAction` | `origam.input.prepend_action` |
| `origam.media.castToDevice` | `origam.media.cast_to_device` |
| `origam.media.nextTrack` | `origam.media.next_track` |
| `origam.media.normalSpeed` | `origam.media.normal_speed` |
| `origam.media.playbackSpeed` | `origam.media.playback_speed` |
| `origam.media.previousTrack` | `origam.media.previous_track` |
| `origam.media.stopCasting` | `origam.media.stop_casting` |
| `origam.noDataText` | `origam.no_data_text` |
| `origam.pagination.ariaLabel.currentPage` | `origam.pagination.aria_label.current_page` |
| `origam.pagination.ariaLabel.first` | `origam.pagination.aria_label.first` |
| `origam.pagination.ariaLabel.last` | `origam.pagination.aria_label.last` |
| `origam.pagination.ariaLabel.next` | `origam.pagination.aria_label.next` |
| `origam.pagination.ariaLabel.page` | `origam.pagination.aria_label.page` |
| `origam.pagination.ariaLabel.previous` | `origam.pagination.aria_label.previous` |
| `origam.pagination.ariaLabel.root` | `origam.pagination.aria_label.root` |
| `origam.rating.ariaLabel.item` | `origam.rating.aria_label.item` |
| `origam.stepper.progressSteps` | `origam.stepper.progress_steps` |
| `origam.stepper.stepAriaLabel` | `origam.stepper.step_aria_label` |
| `origam.timePicker.am` | `origam.time_picker.am` |
| `origam.timePicker.pm` | `origam.time_picker.pm` |
| `origam.timePicker.title` | `origam.time_picker.title` |
| `origam.video.disableCaptions` | `origam.video.disable_captions` |
| `origam.video.enableCaptions` | `origam.video.enable_captions` |
| `origam.video.enterFullscreen` | `origam.video.enter_fullscreen` |
| `origam.video.enterPip` | `origam.video.enter_pip` |
| `origam.video.exitFullscreen` | `origam.video.exit_fullscreen` |
| `origam.video.exitPip` | `origam.video.exit_pip` |

### ⚠️ BREAKING — `<origam-title>` now defaults to `h2`, not `h1`

Every `<origam-title>` written **without** an explicit `tag` renders an
`<h2>` instead of an `<h1>`. This changes the rendered DOM, the heading
outline, any CSS keyed on `h1`, and the result of automated a11y audits.

**Why**: a document carries exactly one `h1`, so `h1` is the one level a
shared component must never emit by default — two untagged titles on a page
produced two `h1`s and broke both the heading order and the a11y audit. `h2`
is the deepest level that is always valid under a page-owned `h1`, and
repeating it is legal. The correct level depends on document position, which
the component cannot know: pass `tag` explicitly whenever it matters.

**Migration** — restore the old behaviour app-wide in one line, through the
defaults layer:

```ts
createOrigam({ theme: { components: { 'origam-title': { tag: 'h1' } } } })
```

⚠️ **This migration only works from this release onwards.** On any earlier
version it silently does nothing: `OrigamTitle`'s template bound `:is="tag"`,
and in `<script setup>` a bare prop name in the template resolves against the
raw `$props`, never against the `useDefaults()` proxy — so the theme value
was read and then ignored. Fixed here by binding `:is="props.tag"`, the same
correction as the seven components in #250. Do not conclude the snippet is
wrong if you try it on 2.12.x.

### Fixed

- **`useStyle()` no longer overwrites a consumer-supplied `id`.** The
  composable returns the id a component puts on its root element *and* the
  selector of the `#<id> { … }` rule it injects — the two must be the same
  value or the rule stops matching. It now accepts that id from the caller
  (`useStyle(styles, () => props.id)`), reactively, so an `id` that only
  appears on a later render is still picked up. Applied to `OrigamBtn`, where
  the generated id silently replaced the consumer's and broke every
  `<label for>` / `aria-labelledby` / `aria-controls` / `aria-describedby`
  association targeting a button, and to `OrigamTitle`, where element and
  rule had diverged. ⚠️ **138 of the 140 components calling `useStyle` are
  still affected**, in three shapes: 14 swallow a consumer `id` outright
  (same defect as Btn); 114 bind no id to their root at all, so where the
  component also declares an `id` prop — 192 of 217 do — that prop is inert
  and a consumer simply cannot set an id (measured on `OrigamCard` and
  `OrigamKbd`, which render no `id` attribute even when one is passed); and
  10 bind some other id while the rule keeps targeting the generated one,
  the same divergence just fixed on Title. Tracked separately; a blanket
  default was deliberately rejected because `OrigamSnackbarGroup` uses
  `props.id` as a group *name*, not a DOM id.
- **The injected stylesheet is valid CSS again.** Every rule carried a bare
  `false` in its body (`#id {false}`). Vue's `StyleValue` type includes
  `false`, so the shared `style` prop compiles to a runtime type containing
  `Boolean`, and Vue resolves an unpassed boolean-typed prop to the concrete
  value `false` — which was serialised verbatim. 192 of 217 components
  declare that prop. No visual impact: Chromium, Firefox and WebKit all
  discard the invalid declaration by CSS error recovery and apply the rest
  unchanged. The cost was invalid CSS shipped to consumers, and jsdom
  rejecting every generated sheet under test ("Could not parse CSS
  stylesheet"). Numbers are dropped for the same reason, and an object nested
  inside an array is now expanded instead of reaching the sheet as
  `[object Object]`.
- **`<origam-title>` reads its theme defaults.** It never called
  `useDefaults()`, so `theme.components['origam-title']` was inert.

### Added

- **`escapeCssIdent()`** (`origam/utils`) — escapes an arbitrary string for
  interpolation as a CSS ident. Required now that `useStyle()` builds a real
  stylesheet rule out of a consumer-supplied id: without it an id such as
  `a { } body { display: none }` appends attacker- or typo-controlled rules
  to the document, and ids that are legal in HTML but illegal as a CSS ident
  (leading digit, dots, colons) silently kill their own rule. Delegates to
  the native `CSS.escape` when present, with a spec-equivalent fallback for
  jsdom and SSR — the two were compared over 34 inputs in Chromium and are
  byte-identical.

### Changed

- **`useStyle(styles, uniq)`** — `uniq` widened from `string | undefined` to
  `MaybeRefOrGetter<string | undefined>`. Backward compatible: a plain string
  still behaves exactly as before, and an empty value falls back to the
  generated `<name>-<uid>` id rather than emitting the invalid selector `#`.

---

## [2.12.1] — 2026-07-31

**Hotfix — `vue-router` 5 is now accepted.** A consuming project could not
upgrade to Nuxt 4.5.1: Nuxt pulls `vue-router` 5, while origam declared an
optional peer of `vue-router: "^4.5.0"`. The peer range is widened to
`"^4.5.0 || ^5.0.0"`.

Nothing else changed — no runtime code, no public API, no dependency added.
The widening is strictly additive: projects on `vue-router` 4 are unaffected,
projects on 5 stop being blocked.

Vue Router 5 is, in the maintainers' own words, "a *boring* release, it
merges unplugin-vue-router into the core package with no breaking changes",
and the official migration guide states: "If you're using Vue Router 4
without unplugin-vue-router, there are no breaking changes". origam does not
use unplugin-vue-router, nor the iife build (the single documented breaking
change is that the iife bundle no longer ships `@vue/devtools-api`).

Verified on both majors before shipping: every symbol origam imports
(`useLink`, `RouterLink.useLink`, `RouteLocationRaw`, `Router`,
`RouteLocationNormalizedLoaded`, `NavigationGuardNext`, `UseLinkOptions`)
still exists in 5.2.0; type-check of the design system is clean against
4.6.4 and 5.2.0 alike; and the built `dist` was exercised at runtime under
both — href resolution, named routes, click navigation, external hrefs,
`isActive`, and the tag fallback when no `to` is passed all behave
identically.

**Consumer note.** `vue-router` 5 requires `vue` `^3.5.34 || ^4.0.0`, while
origam's peer on `vue` remains `^3.5.0`. A project pinned between Vue 3.5.0
and 3.5.33 that adopts `vue-router` 5 will hit a conflict — between `vue`
and `vue-router` directly, not with origam.

---

## [2.12.0] — 2026-07-29

**Hotfix — `vue-i18n` is optional again.** A consuming project reported that
origam could not be enabled at all: `createOrigam()` reached `createLocale()`,
which imported `vue-i18n` at module level, even though the package declares it
as an **optional** peer. Any project without `vue-i18n` failed at import time.

### Fixed

- **`createLocale()` no longer imports `vue-i18n`.** The default locale is now
  backed by a built-in adapter shipped with the DS. Runtime *and* type
  dependencies are gone — `grep vue-i18n` over the published `dist/` returns
  only a string literal (the vue-i18n adapter's own `name` field) and a
  comment. (Reported by a consumer.)
- The `vue-i18n` **type** imports in `locale.interface.ts` / `locale.util.ts`
  are replaced by locally-declared structural types. An `import type` costs
  nothing at runtime but still breaks `tsc` for a project that does not install
  the package once `skipLibCheck` is `false` — the same class of bug, one step
  further.

### Added

- **`createBuiltinAdapter()`**, exported from `origam/utils`. Resolves dotted
  keys, falls back to the fallback locale then to the key itself, and
  interpolates both positional (`{0}`) and named (`{value}`) params — the only
  two forms used by the DS's own messages.

  It deliberately does **not** reimplement `vue-i18n`: no plurals, no linked
  messages, no date formatting. A consumer needing those keeps `vue-i18n` and
  passes their own adapter.

### Changed — read this if you use `vue-i18n`

**The default adapter is no longer `vue-i18n`.** If you relied on
`createOrigam()` building a `vue-i18n` instance for you, pass it explicitly:

```ts
import { createOrigam } from 'origam'
import { createVueI18nAdapter } from 'origam/utils'
import { createI18n, useI18n } from 'vue-i18n'

const i18n = createI18n({ legacy: false, locale: 'en' })

createOrigam({
    locale: { adapter: createVueI18nAdapter({ i18n, useI18n }) }
})
```

Nothing changes for the DS's own strings — they resolve identically through
either adapter. This is a **minor** rather than a patch precisely because that
default changed.

---

## [2.11.0] — 2026-07-28

Theming-resolution release. Every fix here has the same root cause: a
component **declared** theme-able props but never **consumed** them, so an
`IOrigamTheme.components` block was a silent no-op. Minor rather than patch
because the public prop surface grew (see *Added*), even though every commit
is labelled `fix`.

### Added

- **`ISelectionControlProps` now extends `IBorderProps` / `IRoundedProps` /
  `IElevationProps`**, inherited by `ICheckboxBtnProps` and `IRadioBtnProps`.
  `OrigamSelectionControl` consumes them through the standard
  `useBorder` / `useRounded` / `useElevation` composables, on the
  state-layer box that owns the control's visible surface — same relay point
  as `OrigamSwitchTrack`. Checkbox and Radio therefore accept `border`,
  `rounded` and `elevation`, from a prop or from a theme. (#241)

  ::: warning Known limit — `rounded` alone paints nothing at rest
  The state-layer box has no background and no border by default, so a
  `rounded` passed on its own is measurable in the computed style but
  produces no visible difference at rest. It shows on hover (the state layer
  now follows the radius), or combined with `border` / `elevation` / a
  custom background. The glyph itself (`mdi-checkbox-*`, `mdi-radiobox-*`)
  is an icon-font character and keeps its own shape — reshaping the mark
  would be a rendering change, not a prop. Documented in the Checkbox and
  Radio pages.
  :::

### Fixed

- **`OrigamBtnGroup`** forwarded `density`/`color`/`bgColor`/`size`/`hover`/
  `active` to its children unconditionally, overwriting theme defaults with
  `undefined`. Now filtered through `usePassedProps()` — the helper that
  detects whether the *consumer* actually passed a prop, since Vue coerces an
  unpassed boolean to `false`, never `undefined`. (#274)
- **`:is="tag"` bypassed theme resolution** on 7 components — `OrigamAvatar`,
  `OrigamBtnGroup`, `OrigamExpansionPanel`, `OrigamLabel`, `OrigamMessages`,
  `OrigamTab`, `OrigamTabs`. In `<script setup>` the template binds each prop
  from the *raw* `$props`, independently of the local
  `props = useDefaults(_props)`, so a bare `:is="tag"` never saw the theme's
  value. The audit the ticket asked for widened the scope from 1 file to 7.
  (#250)
- **`OrigamSelectionControl` declared `grid-area: control` unconditionally**,
  assuming it always sits inside a Field/Input named grid. Any consumer
  placing a bare control in its own grid saw every instance collapse onto one
  cell. The declaration was in fact **dead code** on the Field/Input path —
  `.origam-input__control` already owns `grid-area: control` *and* is
  `display: flex`, and a `grid-area` on a flex child has no effect — so it is
  removed rather than scoped. (#247)
- **The Checkbox/Radio hover halo hardcoded `border-radius: 100%`**, staying
  circular even under `rounded="md"` — while being the only surface the prop
  could paint. Now `inherit`. (#241)

### Internal

- Marketing i18n: locale files split one per top-level namespace, an
  `i18n:check` script wired into CI, and 195 missing translation keys filled
  (400 → 205). EN/FR parity reached **0 gap** — the admin backoffice went
  from 0 % to fully translated. No change to the published package.

---

## [2.10.0] — 2026-07-27

Field-rendering release. No new API — no component, prop, emit or slot was
added, and no source file was created. The minor bump is there to flag one
**visible rendering change** for consumers of `origam/styles` (see *Changed*);
everything else is a fix.

### Changed

- **`--origam-field__input---padding-start` / `-end` now resolve to `0`**
  (was `var(--origam-space---4)`, i.e. 16px) for consumers of the bundled
  `origam/styles` (`main.css`). The inline spacing of a field is owned by the
  **root** token `--origam-field---padding-start`, which is unchanged at
  `{space.4}`; the input wrapper sits inside it, so a second inline padding
  doubled it — and it truncated the value text of narrow controls
  (`elevated` → `ele…`). Consumers importing `origam/tokens/css/{light,dark}`
  are **unaffected**: those sheets already emitted `0` since 2026-07-24.
  Fields keep their inline spacing, supplied by the root token. (#295)

### Fixed

- **Tokens** — `field.input.padding-start/end` was `0` in the generated sheets
  but `{space.4}` in the token source, so every `tokens:build` silently
  reverted the fix, and `main.css` (produced by the separate `styles:build`
  step) had drifted to a third value. The source now carries the intent and
  the pipeline is idempotent — a second full build produces no diff. (#295)
- **`OrigamSliderField`** — the `rounded` prop was inert: radii were
  hardcoded instead of going through `useRounded()`. (#283)
- **`OrigamApp`** — did not call `useDefaults()`, so
  `theme.components['origam-app']` (`bgColor`, `fullHeight`) was ignored.
- **`OrigamField`** — inline padding is floored at the corner radius so
  content clears the rounded outline, and the outline's start leg is widened
  to match, the left corner no longer rendering flatter than the right.
  Prepended fields are excluded to avoid a swatch/icon box artifact.
- **`OrigamField`** — the outlined floating label was pinned to the notch
  corner by a hard `margin: 0 4px` while the input text and the resting label
  both sit at `--origam-field__input---padding-start`, leaving the label
  misaligned with its own value — visibly so on large-radius themes.
- **`OrigamColorPickerField`** — the swatch sat inside the field's inline
  padding, so any consumer raising `--origam-field---padding-start` opened a
  gap between the colour and the left border. Also fixed: the field wrapping
  onto two lines when given content, and the swatch's square outer corner.
- **`OrigamColorPicker`** — a class typo on the hue/alpha slider fill
  occluded both gradients.
- **`OrigamDatePickerField`** — wrapped onto two lines when given content in
  `range` mode.

### Internal

- Quality Gate unblocked: the two SonarQube new-code violations that had kept
  the `Build` workflow red on every `develop` push since 2026-07-22 are
  resolved — a nested ternary in `OrigamSliderField` and a duplicate
  `:deep()` selector in `OrigamColorPickerField`. Both were pure
  maintainability findings, no behaviour change. (#296)

---

## [2.9.0] — 2026-07-22

Theming-enablement release. This ships the design-token **hooks** and the
`useDefaults` **wiring** that let a consumer configure a component's
appearance entirely from an `IOrigamTheme` object (props-first), plus the
CSS hooks brand themes need for translucency and separation. No breaking
changes — every addition is opt-in via a new component token with an inert
(`none`) fallback, so existing renders are byte-identical until a theme
sets a value.

### Added

- **`useDefaults()` now resolves per-component theme defaults on 11 more
  components** that declared theme-configurable props but never read
  `theme.components['origam-<name>']` — their theme config was silently
  inert before this. This is the mechanism that makes props-first theming
  actually apply. (#242)
- **Translucency & focus hooks on 7 components.** New component tokens,
  each consumed with an inert fallback (`var(--…, none)`):
  `--origam-chip---backdrop-filter`, `--origam-snackbar-item---backdrop-filter`,
  `--origam-field---backdrop-filter` (+ `--origam-field---focus-ring-*`),
  `--origam-switch__track---backdrop-filter`,
  `--origam-selection-control__input---backdrop-filter`,
  `--origam-tooltip---backdrop-filter`, `--origam-overlay-scrim---backdrop-filter`.
  These give brand themes real `backdrop-filter` translucency (glass, frosted
  surfaces) without per-instance `:style` overrides. (#253)
- **`OrigamAvatarGroup` separation ring.** Overlapping avatars now get a
  legible seam via a dedicated `outline` — a CSS property distinct from
  `box-shadow`, so it coexists with each theme's own avatar shadow with no
  specificity or ordering tricks. Driven by new
  `--origam-avatar-group__item---outline-{color,width,style}` tokens
  (defaults `color.surface.default` / `2px` / `solid`). Only avatars rendered
  inside an `<origam-avatar-group>` get it; a standalone `<origam-avatar>`
  never does. (#263)
- **`usePassedProps()` composable helper.** Reports which props a consumer
  actually passed by reading `vnode.props`, distinguishing a real value from
  Vue 3 coercing an unpassed boolean prop to `false`. Used so a
  theme-provided value is no longer overwritten by an `undefined → false`
  default. (#263)

### Fixed

- **Live theme switching now updates component default *props*, not just CSS
  variables.** The Nuxt module's theme singleton could be duplicated when the
  host app resolved `origam/nuxt` (source) and `origam/composables` (compiled
  `dist`) to two physical module files — two independent `_theme` singletons,
  so the plugin's watcher (which reassigns the resolved per-component
  defaults) listened to a different instance than the one `setTheme()`
  mutated. Props stayed frozen on a live switch while cssVars followed (pure
  CSS cascade). The singleton is now anchored on `globalThis` on the client
  (server stays module-level to avoid leaking state across concurrent SSR
  requests). (#275)
- **`OrigamRadio`, `OrigamTabs` and `OrigamSliderField` now call
  `useDefaults()`.** They declared theme-configurable props (`activeBgColor`,
  `variant`, `color`/`bgColor`) but never resolved
  `theme.components['origam-<name>']`, so that theme config was silently inert.
  (#279)
- **`OrigamDialog` `scrim` now renders.** `scrim` was missing from the
  component's `withDefaults(...)`, so Vue 3 coerced the unpassed boolean to
  `false` and forwarded it to `OrigamOverlay`, overriding the overlay's own
  `scrim: true` default — the backdrop never showed. Anchored `scrim: true` in
  `withDefaults` (same pattern as the existing `openOnClick` default). (#279)
- **`useDefaults` wiring no longer collapses `<origam-code>`'s header zone.**
  The origam base theme carried a `compact: true` default (authored in a bulk
  pass before `useDefaults` was wired, never visually validated); once the
  wiring landed it forced every code block without an explicit `compact` prop
  into the condensed single-line pill layout, dropping the
  header/filename/line-numbers/lang-badge. Removed from the base theme. (#249)
- **`OrigamBtnGroup` renders as a single rounded surface.** The group applies
  its `rounded`/`elevation` on the outer wrapper with `overflow: hidden`
  clipping children to the inner curvature — no forced child heights, no
  inner-radius tokens; group height derives from `OrigamBtn`'s own border-box
  height calc. (#239)
- **`OrigamSwitchTrack.error` widened from `boolean` to `string | boolean`**
  to match the canonical Commons `IValidationProps`, so the parent's
  validation surface is type-assignable again (was `vue-tsc` TS2345, CI red).
  Consumed by truthiness only — behaviour unchanged. (#239)
- **`OrigamLayout` / `OrigamApp` `full-height` no longer clamps content
  taller than one screen.** The full-height wrapper was `height: 100vh`
  (a hard clamp) instead of `min-height: 100vh` ("occupy at least the
  viewport"). Content overflowing past one screen still rendered (nothing
  was clipped — no `overflow: hidden` on that element), but the wrapper's
  own box never grew to match, so any ancestor sizing itself off that box
  (e.g. a themed page background) stopped short of the actual page height.
  `full-height` pages now grow naturally past one screen and the
  background/box always matches the true content height.
- Fixed a handful of pre-existing `$type: "dimension"` component tokens
  with non-numeric values (`auto`, `calc(...)`) that crashed the
  `size/rem` Style Dictionary transform and silently blocked
  `tokens:build` / the full package build (`btn.width`, `dialog.max-width`,
  `dialog.max-height`, `contextual-menu.max-height`, `menu.max-height`,
  `expansion-panel.header.append.margin-inline-start`,
  `expansion-panel.popout.max-width(-active)`,
  `expansion-panel.inset.max-width-active`) — retyped to `"other"`,
  matching the established pattern already used for equivalent tokens
  elsewhere in the same files. No visual/behavioural change; this only
  unblocks the build pipeline.

> The 8 marketing brand themes (glass · cartoon · geek · apple · editorial ·
> material · ecom) that these hooks enable live in the private
> `@origam/marketing` package and are **not** part of the npm `origam`
> release — this changelog tracks the published library only.

---

## [2.8.1] — 2026-07-15

### Fixed

- **The npm tarball now ships `README.md` and `LICENSE`.** The publish runs
  from `packages/ds/` exclusively, but the package dir contained neither
  file — both listed in the `files` array yet silently absent from every
  published version (the npm page showed no readme at all). The new
  npm-facing README covers install, quick start (plugin + token sheets +
  Nuxt module), the theming model and the granular exports, and links to
  the upcoming documentation site (https://origam.dev).

---

## [2.8.0] — 2026-07-15

### Added

- **Border per-side props are now wired** (`useBorder`). The discrete
  `borderTop` / `borderRight` / `borderBottom` / `borderLeft` props on
  `IBorderProps` — declared but never read until now — each accept a
  number (px), a boolean (legacy thin opt-in) or a free-form
  `"width style color"` string (same grammar as the global `border`
  shorthand). New per-side color overrides ship alongside:
  `borderTopColor` / `borderRightColor` / `borderBottomColor` /
  `borderLeftColor` (`TColor` — semantic intent or raw CSS color).
  Precedence is specific-over-global (global `border`, then standalone
  `borderColor` / `borderStyle`, then per-side width/style, then per-side
  color) and documented on `useBorder`. Emitted declarations are physical
  (`border-top-width`, …). `useStateEffect` forwards the 8 new props, so
  Card, Sheet and every other consumer gets them for free. Pilot
  component: Card (story + doc + e2e).
- **`useElevation` accepts a free-form custom `box-shadow` value.**
  `elevation` (new `TElevation` type) still takes a named origam rung or
  a Material 0–24 number, and now also any shadow-like CSS string
  (`var()` / `calc()` / `rgba()` / hex / length / `inset` signals),
  emitted verbatim as `box-shadow`. Previously a custom string silently
  produced NO shadow (`parseInt` read a leading `0` and resolved to the
  `none` rung). Pilot component: Card (story + doc + e2e).

### Changed

- **`OrigamBlockquote`: `bgColor` renamed to `accentColor` (non-breaking).**
  `bgColor` never painted a surface fill on Blockquote — it drove the
  decorative accent (bar, background quote glyph, author label), which the
  `bgColor` name misrepresented. `accentColor` is now the canonical prop;
  `bgColor` keeps working as a deprecated alias (`accentColor` wins when
  both are set) and logs a console warning once per session. Scope: this
  pass only touches Blockquote — `bgColor` stays canonical and
  non-deprecated on surface-fill components (Btn, Card, Chip, Badge,
  Alert, Pagination, …). Removal of the `bgColor` alias on Blockquote is
  targeted for v3.0.0. See `ROADMAP.md` — "Renommer `bgColor` →
  `accentColor`".

### Fixed

- **`useMargin`: 2-value strings work again.** `margin="8px 16px"` silently
  produced no styles (the 2-value case was missing from
  `formatMarginStylesVar`; padding already had it). Both utils now document
  the intentional 4-value order convention: values are grouped by logical
  axis — `block-start`, `inline-start`, `block-end`, `inline-end`
  (top / left / bottom / right) — NOT the native CSS clockwise shorthand.
  RTL-safe by design, arbitrated in #216.

### Internal

- Marketing `/theming` — the Theme Builder ships six rich, validated
  controls built from origam components (color/accentColor with intents +
  custom picker, density, rounded with per-corner link/unlink, elevation
  presets + full custom box-shadow, border with per-side width AND color
  link/unlink, padding/margin devtools-style box-model with axis linking).
- Marketing playground isolation: the `origam` preview theme now carries a
  complete GENERATED reset of every component var (~2700/mode, derived from
  the DS baseline sheets) — ambient brand themes can no longer leak into
  the playground preview.
- Marketing package restructured to the project architecture (`src/`
  srcDir, locales under `src/assets/locales`, wireframes under
  `wireframes/`).

---

## [2.7.3] — 2026-07-10

### Fixed

- **`OrigamField`: the `rounded` prop now drives the whole field chrome.**
  The prop used to round the outer box only (inline `border-radius`), while
  the inner chrome (outline legs, per-corner radii) reads
  `--origam-field---border-radius` — which the prop never touched, so the
  outline corners stayed at the default and mismatched the box (themes had
  to force the var with `!important` hacks). The field now mirrors the
  radius resolved from the `rounded` prop into its component var, keeping
  box and outline in sync for every field type (text, select, textarea,
  number, password, date, file, color). `shaped` / `shaped-invert` are
  unaffected and stay SCSS-owned.

---

## [2.7.2] — 2026-07-09

### Fixed

- **Default text (and every `currentColor` icon) rendered browser-black in
  dark mode.** The semantic text token flips correctly
  (`neutral-900 → neutral-50`) and `app.json` has declared
  `app.color` / `app.background-color` all along — but nothing consumed
  them. `OrigamApp` now paints the base pair
  (`color: var(--origam-app---color)`,
  `background-color: var(--origam-app---background-color)`), and
  `OrigamThemeProvider` (`display: contents`) sets the inherited `color`
  so a local `data-mode="dark"` sub-tree gets readable defaults too.
  Verified in both modes (computed styles) with no light-mode change.

---

## [2.7.1] — 2026-07-09

### Fixed

- **`origam/styles` CSS entry shipped empty.** `src/assets/css/main.css` was
  0 bytes in every published version (2.6.x, 2.7.0), so
  `import 'origam/styles'` (the `style`/`import`/`require` conditions)
  delivered no tokens and no utility classes — only the SCSS path
  (`@use 'origam/styles'`) worked. `main.css` is now compiled from
  `main.scss` at build time (`styles:build`): the full aggregate
  (primitives + light + dark + utilities + reset, ~366 KB) ships in the
  package.

### Internal

- New brand identity: the "cube sonobe" logo (modular origami — identical
  folded units assembling into a structure) replaces the legacy mark across
  the repo (docs/stories/marketing assets; not part of the npm tarball).
- npm publishing is handled by CI again (release workflow auth fixed).

---

## [2.7.0] — 2026-07-08

### Added

- `OrigamThemeProvider` now applies the active theme's **component default
  props** to its sub-tree (props-first theming cascades into sub-trees via
  `provideDefaults`), not just the `data-theme` / `data-mode` attributes. A
  `<origam-theme-provider theme="brand-x">` wrapper therefore gives every
  descendant that brand's per-component defaults.
- Glass theme: `OrigamAlert` glassmorphism (transparency + blur).

### Changed

- **`shiki` is now an OPTIONAL peer dependency** (removed from `dependencies`).
  `OrigamCode` degrades gracefully to plain, un-highlighted code when `shiki`
  is not installed (a one-time console warning is emitted; line numbers,
  highlight-lines and copy keep working). **Migration:** add `shiki` (`^4.3.1`)
  to your app's dependencies to keep syntax highlighting. This drops a heavy
  (~3 MB) hard dependency from apps that don't render code blocks.

### Fixed

- `OrigamPagination` colored mode (`color` / `bgColor`) now fills the page
  buttons. The theme's default `text` btn variant
  (`background-color: transparent !important`) was swallowing the intent fill,
  leaving resting buttons transparent; the row now forces the `flat` variant
  when a colour is set.
- Cartoon dark `/theming`: fields adopt the theme and the primary btn contrast
  is corrected.

### Internal

- Restored the green `vue-tsc` type-check gate under TypeScript 6.
- E2E suite stabilised: sharded CI plus deterministic fixture-drift fixes
  (variant-index / navigation realignment) — the "flaky" bucket was
  deterministic drift, not timing.

---

## [2.6.3] — 2026-07-03

### Changed

- Internal code-quality cleanup to green the SonarQube quality gate
  (`new_violations`): removed redundant type assertions, merged duplicate
  imports, extracted nested template literals, `||` → `??`, dropped a redundant
  `| undefined`, converted a call-signature interface to a function type, and
  removed a leftover CSS comment. **No API or runtime behaviour change** — pure
  refactor (PR #87).
- Marketing site (private, not part of the published `origam` package):
  `@nuxtjs/i18n` 9 → 10 and `@nuxtjs/seo` 2 → 5 (locales moved to `i18n/locales/`;
  v10 config breaking changes handled) — PR #88.

---

## [2.6.2] — 2026-07-03

### Changed

- Dependency maintenance (Dependabot): TypeScript 5.8 → 6.0, ESLint 9 → 10
  (+ `typescript-eslint`, `eslint-plugin-vue`), Style Dictionary 4 → 5
  (+ `@tokens-studio/sd-transforms` 1 → 2), Shiki 3 → 4 (VitePress docs), and a
  dev-tooling batch (`jsdom` 25 → 29, `happy-dom`, `sass`, `@types/node`,
  `unplugin-vue-components`, `lint-staged`, `globals`…). **Vite and Vue stay
  pinned** (`vite ~7.3.6`, `vue 3.5.35`) — their bumps were declined (Vite ≥ 7.3.5
  broke the build; the Vue override neutralises the bump). `react-dom` bump
  closed (not a dependency of a Vue design system).

### Fixed

- CI publish (`release.yml`): the npm publish step failed with **E404** because
  `pnpm publish` did not expand the `${NODE_AUTH_TOKEN}` placeholder from
  setup-node's `.npmrc` → the PUT went out unauthenticated. The resolved token is
  now written to the `.npmrc` pnpm reads before publish (PR #82). 2.5.0/2.5.1/2.6.0
  had failed here; 2.6.1 was published manually as a stop-gap.
- Test robustness: `transition.composable.spec.ts` used an invalid CSS sentinel
  (`transformOrigin: 'original'`) that jsdom 29 now rejects; switched to a valid
  value `top left` (PR #84).

---

## [2.6.1] — 2026-07-02

### Added

- `OrigamCode` — `compact` and `prompt` display modes (commit `5ebc6702`).
  Compact mode collapses the component to a single line (no gutter, no
  filename bar); `prompt` mode renders a shell-style `$` prefix. Two-axis
  theming support: the component now tracks both `data-theme` and
  `data-mode` on the host `<html>` element so it correctly switches in
  dark/light sub-trees (`fix(ds): OrigamCode two-axis theming` — commit
  `e2e716f2`). Scroller fill repaired in the same pass.
- `backdrop-filter` glassmorphism tokens on `Card` / `Sheet` / `Toolbar` /
  `Menu` — new token group `component.{card,sheet,toolbar,menu}.backdrop-filter`
  emitted as `--origam-{cmp}---backdrop-filter` CSS vars. Allows consumers
  to build frosted-glass surfaces without overrides (commit `71647594`).

### Changed

- Brand themes removed from the DS (ADR-004) — the `origam` package now
  ships only the `light` and `dark` base token sets. Consumer themes
  (`sobre`, `geek`, `glass`, `cartoon`, `apple`, `ecom`, `editorial`,
  `material`) are now authored in semantic JSON and installed via
  `createOrigam({ themes: [...] })` rather than bundled into the lib.
  The DS stays unopinionated; themes travel with the consumer
  (commits `fbea1e3f`, `5f1bf51c`, `e0a47050`, `edc30e80`, `f7c56f06`,
  `3b9f8510`).

### Fixed

- `OrigamImg` — `markBooted` `requestAnimationFrame` callback was called
  during SSR, crashing server-render (`fix(ds): guard OrigamImg markBooted
  rAF behind IN_BROWSER` — commit `6b09c5df`).
- Six SSR/theming gaps surfaced by the marketing site refactor: theme cookie
  injection race, `data-mode` missing on first SSR render, component-level
  token var scope, active-theme guard in `useTheme`, Menu/Tooltip token
  resolution under sub-tree providers, Nuxt hydration mismatch on theme
  toggle (commit `b9fe3219`).
- `OrigamSelect` — the chevron icon opened then instantly re-closed the menu
  on the very first click (field not yet focused): the opening `mousedown`
  bubbled to the control handler and double-toggled. The toggle now only
  runs when the field is already focused; otherwise the event bubbles to the
  single control handler that opens + focuses in one pass (PR #70).
- Sass `mixed-decls` deprecation warnings eliminated in `OrigamBtn` and
  `OrigamSwitchTrack` — declarations that followed a nested rule (`@media` /
  `&:focus-visible`) are moved above it. Pure reorder, identical compiled CSS
  (PR #73).
- Layout offset counted twice in SSR / production builds (invisible in dev):
  Vue's hydration-mismatch recovery could abandon a layout item mid-`setup()`
  after it registered, leaving an orphan in `registered` so a 240 px drawer
  reserved 480 px. `useLayoutItem`'s `register()` now evicts stale entries
  occupying the same `(order, position)` slot (PR #76).

---

## [2.6.0] — 2026-06-11

> **The bracket + a11y + theming release.** `OrigamBracket` ships as a
> production-ready e-sport tournament component (double-elimination, Grand
> Final, statuses, full cross-cutting prop surface). `v-contrast` becomes
> the DS-wide WCAG text-legibility guard applied to every colour-bearing
> component. A two-axis theming engine (`data-theme` × `data-mode`) replaces
> the previous single-axis approach and enables brand themes to be installed
> at runtime via `createOrigam()`. Multiple composables and layout components
> also land fixes. 170 commits total in this range (DS-relevant subset
> documented below).

### Added

- `v-contrast` directive — runtime WCAG 2.1 AA text-legibility guard
  (`feat(ds): v-contrast directive` — commit `8a80787a`). Applied
  automatically to every colour-bearing component in the same cycle
  (`feat(ds/a11y): apply v-contrast to all colour-bearing components` —
  commit `4a4d4473`). Two correctness fixes landed before release: correct
  WCAG luminance maths for composite translucent backgrounds (commit
  `96ff45c4`), and `color(srgb …)` token format support + guard against
  clobbering an explicit `color` prop (commits `34786ed5`, `12a3e378`).
- `OrigamBracket` — **major enrichment** on top of the 2.3.0 initial
  component. Full double-elimination layout with two independent trees +
  a Grand Final match (`feat(ds/bracket): real two-tree double-elimination
  layout` — commit `dee1c23d`; Grand Final — commit `560eaf5b`).
  Full cross-cutting prop surface on both `OrigamBracketMatch`
  (`rounded` / `elevation` / `border` / `color` / `bgColor` — commit
  `8998f0e3`) and `OrigamBracketCompetitor` (commit `3088ad31`).
  Distinct status indicators (live, forfeit) + live-link prop (commit
  `4d38c65c`). Connector trait inherits match `border-width` / `style` /
  `color` (commit `94242ab3`). State variant (hover / active) wired
  (commits `0f4d5924`, `5edeca52`, `92edcd1b`). Auto-contrast on match
  text and seed numbers via `v-contrast` (commit `4cd5bc44`).
  `OrigamDivider` used internally for the match divider (commit `c472bb71`).
- `OrigamBlockquote` — **major enrichment** from the initial Wave 4 stub.
  Two-axis colour model: `color` (foreground / accent) and `bgColor`
  (surface / left-bar background) applied on all 5 variants
  (`feat(ds/blockquote): two-axis colour model` — commit `ccfe8c82`).
  `bgColor` accent on every variant including `elegant` and `minimal`
  (commit `b2f5c1f3`). `color` also drives the source label (commit
  `d80e88ca`). Accent pseudo-element decoupled from the `border` prop
  (commit `c5843ee1`, revert + re-land in same release).
- `OrigamBottomNav` — three additions: dimension props (`width`, `height`,
  etc.) now apply (fix — commit `21d44f63`); `position` prop
  (`start | center | end`) controls item distribution (commit `395a797e`);
  `active` state exposed and diffused to the child buttons (commit
  `5bdb3e85`).
- `OrigamAvatarGroup` — three additions: `rounded`, `elevation`, `border`
  propagated to all child avatars (commit `725303bd`); `hover` / `active`
  state fan-out made reactive (commit `e163cfba`); click-outside collapses
  an expanded group (commit `c364aae3`).
- `OrigamAppbar` — `scroll-behavior="active"` engages the active surface
  state on scroll (commit `07feb981`). `hide` and `inverted` scroll
  behaviours repaired; `scrollBehavior` now accepts combined tokens
  (commits `01912f4c`, `b625ea1e`). Removed dead props: `absolute`
  (commit `50c5ea32`), `floating` (commit `3d707ef5`), `width` /
  `minWidth` / `maxWidth` (commit `c5e7a6b9` — layout owns the
  cross-axis).
- Two-axis theming engine — `data-theme` (brand identity) × `data-mode`
  (light/dark) replace the previous single `data-theme` approach. Shadow
  tokens gain per-theme variants (commit `f7c56f06`). `createOrigam()`
  gains a `theme` option to install one or multiple presets at init time,
  SSR no-flash (commits `edc30e80`, `5f1bf51c`, `3b9f8510`). Token
  authoring via semantic JSON (colors, radius, typography, shadow, spacing,
  animation groups) — `feat(ds): semantic JSON theme authoring` (commit
  `e0a47050`).
- Field validation surface extended to 5 additional field components
  (`InlineEdit`, `OtpInputField`, `Clipboard`, `NumberField`,
  `SliderField`) via unified `useValidation` wiring (commit `27977831`).
- `OrigamStatus` — forces its intent onto `color` / `bgColor` (non-
  overridable) so status badges are always correctly painted regardless of
  surrounding theme (commit `8a72740a`).

### Changed

- `OrigamAudio` — dimension props (`width`, `height`) now apply (commit
  `adaf4395`); content fills the available height with controls pushed
  to the bottom (commit `97207e26`); progress row grows when the bar is
  taller (commit `8f8f1c1f`); `rounded="none"` and shaped variants added
  (commit `073d0513`). Compact disc rendering fixed — oversized with
  floating grooves (commit `bef36e20`). Reactive `autoplay` (commit
  `0dc90fea`). Play-button focus tint lingering + playlist active item
  blinking fixed (commit `6e6042bb`).
- `OrigamToolbar` — `hover` / `active` now drive the surface colour
  (state-aware) (commit `c966e9c6`).
- `OrigamAlert` — removed redundant `prominent` prop (commit `f32af0a8`).
- `OrigamAvatar` — `color` prop now applies; `v-contrast` was previously
  overriding an explicit `color` (commit `369e0afa`). Dead `start` / `end`
  props removed (commit `84f324fe`).
- `OrigamApp` — now exposes only `color` / `bgColor` and forwards them to
  the layout (commit `111f6596`).
- DS-wide: `useStateEffect` repaired — runtime prop changes for
  `color` / `bgColor` and similar were silently ignored after initial
  mount (commit `a1a66120`). Reactive-update loops in `AvatarGroup` and
  `RadioGroup` killed (commit `4c5eb18d`).
- Monorepo migration — `packages/ds`, `packages/marketing`,
  `packages/stories`, `packages/docs`, `packages/tests`,
  `packages/figma-plugin` are now first-class pnpm workspace packages
  (commits `4d53558b`, `70f1819f`, `fa0ed997`).

### Fixed

- `OrigamBtn` — `border-color` and `border-style` are now customisable
  props (commit `b44add69`).
- `OrigamField` — themed `border-radius` now resolves via the real
  component token (commit `851b2a2f`).
- `OrigamExpansionPanels` — `useElevation` import missing, causing
  `ReferenceError` at mount (commit `2eef9288`).
- `OrigamDatePicker` — crash guard for empty `daysInMonth` when reading
  `date` prop (commit `896b9eec`).
- `OrigamBorder` — numeric `border-width` values were invisible (missing
  `border-style` and `border-color` defaults) (commit `e9a151ec`).
- `rounded="none"` — did not actually remove the border radius; affected
  `OrigamAudio` and other consumers (commit `073d0513`).
- `fix(ds): /* @vite-ignore */ on shiki dynamic import` — defensive guard
  to silence the Vite bundler warning on the `OrigamCode` lazy highlighter
  import (commit `f6bbc494`).
- DS/marketing integration — MDI class prefix resolution, search hotkey
  double-fire, Menu anchor positioning (commit `d113a245`); lib dist
  missing CSS in first production deploy (commit `62667fbc`).

---

## [2.5.1] — 2026-05-27

> **Patch.** Two housekeeping commits with no public API impact.

### Changed

- Repository structure cleaned up: unit specs moved to `tests/TU/`,
  the dev playground dropped (commit `52f7dc70`).
- `.gitignore` updated to exclude `tests/a11y/.report` and
  `tests/a11y/.results` artefacts (commit `6c2ef153`).

---

## [2.5.0] — 2026-05-24

> **The accessibility release.** WCAG 2.1 AA pass across the entire
> component catalogue, critical backlog items (Select combobox pattern,
> DataTable caption, ColorPicker keyboard), and a VitePress sidebar
> reorganised by UI taxonomy.

### Fixed

- WCAG 2.1 AA pass — 35 targeted fixes across 36 components covering:
  missing `aria-label` on icon-only buttons, incorrect `role` assignments,
  focus management gaps, colour-contrast warnings on default token values,
  and keyboard-navigation holes in Slider / Rating / Switch / Radio
  (commit `1ad0aeaf`).
- Critical a11y backlog:
  - `OrigamSelect` — full combobox ARIA pattern (`role="combobox"` +
    `aria-expanded` + `aria-activedescendant` + `aria-autocomplete`).
  - `OrigamDataTable` — `<caption>` element added so screen readers
    announce the table purpose.
  - `OrigamColorPicker` — keyboard navigation restored; tab order and
    focus ring corrected.
  - A11y test infrastructure wired (commit `b3dd8552`).
- VitePress docs — SSR crash in the build resolved; chart legend guard
  against undefined series data (commit `6cfb0029`).

### Changed

- VitePress component sidebar reorganised by UI taxonomy (layout /
  navigation / data-display / forms / feedback / utility) instead of
  flat alphabetical order (commit `0bd5e2f2`).

---

## [2.4.0] — 2026-05-23

> **The chart engine + media kit + Wave 4 release.** In-house chart
> engine (27 primitives, 19 families, pure SVG, zero external dep),
> atomic media kit (`OrigamAudio` with waveform / vinyl / stem-tracks /
> playlist, `OrigamVideo` YouTube-style player, `OrigamMediaScrubber`
> and `OrigamMediaController` primitives), native `SliderField`, six
> utility / content components (`OrigamGrid`, `OrigamMasonry`,
> `OrigamEmptyState`, `OrigamClipboard`, `OrigamInlineEdit`,
> `OrigamNumberFormat`), `OrigamWatermark`, `OrigamQRCode`,
> `OrigamCalendar`, `OrigamTextMask`, gradient support on color props,
> and a DS-wide reuse-interfaces audit. 149 commits.

### Added

#### Chart engine

- `OrigamChart` + `useChart` — in-house chart component. 8 base types
  (`line` / `area` / `bar` / `column` / `pie` / `donut` / `scatter` /
  `radar`). Pure SVG rendering (no canvas, no `d3`, no `chart.js`, no
  `echarts`). Tooltip inline-positioned via mouse move; legend as
  `<ul role="list">` with click-to-toggle series visibility. Animated
  entrance with `prefers-reduced-motion` respect. Custom slots for
  `tooltip` / `legend-item` / `title` / `empty`. ARIA `role="img"` with
  `<title>` + `<desc>`; every data point is `tabindex="0"` +
  `role="button"` with a descriptive `aria-label`. Pure-function SVG
  path utilities — SSR-safe. `tokens/component/chart.json` (title,
  subtitle, axis, grid, tooltip, legend, point, bar, pie, radar,
  animation groups). (commit `b46541ce`)
- Family split into 9 per-type components (`OrigamChartCartesian`,
  `OrigamChartPolar`, `OrigamChartRadar`, `OrigamChartGauge`, …) sharing
  the engine via `OrigamChartAxis` and `OrigamChartLegend` sub-components
  (commits `4da143c9`, `c950c364`, `ef4ab360`).
- 15 additional chart families extending the base engine:
  - **Honeycomb / Treemap / Sankey / Word-cloud** (commit `94902edc`)
  - **Heatmap / Sunburst / Box-plot / Pictorial** (commit `c1e69d60`)
  - **Candlestick / Streamgraph** (commit `c5edc9b0`)
  - **Pyramid / Funnel** family with outside labels + leader lines on
    narrow bands (commits `445acb05`, `f4af7a27`, `293905bc`)
  - **Polar-bar / Variwide** (commit `26380205`)
  - **Pareto / Bullet** (commit `39f141a3`)
  - **Combination chart** (line + column / area + line) (commit
    `4406e92d` area, `10d012ad` bar-axis swap)
  - **Map / Choropleth / Flight-routes / Plot bands** (commit `c728bd94`,
    `6e72e7f4`)
  - **Stacked percent / Multi-axis Y** (commit `6e72e7f4`)
  - **Drilldown** (commit `8f827e7d`)
  - **Sparkline / Zoom-pan / RangeSelector** (commit `23d97e29`)
  - **Annotations** (arrows, label callouts, circle highlights, brackets)
    (commit `e1e41b89`)
- Chart composables wired to full DS cross-cutting prop surface
  (`IDimensionProps` via `useDimension`, `margin`, `padding`, `rounded`,
  `elevation`, `bgColor`) (commits `7179cd6c`, `e16742e0`).
- Scatter chart: `z` dimension drives bubble radius (commit `2eb6c868`).
- Pie / donut: multi-series concentric rings; per-slice legend toggle
  (commit `ba51275b`).
- DS intent colours and custom CSS colours resolve to the correct token
  namespace in charts (commit `8166cd1e`).
- 7 canonical transverse emit interfaces (`IChartEmits`, etc.) added
  (commit `e1c7b890`).
- DS-wide typed `defineEmits` migration — 7 batches covering 54+
  components (commits `01381e41`, `a03627a8`, `ce40e686`, `2ce1ccd2`,
  `3347bc58`, `279fb2f0`, `e91c9518`).

#### Media kit

- `OrigamAudio` + `useAudioPlayer` + `useWaveform` — in-house audio
  player. Custom UI (play/pause, scrubber, volume, waveform via
  `OfflineAudioContext`). Media Session API for lock-screen controls +
  metadata. Cover image. 3 controls modes. Vinyl disc animation. Stem-
  tracks (multi-channel mute/solo). Playlist with tri-state loop and
  random shuffle. Zero external dep. ARIA: dynamic `aria-label`,
  `role="slider"` on scrubber, `role="img"` on waveform. SSR-safe.
  `tokens/component/sound.json` (commits `293efc06`, `d3781288`,
  `9c12e283`, `f3d3c797`). Waveform + album ported from `OrigamSound`
  (commit `d5a0246b`). `useWaveform` moved to Audio namespace (commit
  `d4822f26`). `<OrigamSound>` namespace retired — superseded by
  `<OrigamAudio>` (commit `a77911bc`).
- `OrigamVideo` + `useVideoPlayer` — in-house video player. YouTube-style
  restructure: custom UI (play/pause, scrubber, volume, fullscreen, PIP,
  captions), 3 controls modes, WebVTT captions with language switcher,
  `aspect-ratio` preset, download prop + quality switcher in cog menu,
  YouTube-style skip ripple (half-disk + chevrons stagger). Zero external
  dep. ARIA: `role="slider"` on scrubber, `role="status"` / `role="alert"`
  on state overlays. SSR-safe. `tokens/component/video.json` (commits
  `8a37102e`, `97420a99`, `31dcfdae`, `f50ccbdb`, `dcccb4dd`, `0208b2f3`,
  `9bbbea96`, `75b0779f`, `80e2a9c0`).
- `OrigamMediaScrubber` — reusable horizontal + vertical media scrubber
  primitive (thin track, buffer indicator, hover thumb + tooltip). Used
  by both `OrigamAudio` and `OrigamVideo` for their respective scrubber
  and volume controls (commits `9f87c917`, `9e050390`, `15d53094`).
- `OrigamMediaController` — shared media-control shell extracted from
  `useVideoPlayer` (commit `2cbb9618`). `useMediaPlayer` base composable
  split out (commit `c2a9f282`).

#### New utility / content components

- `OrigamGrid` + `OrigamGridItem` — declarative CSS Grid wrapper. Props
  for `columns` / `rows` / `areas` / `gap` (token or raw CSS) /
  `autoFlow` / `align*` / `justify*` and item-level `column` / `row` /
  `area` / `*Self` shorthands. Object syntax (`{ start, end }`) or raw
  CSS strings (`'1 / 5'`, `'span 2'`) for span control. Token group
  `--origam-grid---gap-{xs,sm,md,lg,xl}` (commit `0ebb1cd4`).
- `OrigamMasonry` + `useMasonry` — Pinterest-style masonry layout.
  CSS-first via `grid-template-rows: masonry` (detected via `useCssSupport`
  — new `masonry` flag). JS bucket-fill fallback with `ResizeObserver`.
  Responsive columns via container-query breakpoints. `animated` prop.
  `tokens/component/masonry.json` (`animation-duration`,
  `animation-easing`) (commit `2691c4e5`).
- `OrigamEmptyState` — placeholder for absent data. 5 presets
  (`no-data` / `no-results` / `error` / `offline` / `locked`) with auto
  icon + intent mapping. Three sizes, two alignments. ARIA `role="status"`
  + `aria-live="polite"`. `tokens/component/empty-state.json` (commit
  `abaca302`).
- `OrigamClipboard` + `useClipboard` — copy-to-clipboard helper.
  `navigator.clipboard.writeText` + `execCommand` fallback. Scoped
  `#default` slot exposes `{ copy, copied, error }`. Auto-resetting
  feedback state. ARIA `aria-live="polite"`. SSR-safe.
  `tokens/component/clipboard.json` (commit `d93c2957`).
- `OrigamInlineEdit` + `useInlineEdit` — edit-in-place pattern. Click
  display → input prefilled → Enter confirms / Escape cancels. Async
  `validate` callback. Multiline textarea mode. Custom slots
  `#display` / `#edit` / `#actions`. ARIA `aria-invalid` +
  `aria-describedby`. `tokens/component/inline-edit.json` (commit
  `d4a95557`).
- `OrigamNumberFormat` + `useNumberFormat` — i18n number formatting via
  `Intl.NumberFormat`. 7 formats, full locale support with auto-resolution
  chain, LRU-cached `Intl` instances. Scoped `#default` slot exposes
  `{ formatted, parts, value }`. ARIA `aria-label` expansion for compact
  notation (commit `dd8bfe3c`).
- `OrigamWatermark` + `useWatermark` — diagonal repeating overlay. SVG
  data-URL (no canvas). Text or image mode. Anti-tamper MutationObserver.
  `pointer-events: none`. `tokens/component/watermark.json`. SSR-safe
  (commit `cc715c38`).
- `OrigamQRCode` + `useQRCode` — SVG QR code rendering via
  `qrcode-generator` (~5 kB). 4 ECC levels. Optional logo overlay.
  Rounded modules. LRU cache. ARIA `role="img"`. Renamed from
  `OrigamQRCode` → `OrigamQrCode` (Vue style guide — commits `9f5a4eea`,
  `eabb92a3`, `1ee2acf6`, `da34f20d`, multiple QrCode fixes).
- `OrigamCalendar` + `useCalendar` — full calendar. 4 views
  (month / week / day / agenda), navigation, events with
  start / end / color / category, range select with drag-to-create,
  RRULE recurring events (`DAILY | WEEKLY | MONTHLY` + `INTERVAL` /
  `COUNT` / `UNTIL` / `BYDAY`). Toolbar with view switcher. Locale-aware
  via `Intl.DateTimeFormat`. Zero external dep. ARIA
  `application / gridcell / toolbar` + keyboard navigation. SSR-safe
  (commit `8b5d7f0a`).
- `OrigamTextMask` + gradient color props — text reveals an animated
  background via `background-clip: text`. 4 animation types
  (`pan` / `rotate` / `pulse` / `zoom`) with `prefers-reduced-motion`.
  Zero JS (pure CSS keyframes). SSR-safe (commit `31f67d37`).
- Gradient support for `color` / `bgColor` / `textColor` props. Three
  input formats: raw CSS gradient string, `IGradient` structured object
  (`{ from, to, via?, direction?, type? }` or `{ stops: [...] }`), or
  preset name (`color="gradient-sunset"`). 5 built-in semantic presets
  (`sunset`, `ocean`, `forest`, `fire`, `midnight`) with light + dark
  variants. 100 % backward-compatible (commit `c922fbff`).
- `SliderField` — native HTML `<input type="range">` implementation
  (commit `d3781288`).

### Changed

- DS-wide reuse-interfaces audit — 9 batches (commits `d0afd731`,
  `2c6e3aab`, `325c4df1`, `5f1abaf8`, and earlier in the cycle).
  Every component that declared `height` / `width` / `margin` / etc.
  inline now `extends IDimensionProps` / `IMarginProps` / etc. and
  consumes the matching composable. Eliminates half-implemented
  surfaces and drift from the standard `convertToUnit` helper.
- All ~28 inline composable constants extracted to `src/consts/`
  (commits `7cd6ff81`, `de48f7da`).
- Story Playground variants universally renamed to `Default` across all
  177 stories (commits `cfeaa682`, `ace53342`, `f2e89284`).

### Fixed

- `OrigamChart` — area fill previously overridden by the SCSS
  `fill: none` cascade (commit `ed1c4610`); scatter points overflowing
  the plot zone (commit `ba51275b`); horizontal bar — category/value
  axis swapped (commit `f8ec65db`); legend click filtered wrong series
  index (commit `d25eae00`); `legendPosition` not moving the legend
  (commit `082d053b`); column/bar slots overlapping value axis on first
  index (commit `4406e92d`); stepped-line tail cut off (commit
  `ee45357a`); pie/donut legend showing wrong labels (commit `4406e92d`).
- `OrigamVideo` — double-click skip on desktop (`f50ccbdb`); controls bar
  clicks restored after overlay removal (`4fd5f375`); skip ripple sizing
  cascade (`80e2a9c0`, `9bbbea96`, `75b0779f`); cross-origin download
  via blob (`73c2e2a4`, `d84fa9bc`).
- `OrigamCalendar` — Calendar loading shape + active toolbar button
  contrast (`55e58b3d`).
- `OrigamQrCode` — intent-to-paint mapping, SVG host sizing, title
  centring (commits `c1823057`, `dceb4cfe`).
- Link composable — `ComputedRef` for `tag` and `href` unwrapped in
  templates; previously caused a `[object Object]` render (commit
  `9822c47b`, reverted and re-landed as `3f79d0c0`).
- `withDefaults()` inline literal rule enforced — `Grid`, `Masonry`,
  `Blockquote` were referencing `XXX_DEFAULTS` objects statically
  unresolvable by the SFC compiler, causing `undefined` prop crashes
  (commit `276fff1e`).
- `OrigamSnackbar` — `roundedClasses` `ReferenceError` at mount (commit
  `aa86f93c`).

---

## [2.3.0] — 2026-05-15

> **The features release.** Four new components, four major
> enrichments, an official Nuxt module, and a comprehensive SSR
> safety audit. All additions are backward-compatible — drop-in
> upgrade from 2.2.x. 378 unit tests (+158 vs 2.2.1), 0 lint errors.

### Added

- `origam/nuxt` sub-export — official Nuxt 3 / Nuxt 4 module. Auto-imports
  components and composables. SSR-safe theme resolution via cookie +
  `Sec-CH-Prefers-Color-Scheme` header (no FOUC, no hydration mismatch).
  Auto-injects token CSS files (primitive + selected themes + utilities).
  Configurable via `origam: {}` in `nuxt.config.ts`. Resolves through
  `modules: ['origam/nuxt']`. New `IOrigamNuxtModuleOptions` and
  `IOrigamNuxtRuntimeConfig` interfaces; new theme constants
  (`ORIGAM_THEME_AUTO`, `ORIGAM_THEME_LIGHT`, `ORIGAM_THEME_DARK`,
  `ORIGAM_THEME_ATTR`, `ORIGAM_THEME_STORAGE_KEY`). Reference
  documentation at `docs/integrations/nuxt.md`.

### Changed

- `OrigamTextField` — new `mask` prop with built-in patterns
  (`phone:fr`, `phone:us`, `phone:international`, `iban`, `siret`,
  `creditcard`, `date:iso`, `date:fr`, `date:us`, `time`, `time:12h`,
  `postcode:fr`, `postcode:us`) plus a custom pattern syntax
  (`#` = digit, `A` = letter, `*` = any, anything else is a literal).
  In-house mask engine — zero external dependency (no `imask.js` /
  `cleave.js` / `vue-the-mask`). Reactive validation pipeline with
  built-in `luhn` (credit card), `iban` (mod-97) and date parsers
  (`date:iso` / `date:fr` / `date:us`); custom validators accepted as
  `(unmasked) => boolean`. New emits `@valid(boolean)` and
  `@complete({ complete, unmasked })` fire on every value change. The
  v-model exposes the **unmasked** value while the DOM input displays
  the formatted (masked) one — paste handling strips literals and
  reformats, `aria-invalid` toggles on touched fields, and the engine
  auto-promotes phone-shaped patterns to `type="tel"` for mobile
  keyboard hints. New `useMask` composable, `applyMask` / `unmaskValue`
  / `resolveMaskConfig` / `validatePattern` utils, new `IMaskOptions`
  interface and `TMask` / `TBuiltInPattern` / `TPatternValidator`
  types.
- `OrigamTextareaField` — new `mode="rich"` enabling a lightweight
  HTML / Markdown editor based on `contenteditable`. Built in-house
  with zero external dependencies (no TipTap, ProseMirror, Quill).
  9 toolbar commands (`bold`, `italic`, `underline`, `link`,
  `list-bullet`, `list-ordered`, `heading`, `code-inline`,
  `clear-format`), customisable via the new `toolbar` prop (or
  `toolbar: false` to hide). Keyboard shortcuts (Cmd/Ctrl+B/I/U/K/E
  and Cmd/Ctrl+Shift+7/8 for the two list modes). New `output` prop
  switches the v-model serialisation between `'html'` (sanitised) and
  `'markdown'` (CommonMark-flavoured subset). New `toolbarPosition`
  prop (`'top' | 'bottom' | 'floating'`). New `format` emit fired on
  every toolbar click or keyboard shortcut with the command id (and
  the URL for link insertion). New slots `#toolbar` and
  `#toolbar-item` allow replacing the default UI entirely. Internal
  sub-component `OrigamRichToolbar.vue` + composable
  `useTextareaRich` own the contenteditable contract. In-house HTML
  sanitiser with allowlist on tags (`p`, `br`, `strong`, `b`, `em`,
  `i`, `u`, `a`, `ul`, `ol`, `li`, `h1`, `h2`, `h3`, `code`),
  attributes (`href` restricted to `http:` / `https:` / `mailto:` /
  `tel:` plus relative URLs; `class` restricted to the
  `origam-rich--*` prefix), and stripping every `on*` event handler
  before per-tag filtering. External links are auto-hardened with
  `rel="noopener noreferrer nofollow" target="_blank"`. ARIA:
  `role="toolbar" + aria-label` on the toolbar, real `<button>` per
  command with `aria-label` + `aria-pressed`, the editing surface
  carries `role="textbox" + aria-multiline="true"`. New tokens under
  `component/textarea-field/rich-*` (toolbar surface, button states,
  content padding, inline-code colors, link color, heading sizes).
  The plain-mode (`mode="plain"`, default) API is fully
  backward-compatible — passing nothing keeps the previous
  `<textarea>` behaviour.

- `OrigamCode` — major enrichment via shiki integration. Syntax
  highlighting for 13 languages (vue, ts, js, tsx, jsx, scss, css, json,
  bash, html, xml, yaml, md) plus `plaintext`. New props: `lineNumbers`,
  `highlightLines` (accepts both `number[]` and the range syntax
  `'2,5-7'`), `copyable`, `maxHeight`, `theme` (`'auto' | 'light' | 'dark'`),
  `wrap`, `filename`. Copy button with `navigator.clipboard` and an
  `execCommand('copy')` fallback for legacy WebViews. Lazy-init shiki
  highlighter cached as a module-level singleton across instances; an
  LRU (max 64 entries) caches highlighted HTML by `(code, lang, theme)`
  so re-renders never re-tokenise. Theme defaults to `auto` and tracks
  the host `<html data-theme>` attribute. New `useCode` composable
  exposing `{ highlight, prime, isReady, resetCacheForTesting }`. New
  utility `parseHighlightLines()` shared with stories/tests. Pure-CSS
  line-numbers gutter (CSS counter, no JS layout) and line-highlight
  swap (class toggle on already-rendered rows, no re-tokenisation).
  ARIA: `role="region"` on the surface, `aria-live="polite"` on the
  copy feedback, hidden line numbers. `shiki` (`^3.8.1`) promoted from
  `devDependencies` to `dependencies` (it's a runtime dep now); the
  bundle adds ~3 MB to installed `node_modules` for the curated subset.
  New tokens under `component/code` (35 vars: surface, header, filename,
  copy button, line-number gutter, line-highlight, scrollbar). The v2.x
  plain-text `<pre>` API is fully backward-compatible — passing just
  `code` and `lang` keeps the previous behaviour.

- `OrigamParallax` — major enrichment. Multi-layer support via new
  `OrigamParallaxLayer` subcomponent (`speed`, `offsetX`, `offsetY`,
  `zIndex` props; layers register themselves into the host runtime and
  receive direct DOM mutations of `transform` outside Vue reactivity).
  Host gains `direction` (`'vertical' | 'horizontal' | 'both'`),
  `easing` (`'linear' | 'ease-out' | 'spring'`, in addition to the
  legacy raw CSS timing-function string), `disabled`, `speed`,
  `threshold` props. New emits: `@enter`, `@leave`,
  `@scroll-progress(0→1)` driven by `IntersectionObserver` +
  `requestAnimationFrame`. `prefers-reduced-motion: reduce` is honoured
  natively — layers stay at `translate3d(offsetX, offsetY, 0)` and the
  rAF loop short-circuits. CSS-first scroll-driven animations
  (`animation-timeline: view()`) when `view-timeline` is supported
  (Chrome 115+, Edge 115+) AND `easing === 'linear'`; JS fallback
  otherwise. Spring easing implemented as a damped lerp in the JS path.
  Existing single-layer / `<OrigamParallaxElement>` API preserved (the
  two layer kinds use independent injection contexts and can coexist
  inside the same host). New tokens: `parallax.transition-duration-spring`,
  `parallax.transition-easing-default` / `-spring`,
  `parallax.layer.will-change` / `.transform-origin`.

### Added

- `OrigamCommandPalette` — ⌘K command launcher. Built on a teleported
  dialog with focus trap + focus restoration. Custom subsequence-based
  fuzzy-match algorithm (no external dep) ranks results by
  consecutive-run + label-prefix + first-position bonuses. Composable
  `useCommand` exposes a process-wide command registry — entries
  registered inside a Vue effect scope auto-unregister on dispose.
  Reuses `OrigamKbd` for inline shortcut display. Hotkey listener
  built on `useHotkey` (default `⌘+K` on macOS, `Ctrl+K` on
  Windows / Linux, configurable per combination or disabled with
  `:hotkey="null"`). ARIA combobox pattern (`role="combobox"` on the
  input, `role="listbox"` on the result list, `role="option"` per
  item, `aria-activedescendant` tracking the keyboard cursor) +
  `role="dialog"` + `aria-modal="true"` on the surface. Tokens exposed
  under `tokens/component/command-palette.json`
  (`--origam-command-palette---*`,
  `--origam-command-palette__input---*`,
  `--origam-command-palette__item---*`,
  `--origam-command-palette__group-title---*`,
  `--origam-command-palette__empty---*`,
  `--origam-command-palette__footer---*`,
  `--origam-command-palette--backdrop---*`).

- `OrigamBracket` — e-sport tournament tree. Supports single-elimination,
  double-elimination and round-robin variants. SVG connectors
  auto-computed from `nextMatchId` (with positional fallback). Slots for
  custom match / competitor / round-title / connector rendering. ARIA
  `role="region"` with per-round `role="group"` + `aria-labelledby`
  pointing at title headings. Tokens exposed under
  `tokens/component/bracket.json` (`--origam-bracket---*`,
  `--origam-bracket-match---*`, `--origam-bracket-competitor---*`,
  `--origam-bracket-connector---*`, `--origam-bracket-round-robin---*`).

- `OrigamSnackbarStack` — multi-toast notification system. Reuses
  `OrigamSnackbar` styling vocabulary for rendering. Composable
  `useSnackbarStack({ id })` exposes `notify` / `dismiss` /
  `dismissAll`. 8 anchor locations, max stack size with FIFO eviction,
  per-item auto-dismiss (or `0` for sticky), action buttons with
  optional `keepOpen`, ARIA `role="region"` on the stack root +
  `role="status"` / `"alert"` per intent on each item with matching
  `aria-live`. Slide-in / slide-out transitions degrade to a fade under
  `prefers-reduced-motion`. Tokens exposed under
  `tokens/component/snackbar-stack.json`
  (`--origam-snackbar-stack---*`, `--origam-snackbar-stack__item---*`).

- `OrigamTabs` / `OrigamTab` / `OrigamTabPanels` / `OrigamTabPanel` —
  full tab system with horizontal / vertical orientation, three visual
  variants (`default` / `pills` / `underline`), ARIA `role="tablist"` +
  `role="tab"` + `role="tabpanel"` wiring, full keyboard navigation
  (`←`/`→`/`↑`/`↓`/`Home`/`End`/`Enter`/`Space`), lazy or eager panel
  mounting, optional touch-swipeable panels. Reuses the shared
  `useGroup` orchestration so the selection state, mandatory behaviour
  and disabled-tab semantics align with the rest of the system
  (`OrigamBtnToggle`, `OrigamCarousel`, `OrigamBottomNav`). Tokens
  exposed under `tokens/component/tabs.json` (item color, indicator
  color, panel padding, transition duration).

- `OrigamClientOnly` — SSR helper component that renders its default
  slot only after `onMounted`. Optional `#fallback` slot (or
  `placeholder-tag` / `placeholder-class` props) reserves layout space
  during SSR to avoid CLS. Use to wrap fragments whose markup truly must
  differ between server and client (audio, deviceorientation,
  IntersectionObserver-driven features, …) without triggering hydration
  mismatches.

- `useCssSupportClient(feature, { defaultValue })` — hydration-safe
  feature-gate helper. Returns a `Ref<boolean>` that starts at
  `defaultValue` (default `false`) on both SSR and first client render,
  then flips to the real `CSS.supports()` result inside `onMounted`.
  Use to gate **markup** branches (template `v-if`) when the regular
  `useCssSupport().css.value.X` would produce a hydration mismatch
  (class-only branches keep using the existing API — Vue 3 reconciles
  class diffs fine).

### Fixed

- SSR safety — comprehensive audit of all composables and components
  that previously could crash on server render (`window is not defined`,
  `document is not defined`). `useCssSupport` already returned all-false
  flags during SSR; the rest of the surface (`useTheme`, `useCommand`,
  `useSnackbarStack`, `useCode`, `useMask`, `useTouch`, `useHotkey`,
  `useSticky`, `useSheetSwipe`, `useScroll`, `useParallax`, `useStyleTag`,
  `useTeleport`, `useLocationStrategies`, `useScrollStrategies`,
  `useDisplay`) was confirmed safe via the audit and patched where a
  composable's public method or a `computed` could be evaluated during
  SSR. Specifically: `useAspectRatio` no longer dereferences
  `window.innerWidth/Height` when no explicit `aspectRatio` prop is
  given; `useVirtual`'s `viewportHeight` computed guards
  `document.documentElement`; `useSnackbarStack.dismiss()` guards
  `window.clearTimeout`. Overlay components (Dialog, Drawer, Menu,
  Tooltip, Snackbar, ContextualMenu, SnackbarStack, CommandPalette)
  confirmed SSR-safe via `<Teleport>` (Vue defers the mount until the
  client). New guide `docs/guide/ssr.md`. New `src/__tests__/ssr-smoke.spec.ts`
  exercises every refactored composable in a simulated SSR environment
  (window/document/CSS stripped) **and** through `@vue/server-renderer`'s
  real `renderToString()`.

---

## [2.2.1] — 2026-05-14

### Fixed

- Expose `./package.json` explicitly in the `exports` map. The catch-all
  `"./*": "./dist/src/*"` previously intercepted `import 'origam/package.json'`
  and re-routed it to a non-existent file inside `dist/`. Standard
  consumer pattern (reading the version from the package metadata) was
  broken — fixed by adding `"./package.json": "./package.json"` ahead
  of the catch-all so it matches first.
- 2.2.0 was tagged but never published to npm. 2.2.1 is the first
  version that lands on the registry.

---

## [2.2.0] — 2026-05-14

> **The "ready for npm" release.** Package metadata, peer dependencies,
> tree-shaking signals and a real README are all in. Tarball preview
> shrunk from 5.6 MB to **867.9 kB** (2 343 files, zero suspect entry).
> No public API change vs 2.1.0 — every consumer upgrade is a
> drop-in.

### Added — stories, slots, emits coverage

- 525+ missing `Slot` / `Emit` Variants across 113 component stories
  (`feat(stories)`). Every documented slot now has a dedicated Variant
  with a custom-content example, and every emit a Variant that logs
  to a live counter.
- `OrigamSwitchTrack` extracted as a standalone primitive (track-only)
  so consumers can build switch-like compounds without rewriting the
  thumb logic.
- Tooling: `useStateEffect` now reacts to every per-axis composable
  (`useHover` / `useActive` / `useFocus`) in a single call — collapses
  the 14 components that historically wired them axis by axis.

### Fixed

- `useStyle` now instrumented across the 124 components that
  previously inlined `*Styles` arrays — single source of truth for the
  inline-style escape hatch.
- Carousel — `progress` prop renders a real-time progress bar wired to
  the cycle timer (was rendering a static "step / total" bar).
- Carousel — `hideDelimiterBackground` finally has a background to
  hide (default `__controls` bg = `rgba(0, 0, 0, 0.4)`).
- Histoire sandbox/panel sash now resizes the iframe in **both
  directions** (was capped at the 720 px responsive-preset width when
  dragging right).
- `useRounded` — utility variants (`xs|sm|md|lg|xl|none|full`) now
  emit BOTH the `.origam--rounded-*` class AND an inline
  `border-radius` declaration as a specificity escape hatch (Strategy
  A documented in `CLAUDE.md`).
- 130 unused-vars cleared from `src/`, 39 ESLint warnings fixed.

### Changed — package for npm

- `peerDependencies` introduced: `vue ^3.5`, `vue-i18n ^11`,
  `vue-router ^4.5` (last two `optional` via `peerDependenciesMeta`).
  They are no longer auto-installed as `dependencies` — consumers
  bring their own versions.
- `sideEffects: ["**/*.css", "**/*.scss", "**/*.vue"]` for downstream
  tree-shaking.
- `engines.node: ">=22"` (matches `.nvmrc`).
- `prepublishOnly` script chains `tokens:build` → `server:build` →
  unit tests. Every `npm publish` rebuilds from scratch with green
  tests.
- `files` whitelist tightened to `dist/src/`, `dist/tokens/`, LICENSE,
  README, CHANGELOG. The Histoire bundle (`dist/stories/`, ~13 MB) is
  no longer shipped to consumers.
- `build.config.ts` `externals` extended to `['vue', 'vue-i18n',
  'vue-router', '@mdi/font']` so peer deps don't get re-bundled.
- mkdist exclusion patterns expanded: `.spec.ts`, `__tests__/**`,
  `.cy.ts`, `.story.vue` are stripped from `dist/`.
- ESLint config ignores `docs/.vitepress/cache/**` and
  `figma-plugin/**` (these aren't part of the published library).

### Documentation

- Full `README.md` written from scratch (253 lines) — install,
  peer deps, plugin registration, theming (`data-theme` +
  `useTheme()` + `<OrigamThemeProvider>`), token tiers, component
  families, composable table, CSS-first principle.

### Internal

- ESLint rule `no-restricted-imports` blocks `@origam` /
  `@stories` / `@docs` / `@cypress` aliases inside `src/` — once
  published, those aliases can't be resolved by consumers.
- 124 components instrumented with `useStyle` following the
  canonical pattern.
- `.tsbuildinfo` and other transient artefacts removed from the tree.

---

## [2.1.0] — 2026-05-07

> **The classes-first release.** The 13 transversal composables
> (`useColor`, `useBackgroundColor`, `useTextColor`, `useColorEffect`,
> `useElevation`, `useRounded`, `useBorder`, `useMargin`, `usePadding`,
> `useSize`) now emit utility classes (e.g. `.origam--bg-primary`,
> `.origam--shadow-md`) when the consumer passes a tokenised value. The
> existing `*Styles` outputs stay populated only when the value is
> non-tokenisable (legacy hex, custom dimensions) — the inline style
> stack on a typical button drops from ~12 to ~6 declarations.
>
> **Non-breaking.** Every composable keeps its previous return shape;
> the new `*Classes` keys are additive. Components have been migrated
> to read both shapes in parallel (transition strategy A).

### Migrating from v2.0 to v2.1

Nothing is required. The release is additive; existing consumers keep
working unchanged. To start using the new path:

```vue
<!-- v2.0 — still works, still emits inline style -->
<OrigamBtn color="primary">Click</OrigamBtn>

<!-- v2.1 — same code, but the emitted DOM now also carries the
     `.origam--bg-primary` utility class instead of inline
     `background-color: var(...)`. Inspecting the DOM is much cleaner. -->
```

If you write your own components on top of `useColor*` / `useElevation`
/ `useRounded` / etc., you can now destructure the new `*Classes`
return:

```ts
const { colorClasses, colorStyles } = useColorEffect(props, isHover, isActive, isDisabled)
// colorClasses: ['origam--bg-primary']  when intent
// colorStyles : []                       when intent
// colorClasses: []                       when '#7c3aed'
// colorStyles : ['background-color: ...']when '#7c3aed'
```

Bind both — `:class="[..., colorClasses]"` AND `:style="[..., colorStyles]"`.
The hover/active/disabled state still flows through `colorStyles` (utility
classes are static, by design).

### Added

- **66 utility classes** generated by Style Dictionary, exposed at
  `origam/tokens/css/utilities` and forwarded by `origam/styles`:
  - `.origam--color-{primary|secondary|success|warning|danger|info|neutral}`
  - `.origam--bg-{primary|secondary|success|warning|danger|info|neutral}`
  - `.origam--shadow-{none|xs|sm|md|lg|xl}`
  - `.origam--rounded-{none|xs|sm|md|lg|xl|full}`
  - `.origam--border-{none|thin|thick}`
  - `.origam--p-{0..12}`, `.origam--m-{0..12}`, `.origam--gap-{0..12}`
  - `.origam--text-{xs|sm|md|lg|xl|2xl}`
- New return keys on transversal composables:
  `colorClasses`, `backgroundColorClasses`, `textColorClasses`,
  `elevationClasses` (extended), `roundedClasses` (extended),
  `borderClasses` (extended), `marginClasses`, `paddingClasses`,
  `sizeClasses`.
- `tests/e2e/utilities.spec.ts` — 66 Playwright tests, one per
  utility class, asserting both class presence and `getComputedStyle`
  resolution against the CSS var pipeline.
- `tests/e2e/prop-audit-phase4.spec.ts` — DOM audit on representative
  components confirming the inline-style pile reduction.
- 79 new Vitest unit specs in `src/composables/Commons/__tests__/`
  covering the classes-first branch of every refactored composable.

### Changed

- ~54 components migrated to consume `*Classes` in parallel with
  `*Styles`. Notable surface-bearing children: Menu/Tooltip/Picker/
  Snackbar/Badge — utility class lands on the `__content` / `__pill` /
  `__wrapper` BEM child, never on the teleport root.
- `OrigamSelectionControl.__wrapper` now carries
  `useTextColor(color)`'s class + style on its root element. This
  re-instates the Switch thumb tinting (`currentColor`) for tokenised
  intents, which had silently broken when `OrigamSwitchTrack` was
  extracted earlier in the cycle.
- `OrigamSwitch` SCSS — the legacy `[style*="color:"]` selector is
  joined by a class-driven set
  (`.origam-selection-control__wrapper.origam--color-{intent} &__thumb`)
  so both the new tokenised path and the legacy hex path tint the thumb
  via `currentColor`.

### Deprecated

- `*Styles` returns on the 10 refactored composables — prefer the
  matching `*Classes` for tokenised values. Both are kept for one
  major cycle; removal scheduled for v3.0.0.

### Fixed

- `OrigamSwitch` thumb stayed white when `color="primary"` (or any
  tokenised intent) — regression from the `OrigamSwitchTrack`
  extraction. Re-introduced via classes-first.
- `OrigamSnackbar` `__wrapper` no longer duplicates the
  `roundedClasses`/`borderClasses` already applied at the root.

### Known limits — planned for v2.2 (Phase 1.5)

- No utility for margin / padding axes (`mx`, `my`, `mt`, `mb`, `ml`,
  `mr`, `px`, `py`, `pt`, `pb`, `pl`, `pr`). Components passing
  axis-specific values fall back to inline styles for now.
- No `2xl` / `3xl` shadow utilities (the rungs exist as primitives but
  are off the manifest).
- Legacy `ROUNDED` enum (`x-small | small | default | medium | large
  | x-large | shaped | shaped-invert`) does not bridge to the
  `none|xs|sm|md|lg|xl|full` utility taxonomy — components passing a
  legacy value get their existing component-scoped BEM modifier and an
  inline style fallback.
- `useColorEffect` does NOT emit a `*Classes` value when `isHover` /
  `isActive` / `isDisabled` is true (states are inline-only by design).
  Components that bind `useActive(props, 'modelValue')` (Alert, Badge,
  BottomNav) therefore never carry a utility class while visible — the
  inline style still paints them correctly. This is intentional; do not
  rely on the utility class for state-dependent styling.

---

## [2.0.0] — 2026-04-26

> **The design tokens release.** Every component now resolves its colors,
> spacing, typography, and motion through a centralised, theme-aware
> token pipeline (Style Dictionary v4 + Tokens Studio for Figma). 50+
> components migrated; 18 of them also picked up real bug fixes from the
> companion `optimus-design-system` codebase. Multi-theme (light / dark)
> works out of the box; `brand-X` themes are an additive layer.

### Migrating from v0.x to v2.0.0

This is a major bump because three things change:

1. **The CSS variables that components read are now generated.** The old
   `<style>:root{}` blocks that each component shipped have been removed.
   Consumers MUST load the generated token CSS — either:

   ```ts
   import 'origam/styles' // primitive + light + dark + helpers
   ```
   or pick the layers separately:
   ```ts
   import 'origam/tokens/css/primitive'
   import 'origam/tokens/css/light'
   import 'origam/tokens/css/dark' // applied via [data-theme="dark"]
   ```

   If you were overriding origam vars at the document root (e.g.
   `:root { --origam-btn---background-color: red }`), that still works —
   the generated CSS is just a default. But if you depended on the
   per-component `:root{}` block being injected when the component
   mounted, that's gone. The vars are now set once globally.

2. **`useColorEffect` is intent-aware.** The `color` / `bgColor` props on
   `<OrigamBtn>`, `<OrigamChip>`, `<OrigamAvatar>`, etc. now expect a
   semantic intent (`'primary'`, `'success'`, `'danger'`, …) rather than
   a raw hex. Raw hex still works but emits a one-shot `console.warn`
   per `(prop, value)` pair (full removal in v3.0.0).

   ```vue
   <!-- v0.x -->
   <OrigamBtn color="#7c3aed">Click</OrigamBtn>

   <!-- v2.0 -->
   <OrigamBtn color="primary">Click</OrigamBtn>

   <!-- One-off custom color -->
   <OrigamBtn :style="{ '--origam-btn---background-color': '#7c3aed' }">…</OrigamBtn>
   ```

3. **`useElevation` no longer computes shadows in JS.** The `bgColor`
   parameter is accepted for signature compat but ignored. The composable
   now emits `box-shadow: var(--origam-shadow-{rung})` and the rung is
   themed at the token level (different shadow recipes for light vs dark).

   The legacy `formatElevationStyle(level, bgColor)` utility is still
   exported but `@deprecated` — it will be removed in v3.0.0.

### Added

- **Multi-tier design tokens** (`tokens/`):
  - Primitive: 12 color ramps, 12 spacing steps, full font / radius /
    shadow / motion / zIndex / opacity / border ladders.
  - Semantic: `surface`, `text`, `border`, `action.{primary,secondary,
    ghost}`, `feedback.{success,warning,danger,info}`, `overlay`. Per
    theme (light + dark), with hooks for brand-X.
  - Component: ~60 files, one per component, in DTCG / Tokens Studio
    format — editable from the Figma plugin.
- **Pipeline**: Style Dictionary v4 + sd-transforms. Outputs CSS,
  SCSS partials, and TypeScript union types. `npm run tokens:build`,
  `tokens:watch`, `tokens:lint`.
- **GitHub Action** (`.github/workflows/tokens-sync.yml`): consumes
  Figma → Tokens Studio → `tokens-sync` branch, rebuilds artifacts,
  opens a PR to `develop` automatically.
- **Multi-theme runtime**:
  - `useTheme()` composable — singleton ref, persistence, prefers-
    color-scheme fallback, toggle helper.
  - `<OrigamThemeProvider theme="dark">` for sub-tree overrides.
- **CSS-first / JS-fallback principle**:
  - `useCssSupport()` composable — feature detection layer wrapping
    `CSS.supports()` with caching for 20 modern features (subgrid,
    container queries, `:has()`, aspect-ratio, color-mix, anchor
    positioning, view transitions, …). Components now branch via
    this composable instead of calling `CSS.supports()` directly.
- **Defaults system** (ported from optimus):
  - `useDefaults()` composable + `<OrigamDefaultsProvider>` for
    cascading default props (mirrors Vuetify's `<v-defaults-provider>`).
  - `IDefault`, `IDefaultProviderProps`, `IDefaultProviderSlots`.
- **`<OrigamConfirmWrapper>`** — type-it-twice form helper with
  auto-injected validation, two render modes (slot-based / `field=`
  shortcut), and bidirectional defaults forwarding.
- **`SCSS helpers`** (`src/assets/scss/_helpers.scss`): `ds-intent`,
  `ds-elevation`, `ds-text-style`, `ds-space`, `ds-focus-ring`,
  `ds-visually-hidden`.
- **VARIANT / VARIANT_INPUT enums** + `TVariant` / `TVariantInput`
  types.
- Common emit / slot interfaces: `IFieldEmits`, `IFieldSlots`,
  `IFieldDefaultSlotProps`, `IInputEmits`, `IInputSlots`,
  `IAdjacentEmits`, `IAdjacentSlots`, `IAdjacentInnerEmits`,
  `IAdjacentInnerSlots`, `IActiveEmits`, `IFocusEmits`,
  `ICommonsComponentEmits`, `ICommonsComponentSlots`.

### Changed

- **Every component** with chrome (~50) now consumes design tokens
  rather than hardcoded values. The per-component `<style>:root{}`
  blocks are gone.
- **`OrigamPasswordField`** rebuilt from the optimus version (629
  vs 399 lines). New features: strength-requirements popup
  (`requirements` + `need*` flags + `minLength`), auto-injected
  validation rules, show/hide toggle, intersect-driven autofocus,
  click:control / mousedown:control emits.
- **`OrigamFileField`** split into 3 files (FileField + DragNDropItem
  + ListItem) for clearer responsibility boundaries; drag-and-drop
  mode reworked, `maxFileSize` validation added, typed emits.
- **`OrigamForm`** grew form-level validation, `scrollToError`,
  global `messages` rendering through OrigamMessages.
- **`OrigamField`** now exposes the `outline__notch` BEM child for
  the floating-label rendering, slot-based prefix/suffix detection,
  and proper focus↔active synchronisation.
- **Snackbar z-index** normalised from `10000` to `1060` via
  `{zIndex.toast}`. Consumers stacking custom overlays on top must
  verify their stacking context.
- **`color.action.primary.bgSubtle / fgSubtle`** added to the
  semantic layer (was missing — Select selected-item background and
  Slider thumb focus ring needed it).

### Fixed

- **OrigamMessages**: `:id` was bound to the entire messages array
  instead of the current message. Fixed by using a kebab-cased
  per-message key.
- **OrigamNumberField**: `watchEffect` → `watch(props.modelValue)` —
  the eager mode was causing reactive write loops while the user
  typed. Increment / decrement handlers split.
- **OrigamOtpInputField**: undefined-current crash guard;
  `isValidNumber` → `isInvalidValue` (semantic was inverted);
  double `update:focused` emit prevented; handleClear added.
- **OrigamFileField**: `@clik:append` and `@lick:append-inner` typo
  fixes; drag&drop append mode no longer overwrites existing files;
  locale arg shape `t(key, [arg])` corrected.
- **OrigamMenu**: stray `console.log()` removed.
- **OrigamOverlayScrim**: `<style scoped>` block was missing
  entirely — scrim wasn't rendering.
- **OrigamProgressCircular**: `backgroundColorClasses` /
  `loaderColorClasses` were missing on the SVG `<circle>` elements.
- **OrigamProgressLinear**: `useBackgroundColor` → `useTextColor`
  (the bar's color was being applied as background, washing it out).
- **OrigamListSubheader**: vuetify-specific
  `rgba(var(--v-theme-on-surface), …)` references replaced with
  origam-native tokens. Style block converted from `lang="css"` to
  `lang="scss"`.
- **OrigamExpansionPanel**: vuetify shadow var leak
  (`var(--v-shadow-key-umbra-opacity, …)`) removed; selector
  `:not(.v-expansion-panel-title--static)` matched a vuetify class
  that never renders in origam — corrected to the origam class.
- **OrigamSlideGroup**: `<style scoped>` block was missing entirely.
- **OrigamCheckbox / OrigamCheckboxBtn / OrigamSelectionControl**:
  `handleClickLabel` argument typed `MouseEvent` (was `Event` —
  caused TS strict failures).
- **OrigamSelectionControlGroup**: `item` slot now exposes
  `{ item, index }` (was `{ item }` only).

### Deprecated

- `formatElevationStyle(level, bgColor)` — replaced by the
  `--origam-shadow-{rung}` token ladder. Kept exported for one
  major version; full removal in v3.0.0.
- Raw hex / rgb passed to `useColorEffect` color props — pass a
  `TIntent` value or use `:style` for one-off custom colors. Removal
  in v3.0.0.

### Outstanding (deferred to v2.x or v3.0.0)

- Several form components still carry hardcoded hex inside their
  scoped styles (Switch 11, Select 8, DatePickerField 5,
  ColorPickerField 2, Img 2, Highlight 3). The token JSONs are in
  place; the `var(--origam-…)` references need to be wired in a
  follow-up. Fallback-only behaviour ensures consumers see the
  intended design today.
- Outstanding token-naming gaps: `color.surface.chrome` (SystemBar),
  `color.overlay.backdrop` (Drawer / Overlay scrim), `color.surface
  .inverse` (Tooltip), `opacity.20` / `opacity.30`, `radius.xs2: 6px`,
  `font.size.6xl: 45px`, `font.letterSpacing.widish`. Promote at
  next ui-designer review.
- `OrigamMain` uses `--origam-main--{prop}` (double-tiret) instead
  of the canonical `---` convention. Cosmetic, breaks consumer
  overrides. To be aligned at v3.

---

## Pre-2.0 history

The `[WIP]` commits before this release were the foundation work
(audit, Figma integration spike, package layout). The design-token
migration started at commit `2124ab8` (Lot 0) and shipped over
ten incremental commits visible in `git log --oneline main..HEAD`.

