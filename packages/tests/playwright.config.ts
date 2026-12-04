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
    // #1131 — verte 4/4 (E2E_STATIC=1, chromium, port isole) ; temoin de non-regression : l'oklab() transitoire n'est PAS reproduit en navigateur, la spec ne l'a jamais vue rouge.
    // #1328 — verte 21/21 apres bascule du temoin inverse ; A/B : rouge (12px) sans `:where(&)`, E2E_STATIC=1, chromium, port isole.
    // #1304 — inscrite apres verification A/B (rouge sur le parent, vert avec le correctif), E2E_STATIC=1, chromium.
    // #1317 — verifiee verte avant inscription (E2E_STATIC=1, chromium, port isole).
    // #1325 — rouge sur le parent (4 paires d'etiquettes X qui se touchent a 320px), verte avec la decimation ; A/B, E2E_STATIC=1, chromium, port isole.
    // #1324 — verifiee verte avant inscription : 34/34 (E2E_STATIC=1, chromium, port isole) ;
    // A/B : 34/34 rouges sur `origin/develop` (viewBox fige), stories reconstruites des deux cotes.
    // #1222 — verifiee verte et stable avant inscription : 10/10 (--repeat-each=5, E2E_STATIC=1, chromium, port isole).
    // #1086 — verifiee verte et stable avant inscription : 15/15 (--repeat-each=5, E2E_STATIC=1, chromium, port isole).
    // #1097 — verifiee verte et stable avant inscription : 13/13 puis 65/65 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    // Avant le correctif (mesure sur le parent) : cursor `pointer`, remplissage violet de marque, `plain` a 0.7.
    // #1555 — 4/4 puis 20/20 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole ; rouge sur le parent (9999px sur Btn, BtnGroup, BtnToggle).
    // #1179 — verifiee verte et stable avant inscription : 9/9 puis 45/45 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'code-group.spec.ts',
    // #1715 — verifiee verte et stable avant inscription : 12/12 puis 60/60 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    'figure.spec.ts',
    'controls-loading-no-skeleton.spec.ts',
    // #1101 — textTransform cable sur Title / TextMask / Blockquote : 2 tests
    // chacun, 50/50 sous `--repeat-each=5 --workers=3`. Rouge pour la bonne
    // raison (style calcule reste `none`) quand la ligne SCSS est retiree.
    'title-text-transform.spec.ts',
    'blockquote-text-transform.spec.ts',
    // #1119 — fontStyle cable sur Title / TextMask (Blockquote le lisait deja).
    // #1152 — Variants « Events - update:hover » (Btn, BreadcrumbItem,
    // BracketMatch, BracketCompetitor, Sheet) : 5/5 puis 25/25 sous
    // `--repeat-each=5`, E2E_STATIC=1, chromium, port isole. Ne voit pas le
    // warning (build de prod) — le verdict est dans le TU et e2e-playground.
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
    // #1244 — jetons d'opacite de survol (ListItem, ExpansionPanelHeader) ; rouge a HEAD~1.
    'alert.spec.ts',
    // #1307 — verte avant inscription (Chromium, E2E_STATIC=1, port isole) ; rouge sur le parent.
    'alert-rest-state.spec.ts',
    // #1654 — verte avec le correctif, rouge sur le parent (Chromium, E2E_STATIC=1, port isole).
    'alert-status-surface.spec.ts',
    // #1744 — rouge sur le parent (54 / 56), verte 65/65 avec le correctif (Chromium, E2E_STATIC=1, port isole).
    // #1357 — Echap pris en compte des l'ouverture ; rouge sur le parent.
    // #1454 — Drawer temporary : aria-modal, piege a focus, Echap, retour du focus ; rouge sur le parent.
    // #1177 — conteneur du ripple : absolu, clippe, hote inchange ; rouge sur le parent (position: static).
    // wave 2
    'kbd.spec.ts',
    // #1591 — souris x/y par plan, linear, tactile, reduced-motion ; rouge sur develop (3/5), verte 15/15 sous `--repeat-each=3`, E2E_STATIC=1, chromium, port isole.
    'parallax-origin.spec.ts',
    // wave 3
    /* Promu 2026-09-30 apres #938 : il attendait 45s un `aria-controls` qui
     * n'existait pas — trois attributs du contrat combobox etaient morts sur
     * tout OrigamSelect (`aria-expanded` fige, `controls` et
     * `activedescendant` jamais poses). Corrige en `58a445b06`, le fichier
     * passe en 5,9s et tient 25/25 en --repeat-each=5, meme a load 35,8.
     * L'instabilite a donc ete TRAITEE, pas contournee : c'est ce que la
     * ROADMAP (l. 415-416) demande avant toute entree dans cette liste. */
    // wave 4
    'clipboard.spec.ts',
    'code.spec.ts',
    'empty-state.spec.ts',
    // wave 5
    'blockquote.spec.ts',
    'skeleton.spec.ts',
    'skeleton-group.spec.ts',
    'watermark.spec.ts',
    // wave 6 — specs réconciliées (drift variant-title résolu, commit 8bbe9ca4).
    // Flakiness cold-start mitigée en CI (workers=1, retries=1) ; durcissement +
    // ajout des specs -debug et des 12 specs complexes suivis dans le ticket DS #9.
    'app.spec.ts',
    'toolbar.spec.ts',
    'parallax.spec.ts',
    // #859 — direct-typing wiring, verified stable (--repeat-each=5, 30/30)
    // #1267 — tokens kv de DataList : defauts inchanges + effet mesure par token.
    'data-list-kv-tokens.spec.ts',
    // #1128 — le <dl> ne peint plus de surface (fond transparent, couleur heritee, overflow visible). RED/GREEN mesure.
    // #1245 - jetons typo des en-tetes Table/DataTable : defauts inchanges + effet.
    // wave 7 — contrôles de story pour les 16 props directionnelles câblées
    // en 249ac7d1. Vérifiée verte sur chromium + firefox + webkit.
    // wave 8 — #614. Sans cette entree, la spec ne tourne PAS en CI
    // (`E2E_GREEN_ONLY=1`) et le defaut clavier qu'elle epingle repasserait
    // sans bruit, exactement comme il avait survecu a 35/35 verts sur
    // `tabs.spec.ts`. Verifiee 6/6 sur chromium, `E2E_STATIC=1`.
    'inline-edit-keyboard-actions.spec.ts',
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
    // wave 15 — #1093, #1094, #929. `wrap` (la prop n'existait pas), hauteur de
    // `OrigamBtn` devenue un minimum, `--origam-btn---padding-block` enfin lu.
    // Rejouée contre `origin/develop` : les 4 tests « [rouge avant] » rougissent,
    // les 2 témoins restent verts des deux côtés.
    // #1261 — verifiee verte et stable avant inscription : 5/5 sous `--repeat-each=5`, E2E_STATIC=1, chromium, port isole.
    // wave 15 — #1095. `block` ne grandit plus sur l'axe principal d'un parent flex
    // en colonne (`flex: 0 0 auto` + `width: 100%`). Rejouee contre `origin/develop` :
    // les 4 tests « [rouge avant] » rougissent, les 4 temoins restent verts.
    // #1168 — le libellé d'un `<a class="origam-btn">` était collé en haut de la
    // boîte depuis #1094 (`height: auto` + `min-height`, racine `inline-block`).
    // Rejouée contre le commit parent : les 2 tests « [rouge avant] » rougissent
    // (35 `<a>` décentrés de 4 à 21 px), les 3 témoins restent verts des deux
    // côtés. `E2E_STATIC=1`, chromium, port isolé.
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
    // #1424 — ids uniques dans le sandbox Histoire (harnais : idPrefix par app) ; verte (E2E_STATIC=1, chromium, port isole) ; rouge sans histoire.setup.ts corrige.
    // #1745 — rouge sur le parent (Pagination rounded, Chart border), verte avec le correctif : 47/47 avec pagination.spec et chart.spec (E2E_STATIC=1, chromium, port isole).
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
