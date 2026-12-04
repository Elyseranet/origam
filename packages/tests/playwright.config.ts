import { defineConfig, devices } from '@playwright/test'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { MARKETING_SPEC_PATTERNS } from './e2e/_support/marketing-specs.const'
import { scratchDirPatterns } from './scratch-dirs.const'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(__dirname, '..', '..')

/**
 * Specs already migrated to the unified-story format and verified green.
 * CI runs ONLY these (set `E2E_GREEN_ONLY=1`) so the e2e job stays green while
 * the remaining specs are repaired wave by wave — add each spec here as it
 * goes green. A local run with no env var still executes the whole suite.
 */
const GREEN_SPECS = [
    // #1674 — verte 20/20 (--repeat-each=5, E2E_STATIC=1, chromium, port isole) ; A/B : 3 cas rouges sans le correctif.
    'color-injection.spec.ts',
    // #1131 — verte 4/4 (E2E_STATIC=1, chromium, port isole) ; temoin de non-regression : l'oklab() transitoire n'est PAS reproduit en navigateur, la spec ne l'a jamais vue rouge.
    'contrast-oklab-alert.spec.ts',
    'btn.spec.ts',
    // #1328 — verte 21/21 apres bascule du temoin inverse ; A/B : rouge (12px) sans `:where(&)`, E2E_STATIC=1, chromium, port isole.
    'chart-pareto.spec.ts',
    // #1304 — inscrite apres verification A/B (rouge sur le parent, vert avec le correctif), E2E_STATIC=1, chromium.
    'btn-content-align.spec.ts',
    // #1317 — verifiee verte avant inscription (E2E_STATIC=1, chromium, port isole).
    'chart-cartesian-responsive-width.spec.ts',
    // #1325 — rouge sur le parent (4 paires d'etiquettes X qui se touchent a 320px), verte avec la decimation ; A/B, E2E_STATIC=1, chromium, port isole.
    'chart-cartesian-axis-label-decimation.spec.ts',
    // #1324 — verifiee verte avant inscription : 34/34 (E2E_STATIC=1, chromium, port isole) ;
    // A/B : 34/34 rouges sur `origin/develop` (viewBox fige), stories reconstruites des deux cotes.
    'chart-responsive-size.spec.ts',
    // #1222 — verifiee verte et stable avant inscription : 10/10 (--repeat-each=5, E2E_STATIC=1, chromium, port isole).
    'btn-text-active.spec.ts',
    // #1086 — verifiee verte et stable avant inscription : 15/15 (--repeat-each=5, E2E_STATIC=1, chromium, port isole).
    'btn-loading-circular-label.spec.ts',
    // #1097 — verifiee verte et stable avant inscription : 13/13 puis 65/65 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    // Avant le correctif (mesure sur le parent) : cursor `pointer`, remplissage violet de marque, `plain` a 0.7.
    'btn-disabled.spec.ts',
    // #1555 — 4/4 puis 20/20 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole ; rouge sur le parent (9999px sur Btn, BtnGroup, BtnToggle).
    'btn-radius-1555.spec.ts',
    // #1179 — verifiee verte et stable avant inscription : 9/9 puis 45/45 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'code-group.spec.ts',
    // #1715 — verifiee verte et stable avant inscription : 12/12 puis 60/60 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'figure.spec.ts',
    'controls-loading-no-skeleton.spec.ts',
    'chip.spec.ts',
    // #1090 — reflet wave borne a la barre ; RED sur le parent puis vert.
    'data-table-skeleton-wave.spec.ts',
    // #957 — verifiee verte et stable avant inscription : 6/6 puis 30/30 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'chip-affix-gutter.spec.ts',
    // #1101 — verifiee verte et stable avant inscription : 4/4 puis 20/20 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole. Rouge sur
    // `origin/develop` (3 tests sur 4 : les controles n'existent pas).
    'chip-typography.spec.ts',
    // #1101 — textTransform cable sur Title / TextMask / Blockquote : 2 tests
    // chacun, 50/50 sous `--repeat-each=5 --workers=3`. Rouge pour la bonne
    // raison (style calcule reste `none`) quand la ligne SCSS est retiree.
    'title-text-transform.spec.ts',
    'text-mask-text-transform.spec.ts',
    'blockquote-text-transform.spec.ts',
    // #1119 — fontStyle cable sur Title / TextMask (Blockquote le lisait deja).
    'typography-font-style.spec.ts',
    // #1152 — Variants « Events - update:hover » (Btn, BreadcrumbItem,
    // BracketMatch, BracketCompetitor, Sheet) : 5/5 puis 25/25 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole. Ne voit pas le
    // warning (build de prod) — le verdict est dans le TU et e2e-playground.
    'update-hover-variants.spec.ts',
    // #924 — promu plutot que baseline : 18 tests, verts, et rouge sans le
    // correctif (1 echec cible, pas un rouge en bloc). Il tourne SANS serveur
    // ni port (fichiers `file://`, attributs ecrits avant le parse), donc il
    // echappe aux trois pieges de mesure de ce depot : le port :6006 partage
    // entre ~150 worktrees, l'iframe `__sandbox` qui ne recalcule pas, et jsdom
    // qui ne resout pas `var()`. Cout en CI proche de zero.
    'theme-focus-ring-contrast.spec.ts',
    // #950 — promu plutot que baseline : 34 tests, verts et stables, et rouges
    // a HEAD~1 (A/B fait). Le critere de `spec-coverage` est « cette spec
    // est-elle verte aujourd'hui ? » — une spec verte et NON gardee est un
    // filet perdu, pas une dette a enregistrer.
    'utility-cascade-padding-margin-950.spec.ts',
    // #1230 — jeton d'opacite de l'overlay actif de OrigamListItem ; rouge a HEAD~1.
    'list-item-overlay-opacity.spec.ts',
    'list-item-focus-ring.spec.ts',
    // #1244 — jetons d'opacite de survol (ListItem, ExpansionPanelHeader) ; rouge a HEAD~1.
    'overlay-opacity-hover-1244.spec.ts',
    'card.spec.ts',
    'avatar.spec.ts',
    'alert.spec.ts',
    // #1307 — verte avant inscription (Chromium, E2E_STATIC=1, port isole) ; rouge sur le parent.
    'alert-rest-state.spec.ts',
    // #1654 — verte avec le correctif, rouge sur le parent (Chromium, E2E_STATIC=1, port isole).
    'alert-status-surface.spec.ts',
    'alert-border.spec.ts',
    // #1744 — rouge sur le parent (54 / 56), verte 65/65 avec le correctif (Chromium, E2E_STATIC=1, port isole).
    'tonal-intent.spec.ts',
    'badge.spec.ts',
    'checkbox.spec.ts',
    'switch.spec.ts',
    'tooltip.spec.ts',
    // #1357 — Echap pris en compte des l'ouverture ; rouge sur le parent.
    'overlay-escape-1357.spec.ts',
    // #1454 — Drawer temporary : aria-modal, piege a focus, Echap, retour du focus ; rouge sur le parent.
    'drawer-temporary-a11y-1454.spec.ts',
    // #1066 — Entree sur un ListItem href/to sans `link` navigue ; rouge sur le parent.
    'list-item-enter-link.spec.ts',
    // #1177 — conteneur du ripple : absolu, clippe, hote inchange ; rouge sur le parent (position: static).
    'ripple-container.spec.ts',
    // wave 2
    'divider.spec.ts',
    'kbd.spec.ts',
    // #1591 — souris x/y par plan, linear, tactile, reduced-motion ; rouge sur develop (3/5), verte 15/15 sous `--repeat-each=3`, E2E_STATIC=1, chromium, port isole.
    'parallax-axes.spec.ts',
    'parallax-origin.spec.ts',
    'title.spec.ts',
    'breadcrumb.spec.ts',
    'text-field.spec.ts',
    'radio.spec.ts',
    'slider-field.spec.ts',
    'slider-field-vertical.spec.ts',
    'tabs.spec.ts',
    'label.spec.ts',
    // wave 3
    'select.spec.ts',
    'select-subheader-divider.spec.ts',
    'select-aria-a11y.spec.ts',
    'number-field.spec.ts',
    'number-field-hide-controls.spec.ts',
    'number-field-controls-zones.spec.ts',
    'password-field.spec.ts',
    'rating-field.spec.ts',
    'otp-input-field.spec.ts',
    'textarea-field.spec.ts',
    'textarea-field-dark-color.spec.ts',
    'list.spec.ts',
    /* Promu 2026-09-30 apres #938 : il attendait 45s un `aria-controls` qui
     * n'existait pas — trois attributs du contrat combobox etaient morts sur
     * tout OrigamSelect (`aria-expanded` fige, `controls` et
     * `activedescendant` jamais poses). Corrige en `58a445b06`, le fichier
     * passe en 5,9s et tient 25/25 en --repeat-each=5, meme a load 35,8.
     * L'instabilite a donc ete TRAITEE, pas contournee : c'est ce que la
     * ROADMAP (l. 415-416) demande avant toute entree dans cette liste. */
    'list-roles-a11y.spec.ts',
    'menu.spec.ts',
    'expansion-panel.spec.ts',
    // wave 4
    'dialog.spec.ts',
    'drawer.spec.ts',
    'snackbar.spec.ts',
    'stepper.spec.ts',
    'timeline.spec.ts',
    'treeview.spec.ts',
    'clipboard.spec.ts',
    'code.spec.ts',
    'empty-state.spec.ts',
    // wave 5
    'blockquote.spec.ts',
    'skeleton.spec.ts',
    'skeleton-group.spec.ts',
    'qr-code.spec.ts',
    'watermark.spec.ts',
    'masonry.spec.ts',
    'grid.spec.ts',
    'progress.spec.ts',
    'carousel.spec.ts',
    'counter.spec.ts',
    // wave 6 — specs réconciliées (drift variant-title résolu, commit 8bbe9ca4).
    // Flakiness cold-start mitigée en CI (workers=1, retries=1) ; durcissement +
    // ajout des specs -debug et des 12 specs complexes suivis dans le ticket DS #9.
    'app.spec.ts',
    'toolbar.spec.ts',
    'pagination.spec.ts',
    'parallax.spec.ts',
    'table.spec.ts',
    'timeline-debug.spec.ts',
    'color-picker.spec.ts',
    'color-picker-field.spec.ts',
    // #859 — direct-typing wiring, verified stable (--repeat-each=5, 30/30)
    'color-picker-field-typing.spec.ts',
    'date-picker-field-typing.spec.ts',
    'date-picker-field-aria.spec.ts',
    'color-picker-field-aria.spec.ts',
    'theme-provider.spec.ts',
    'textarea-richtext.spec.ts',
    // #1267 — tokens kv de DataList : defauts inchanges + effet mesure par token.
    'data-list-kv-tokens.spec.ts',
    // #1128 — le <dl> ne peint plus de surface (fond transparent, couleur heritee, overflow visible). RED/GREEN mesure.
    'data-list-surface.spec.ts',
    // #1245 - jetons typo des en-tetes Table/DataTable : defauts inchanges + effet.
    'table-header-typography-tokens.spec.ts',
    'defaults-provider.spec.ts',
    'field-height.spec.ts',
    // #1280 — padding UA de l'input natif remis a zero, min-height suit l'interligne.
    'field-input-inset.spec.ts',
    // #1266 — jetons de couleur / opacité du placeholder de Field. Verte
    // chromium, E2E_STATIC=1, port isolé ; rouge sur le parent.
    'field-placeholder-token.spec.ts',
    // wave 7 — contrôles de story pour les 16 props directionnelles câblées
    // en 249ac7d1. Vérifiée verte sur chromium + firefox + webkit.
    'directional-story-controls.spec.ts',
    // wave 8 — #614. Sans cette entree, la spec ne tourne PAS en CI
    // (`E2E_GREEN_ONLY=1`) et le defaut clavier qu'elle epingle repasserait
    // sans bruit, exactement comme il avait survecu a 35/35 verts sur
    // `tabs.spec.ts`. Verifiee 6/6 sur chromium, `E2E_STATIC=1`.
    'inline-edit-keyboard-actions.spec.ts',
    // wave 9 — #814, et la meme raison qu'en wave 8 : sans ces entrees les
    // specs ne tournent PAS en CI (`E2E_GREEN_ONLY=1`), donc le filet de
    // regression ne retient rien.
    //
    // ⛔ `rating-field-a11y.spec.ts` (#810) etait dans ce cas depuis son
    // ajout : verte en local, jamais executee par la CI. Elle est ajoutee ici
    // avec celle de #814 — les deux epinglent le meme patron de nommage de
    // groupe, et la porte a11y ne les couvre ni l'une ni l'autre
    // (`RatingField`, `CheckboxGroup` et `RadioGroup` sont tous les trois dans
    // `UNSWEPT_STORIES`, soit 36 stories balayees sur 218).
    //
    // Verifiees dans ce lot, `E2E_STATIC=1`, chromium, port isole :
    // `checkbox-radio-group-a11y` 8/8, `rating-field-a11y` 4/4.
    'checkbox-radio-group-a11y.spec.ts',
    'rating-field-a11y.spec.ts',
    // wave 10 — #813. Meme raison qu'aux vagues 8 et 9 : hors de cette liste,
    // `E2E_GREEN_ONLY=1` (ci.yml) exclut la spec et la CI ne l'execute jamais.
    // Celle-ci ne depend PAS de Histoire — aucune variante de story n'atteint
    // les echelons `2xl`/`3xl` (`ELEVATION_OPTIONS` est numerique et s'arrete a
    // `XL (24)`), ce qui est une des raisons pour lesquelles le defaut a
    // survecu. Verifiee 2/2, chromium, port isole.
    'elevation-rungs.spec.ts',
    // wave 10 — #824. Trouvee par le recensement du garde `spec-coverage` :
    // hors liste blanche, donc jamais executee, donc ROUGE depuis deux jours
    // sans que rien ne le dise. `#730` / PR #791 (`fd9c5cbca`) a corrige le
    // libelle de l'echelon `thick` (3px -> 2px, la valeur reellement rendue) ;
    // cette spec cliquait l'ancien libelle et ses 4 tests tombaient en
    // `locator.click: Test timeout of 60000ms exceeded`. Libelle recale, la
    // spec repasse 4/4 en 4,5 s (contre 4 minutes de timeouts).
    //
    // ⛔ C'est le second cas apres `rating-field-a11y` (#810) : un filet de
    // regression mergé, jamais lance, et qui avait CESSE de retenir quoi que
    // ce soit. Vérifiée 20/20, `--repeat-each=5`, `E2E_STATIC=1`, chromium,
    // port isole.
    'field-border-notch.spec.ts',
    // wave 11 — #812. Same reason as waves 8, 9 and 10, and the same component:
    // `rating-field-a11y.spec.ts` (#810) spent its whole life green in local
    // runs and never once executed in CI, because it was missing from this
    // list. The keyboard defect it documented as out of scope is the one this
    // spec pins; leaving the spec out would let it come back in silence.
    //
    // ⛔ Was authored as "wave 10" and collided with #813's entry on rebase.
    // Both stay: dropping either would make that one invisible to CI, which is
    // exactly the defect #824 describes.
    //
    // Verified in this lot, `E2E_STATIC=1`, chromium, isolated port:
    // `rating-field-keyboard` 18/18.
    'rating-field-keyboard.spec.ts',
    // wave 12 — #800. Meme raison qu'aux vagues 8 a 11 : hors de cette liste,
    // `E2E_GREEN_ONLY=1` (ci.yml) exclut la spec et la CI ne l'execute jamais.
    //
    // ⛔ Celle-ci retient un defaut particulierement silencieux : le rendu
    // VOULU (zero padding sur une cellule OTP) etait obtenu par une
    // declaration CSS JETEE — un `0` sans unite dans un `max()`. Un assert sur
    // la VALEUR du padding passerait des deux cotes du correctif ; la spec
    // interroge donc la VALIDITE de la declaration via un temoin injecte par
    // `addInitScript`. Verifiee 2/2 apres, 1/2 avant (A/B contre le parent),
    // `E2E_STATIC=1`, chromium, port isole.
    'field-corner-clearance.spec.ts',
    // wave 13 — #840. `var(--origam-table-header-height)` n'etait declare par
    // aucune feuille et sans repli ; la reference EFFACAIT `top` au lieu de
    // laisser la cascade continuer (`unset` -> `auto` -> le header sticky
    // defile avec le corps). A/B contre le composant pre-fix : 3/4 rouges
    // avant, 4/4 verts apres. Verifiee stable 20/20, `--repeat-each=5`,
    // `E2E_STATIC=1`, chromium, port isole.
    'data-table-sticky.spec.ts',
    'data-table-footer-label.spec.ts',
    // #371 (point 1) — verdict navigateur reel sur la closure serialisee en
    // attribut DOM des lignes d'en-tete de groupe. Gardee plutot que
    // baselisee : elle porte une vraie verification, et elle est rouge sans
    // le correctif (A/B fait en re-cassant la ligne 64 de
    // `OrigamDataTableRows.vue` — 2 des 3 tests tombent, le troisieme etant
    // le controle positif qui prouve que le site de rendu existe). La Variant
    // `Prop — groupBy` qu'elle visite a ete creee avec elle : aucune des 30
    // Variants de la story ne rendait de ligne de groupe.
    'data-table-group-attr-leak.spec.ts',
    // #1341 — rouge sur le parent (Entree/Espace ne trient pas), verte avec le bouton de tri ; E2E_STATIC=1, chromium.
    'data-table-sort-keyboard.spec.ts',
    // wave 14 — #827. Un parent CONTROLE qui refuse la valeur (v-bind="state"
    // sans `state.modelValue = $event`, la forme du playground "Default")
    // laissait le DOM de la radio avancer indefiniment : le navigateur coche
    // lui-meme la radio cliquee/naviguee, Vue ne re-patch `:checked` que si sa
    // valeur CALCULEE differe du rendu precedent, et un parent qui refuse
    // reproduit exactement la meme booleenne — donc jamais. Le radio siblant
    // que le navigateur decoche nativement (meme `name`) desynchronise aussi,
    // sans le moindre evenement pour le signaler. Fixe par `resyncRadios`
    // dans `OrigamRatingField.vue` : sur `nextTick` apres tout `click`/
    // `change` qui atteint le groupe, force `.checked` de CHAQUE radio a
    // correspondre au modele, que la valeur ait bouge ou non. A/B contre
    // `develop` @ `b13647589` (avant ce correctif) : les 3 tests "REFUSING
    // parent" rougissent, les 2 temoins "ACCEPTING parent" restent verts des
    // deux cotes. Verifiee stable 25/25, `--repeat-each=5`, `E2E_STATIC=1`,
    // chromium, port isole.
    'rating-field-controlled.spec.ts',
    // wave 14 — #871. Même raison qu'aux vagues 8 à 13 : hors de cette liste,
    // `E2E_GREEN_ONLY=1` (ci.yml) exclut la spec et la CI ne l'exécute jamais,
    // donc le filet ne retient rien. Celle-ci ne dépend PAS de Histoire — elle
    // écrit ses pages sur disque et les ouvre en `file://`, comme
    // `tokens-prefers-color-scheme.spec.ts`. A/B contre `origin/develop` @
    // `060c4356` (avant ce correctif) : 6 rouges / 2 verts, les 2 verts étant
    // exactement les deux CONTRÔLES NÉGATIFS, qui doivent passer des deux
    // côtés. Vérifiée 8/8, chromium, port isolé.
    'derived-tokens-subtree.spec.ts',
    // #1102 — 55/55 sous `--repeat-each=5` (11 cas x5), chromium ; A/B : rouge
    // sur `origin/develop` (6 echecs), vert apres. Pages locales, sans Histoire.
    'unnamed-theme-specificity.spec.ts',
    // #869 — regression net contre `v-contrast` silencieusement inerte sur
    // fond opaque (les deux ruptures partagees toRgb()/channelsOf()).
    // Verifiee stable 25/25, `--repeat-each=5`, `E2E_STATIC=1`, chromium,
    // port isole. A/B contre le commit parent (avant le correctif) : 4/5
    // tests rougissent (seul le controle negatif noir-sur-blanc reste vert
    // des deux cotes, comme attendu).
    'contrast-directive.spec.ts',
    // #1092 — `v-contrast` : UNE mesure, prise apres la fin reelle de la
    // transition (et non a 250 ms fixes), et aucun log dans un build de prod.
    // A/B contre le directive de `develop` : 2 des 3 tests rougissent (la mesure
    // arrive a ~252 ms, avant la fin d'une transition de 280 ms ; le build de
    // prod logge encore) ; le 3e (sans transition) est le temoin vert des deux
    // cotes. Stable `--repeat-each=5`, chromium, sans serveur (page file://).
    'contrast-directive-settle.spec.ts',
    // #411 — `OrigamChartMap.borderColor` etait applique au `stroke` du
    // pays sans passer par `resolveColor()` : un theme nommant l'intent
    // (`components['origam-chart-map'].borderColor`) atteignait deja la
    // prop (ADR-005), mais la valeur atterrissait telle quelle dans
    // `stroke:`, ce qui est un mot-cle CSS invalide pour cette propriete —
    // le navigateur JETAIT la declaration et le contour disparaissait
    // (pas seulement « toujours gris »). A/B contre `develop` avant ce
    // correctif : le test « repaints under a themed intent » rougit
    // (le stroke reste fige sur l'ancien litteral), le test des valeurs
    // CSS explicites reste vert des deux cotes, comme attendu. Verifiee
    // stable 10/10, `--repeat-each=5`, `E2E_STATIC=1`, chromium, port isole.
    'chart-map-border-color-theme.spec.ts',
    // #411 (suite) — meme defaut, une ligne au-dessus dans le meme fichier :
    // `defaultCountryFill` allait dans `fill` sans `resolveColor()` non plus.
    // Repere par le project-manager APRES la PR initiale (le harnais et le
    // fichier etaient deja ouverts) plutot qu'ouvert en ticket separe. A/B
    // contre le commit d'avant ce second correctif : le test « repaints
    // under a themed intent » rougit (fill fige sur le litteral, le pays
    // sans donnee disparaitrait sous un theme nommant un intent), le test
    // CSS explicite reste vert des deux cotes. Le defaut PAR DEFAUT reste le
    // litteral `rgba(0,0,0,0.08)` — deliberement NON retype vers un intent,
    // aucun ne reproduit le scrim semi-transparent compositee sur le
    // `bgColor` du graphique (cf. JSDoc de l'interface). Verifiee stable
    // 10/10, `--repeat-each=5`, `E2E_STATIC=1`, chromium, port isole.
    'chart-map-default-country-fill-theme.spec.ts',
    // wave 15 — #933. Même raison qu'aux vagues 8 à 14, et la garde
    // `spec-coverage` l'a attrapé AVANT le merge cette fois : hors de cette
    // liste, `E2E_GREEN_ONLY=1` (ci.yml) exclut la spec et aucun job ne
    // l'exécute jamais.
    //
    // ⛔ Ce qu'elle épingle est invisible autrement : `.origam-btn` ne
    // déclarait AUCUN `display`, donc le root retombait sur le défaut UA du
    // tag rendu — `inline` pour le `<a>` que `useLink` produit dès qu'on
    // passe `href`. Une boîte inline ignore `height`, `min-width` et le
    // padding vertical : mesuré 984 × 15 px au lieu de 199 × 28 sur le CTA de
    // `/why-origam`. Le défaut est resté invisible parce que 178 des 181
    // instances du marketing ont un parent flex/grid, qui BLOCKIFIE l'enfant.
    //
    // ⛔ Sa première version était VERTE contre le commit parent, donc sans
    // valeur : elle visait le Variant Design, qui rend un `<button>`, dont le
    // défaut UA de Chromium est déjà `inline-block` — elle mesurait le
    // navigateur, pas la règle. Réécrite pour passer par `href`. A/B contre
    // `origin/develop` : le test « parent BLOCK » rougit (`inline`), le test
    // « parent FLEX » reste vert des deux côtés — c'est le témoin de
    // non-régression, il doit passer avant comme après.
    //
    // Vérifiée stable 10/10, `--repeat-each=5`, `E2E_STATIC=1`, chromium,
    // port isolé.
    'btn-display.spec.ts',
    // wave 15 — #1093, #1094, #929. `wrap` (la prop n'existait pas), hauteur de
    // `OrigamBtn` devenue un minimum, `--origam-btn---padding-block` enfin lu.
    // Rejouée contre `origin/develop` : les 4 tests « [rouge avant] » rougissent,
    // les 2 témoins restent verts des deux côtés.
    'btn-wrap-height.spec.ts',
    // #1261 — verifiee verte et stable avant inscription : 5/5 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'btn-outlined-box.spec.ts',
    // wave 15 — #1095. `block` ne grandit plus sur l'axe principal d'un parent flex
    // en colonne (`flex: 0 0 auto` + `width: 100%`). Rejouee contre `origin/develop` :
    // les 4 tests « [rouge avant] » rougissent, les 4 temoins restent verts.
    'btn-block-flex.spec.ts',
    // #1168 — le libellé d'un `<a class="origam-btn">` était collé en haut de la
    // boîte depuis #1094 (`height: auto` + `min-height`, racine `inline-block`).
    // Rejouée contre le commit parent : les 2 tests « [rouge avant] » rougissent
    // (35 `<a>` décentrés de 4 à 21 px), les 3 témoins restent verts des deux
    // côtés. `E2E_STATIC=1`, chromium, port isolé.
    'btn-vertical-center.spec.ts',
    // wave 15 — #934. Même raison. `.origam-list--nav` et
    // `.origam-list-item--nav` déclaraient `--origam-*---padding-inline`, un
    // nom que RIEN ne lit : les règles de base consomment les longhands
    // `-start` / `-end`, et une custom property n'est pas un raccourci. La
    // gouttière intérieure que `nav` promet n'a donc jamais existé — mesuré
    // `0px/0px` sous les 8 identités du marketing, d'où des lignes à ras bord
    // dont la pastille de survol était rognée par le rayon du menu.
    //
    // ⛔ La garde `token-var-channels` ne voit PAS ce cas : elle compare les
    // `var()` lus aux tokens déclarés dans les FEUILLES, et ces deux
    // déclarations vivent dans le SCSS d'un composant. Sans cette spec, rien
    // ne retient le défaut.
    //
    // Attentes en valeurs ABSOLUES (0px/8px pour la liste, 16px/8px pour la
    // ligne), jamais un simple écart entre deux valeurs. A/B contre
    // `origin/develop` : les deux tests rougissent (`0px` et `16px`).
    // Vérifiée stable 10/10, `--repeat-each=5`, `E2E_STATIC=1`, chromium,
    // port isolé.
    'list-nav-padding.spec.ts',
    // wave 16 — #591. Même raison qu'aux vagues 8 à 15 : hors de cette liste,
    // la CI ne l'exécute pas et ce qu'elle épingle n'est gardé par rien.
    //
    // Ce que la spec tient : 92 tokens de la famille Chart que le SCSS LISAIT
    // sans qu'aucune feuille ne les DÉCLARE viennent d'être déclarés, à la
    // valeur exacte du repli déjà rendu. L'exigence est « le rendu ne bouge
    // pas », donc 31 mesures de valeurs ABSOLUES (jamais un écart entre deux
    // valeurs) sur 7 variantes — dont `OrigamChartPolar`, qui n'a aucune
    // autre spec dédiée et dont tout le rendu ne passait que par le relais
    // d'`OrigamChart`.
    //
    // ⛔ La garde `token-var-channels` ne prouve PAS l'absence de régression
    // visuelle : elle compare des NOMS, jamais des valeurs calculées. Sans
    // cette spec, rien ne retient un renommage qui déplacerait un pixel.
    //
    // A/B fait : l'assertion « la feuille déclare ces tokens » est ROUGE
    // contre le bundle du commit parent (`""` au lieu de `200px`, mesuré) et
    // verte après. Vérifiée stable 80/80 — deux passes `--repeat-each=5`,
    // `E2E_STATIC=1`, chromium, `--workers=1`, retries 0, port isolé 6042,
    // load average 2,8 → 4,5.
    'chart-token-channels-591.spec.ts',
    // #1318 / #1153 — le `<svg>` d'un chart à points focusables est
    // `role="group"`, jamais `img` (axe nested-interactive, WCAG 4.1.2).
    'chart-nested-interactive.spec.ts',
    // #1333 — un seul arret de Tab par chart (roving tabindex) sur les 20 charts a points
    // focusables. Verte 21/21 ; ROUGE 21/21 sur le parent (A/B, rebuild), E2E_STATIC=1,
    // chromium, port isole.
    'chart-roving-tabindex.spec.ts',
    // #594 / #595 — C2 : les 51 canaux de thème ouverts sur Audio, Chip,
    // Switch, SliderField et Field résolvent bien à `:root`, chaque valeur
    // déclarée rend EXACTEMENT ce que rendait le repli littéral qu'elle
    // remplace (équivalence mesurée propriété par propriété, sur deux `<div>`
    // frais posés sous une couleur d'hôte connue pour que `currentColor` et
    // `color-mix(… currentColor …)` résolvent sur la même base), et les trois
    // références à des tokens INEXISTANTS sont repointées — l'infobulle de
    // SliderField inverse enfin entre les deux modes.
    //
    // Porte deux CONTRÔLES NÉGATIFS, et c'est ce qui lui donne sa valeur :
    // les 5 noms résorbés par effondrement d'un repli inatteignable doivent
    // rester NON déclarés. Sans eux, un lot qui déclarerait ces noms « pour
    // faire baisser le compteur » passerait au vert — la garde compte les deux
    // cas pareil, puisqu'elle compare des noms et non des chaînes de repli.
    //
    // A/B fait, et il est décisif : contre les sources de `develop`, 6 échecs
    // sur 7 — 51 tokens résolvent vide et les DEUX tokens de l'infobulle
    // rendent la même valeur en clair et en sombre. Le seul test vert des deux
    // côtés est le contrôle négatif, ce qu'on attend de lui. Vérifiée 7/7,
    // `E2E_STATIC=1`, chromium, port isolé, load average < 10.
    'token-channels-c2-594-595.spec.ts',
    // #1149 — labels du champ sans l'id de l'input ; verte (E2E_STATIC=1, chromium, port isole) ; rouge sur le parent.
    'field-label-id.spec.ts',
    // #1424 — ids uniques dans le sandbox Histoire (harnais : idPrefix par app) ; verte (E2E_STATIC=1, chromium, port isole) ; rouge sans histoire.setup.ts corrige.
    'story-sandbox-ids.spec.ts',
    // #1745 — rouge sur le parent (Pagination rounded, Chart border), verte avec le correctif : 47/47 avec pagination.spec et chart.spec (E2E_STATIC=1, chromium, port isole).
    'theme-props-1745.spec.ts',
]

/**
 * Playwright configuration for origam.
 *
 * The unit tests stay in Vitest (`pnpm -F @origam/tests test:unit`); Playwright
 * owns the end-to-end + visual-regression layer.
 *
 * Histoire is started as a webServer so e2e specs can mount any component
 * by navigating to its story URL. This avoids spinning up a parallel
 * Vite dev server for each component under test.
 */
/**
 * Port the Histoire server is expected on. Read once here so the `webServer`
 * command, the `webServer.url` probe, `use.baseURL` and the manifest guard
 * all agree — the preview command used to hardcode `-p 6006` while every
 * other knob honoured the env var.
 */
const HISTOIRE_PORT = process.env.E2E_HISTOIRE_PORT ?? '6006'

export default defineConfig({
    testDir: './e2e',
    outputDir: './e2e/.results',

    // Aborts the whole run when the process answering HISTOIRE_PORT serves a
    // story catalogue that isn't this worktree's — the failure mode
    // `reuseExistingServer` opens up. Removing it centrally covers all 175
    // specs without touching a single `page.goto(variantUrl(…))` call site.
    // See e2e-global-setup.ts for the full rationale.
    globalSetup: './e2e-global-setup.ts',

    // CI gates on the migrated subset; locally the full suite still runs.
    testMatch: process.env.E2E_GREEN_ONLY === '1' ? GREEN_SPECS : undefined,

    // Marketing-only specs target the Nuxt dev server (:3000) via
    // playwright.marketing.config.ts and its own `MARKETING_BASE_URL`. They
    // live in the same `./e2e` directory, so a full local run of THIS config
    // (no `E2E_GREEN_ONLY`) would otherwise pick them up too and point them
    // at Histoire's baseURL, where their DOM never exists — every test in
    // the file then times out identically on chromium/firefox/webkit,
    // masquerading as a cross-engine product defect. See
    // e2e/_support/marketing-specs.const.ts for the full rationale.
    testIgnore: [...MARKETING_SPEC_PATTERNS, ...scratchDirPatterns('./e2e')],

    // One spec per file; specs inside a file run sequentially (consistent
    // visual-regression baselines), but separate files parallelise.
    fullyParallel: true,

    // Forbid `test.only` in CI so a focused spec doesn't silently mask the
    // rest of the suite.
    forbidOnly: !!process.env.CI,

    // Retry once in CI to absorb flakes from animations / network blips —
    // never retry locally so the dev sees the failure as it happened.
    retries: process.env.CI ? 1 : 0,

    // CI serves the prebuilt static Histoire (E2E_STATIC), so there is no
    // per-story Vite cold-compile contention — run parallel to fit the time
    // budget. Single worker only when CI hits the live dev server.
    workers: process.env.CI ? (process.env.E2E_STATIC === '1' ? '100%' : 1) : undefined,

    reporter: [
        ['html', { outputFolder: 'e2e/.report', open: 'never' }],
        ['list']
    ],

    use: {
        // Histoire serves under /stories/ (vite.base = '/stories/' in histoire.config.js).
        // Story URLs must include the full prefix: page.goto('/stories/story/STORY_ID...')
        // Note: Playwright resolves absolute paths (starting with /) against the baseURL
        // host only, NOT the full baseURL path. Keep baseURL at origin level.
        baseURL: `http://localhost:${HISTOIRE_PORT}`,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        },
        {
            name: 'firefox',
            use: { ...devices['Desktop Firefox'] }
        },
        {
            name: 'webkit',
            use: { ...devices['Desktop Safari'] }
        }
    ],

    webServer: {
        // E2E_STATIC=1 (CI): serve the PREBUILT static Histoire via
        // `histoire preview` (the job runs `build:stories` first). No per-story
        // Vite cold-compile → fast + deterministic, which is what lets the job
        // fit its timeout and run parallel workers. Same /stories/story/... URLs.
        // Default (local): the live `histoire dev` server, reused if running.
        command: process.env.E2E_STATIC === '1'
            ? `pnpm -F @origam/stories exec histoire preview -p ${HISTOIRE_PORT}`
            // No `--` separator: pnpm forwards it literally to the script
            // (`histoire dev "--" "--port" "6106"`), sade ignores the unknown
            // positional, and the server silently binds the default 6006
            // instead — verified.
            : `pnpm -F @origam/stories dev --port ${HISTOIRE_PORT}`,
        cwd: REPO_ROOT,
        url: `http://localhost:${HISTOIRE_PORT}/stories/`,
        reuseExistingServer: !process.env.CI,
        timeout: 120_000
    }
})
