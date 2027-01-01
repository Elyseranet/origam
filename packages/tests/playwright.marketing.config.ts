import { defineConfig, devices } from '@playwright/test'
import { resolve, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomBytes, scryptSync } from 'node:crypto'
import { MARKETING_SPEC_PATTERNS } from './e2e/_support/marketing-specs.const'

const __dirname = dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = resolve(__dirname, '..', '..')

/**
 * ⛔ Playwright shards CONTIGUOUS ranges of test groups, balanced by test COUNT, not by
 * duration. `marketing-catalog-index.spec.ts` (171 tests x ~5.6 s = ~16 min) therefore landed
 * whole on 1-2 shards (653 s on shard 6, run 48137932155) while its neighbours ran in 5 min.
 * CI runs the suite in two phases to scatter it: `MARKETING_HEAVY=skip` (everything else) then
 * `MARKETING_HEAVY=only` (this file alone), each with the same `--shard=i/N`. Unset = both, as
 * before (local runs).
 */
const HEAVY_SPEC = 'marketing-catalog-index.spec.ts'
const HEAVY = process.env.MARKETING_HEAVY

const MARKETING_BASE_URL = process.env.MARKETING_BASE_URL ?? 'http://localhost:3000'

// #1544 — mot de passe admin du serveur de test, tiré au sort (les workers héritent de `process.env`).
// Un serveur déjà lancé garde le sien : le passer alors dans `MARKETING_ADMIN_PASSWORD`.
process.env.MARKETING_ADMIN_PASSWORD ??= randomBytes(16).toString('hex')
const ADMIN_SALT = randomBytes(16).toString('hex')
const ADMIN_PASSWORD_HASH = `${ ADMIN_SALT }:${ scryptSync(process.env.MARKETING_ADMIN_PASSWORD, ADMIN_SALT, 64).toString('hex') }`

/**
 * Specs verified green AND stable (5+ consecutive local runs, no flake) on
 * this config. CI runs ONLY these (`MARKETING_GREEN_ONLY=1`) — same pattern
 * as `GREEN_SPECS` in `playwright.config.ts`, kept separate because this
 * config targets the Nuxt dev server (:3000), not Histoire (:6006). Grows
 * wave by wave as the rest of `MARKETING_SPEC_PATTERNS` is stabilised. A
 * local run with no env var still executes the whole marketing suite.
 */
const MARKETING_GREEN_SPECS = [
    // #1732 — le defaut de la bande « Personnaliser » est colle au bord droit de la ligne (1440 et 390 px).
    'marketing-customize-default-align.spec.ts',

    // #1582 #1606 #1071 — en-tete : aucun role=menu ne contient une liste, nom accessible de la langue = texte visible, reglages atteignables sous 600 px.
    'marketing-header-a11y.spec.ts',

    // #1544 — textes de l'accueil modifiés depuis /admin : 401 sans session, rendu SSR, réinitialisation.
    'marketing-admin-site-text.spec.ts',

    'nav-link-availability.spec.ts',

    // #889 — Theme Builder (structure, export, catalogue complet) : 81/81 sous --repeat-each=3, build de production servi, chromium, port isole.
    'marketing-theme-builder.spec.ts',

    // #1693 — ouvrir un OrigamSelect a la souris ne fait pas defiler la page (fiche /components/btn).
    'marketing-select-open-no-scroll.spec.ts',

    // #1659 — le rayon du bouton vient du DS, pas d'un re-pointage de `_shared.css` (clair et sombre).
    'marketing-btn-radius.spec.ts',

    // #1655 — la fiche Alert et l'erreur d'import de /theming passent par `status` (clair et sombre).
    'marketing-alert-status.spec.ts',
    // #1776 — axe page entiere (0 critical / serious) sur 6 fiches de familles differentes, clair et sombre, 1440 et 390 px.
    'catalog-fiche-a11y.spec.ts',
    // #1950 — une fiche absente repond 404 au SSR (8 kinds), une fiche existante 200.
    'catalog-fiche-404.spec.ts',
    // #2085 #310 — défauts visuels mesurés : règles de /stability empilées à 390 et 768 px, sélecteur de mode du playground.
    'marketing-visual-defects.spec.ts',
    // #1698 — le dialog de demonstration (apercu, playground) ne vole pas le focus du reste de la fiche.
    'marketing-dialog-playground-focus.spec.ts',
    // #1634 — /types/always : aucun avertissement d'hydratation, liste « Used by » identique cote serveur et hydratee.
    'marketing-types-hydration.spec.ts',

    // #1428 — contraste AA des CTA primaires, 8 marques x 2 modes.
    'home-cta-contrast.spec.ts',

    // #1596 — CTA « Crepuscule » (contrat, paysage et parallaxe, aucun pixel sous le texte)
    // et pied de page sur deux niveaux (liens, couleurs, AA, jonction sans couture, axe).
    'home-cta.spec.ts',
    'home-cta-scene.spec.ts',

    // #1623 — coucher de soleil du CTA (descente au defilement, frise portee par la scene, fige sous reduced-motion)
    // et dosage D1 (nuage d'en-tete et petales sur les pages editoriales seulement).
    'home-cta-sunset.spec.ts',
    'site-footer.spec.ts',

    // #1585 — les 8 index du catalogue (en-tete commun, aucun decor au milieu, axe, clair/sombre).
    'marketing-catalog-index.spec.ts',

    // #1730 — survol des cartes (sans voile), View Transitions du filtrage et des changements de page, coupées sous reduced-motion.
    'marketing-catalog-motion.spec.ts',

    // #1584 — en-tête commun « Vallée » (décor par catégorie, parallaxe, aucun pixel sous le texte).
    'enso-page-header.spec.ts',

    // #1749 — page d'erreur « Le cercle ouvert » : 404 HTTP + page enso, 500, clair/sombre, 390 px, EN/FR, axe, noindex.
    'marketing-error-page.spec.ts',

    // #1649 lot F — famille Media du thème enso : lecteurs vidéo et audio, surfaces à plat, clair et sombre.
    'marketing-enso-media.spec.ts',

    // #1649 — palette pastel des graphiques : 8 jetons de série, camembert, heatmap, clair et sombre.
    'marketing-enso-chart-palette.spec.ts',

    // #1588 — pages legal, privacy, contact, wireframe : en-tête commun, aucun reste de l'ancien hero, axe, alignement du corps.
    'enso-legal-pages.spec.ts',

    // #1589 — 5/5 puis 25/25 sous `--repeat-each=5`, build de production servi, chromium, port isole.
    'marketing-theming-enso-header.spec.ts',

    // #1649 lot E — rendu enso de Dialog (#1523), Picker, Blockquote, Watermark, clair et sombre, AA.
    'marketing-enso-lot-e.spec.ts',

    // #1586 — fiches du catalogue [slug] (8 catégories) : en-tête Vallée, un seul bord gauche, pas de décor dans le corps, 390 px, axe.
    'catalog-detail-enso.spec.ts',

    // #1649 lot B — le thème enso habille la famille Form & Input (Btn tonal sans ombre, coche / point / rail
    // au violet, champs a 12 px, Switch garde sa piste lisible), clair et sombre, AA lu dans chaque mode.
    // Mesure d'admission : voir la PR (A/B rouge sur le parent, repeat-each).
    'marketing-enso-form.spec.ts',

    // #1621 — fiches en vraies sections titrées, sommaire « rail d'encre » (bande de puces à 390), lien Source (#1617).
    'catalog-fiche-sections.spec.ts',

    // #1587 — pages éditoriales enso : en-tête Vallée, scène Crépuscule globale (#1619), rythme de fonds.
    'editorial-pages.spec.ts',

    // #1649 (lot D) — familles Layout & Structure + Navigation au thème enso : surface à plat (Drawer, SystemBar,
    // Stepper, BottomNav), filet de la Pagination, Tabs soulignés, Divider border.default, contraste AA, clair et sombre.
    'enso-lot-d-layout-navigation.spec.ts',

    // #1649 (lot A) — famille Feedback & Status au thème enso : Alert teintée par statut (prop tonal), Skeleton sur overlay,
    // EmptyState en primary, contraste AA, clair et sombre.
    'enso-lot-a-feedback-status.spec.ts',

    // #1620 — rythme de fonds et jonctions (EnsoSection) sur les pages hors fiches et installation.
    'enso-section-rhythm.spec.ts',

    // #1619 — le CTA « Crépuscule » est global : une instance entre le contenu et le pied de page, sur les pages de chaque type.
    'global-cta.spec.ts',

    // #1554 (T2) — bord gauche, ecart de section et trait d'eyebrow communs a la home.
    'home-foundations.spec.ts',

    // #1595 — rythme de fonds et transitions T1/T2/T3, clair et sombre (27 passed en --repeat-each=3).
    'home-rhythm.spec.ts',

    // #1593 — parallaxe du hero enso : pointeur x/y, defilement, tactile, reduced-motion.
    // Admise : 40 passed en `--repeat-each=5 --retries=0`, serveur de dev isole.
    'home-hero-parallax.spec.ts',

    // #1517 — la vitrine des themes ouvre le Theme Builder avec le theme precharge.
    'home-themes-builder-link.spec.ts',

    // #1545 — la section « preuves » affiche les chiffres que le build mesure
    // dans le dépôt (le spec refait la mesure et compare). Admise : 25 passed
    // en `--repeat-each=5 --retries=0`, 20,1 s, serveur de dev isolé.
    'home-proof.spec.ts',

    // #953 — le catalogue ne peut plus se vider en silence.
    //
    // Ce spec existait depuis longtemps et n'etait execute par AUCUN job :
    // `/components` — 218 composants, la vitrine du DS — pouvait donc rendre
    // une page VIDE sans une seule ligne rouge, parce que
    // `useReferenceCatalog` declare `default: () => []` et que « 0 catégorie
    // sur 0 categorie » passe pour un succes.
    //
    // Il entre dans la barriere maintenant, et pas avant, parce que les
    // QUATRE defauts qui l'empechaient sont traites :
    //   - la CI n'avait pas de base           -> service postgres + seed (#953)
    //   - contraste 4,24:1, WCAG AA           -> corrige, 0 echec sur 16
    //   - le fallback 404 ne s'affichait pas  -> #855, les 8 catégories a 200
    //   - la table de tokens rendait 0 ligne  -> l'assertion cherchait des
    //     `tbody tr` dans un `<dl>` : defaut du TEST, pas du produit
    //
    // Mesure d'admission : 29 passed, REAL_EXIT=0, contre un build de
    // production pointe sur une base fraichement semee (2733 entrees).
    'components.spec.ts',
    'marketing-nav-ssr.spec.ts',

    // #1103 — plus de flash clair -> sombre a la premiere visite : les deux modes
    // sont inlines cote serveur, le mode epingle l'emporte sur le @media.
    'marketing-ssr-both-modes.spec.ts',

    // #835 — garde le theming du site entier : le thème que le serveur rend
    // doit encore être là après hydratation. Le défaut qu'elle a trouvé
    // (`data-theme: 'geek'` en dur dans `app.head.htmlAttrs`, réécrit par
    // unhead ~1,36 s après la navigation) cassait les DEUX axes, sur toutes
    // les pages, pour tous les visiteurs, depuis le 2026-06-12 — et rien ne
    // le disait, parce qu'aucun job de CI n'exécutait les specs marketing.
    //
    // Admise ici parce qu'elle tient le contrat de la liste, mesuré :
    //   - contrôle positif : 4/4 ROUGE contre le produit non corrigé,
    //     4/4 VERT après ;
    //   - stabilité : 20 passed en `--repeat-each=5 --retries=0`, 1,2 min,
    //     machine au repos, serveur de dev isolé sur un port à nous.
    'marketing-theme-honored.spec.ts',

    // #761 — relève les requêtes réellement émises et échoue en nommant l'hôte
    // fautif dès qu'une page recontacte un tiers (un `<link>` vers un CDN, une
    // police, un script d'analyse). C'est le filet qui garde honnête la page
    // `/privacy`, laquelle affirme qu'aucun hôte externe n'est contacté : la
    // promesse est publiée, elle doit donc être vérifiée à chaque exécution.
    //
    // Admise ici parce qu'elle tient le contrat de la liste, mesuré et non
    // supposé : 5 exécutions consécutives sous `MARKETING_GREEN_ONLY=1`,
    // **7/7 à chaque fois**, zéro instabilité ; 19,4 s pour le fichier seul.
    //
    // ⛔ Ce n'était PAS vrai au premier jet, et le dire importe : avec
    // `waitUntil: 'networkidle'`, la même mesure donnait **3 expirations sur
    // 5 exécutions**. Le serveur Nuxt de dev garde la liaison HMR de Vite
    // ouverte et compile à la demande — le réseau n'est jamais au repos, donc
    // l'attente expirait sur les routes lourdes sans qu'aucune assertion soit
    // évaluée. Corrigé par la bonne attente (`load` + `document.fonts.ready`),
    // pas par un délai plus long : voir l'en-tête du spec.
    //
    // Elle ne dépend d'aucun accès sortant du runner : son contrôle positif
    // vise un hôte en `.invalid` (RFC 2606), qui ne résout jamais et échoue
    // immédiatement — la suite ne contacte donc elle-même aucun tiers.
    'marketing-no-third-party.spec.ts',

    // Refonte de /roadmap sur wireframe valide. Admise ici parce qu'elle tient
    // le contrat de la liste, mesure et non suppose :
    //   - controle positif (A/B) : la MEME spec contre la page d'AVANT la
    //     refonte donne **12 rouges / 11 verts**, et les 11 verts sont
    //     exactement les temoins de non-regression (h1, titres de section,
    //     erreurs console, 6 tuiles de chiffres et la valeur 96, 15 cartes
    //     vague 4 et leurs avatars, CTA, badge hero, les deux audits axe).
    //     Les 12 rouges sont les 12 assertions neuves.
    //   - stabilite : **115 passed** en `--repeat-each=5 --retries=0`, 3,4 min,
    //     charge machine 4,17, serveur de dev isole sur un port a nous.
    //
    // Ce qu'elle retient et que rien d'autre ne retenait : les 4 phases sont
    // des `<details>` NATIFS avec « short term » seul ouvert, une phase FERMEE
    // garde ses 16 items titre + description complets (rien n'est coupe par le
    // repli), le `<summary>` fait >= 44 px et repond a Entree, la grille de
    // chiffres ne laisse aucune tuile orpheline, les deux liens d'ancrage du
    // hero amenent leur cible SOUS l'app bar fixe, et la vague 4 nomme
    // `OrigamAudio` — jamais `OrigamSound`, qui n'a jamais ete un export.
    'roadmap.spec.ts',

    // #1648 — contenu des pages Introduction : chiffres calculés (familles,
    // versions du changelog), « honnête » et « en production » absents,
    // engagement « un patch ne contient jamais de rupture », EN et FR.
    // 8/8 sous chromium, serveur de dev isolé sur un port à nous.
    'intro-content.spec.ts',

    // #1648 — /stability : anatomie du numéro (version lue dans le changelog), épinglage, frise des 4 dernières mineures.
    'stability.spec.ts',

    // #944 — la forme du menu déroulant sous les 8 identités. Le fichier
    // existait depuis longtemps SANS être gardé : il était inscrit dans
    // `e2e/_support/baseline/spec-coverage.json` comme non exécuté, donc la
    // garde `spec-coverage` restait verte et rien ne le signalait.
    //
    // Admis ici parce qu'il tient le contrat de la liste, mesuré et non
    // supposé :
    //   - contrôle positif : les 6 cas de `menu shape` sont **6/6 ROUGES**
    //     contre un serveur servant `develop`, et ils échouent sur la VALEUR
    //     reçue (`28px` / `22px` / `30px` / `20px`), pas sur une expiration —
    //     une spec qui expire ne prouve rien ;
    //   - stabilité : **110/110** en `--repeat-each=5 --retries=0` sur le
    //     FICHIER ENTIER (22 cas × 5), 2,3 min, machine au repos (load 3,3),
    //     serveur de dev isolé sur un port à nous. Les 16 cas préexistants
    //     sont donc verts et stables eux aussi — c'est la condition pour
    //     brancher un fichier plutôt que des cas.
    //
    // ⛔ Le premier clic sur l'activateur tombe dans le vide tant que Nuxt
    // n'a pas hydraté : le bouton est peint et « actionable » pour Playwright,
    // mais Vue n'a pas encore attaché son écouteur. Mesuré : 6/6 expirations.
    // Le site n'expose aucun marqueur d'hydratation (`[data-v-app]` absent),
    // d'où la boucle de re-clic dans le spec. Ne pas la remplacer par un
    // `waitForTimeout` : c'est ce qui rendrait le fichier instable en CI, où
    // la machine est plus lente que la nôtre.
    'marketing-primary-nav.spec.ts',
    'marketing-site-chrome.spec.ts',

    // #1571 — chrome enso : header opaque papier / encre (fond calcule, pas de
    // flou), decors `aria-hidden` (trait du header, panorama du footer), lien
    // actif souligne au pinceau. Clair et sombre via le cookie de mode.
    // Mesure d'admission : 30/30 en `--repeat-each=5 --retries=0` contre un
    // build de production (port isole). Pas de controle positif contre le
    // parent : non mesure.
    'marketing-enso-chrome.spec.ts',

    // #1032 — la palette ⌘K couvre les 8 catégories et se filtre par catégorie ;
    // le rail de navigation n'existe plus.
    //
    // Ce qu'elle retient : aucune catégorie demandee avant la premiere ouverture
    // (interception reseau), les 8 demandees a l'ouverture, une interface / une
    // util / une const / un enum trouves, le filtre restreint reellement les
    // resultats (puce ET Tab / Maj+Tab, la palette pieges Tab), le plafond de
    // 50 lignes, axe propre, zero trace du rail et aucun defilement horizontal
    // a 390 px. Controle positif : 13 des 17 cas sont ROUGES contre le parent
    // (develop avec le rail), les 4 verts etant les temoins de non-regression
    // du defilement horizontal.
    'marketing-command-palette.spec.ts',

    // #1092 — le HTML servi est deja style : le fond et le rayon du bouton
    // primaire sont les memes JS coupe (rien d'autre que le serveur ne peut
    // peindre) et apres hydratation, les ids rendus par le serveur sont ceux de
    // la page hydratee, et le <style> du serveur est reutilise, pas double.
    // Mesure d'admission : 5/5 en `--repeat-each=5 --retries=0` contre un build
    // de production ET contre le serveur de dev (ports isoles).
    'marketing-ssr-first-paint.spec.ts',

    // #1032 — navigation des fiches de detail (encart, prev/next, menu de catégorie).
    // Mesure d'admission : voir la PR.
    'marketing-catalog-detail-nav.spec.ts',

    // #1169 — les tables de reference (RowList) gardent type, defaut et
    // `required` quand une page personnalise la copie ou le libelle.
    // Mesure d'admission : A/B contre le parent = 3 rouges / 2 verts (les 2
    // verts sont les temoins : copie des props et table des args de
    // directive, intactes avant le correctif) ; stabilite 25 passed en
    // `--repeat-each=5 --retries=0` ; vert aussi sur une base `db:migrate`
    // + `docs:seed` SEULS, la provision exacte du job CI.
    'marketing-reference-row-list.spec.ts',

    // #1145 — /components/{slug} et /theming rendent par le moteur du
    // playground. Mesure d'admission : contrôle positif 10/10 ROUGES contre le
    // parent `7c3f0b1fb` (ancien `ComponentLivePreview`), 50/50 en
    // `--repeat-each=5 --retries=0`, serveur de dev isolé sur un port à nous.
    'marketing-playground-host.spec.ts',

    // #1635 — la fin de l'hydratation ne remet pas la page en haut (CPU ralenti, scripts retardes), retour en haut au changement de page et restauration au retour arriere conserves.
    'marketing-scroll-hydration.spec.ts',

    // #1217 — la home ne defile jamais en horizontal (375/768/1024/1280, EN+FR).
    // Mesure d'admission : voir la PR (A/B contre le parent).
    'marketing-home-no-overflow.spec.ts',

    // #1229 — aucun aperçu de /theming ne s'effondre à 0 px de large.
    'marketing-theming-preview-width.spec.ts',

    // #1292 — en Split, chaque overlay se rend dans SON canvas, avec le mode du
    // pane. Rouge 10/10 sur le parent, vert 10/10 apres ; 12/12 en
    // `--repeat-each=6` sur command-palette + contextual-menu.
    'marketing-theming-split-overlay-attach.spec.ts',

    // #1172 — encart « même sujet » en index de lignes, repli au-delà de 12.
    // Mesure d'admission : voir la PR (A/B rouge sur le parent, repeat-each).
    'marketing-catalog-related-categories.spec.ts',

    // Intégration de la refonte (#1684, #1681) : 110/110 sur `--repeat-each=5` contre le build servi.
    'catalog-slot-zones.spec.ts',
    // Schéma d'anatomie défilable à 390 px (#1738).
    'catalog-anatomy-scroll.spec.ts',
    'marketing-component-type-links.spec.ts',

    // #1491 / #1705 / #1706 / #1707 / #1610 — specs rendues stables sur le build de production servi
    // (`--repeat-each=5 --retries=0`, port isole, base seedee) : 255/255 pour les trois premieres + live-switch
    // avant correctif, 165/165 pour controls, brand-presets, changelog et feedback-tokens apres.
    'home-themes.spec.ts',
    'marketing-theme-live-switch.spec.ts',
    'changelog.spec.ts',
    'marketing-brand-presets.spec.ts',
    'marketing-theming-controls.spec.ts',
    'theming-feedback-tokens.spec.ts',

    // #1517 lot 4B — les 6 cartes de la bibliotheque de la home ouvrent une VRAIE
    // categorie du catalogue (depend de la base, comme components.spec.ts).
    // Mesure d'admission : voir la PR #1534 (rouge sur la coquille de develop).
    'home-library.spec.ts',

    // #1651 #1652 #1581 — <head> SEO (titre sans doublon, hreflang, og:image). Rouge 6/6 sur le parent
    // (build de origin/develop), verte 6/6 apres ; build servi, chromium, port isole.
    'marketing-seo-head.spec.ts',
    // #1649 lot C — rendu thémé enso des familles Data Display et Data Visualization,
    // clair et sombre. Mesure d'admission : voir la PR (rouge sur le thème de develop, vert après).
    'marketing-enso-data-display-viz.spec.ts',
    // #1786 — le lien « related » d'une fiche directive porte son nom visible, sans aria-label concurrent.
    'marketing-directive-related-link-name.spec.ts',
    // #1790 — la grille de pastilles de couleur du Theme Builder tient dans le rail (depend de la base).
    'marketing-theming-color-grid-clip.spec.ts',
    // #1827 — la demo glass de /why-origam garde un texte >= 4,5:1 en sombre.
    'marketing-why-demo-glass-contrast.spec.ts',

    // #952 — 3/3 verts sur le build de production servi, base semee (--repeat-each=3 --retries=0), sortis de la baseline spec-coverage.
    'api-docs-generated.spec.ts',
    'composables.spec.ts',
    'home-benefits.spec.ts',
    'home-hero.spec.ts',
    'home-playground.spec.ts',
    'installation.spec.ts',
    'marketing-nav-locale.spec.ts',
    'marketing-theming-isolation.spec.ts',
    'marketing-theming-theme-bg-and-triggers.spec.ts',
    'marketing-theming-toggle-vs-split-parity.spec.ts',
    'marketing-theming-viewport-height.spec.ts',
    'marketing-theming.spec.ts',
    'types.spec.ts',
    'why-origam.spec.ts',
    'wireframe.spec.ts',
]

/*
 * ⚠️ `nav-link-availability.spec.ts`, déjà dans la liste, a produit 3 échecs
 * sur 2 des 5 exécutions ci-dessus (expirations à 30 s, et un libellé « Docs »
 * absent des menus). Constaté en mesurant l'entrée voisine, hors périmètre de
 * #761 — non diagnostiqué, signalé pour que ce ne soit pas perdu.
 */
/**
 * Playwright configuration for marketing-site e2e specs.
 *
 * Separate from the default `playwright.config.ts` because that one
 * targets Histoire at :6006, whereas marketing tests target the Nuxt
 * dev server at :3000. A single config file cannot target two different
 * webServers, so we keep them apart.
 *
 * Run: `npm exec -w @origam/tests -- playwright test --config=playwright.marketing.config.ts`
 */
export default defineConfig({
    testDir: './e2e',
    testMatch: HEAVY === 'only'
        ? [HEAVY_SPEC]
        : process.env.MARKETING_GREEN_ONLY === '1' ? MARKETING_GREEN_SPECS : MARKETING_SPEC_PATTERNS,
    testIgnore: HEAVY === 'skip' ? [HEAVY_SPEC] : undefined,
    outputDir: './e2e/.results-marketing',

    fullyParallel: false,

    forbidOnly: !!process.env.CI,
    retries: process.env.CI ? 1 : 0,
    workers: 1,

    reporter: [
        ['html', { outputFolder: 'e2e/.report-marketing', open: 'never' }],
        ['list']
    ],

    use: {
        baseURL: MARKETING_BASE_URL,
        trace: 'on-first-retry',
        screenshot: 'only-on-failure',
        video: 'retain-on-failure'
    },

    projects: [
        {
            name: 'chromium',
            use: { ...devices['Desktop Chrome'] }
        }
    ],

    webServer: {
        // #1639 — `MARKETING_SERVE_BUILD=1` (CI) sert le build de production : c'est le rendu que recoivent
        // les visiteurs, et il hydrate bien avant `nuxt dev`. En local le defaut reste `nuxt dev`.
        command: process.env.MARKETING_SERVE_BUILD === '1'
            ? `PORT=${ new URL(MARKETING_BASE_URL).port || '3000' } node packages/marketing/.output/server/index.mjs`
            : 'NUXT_IGNORE_LOCK=1 npm run dev -w @origam/marketing',
        cwd: REPO_ROOT,
        // ⛔ Must follow `baseURL`, never a hardcoded :3000. With
        // `reuseExistingServer: true`, a probe on :3000 that finds ANOTHER
        // worktree's dev server (there are ~55 of them) returns "reuse" while
        // the specs hit `MARKETING_BASE_URL` — or worse, the specs hit :3000
        // and measure a neighbour's build. Same trap as the :6006 Histoire
        // one documented in CLAUDE.md. #836.
        url: MARKETING_BASE_URL,
        env: {
            NUXT_ADMIN_PASSWORD_HASH: process.env.NUXT_ADMIN_PASSWORD_HASH ?? ADMIN_PASSWORD_HASH,
            NUXT_SESSION_PASSWORD: process.env.NUXT_SESSION_PASSWORD ?? randomBytes(32).toString('hex')
        },
        reuseExistingServer: true,
        timeout: 120_000
    }
})
