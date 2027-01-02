# Architecture guards

Eight static-analysis checks over `packages/ds/src` that turn architecture
rules already written in `CLAUDE.md` into something the CI actually enforces.
None of them existed before this branch — every rule below was previously
"ask nicely in the doc and hope," which is why the debt they describe
(40+ misplaced declarations, 63 missing instance types, 71 mis-named files
across two guards) accumulated in the first place.

**These guards do not fix anything.** They stop the four specific problems
below from getting worse. The existing debt is grandfathered in a baseline
(see below) and is somebody else's ticket to clean up.

## Run locally

```bash
npm run guards -w origam                      # the whole suite (recount it — never quote a number from a doc)
npm run guards:self -w origam                 # the guards' OWN detectors (see below)
npm run guards:declarations -w origam         # guard 1 only
npm run guards:variant-css -w origam          # guard 2 only
npm run guards:instance-types -w origam       # guard 3 only
npm run guards:naming -w origam               # guard 4 only
npm run guards:unconsumed-props -w origam     # guard 5 only
npm run guards:emits-completeness -w origam   # guard 7 only
npm run guards:no-usedefaults -w origam       # guard 8 only
npm run guards:token-var-channels -w origam   # guard 13 only
npm run guards:token-var-channels-marketing -w origam   # guard 30 only
npm run guards:dead-handlers -w origam        # guard 14 only
npm run guards:function-as-value -w origam    # guard 19 only
npm run guards:id-forwarding -w origam        # guard 15 only
npm run guards:unemitted-declarations -w origam  # guard 18 only
```

No build step required — every guard parses `.vue`/`.ts`/`.scss` source
text directly. The full suite runs in under two seconds.

### `guards:self` — and where a self-test must live (#964)

A guard whose extractor has regressed goes **quiet**, and a silent detector
and a clean repo produce the same green. So a green `guards` means nothing
without `guards:self`, which runs the guards' own detectors.

`run-all-selftests.mjs` **discovers** that list rather than holding one —
a hand-maintained list is exactly how a detector ends up orphaned. It reads
three levels, and a `*.selftest.mjs` must live in one of them:

| level | what lives there |
|---|---|
| `scripts/guards/` | the self-test of a guard, next to the guard |
| `scripts/guards/lib/` | the self-test of a scanner, next to the scanner |
| `scripts/analysis/` | the self-test of a campaign scanner |

⛔ **Until #964 only `lib/` was read**, so five self-tests at the `guards/`
level were invoked by *nothing* — not the runner, not CI, not an npm script.
Their only "references" were the `Run: node …` lines in their own headers.
Among them was `token-var-channels`, the most-used guard in the repo. The
recap printed "17/17 green" while ignoring five detectors, which is the false
green one storey up: the casualty is the guarantee itself.

Writing one somewhere else now **fails the runner before it executes
anything** — `findOrphanSelftests` walks all of `scripts/` and refuses any
self-test the discovery would miss. That check found a sixth orphan the ticket
had not listed (`analysis/inspection-harness.selftest.mjs`); adding
`analysis/` to the read levels is a deliberate scope decision, documented at
`DISCOVERED_LEVELS` in `lib/selftest-discovery.mjs` and reversible by
deleting that one entry.

## The guards

| # | Script | Rule | Baseline size |
|---|---|---|---|
| 1 | `no-declarations-in-vue.mjs` | No `interface`/`type`/`enum`/exported `const` declared inside a `.vue` | 12 |
| 2 | `no-variant-css.mjs` | No DS-shipped CSS rule targets a `--variant-*` class; no `!important` inside one (ADR-005 D3) | 36 |
| 3 | `instance-types.mjs` | Every `Origam{Name}.vue` has a matching `TOrigam{Name} = InstanceType<typeof Origam{Name}>` under `src/types/` | 63 |
| 4 | `file-naming.mjs` | `enum`/`type` filenames resolve (by longest-prefix match) to a real component name | 21 |
| 5 | `unconsumed-props.mjs` | Every declared prop reaches the render or the behaviour — the project's "bug n°1", a documented prop that silently does nothing | 1663 |
| 6 | `raw-props-usage.mjs` | `_props` may only feed `useDefaults()` | 0 |
| 7 | `emits-completeness.mjs` | Every REACHABLE `update:*` — including those a relay composable emits on the component's behalf — is declared by its emits interface | 5 |
| 8 | `no-usedefaults-in-components.mjs` | No component calls `useDefaults()` — the ADR-005 resolver already merges theme and provider defaults into `instance.props` | 0 |
| 9 | `layer-folders.mjs` | Every sub-folder of the six declaration layers names a real component, or is `Commons` | 0 |
| 10 | `seed-source-paths.mjs` | Every `source_file` / `sourceFile` in the marketing seed points at a file that exists | 82 |
| 11 | `comment-format.mjs` | No comment block is ADDED outside the repo's block format (per-file counts, total may only fall); `/** … */` is allowed on a member or an exported symbol (#367) | 0 blocks |
| 12 | `single-manager-tree.mjs` | One package manager per tree: no mix of npm / pnpm / yarn markers in `node_modules/`, no physical copy in a pnpm tree, no duplicate `name@version` (root + workspace) in a hoisted tree (#382, #1954) | 0 |
| 13 | `token-var-channels.mjs` | Every `var(--origam-…)` a component reads is emitted by the token pipeline, or synthesised locally — and (secondary, non-fatal-by-default in spirit but still baselined) every emitted var is read by at least one component | 1275 dead / 1588 dormant |
| 14 | `dead-handlers.mjs` | A `v-on` binding (`@click`, `@keydown`, …) must CALL the handler it names — not just reference it as an unused operand of `&&`/`\|\|`/`?:`, or via a `withModifiers`/`withKeys` call whose return value is discarded | 6 |
| 15 | `id-forwarding.mjs` | **Two halves.** (a) SHADOWING: a bare `const {id, ...} = useStyle(xxxStyles)` (no `() => props.id` second argument) must not be the value an unshadowed `:id="id"` template binding resolves to — the generated stylesheet id silently wins over the consumer's prop. (b) REACH (#633): a component declaring an `id` prop must carry that id to SOME rendered node — root or descendant, directly or through a whole-props channel. A DERIVED value (`` `${id}-messages` ``) does not count, nor does a `<slot v-bind>` payload, nor a `useStyle()` id from a one-argument call. Pinned by 29 fixtures run BEFORE the sweep | 3 |
| 16 | `t-fallback.mjs` | (undocumented in this table — see the script header) | — |
| 17 | `composable-setup-reads.mjs` | (undocumented in this table — see the script header) | — |
| 18 | `unemitted-declarations.mjs` | Every emit DECLARED by `IXxxEmits` — its full `extends` chain resolved — must actually be EMITTED (literally, or by a known relay composable): the inverse of guard 7 | 35 (21 components) |
| 21 | `prop-shadowing.mjs` | A module-scope `const`/`let`/`function` bearing the name of a DECLARED prop (full `extends` chain resolved) shadows that prop in the template, which reads bare names. Only two provably-harmful shapes are raised: **A** the prop is read nowhere in the script (dead prop), **B** the bare name feeds a user-facing TEXT attribute (`aria-label`, `title`, `placeholder`, …) and the local does not carry the prop's value. 49 of the 66 raw shadowings in the catalogue are deliberate derivations and are deliberately NOT raised | 4 |
| 22 | `class-fallthrough.mjs` | Declaring `class` as a prop REMOVES it from `$attrs`, so Vue's automatic attribute fallthrough stops and the component owes a MANUAL re-bind. Any component whose props interface declares `class` transitively must read it back — `props.class` (the conventional shape: last entry of `rootClasses`), `$props.class` / `v-bind="$props"` in the template, or a `filterProps(props, [...])` whose explicit exclusion array omits `'class'`. AST-based, so a mention in a comment or a string does not count. Covers `class` only, not `style` — see the lib header for the measured reason | 0 |
| 19 | `function-as-value.mjs` | A name bound to a function LITERAL in a component's own `<script setup>` must not be used where the code consumes a VALUE — interpolated (`{{ fn }}`), used as a condition (`v-if="fn"`, operand of `&&`/`\|\|`/`!`/`?:`), or compared (`fn === x`, `deepEqual(x, fn)`): the mirror image of guard 14 | 0 |
| 25 | `vrt-lockstep.mjs` | `packages/tests/vrt/vrt-docker.sh` and the `vrt` job of `.github/workflows/ci.yml` pin the same Playwright image (checked against the version `package-lock.json` resolves, not the `^` range in `package.json`) and run the same ordered `npm` recipe. The script's own header already asserted this lockstep; nothing verified it. CI does not execute the script — it replays the steps inline — so only a local run exercises it, which is how a deleted `tokens:build` survived in it for over two weeks (#606). `pnpm config set …` is excluded as container plumbing; the exclusion list is one entry and pinned by the self-test | 0 |
| 26 | `unitless-zero-in-calc.mjs` | A custom property set to a UNITLESS `0`, read as an ADDITIVE term of a `calc()`/`min()`/`max()`/`clamp()` that also carries a length or percentage literal. `0` is a `<number>`, `<length> + <number>` is illegal, and the browser discards the WHOLE declaration — not the offending term. With `var()` the failure lands at computed-value time, AFTER the declaration has won the cascade, so it ERASES the previous value instead of yielding to it (measured: `calc(36px + var(--x:0))` → `auto`, not the 7px witness underneath). Three occurrences before the guard (`OrigamRow`, `OrigamBtnGroup`, then #568's sweep found three more), none caught by a red test — jsdom's `getComputedStyle` never resolves `var()` and fabricates `16px`. Multiplicative operands are deliberately NOT raised: `calc(var(--depth, 0) * 16px)` REQUIRES a unitless number | 5 |
| 27 | `token-twins.mjs` | Each token sheet `src/assets/css/tokens/{n}.css` is BYTE-IDENTICAL to its SCSS twin `src/assets/scss/tokens/_{n}.scss`, header comment included. The root `CLAUDE.md` has always stated the rule; nothing checked it. #794 is what that cost: `dark.css` carried a `@media (prefers-color-scheme: dark)` block of ~2730 declarations that `_dark.scss` did not, and `main.css` — the file the `./styles` export resolves to, i.e. the entry a consumer gets by default — is COMPILED FROM THE SCSS. The published bundle therefore had no automatic dark mode at all, while the CSS file, `main.scss`'s own header comment and the Multi-theme section of `CLAUDE.md` all three said otherwise. Measured in Chromium: OS dark, no `data-theme` → `rgb(255, 255, 255)`. Byte identity rather than "equivalent declarations" on purpose — the four pairs are already identical, a textual diff points at a line, and the rule becomes impossible to satisfy by halves. A looser comparison would have let exactly #794 through, since it is a divergence of STRUCTURE, not of values | 0 |

| 28 | `ts-token-refs.mjs` | Every `var(--origam-…)` **assemblé en TypeScript** (fichiers `.ts`/`.mts` et blocs `<script>` des SFC) doit nommer un token qu'une feuille déclare, ou porter un repli. Guard 13 lit les blocs `<style>`, guard 26 lit les feuilles ; ni l'un ni l'autre n'évalue du TS — c'est par là que #813 est passé (`useElevation` émettait `var(--origam-shadow---2xl)`, aucune feuille ne le déclare, 27 gardes verts). Le nom n'est même pas grep-able : `var(${SHADOW_TOKEN_PREFIX}${rung})`. Le détecteur ÉNUMÈRE les environnements concrets (paramètres à type union de littéraux — `` type T = `${ENUM}` `` compris —, variables de boucle, rappels `.map`/`.find`, gardes `X.has(v)` / `X.includes(v)`), puis rejoue le gabarit **un chemin d'exécution à la fois** : une évaluation compositionnelle perdrait la corrélation entre `rung` et sa table de repli et fabriquerait des références qui n'arrivent jamais. Deux directions, deux baselines : canal mort (nom calculable, jamais déclaré) et nom non calculable sans repli | 20 + 6 |
| 29 | `theme-channel-confiscation.mjs` | Un composant qui redéclare, **sur une règle toujours active**, un token que les feuilles déclarent déjà rend ce canal **inatteignable par tout `IOrigamTheme` de marque** (#607, #569). Une custom property est substituée sur l'élément QUI LA DÉCLARE, et l'héritage depuis `[data-theme="brand-x"]` perd contre n'importe quelle déclaration directe — la spécificité n'entre même pas en jeu. Deux formes : un `<style scoped>`, et un `<style>` NON scopé portant `:root` (injecté APRÈS les feuilles, donc gagnant par l'ordre source). C'est le défaut le plus silencieux de la campagne : **tous les indicateurs disent que ça marche** — `token-var-channels` vert dans les deux sens, type-check vert, aucun test rouge. Le détecteur ne lève que l'intersection de deux conditions : (a) la règle est posée sur CHAQUE instance — sélecteur sans condition, ou modificateur égal à la valeur par défaut de la prop dans `withDefaults` (`&--density-default` sur un composant qui déclare `density: DENSITY.DEFAULT`) ; (b) la valeur scopée résout EXACTEMENT celle de la feuille, chaîne de `var()` déroulée, ce qui rend le retrait sans effet visuel. Une règle portée par un modificateur que le consommateur doit demander (`&--rounded-large`) est la logique PROPS-FIRST et n'est PAS levée ; une règle toujours active dont la valeur DIFFÈRE est bien un canal mort mais la retirer change le rendu — c'est un arbitrage, pas un correctif, et le garde s'arrête là. Mesure navigateur A/B contre le commit parent sur `--origam-btn---density`, épinglé à `0px` par `.origam-btn--density-default` (classe posée sur CHAQUE bouton) : thème à `24px` → avant `0px`/28px, après `24px`/52px ⛔ **Limite connue (#974) : la garde résout contre UNE seule table de tokens, celle du rung par défaut.** Elle compare un point, la vérité est une courbe. Une déclaration qui répète la valeur par défaut tout en divergeant à un autre rung (densité, taille, gouttière, mode, identité) est donc **rarement signalée par accident, jamais prouvée portante** : (1) le poids de cascade — `--origam-btn---density: 0px !important` ressemble à la feuille (`0px`), mais bat `&--density-comfortable { --origam-btn---density: 8px }` que ADR-005 pose sur tous les boutons d'un thème ; (2) la valeur dérivée — `OrigamRow` pose `--origam-col---padding-*: calc(var(--origam-row---gutter) / 2)`, égal à `12px` à la gouttière par défaut (`24px`), mais `gutter="none"` la ramène à `0px`. Avant d'ouvrir un « faux positif » sur ce garde : la comparaison de chaînes `'0px !important' !== '0px'` est un refus **explicite et testé** (#902 / PR #973), pas un oubli. Rendre la garde plus agressive est écarté (un faux positif pousse à baseliner du code correct). L'ampleur de l'angle mort (combien de déclarations coïncident au rung par défaut et divergent ailleurs) n'est **pas mesurée** : elle demande de résoudre les tokens sous plusieurs états, ce que rien ne fait aujourd'hui. | 36 |
| 30 | `token-var-channels-marketing.mjs` | Jumeau marketing du garde 13. Toute variable `var(--origam-…)` que **`packages/marketing`** lit doit être déclarée soit dans une feuille de tokens du DS, soit dans la couche marketing elle-même (`assets/css/**.css`, `assets/scss/*.scss`, un `<style>` de `.vue`, ou une clé d'objet `'--origam-x':` dans `themes/*.ts`). Le garde 13 ne balaie que `packages/ds/` — le site marketing, plus gros consommateur de tokens du dépôt et sa vitrine, était hors périmètre. C'est par là que #958 est passé : **841 lectures mortes sur 52 noms distincts**, dont 151 sur `--origam-font-family---mono` / `--origam-font-size---base`, deux noms qui n'existent nulle part (tiret simple là où la grammaire veut `__`, et un échelon `base` absent de l'échelle). Chaque lecture portait un repli littéral, donc la page était belle et le canal de thème mort. Le **verdict** est délégué à `analyseChannels` du garde 13 (aucun doublon) ; seule la COLLECTE diffère, sur trois points qui interdisaient d'élargir simplement le périmètre : l'ensemble émetteur est double (le marketing déclare légitimement ses propres `--origam-…`), la portée de ces déclarations est GLOBALE (`_shared.css` à `:root:root`) et non locale au fichier comme un `<style scoped>` du DS, et les consommateurs ne sont pas que des `.vue`. ⛔ La direction « dormant » n'est PAS reprise, délibérément : « ce token du DS n'est lu par personne » est un défaut dans une bibliothèque publiée et le cas NORMAL chez un consommateur. Deux sous-classes étiquetées : **44** lectures **sans repli** (la déclaration entière est jetée par le navigateur — rendu réellement cassé) et 248 avec repli (canal mort, rendu OK) | 292 |
| 32 | `marketing-server-leak.mjs` | Aucun fichier **client** de `packages/marketing` (`src/pages`, `components`, `composables`, `layouts`, `middleware`, `plugins` hors `*.server.ts`, `services`, `app.vue`) n'atteint, **transitivement**, du code serveur : un fichier de `server/` ou `scripts/`, un fichier qui importe TypeORM / `pg` / `reflect-metadata` / `h3` / `nitropack` / `node:*` à l'exécution, ou un des onze anciens `server/utils` listés (`db`, `admin-auth`, `reference-cache`…). Depuis #1255 ces utils vivent à plat dans `src/utils` : plus aucun dossier ne dit « serveur », seul ce garde l'interdit. La chaîne complète (racine → … → fichier serveur) est imprimée, car le fautif est souvent une const partagée à deux sauts. Les `import type` sont ignorés (effacés à la compilation). Fichiers énumérés par l'index du dépôt (`listRepoFiles`). Pas de script npm dédié (le manifeste du DS est une surface publiée) : `node packages/ds/scripts/guards/marketing-server-leak.mjs` | 0 |
| 33 | `one-file-per-surface.mjs` | Un fichier `*.interface.ts` déclare au plus UNE interface distincte par macro (`defineProps` / `defineEmits` / `defineSlots`) parmi celles que les composants lui passent réellement, et un fichier `*.composable.ts` exporte au plus UN hook `use*` (les surcharges d'un même nom comptent une fois). Une surface partagée par N composants (`ITransitionProps`) reste UN fichier ; deux composants aux surfaces différentes ne partagent pas un fichier (#364, prérequis du découpage en modules #14). Ne résout que les types déclarés dans `src/interfaces/` ; le nombre de types non résolus est imprimé dans le verdict. Pas de script npm dédié (le manifeste du DS est une surface publiée) : `node packages/ds/scripts/guards/one-file-per-surface.mjs` | 0 |
| 34 | `no-barrel-imports.mjs` | Aucun fichier de `packages/ds/src` n'importe par un `index.ts` interne (barrel de couche `enums/`, de famille `components/Btn/`, de ressources `assets/locales/`…) : on importe le fichier qui définit le symbole (#366). Mesuré sous #366 : avec les arêtes de barrel le graphe d'exécution contient un cycle de 138 fichiers, sans elles il est acyclique — c'est la classe de bug du ColorPicker (`HSVtoRGB` capturé à `undefined` selon l'ordre d'entrée). Détection par RÉSOLUTION du specifier (dossier à `index.ts` ?), guillemets simples ou doubles, import multi-ligne, `export … from`, `import()`, alias `@/`. Tolérés : les fichiers à la racine de `src/` (entrées publiques `origam.ts`…), un `index.ts` qui se ré-exporte vers le BAS, `import type * as X` (espace de noms pour `keyof typeof`, effacé à la compilation). Fichiers énumérés par l'index git. Pas de baseline | 0 |
| 35 | `baseline-growth.mjs` | Aucun fichier de `baseline/` ne grossit par rapport au merge-base avec `origin/develop` (surchargeable : `BASELINE_GROWTH_BASE`) (#1023). Le garde de chaque famille rend vert un ID ajouté à la baseline ; sans ce contrôle, « dette héritée » et « dette que je viens de créer » sont indiscernables (#1013 : 8 entrées ajoutées contre un arbitrage du propriétaire, CI verte). Compare le NOMBRE d'entrées (clés pour `comment-format.json`), un fichier nouveau compte pour toutes ses entrées. **Dérogation** : un trailer de commit `Baseline-Growth: <fichier sans .json> — <raison>` dans `merge-base..HEAD`, par fichier, imprimé en `WAIVED` — jamais silencieux. Une réduction reste silencieuse. Ref de base introuvable = échec (la CI du job `architecture-guards` fait `fetch-depth: 0`). Limite : compte, pas ensemble — remplacer N entrées par N autres passe | 0 |
| 36 | `package-boundaries.mjs` | `src/` reste découpable en paquets de la 3.0.0 (#1709), selon la table `scripts/packages.mjs` : chaque famille de composants y figure une seule fois, un paquet ne dépend que de paquets déclarés au-dessus de lui, et un fichier n'importe que son paquet ou ceux dont son paquet dépend (`import type` compris, car il finit dans les `.d.ts`). Tout ce qui n'est pas une famille est dans `core`, `Commons/` compris : un fichier dont le code partagé a besoin va dans `Commons/`. Ne regarde pas les barrels de couche, que le build répartit. Pas de baseline | 0 |

### Guard 13 — the token pipeline can break silently, and nothing else watches for it

Written for issue #435: a BEM child key containing a hyphen breaks the
token→CSS-var naming transform. `table.cell.border-color` compiles to
`--origam-table__cell---border-color` (correct); `table.header-cell.border-bottom-color`
— same JSON shape, hyphenated child key — compiles to the flattened
`--origam-table---header-cell-border-bottom-color`. The component's SCSS
reads the BEM form, the pipeline emits the flat form, and `var(--x, fallback)`
never errors — it just silently uses the hardcoded fallback forever. Nothing
in this repo's test suite exercises a component through its CSS-variable
channel; every existing spec drives behaviour through props, so this class
of defect has no other detector.

Writing this guard surfaced a second, larger, DIFFERENT root cause: **10**
files under `packages/ds/tokens/component/` — including a fully authored
`empty-state.json` and `chart.json` — declare at least one token whose
top-level JSON key never appears as a `--origam-{key}` prefix anywhere in
the generated stylesheets (`grep -c empty-state src/assets/css/tokens/*.css`
returns 0 everywhere). `packages/ds/tokens/$themes.json` selects only 105 of
the 110 physical files under `tokens/component/`; those 10 are simply never
fed to the build (the other 5 unselected files declare zero tokens, or their
top-level key differs from the filename and IS emitted under its real
prefix — `bottom-nav.json`'s key is `bottom-bar`, which produces 665 lines —
so counting by filename overstates the defect; counting by top-level key
does not). See issue #436 for the audited list. Same externally observable
symptom (a dead channel), unrelated cause (a missing source-set
registration, not a naming-transform bug) — this guard does not
try to tell the two apart, it only tells you the channel is dead and lets a
human pick the fix.

**Classification, not a single count.** A var read with NO fallback and
never emitted is unambiguously broken — the declaration it's used in is
simply dropped (measured: 87 in the current baseline). A var read WITH a
fallback and never emitted renders correctly today and MAY be a deliberate
extension point rather than a bug — EmptyState's typography vars are the
concrete example: every one falls back to a real value and the component
looks right on screen (measured: 1188). Both sub-classes share one
violation-id space (the point is "this channel carries no token pipeline
output", full stop) so the baseline can only shrink, but the printed detail
line always names the sub-class so nobody force-adds a token nobody asked
for.

**Local CSS-variable synthesis is excluded, not flagged.** Several
components declare a `--origam-{component}---resolved-*` (or `--bg-base` /
`--fg-base`) custom property inside their OWN `<style>` block, seeded from a
real token read, then consume that local name elsewhere in the same block
(Pagination's derived hover/active rungs; EmptyState's per-density
indirection layer). That name is a CSS-level `let` binding, not a token, and
will never appear in the generated stylesheets on purpose. A name declared
as a LHS anywhere in the SAME FILE's `<style>` content is excluded from
dead-channel detection — scoped per-file, not repo-wide, so an unrelated
component's local variable of the same name can never mask a genuinely dead
cross-component reference.

**Reverse direction, tracked on its own baseline.** A var the pipeline emits
that no `.vue` reads anywhere is dead weight shipped in every stylesheet —
real, but categorically quieter than a broken channel (nothing looks wrong,
it's pure bytes). 1588 measured. Reported and baselined separately so it
cannot grow unnoticed either, without conflating its urgency with the
broken-channel count.

**Mutation-verified.** `token-var-channels.selftest.mjs` proves the detector
is sensitive to the actual regression shape, not just to its own curated
fixtures: it starts from a stylesheet where a read resolves cleanly, renames
ONE emitted declaration to the exact flattened form #435 measured, and
asserts the guard flips from 0 violations to exactly 1, on exactly the
mutated name. A selftest that only checks fixtures can pass while the
detector itself is inert; the mutation cannot.

### Guard 30 — le garde 13 posait la bonne question au mauvais périmètre

Écrit pour #958. Le garde 13 vérifie depuis #435 que toute variable lue est
déclarée quelque part — mais **seulement dans `packages/ds/`**. Le site
marketing, qui est à la fois le plus gros consommateur de tokens du dépôt et
la démonstration publique qu'on thème origam par ses canaux, n'était regardé
par personne. Mesuré sur `develop` @ `198853216` : **841 lectures mortes, 52
noms distincts**, là où le ticket en avait recensé 151 sur 2 noms.

Le défaut est invisible par construction, et il l'est de deux façons
différentes :

- **avec repli** (`var(--x, 1rem)`) — le repli peint, *toujours*. La page est
  belle, la valeur est juste, et seule la capacité à la thémer a disparu. Un
  thème de marque qui règle sa police monospace ne change rien.
- **sans repli** (`var(--x)`) — le navigateur jette la déclaration ENTIÈRE.
  Le rendu est réellement cassé, sans erreur console ni test rouge. 44 des
  292 canaux baselinés sont dans ce cas.

⛔ **Le père de #958 est la grammaire, pas la distraction.** Les vrais noms
séparent le bloc BEM par un DOUBLE TIRET BAS (`--origam-font__size---md`) ;
le marketing écrivait un tiret simple. Les deux orthographes y coexistaient,
la correcte minoritaire — 10 occurrences contre 87 — signature d'une faute de
frappe propagée par copier-coller, pas d'une convention locale.

⚠️ **L'échelon retenu n'est pas celui que le ticket proposait, et c'est une
mesure qui l'a décidé.** Le ticket suggérait `--origam-font__size---md` pour
remplacer `--origam-font-size---base`. Or `primitive.css:98` pose
`--origam-font__size---md: 0.875rem`, tandis que le repli effectivement rendu
par les 64 lectures était `1rem` — c'est-à-dire l'échelon **`lg`**
(`primitive.css:99`). Substituer `md` aurait rétréci le texte de 12,5 % dans
27 fichiers en croyant faire un renommage. Un renommage de token se vérifie
en mesurant la valeur, jamais en lisant le nom.

**Mutation-verified, dans les deux sens.** `lib/marketing-token-scan.selftest.mjs`
part d'un arbre où tout résout proprement, puis mute le séparateur de bloc —
d'abord côté DÉCLARATION, ensuite côté LECTURE (le cas réel de #958) — et exige
que le verdict bascule de 0 à exactement 1 violation à chaque fois. Le
parcours de l'arbre est également prouvé à l'exécution, sur un vrai
répertoire temporaire portant un `node_modules` piégé : vérifier que
`IGNORED_DIRS` contient les bons noms ne prouverait pas que le parcours le
consulte encore.

### Guard 14 — a `v-on` that references a handler is not the same as one that calls it

Written after the #432/#434 component inspection found the same mistake
spelled five different ways across five unrelated components, none of them
caught by any existing tool:

```
OrigamProgressLinear   @click="clickable && handleClick"
OrigamDatePicker       @click="!viewModeIsMonth ? handleClickDate : undefined"
OrigamChip             @keydown="isClickable && !isLink && handleKeydown"
OrigamListItem         @keydown="isClickable && !isLink && handleKeyDown"
OrigamDataTableRow     withModifiers(() => toggleSelect(row), ['stop'])
                        — a bare statement inside a handler body, return discarded
```

**Verified against the real compiler, not reconstructed from memory.**
`vue/compiler-sfc`'s own `compileTemplate()` was used to inspect the actual
generated code for each shape before writing the detector. Vue special-cases
exactly ONE shape — the whole `v-on` expression being a bare member-expression
path (`handleClick`, `foo.bar`) — and auto-generates a guarded call for it.
Every other shape compiles to `$event => (EXPR)`; `EXPR` is evaluated for its
value and the DOM discards an event listener's return value. So
`clickable && handleClick` evaluates to the function `handleClick` itself
when `clickable` is true, hands it to nobody, and nothing happens. Same
mechanism for a ternary branch, same for `withModifiers(...)` called bare (it
returns a NEW guarded function that is then never invoked either).

**The one correct shape is the main false-positive to avoid**, per the task
brief that produced this guard: `@click="handleClick"` alone is the sole
Vue-blessed bare reference and must never be flagged. The detector's root
check is structural — is the WHOLE `v-on` expression a bare identifier /
member-expression / function literal / already-invoked call? — before it
ever looks for a dangling reference inside a `&&`/`||`/`?:`.

**Precision comes from a cross-reference, not a blanket scan.** Flagging
every `&&`/`?:` in every template would drown the four real defects in noise
— `isOpen && somethingThatIsNotAFunction` is completely ordinary Vue code.
The detector only flags an operand that is a bare reference to a name
actually **declared as a function** in that same component's own
`<script setup>` (a `FunctionDeclaration`, a `const x = () => {}`, or a name
destructured from a composable call). `withModifiers`/`withKeys` bare calls
are the one exception that doesn't need this cross-reference — those two
names are always Vue's own event-modifier factories, and calling either one
bare, inside a template string, is never correct regardless of what it
wraps.

**Two independent passes, one detector.** The template pass parses
`<template>` via `vue/compiler-dom`'s real parser (not a hand-rolled regex —
see the note in `lib/dead-handlers.mjs::extractTemplate` about why a naive
`<template>…</template>` regex silently truncates at the FIRST nested
`<template #slot>`, which is how the first draft of this guard missed
`OrigamDatePicker` entirely). A second, script-level pass walks every
function body in `<script setup>` for the `OrigamDataTableRow` shape: a bare
`withModifiers(...)`/`withKeys(...)` `ExpressionStatement` whose return value
is neither assigned, returned, nor immediately re-invoked.

**Mutation-verified.** `dead-handlers.selftest.mjs` replays all four real
bugs VERBATIM (not paraphrased) as fixtures and asserts the guard catches
every one, alongside 24 synthetic precision/recall cases covering both
directions. Baseline currently holds the 6 pre-existing violations (Chip,
ListItem, DatePicker, ProgressLinear, and DataTableRow's two `withModifiers`
calls) — all five components were confirmed independently during the #432
inspection (three via a real Vitest mount asserting the handler never fires;
DataTableRow and the two List/Chip keyboard cases by direct source reading
cross-checked against the compiled-code proof above).

### Guard 15 — `useStyle()`'s generated id must not shadow the `id` prop

Written for #381: 16 components destructured `const {id, css, load,
isLoaded, unload} = useStyle(xxxStyles)` — the SAME bare name `useStyle`
uses internally for a GENERATED identifier (`origam-xxx-0`), meant only for
the scoped `<style>` selector it injects. That local `id` shadows the `id`
PROP of the same name, so a template's `:id="id"` silently rendered the
generated identifier instead of what a consumer passed via
`<OrigamXxx id="my-id">`. No type error (both are strings), no runtime
warning — the only signal is reading the rendered `id` attribute, which no
existing guard or snapshot test did.

**Scope, stated plainly.** This is ONE of four #381/#421 mechanisms found
during the campaign, and the only one with a textual shape a static AST
guard can see:

1. **This guard's mechanism** — bare `useStyle` destructure, no
   `() => props.id` second argument, unshadowed `:id="id"` binding. 16 of
   ~20 real occurrences.
2. `filterProps(props, [...])` excluding `id` from what reaches a CHILD
   component that needs it to build its own id (4 occurrences, the
   OrigamPasswordField/TextareaField/FileField/SliderField family, #421).
3. A scoped-slot variable deliberately renamed to dodge homonym confusion
   (`{id: styleId}`) that STILL binds the wrong one downstream
   (OrigamField, per the #381 ticket comment).
4. A real control with no `:id` binding AT ALL (OrigamNumberField's compact
   `<input>`, #421).

Mechanisms 2–4 have no `:id="id"` textual pattern — catching them requires
mounting the component and reading the rendered attribute, which is out of
scope for this guard by construction (same fast, no-build-step, no-DOM
architecture as every other guard here). They were found and fixed by
mounting each of `OrigamInput`'s direct consumers one at a time (#421) —
the same split guard 5 already draws between its static
`unconsumed-props.mjs` check and the runtime `audit:inert-props` sweep in
`packages/tests`.

**Precision from v-slot scope tracking, not a blanket text match.** A naive
`grep ':id="id"'` false-positives on the CORRECT scoped-slot-forwarding
shape: `<origam-input>` exposes its own properly-themed `id` via
`#default="{id, ...}"`, and a consumer template that destructures that slot
scope and rebinds `:id="id"` on a child INSIDE it (OrigamTextField,
OrigamPasswordField, OrigamRatingField's own label, …) is reading the slot
value, not the useStyle homonym. The detector walks the real
`@vue/compiler-dom` template AST tracking every `v-slot` scope that
destructures a same-named `id`, and only flags a binding that is NOT inside
one — this is also why `OrigamRatingField` post-#421-fix is correctly never
flagged even though it has BOTH a root `:id="id"` (resolving to the FIXED
useStyle id) and a nested `#default="{id,...}"`-scoped `:for="id"` in the
same file: two different scopes, both correct, and the detector tells them
apart the same way the Vue runtime does.

**Mutation-verified.** `id-forwarding.selftest.mjs` replays four of the 16
real components' PRE-FIX source verbatim (Alert, Badge — id on a nested
content pill rather than the root, Snackbar — id on a nested
`<origam-overlay>`, Treeview) and asserts the guard catches each, alongside
11 synthetic precision/recall cases covering the shadowing shapes above.
All 16 known occurrences of the SHADOWING shape were fixed in the same
campaign that added this guard, so any future occurrence of that exact shape
is an immediate new violation, not a pre-existing one to triage.

**Second half — REACH (#633).** The guard's original header declared "a real
control with NO `:id` binding at all" out of scope for a static pass. That
was true of the textual shape `:id="id"`, not of the fact: whether ANY
channel carries the consumer id to a rendered node is decidable.
`lib/id-reach.mjs` decides it, and `lib/id-reach.selftest.mjs` — 29 fixtures,
run by the guard BEFORE it sweeps, exactly like `class-fallthrough` — pins
both directions.

⛔ **The three baseline entries are real defects, measured, not a
whitewash.** The runtime companion `npm run audit:id-forwarding -w @origam/tests`
announces `lost 0`; **that zero is wrong**, because its `descendant` verdict
is `html.includes(SENTINEL)` — a SUBSTRING test that any derivative
satisfies. Replayed with an exact `getAttribute('id')` comparison the same
sweep gives root 154 / descendant 33 / **lost 5**. The static half flags 3 of
those 5 with 0 false positives; the two it misses are explained in the
guard's header (one is a downstream consequence of `OrigamInput`, the other a
documented ternary-condition limitation). The product fixes are deliberately
NOT in this PR — tooling and product fixes have different blast radii.

Guard 12 was written after issue #382, and its value is entirely in the
class of failure it covers: one nothing else in this repo can see. A
`npm install` run at the root of a pnpm tree on 17 May left **676 real directories** in
`node_modules/`, among them `playwright`. pnpm does not delete foreign
directories — it lays its symlinks *beside* them. So two physical copies of
playwright **1.59.1** coexisted, identical in version and content, and Node
keys its module cache on realpath: two copies means two `test.describe`
registries.

Every diagnostic instrument agreed the tree was healthy. `pnpm ls`, the
lockfile and both `package.json` files reported a single version, and
Playwright's own error message blamed *"two different versions of
@playwright/test"* — the one hypothesis that was false. The tell was not a
version anywhere; it was `realpathSync`.

The reason CI never caught it is worth stating plainly: CI and every project
script go through `npm exec -w @origam/tests -- playwright`, which resolves
`packages/tests/node_modules/.bin` and therefore the correct copy. Only an
invocation from the repo root (`npx playwright`, an agent that forgets the
`-w`) hit the stray one. The cross test that settled it:

```
bin of packages/tests + cwd repo root        -> 102 tests listed
bin of repo root      + cwd packages/tests   -> "did not expect test.describe()"
```

Same config, same cwd, different binary. A defect that exists only *off* the
tooled paths cannot be caught by running the tooled paths — which is why
this guard inspects the tree itself rather than any command.

Since #1954 the guard (`single-manager-tree.mjs`) no longer assumes pnpm: it
recognises each manager's marker in `node_modules/` (`.pnpm`, `.package-lock.json`,
`.yarn-state.yml`), fails when two coexist, keeps the #382 rule on pnpm trees
(only links), and on hoisted trees (npm / yarn) fails on the same `name@version`
physically present at the root and under a workspace.

Guard 10 exists because moving a declaration file silently breaks the
marketing catalogue, and nothing else notices. Measured on the #368 merge:
8 dead paths before, **84 after** — 76 links broken in a single merge, with
the full unit suite, the type-check and the other nine guards all green over
it. The damage is not only a dead "view source" link: `source_file` is part
of how a regeneration recognises an existing entry, so a stale path makes
the symbol look NEW — the sync inserts a duplicate and orphans the old row.

Its baselined entries are **real, pre-existing defects, not exemptions**.

The original single entry: the Media family's token doc points at
`packages/ds/tokens/component/media.json`, a file that has never existed
(the real ones were `media-controller.json` and `media-scrubber.json`). It is
baselined rather than patched because picking the replacement is a content
decision — one of the two files, or a split — not a mechanical rewrite.

The other **81 entries were added on 2026-08-31** when the design-token
pipeline was removed (`packages/ds/tokens/` deleted, see the root
`CLAUDE.md`). The marketing catalogue records a `source_file` per component
pointing at that component's `tokens/component/{slug}.json`; every one of
those 81 paths is now dead. **This is unfixed debt, deliberately parked, not
resolved**: the marketing site will render 81 broken "view source" links
until the seed is regenerated without a token `source_file`. Baselining it
here keeps the guard honest about *new* breakage while the fix — which lives
in `../../../marketing/src/assets/seed/component.json` and the `db-seed.sql`
dump built from it — is owned by whoever next touches the marketing
catalogue. Retire these 82 entries in the same change that regenerates the
seed.

Guard 9 is folder-level where guard 4 is file-level, and the pair is
complementary: a correctly-named file inside a misspelled folder passes 4
and fails 9. It shipped with issue #368 at a baseline of zero, because that
issue removed every violation it detects — `ExpensionPanel/`,
`DefaultProvider/`, the three folder names `TextareaField` was split
across, and the `Theme/` / `Mask/` / `CssSupport/` sub-system folders.
Merging those three into `Commons/` is what let BOTH guard 4's and guard
9's exemption lists collapse to `['Commons']`.

`src/directives/` is deliberately OUT of its scope — its six sub-folders
have no homonymous component, and the maintainer explicitly declined moving
them to `Commons/`. Don't "fix" that omission; see the script header.

Guard 6 is now vacuous in practice: with guard 8 at zero, no component
declares `_props` at all, so guard 6's "only `useDefaults` may read it"
exception can never fire. It is kept because it still catches the
reintroduction of a raw `_props` binding, which is the first half of
re-adding the call guard 8 forbids.

Guard 5's baseline is an order of magnitude larger than the others, and
**72 % of it is one defect**: three cross-cutting `Commons` interfaces
advertise a per-side / per-corner surface no composable reads
(`marginTop`…`marginInline`, `paddingTop`…`paddingInline`, the four
`rounded{Corner}`, plus `loadingText`) — 1 195 of the 1 663 entries, across
~100 components. That is the finding, not guard noise. See
`packages/tests/TU/origam/dead-commons-props.spec.ts` for the runtime proof.
Fixing `usePadding` alone will turn ~600 entries stale at once, which is
precisely the pressure the baseline is meant to apply.

Unlike the other four, this guard's detection is cross-validated against a
runtime sweep rather than only reviewed: **precision 100 %** (0 false
positives over 1 317 flagged pairs), **recall 82.3 %**.

**Baseline audited by sampling.** 30 entries drawn at random from the 1 663
(seeded, reproducible) and checked one by one: **30 inert, 0 false
positives**. 22 already carried a runtime verdict from the sweep; the other
8 were settled individually — 4 by runtime mount (see
`packages/tests/audit/sample-verification.spec.ts`, which had to wrap
`OrigamMain` in an `OrigamLayout` to get past the layout injection), and 4
by showing the identifier occurs nowhere in `src/` outside the interface
that declares it. Observed error rate 0 %; with n=30 and 0 errors the
95 % upper bound is ≈10 % (rule of three), so the honest claim is "no
false positive found in 30", not "there are none".

⚠️ Its first baseline was 3 340 and was wrong — half of it was props
FORWARDED to a child through `filterProps(props, …)`, which the detector
mis-classified as a local read. The correction is documented in the script
header, together with why the original precision measurement failed to
catch it (the forwarding-heavy components are overlays, which render
nothing while closed and were therefore outside the measured population).

### Guard 18 — a declared emit that is never fired is not a harmless leftover

`emits-completeness.mjs` (guard 7) answers "is everything REACHABLE
declared?". This guard answers the other direction: "is everything DECLARED
actually EMITTED?". Both questions existed in this repo before this guard —
only the first one blocked anything. The second was measured by
`analysis/inspection-harness.mjs` (criterion C5), a harness that explicitly
never exits non-zero and carries no baseline. This guard is the blocking
version of that same criterion; it does not reimplement any detection logic,
it wraps `guards/lib/dead-emits.mjs` (shared with the measurement harness)
in the same `report()`/`writeBaseline()` mechanic every other guard uses.

**Why this is not cosmetic.** Vue unconditionally strips from `$attrs` any
listener matching a declared emit, as soon as the component has an `emits`
option at all. Declaring an emit the component never fires breaks a
fallthrough path that used to work: a consumer's `@update:active` is
stripped from attrs, never re-emitted, and never fires — no error, no
warning, ever.

**Six tickets closed for exactly this defect, on six different components**,
before this guard existed to catch a seventh: #373/#430 (`OrigamMenu`'s
`contextmenu`), #376 (`update:hover` on four components), #416 (the ticket
that established the rule, `click:outside`), #446 (`OrigamOverlay`'s
`afterEnter`/`keydown`), and `OrigamCheckboxBtn`'s `update:focused`. Six
closures for one recurring shape is a systemic defect, not six unrelated
bugs — and it kept recurring precisely because nothing blocked on it.

**The actual difficulty is the `extends` chain, not the emit call.** A
scanner that only reads the interface NAMED in `defineEmits<…>()` misses
almost every real case — `IBottomNavEmits extends ICommonsComponentEmits,
IActiveEmits, IHoverEmits` declares `update:hover` and `update:active` two
levels up from the name in the `defineEmits<>()` call. `dead-emits.mjs`
resolves the full chain via `buildInterfaceIndex`/`resolveDeclared`, shared
with guard 7 rather than reimplemented (see `guards/lib/dead-emits.selftest.mjs`
for a fixture pinning exactly this two-level cascade, both flagged and
covered).

**Fixed by mutation, 2026-09-03 — a second `defineEmits<T>()` member syntax
was a blind spot.** Vue accepts two member shapes inside an `*Emits`
interface: the call-signature form this repo uses everywhere
(`(e: 'name', ...args): void`) and the "type-based" form Vue >= 3.3 also
supports (`'name': [arg: T]` or `name: (arg: T) => void`). The events
extractor inside `buildInterfaceIndex()` only ever recognized the first —
proven by mutation: rewriting `IHoverEmits` in the second form made
`update:hover` disappear from every interface that extends it, and
`unemitted-declarations.mjs` reported the 5 already-known violations that
depend on it as *stale* ("already fixed!") with nothing in the component
actually changed. No interface in this repo uses the second form today
(0/196, measured), so this closed a real blind spot without moving the
baseline — see `guards/lib/emits.selftest.mjs` for the fixtures (both forms,
root position and inherited position, recall and precision) and
`extractEmitNames()`'s header in `guards/lib/emits.mjs` for the mechanism.

**Fixed by report, 2026-09-03 — `useActive`/`useHover` don't exist any
more.** An agent working a parallel batch of these violations (Alert,
Avatar, AvatarGroup, BottomNav, Card, Sheet, BracketCompetitor,
BracketMatch) found that both composables were merged into
`useStateFlag(props, { state, source = state })` — verified by grep before
any fix: `useActive(`/`useHover(` — 0 call sites left in
`src/components/`; `useStateFlag(` — 24. `useStateFlag` calls
`useVModel(props, source)` internally (a relay-of-a-relay, the same shape
already documented for `useGroup`) and its returned `set()`/`unset()`/
`toggle()` are the only paths that actually write the v-model — none of
that was recognized by anything in `dead-emits.mjs`, so every migrated
component's `update:active`/`update:hover` (or whatever `source` renames
the channel to — `OrigamAlert`/`OrigamBottomNav`/`OrigamBadge`/`OrigamChip`
pass an explicit `source: 'modelValue'`) looked dead even when a click or a
hover genuinely fired it. `computeStateFlagEmitted()` now resolves each
`useStateFlag` call as its OWN unit — the `(state, source)` pair fixes
which channel is concerned, and the paired destructuring block (captured in
the same regex match, never re-searched globally) says whether `set`/
`unset`/`toggle` are exposed AND wired. The real, still-genuine dead case
this closes right up against: `OrigamBottomNav` calls `useStateFlag(props,
{state: 'active', source: 'modelValue'})` without destructuring `set`,
`unset`, or `toggle` at all for that instance — nothing can ever write that
channel, so it correctly stays flagged.

**Baseline entries are now one per (component, event), not one per
component.** The original `${pascalName}:${neverEmitted.join(',')}` id
churned on a PARTIAL fix — `OrigamBottomNav` losing only its `hover` half
made the whole joined id go stale AND a new one appear for what still
resolves to `active`, even though nothing about `active` changed. Each
event now gets its own id, matching the granularity `dead-handlers.mjs`
already uses for its own findings.

**Measured baseline: 35 events across 21 components** (was 29
components/49 events before the `useStateFlag` relay — 8 components
dropped out entirely: Alert, Avatar, AvatarGroup, BracketCompetitor,
BracketMatch, Card, Chip, Sheet; `OrigamBottomNav` and `OrigamField` each
kept one real dead event out of two). The full list is in
`baseline/unemitted-declarations.json`. A separate, small set of components
(`OrigamPagination` at the time of writing) call a relay
(`useNested`/`useOptions`/`usePaginatedItems`) whose reachability crosses a
file boundary the detector cannot follow — these are reported as
`indeterminate` by `dead-emits.mjs` and deliberately excluded from this
guard's violation set: an unproven case is not the same as a proven one, and
this guard signals ONLY what it can prove dead (`neverEmitted`), never a
guess.

**Do not "emit at random" to silence this guard.** A dead-code
`emit('foo')` that fires unconditionally, wired to nothing real, makes the
line disappear without fixing the underlying gap — usually the actual
absence of the feature the emit was meant to carry (`OrigamMenu` genuinely
had no context-menu behavior before #373). The correct fix is case by case:
implement the missing behavior, or remove the event from the interface if
the component will never carry it.

### Guard 7 — precision, and why the reachability filter is the whole point

`emits-completeness` is cross-validated against a runtime sweep, not merely
reviewed. Every one of its 5 baselined findings was mounted and made to
emit: **precision 100 % (5/5, zero false positives)**. Two of the five are
corroborated by Vue's own dev warning (`OrigamSelect`, `OrigamDrawer`); the
other three emit in total silence because they have no `defineEmits` at all
— with `emitsOptions === null`, Vue never warns, whatever the component
emits. That silent class is exactly what the guard exists to see.

**The reachability filter is what makes it usable.** A naive "does this
component call a relay with `props`?" sweep returns 20 candidates for 7 real
defects — **precision 35 %, measured**, not estimated. Requiring the write
path to actually exist (`onActive` destructured for `useActive`; the
`useVModel` ref written or `v-model`-bound) is what lifts it to 100 %.
Without that filter the guard would push authors to declare emits "just in
case", which is a **behaviour change, not neutral hygiene**: declaring an
emit a component never fires removes its handler from `$attrs` and so
changes what `inheritAttrs` puts on the root element.

Two false-positive traps were found and fixed while measuring, both worth
knowing before touching the detection logic:

- **Empty single-line interface bodies.** `export interface IXEmits extends
  IYEmits {}` has no `\n}`, so a lazy `\{([\s\S]*?)\n\}` body regex ran on
  to a LATER interface's closing brace and swallowed its declaration. Any
  component whose interface got swallowed resolved to an EMPTY declared set
  and was flagged. `OrigamColorPicker` was reported this way and is in fact
  correct — `IColorPickerEmits extends IColorModeEmits` does declare
  `update:mode`. The body is now delimited by brace counting.
- **A probe that never reaches the write path.** `OrigamDrawer` looked clean
  under a mount-and-click probe and was wrongly cleared by hand; its write
  lives in `watch(isTemporary, …)`, so only flipping `temporary` false→true
  reaches it. The guard was right and the manual sweep was wrong. Same trap
  as the empty-`OrigamForm` mount described in
  `packages/tests/TU/origam/relay-emits-declaration.spec.ts`.

Each script's file header explains its detection method, the false-positive
trap it specifically avoids, and (guards 1 and 4) the scoping decision made
to keep it reliable. Read the header before touching the detection logic —
the reasoning for what's IN and OUT of scope lives there, not here.

## The baseline mechanism — why, and how it works

Three of these four guards would fail immediately if introduced with an
empty baseline (guard 2 as well, in practice — see "what we found that
contradicted the brief" below). A guard that's red on day one gets disabled
within a week; that is the actual failure mode this mechanism exists to
prevent, not a hypothetical one.

Each guard ships `baseline/<guard>.json` — a flat, sorted JSON array of
stable violation IDs (never line numbers — a baseline keyed on a line number
breaks the moment someone edits an unrelated line above it). Every guard run
computes the CURRENT violation set and diffs it against that file:

- an ID that's **new** (not in the baseline) → the build goes **red**.
- an ID that's **stale** (in the baseline, no longer detected — i.e. someone
  fixed it) → the build **also** goes red, telling you to delete that line.
- anything else (exact match) → **green**.

This gives exactly the three properties asked for:

1. **A brand-new violation always reddens CI.** It is never silently
   absorbed by "the total count is still under some threshold" — that
   pattern (a shrinking-only *count*) would let someone fix two and
   introduce one without ever going red. This mechanism compares the
   actual *set*, not a count, so that can't happen.
2. **An already-known violation never blocks a PR that doesn't touch it.**
   Baselined debt stays baselined until someone deliberately fixes it.
3. **The known stock can only shrink.** Fixing a violation makes its ID
   disappear from the CURRENT scan, which turns the matching baseline line
   stale — CI stays red until that line is deleted. There's no way to "fix
   it and leave the baseline as-is for later."

### Retiring a baseline entry (once you've fixed the underlying violation)

1. Fix the code.
2. Run the guard locally: `npm run guards: -w origam<name>`.
3. It fails with "STALE baseline entr(y|ies)" and prints exactly which
   line(s) to delete from `baseline/<guard>.json`.
4. Delete those lines, in the **same commit** as the fix.

### Establishing a new baseline (rare — only after a reviewed bulk change)

Every guard accepts `--update-baseline`, which overwrites its baseline file
with the exact current violation set:

```bash
node packages/ds/scripts/guards/instance-types.mjs --update-baseline
```

This is **not** a way to make a failing guard pass. Using it to add a new
violation to the baseline defeats the entire point of this mechanism and
will read as exactly that in review — a baseline diff that *grows*, or that
adds an ID unrelated to a reviewed bulk change, is a red flag, not a
convenience. The legitimate use is narrow: after an intentional, reviewed
change that shifts a large number of IDs at once (e.g. a repo-wide rename
that changes hundreds of stable IDs' text without changing what they mean),
regenerating is faster and less error-prone than hand-editing hundreds of
JSON lines. The reviewer's job in that case is to confirm the *diff*
matches the described bulk change — nothing more went in with it.

**Known limitation of any baseline mechanism**: nothing stops someone from
introducing a real new violation and adding its ID to the baseline in the
same commit, defeating the guard. Guard 35 (`baseline-growth`, #1023) now fails
a branch whose baseline files grew against the merge-base unless a commit carries
`Baseline-Growth: <file> — <reason>`; swapping N entries for N others is still a
code-review responsibility, not something a script can close — when reviewing a PR that touches a
`baseline/*.json` file, check that every added line corresponds to a
violation that already existed before the PR (or, if the PR intentionally
adds one, that this was a discussed, explicit decision, documented in the
PR description, per `CLAUDE.md`'s exception policy).

## Reading a failure

```
──────────────────────────────────────────────────────────────────────
Guard: instance-types (every Origam*.vue must expose TOrigamXxx = InstanceType<typeof OrigamXxx>)
──────────────────────────────────────────────────────────────────────

FAIL — 1 NEW violation(s) not in the baseline:

  ✗ Foo
      Origam Foo (packages/ds/src/components/Foo/OrigamFoo.vue) has no matching `export type TOrigamFoo = InstanceType<typeof OrigamFoo>` under src/types/

Add `export type TOrigam{Name} = InstanceType<typeof Origam{Name}>` to a file under packages/ds/src/types/{Domain}/{kebab-case}.type.ts, and re-export it from types/index.ts.
──────────────────────────────────────────────────────────────────────
```

The `✗ Foo` line is the stable ID (what would need to go in the baseline —
don't add it, fix it instead). The indented line under it is the
human-readable detail. The line at the bottom is the fix hint, specific to
that guard.

## What we found that contradicted the brief

The task that produced these guards stated three of the four would fail
immediately on an empty baseline. Verifying against the actual repository
state on `develop` found a fourth: **guard 2 (no variant CSS) also fails
immediately** — 36 violations across `OrigamBtn`, `OrigamBtnGroup`,
`OrigamKbd` (ADR-005's own pilot component), `OrigamBlockquote` and
`OrigamSliderField`. ADR-005 (accepted 2026-08-12) specifies this exact
guard as part of its own D3 decision, but its migration had not landed on
`develop` at the time this branch was cut — only the ADR document had. All
36 are grandfathered the same way as the other three guards' debt.

Guard 4's real count also differs from the number quoted in the brief (71).
Comparing every `enum`/`type` filename against the real component list by
longest-prefix match — not by "does the name contain a hyphen," which is
what produced the original 166-then-71 estimate — finds **21** genuine
violations (14 `types/`, 7 `enums/`), all falling into two patterns: a
domain folder whose name doesn't match any component at all (`Mask/` — the
real component is `TextMask`, not `Mask`; `Theme/` — the real component is
`ThemeProvider`), or a file describing a sub-concept one segment removed
from its component's actual name (`Textarea/textarea-mode.*` when the
component is `TextareaField`, not `Textarea`). See the "Theme/ ambiguity"
note in `file-naming.mjs`'s violation list — those four files
(`theme.type.ts`, `installed-theme.type.ts`, `semantic-tree.type.ts`,
`token-tree.type.ts`) describe the theming *system*, not the
`OrigamThemeProvider` *component*; whether they deserve a `Commons`-style
exemption instead of being counted as violations is an open architecture
question this guard surfaces but does not decide — that call belongs to
whoever owns the theming system's file layout, not to a lint script.

## What we could NOT build reliably (and didn't ship)

**Guard 1's original scope included banning any `const` declared in a
`.vue`.** A first, literal implementation (any top-level
`SCREAMING_SNAKE_CASE` `const`) flagged **152** additional candidates
beyond the 12 interface/type violations. A manual sample of those 152
found 0 exported and all of them private, single-use rendering constants
local to one component's own layout math (`SVG_WIDTH`, `PADDING`,
`TICK_SIZE` inside `Chart` subcomponents) — not the shared "business
constant" the `src/consts/*.const.ts` rule exists to centralise. Nothing in
static analysis can reliably tell "this constant conceptually belongs in a
shared file" apart from "this is fine to keep local to the one component
that uses it" — that distinction depends on whether the value is meant to
be reused elsewhere, which is a semantic judgment, not a syntactic one.
Shipping the naive version would have reproduced the exact failure mode
this whole effort exists to avoid (a guard disabled within a week for
crying wolf), so **the `const` check was narrowed to `export const
SCREAMING_SNAKE_CASE` only** — the one const-in-a-`.vue` shape that is
unambiguous (nothing should ever import a value FROM a `.vue` file instead
of from `src/consts/`). Currently 0 files match that narrower shape, so
guard 1's baseline covers only the 12 interface/type declarations. Private,
non-exported `SCREAMING_SNAKE_CASE` locals inside a component are
knowingly NOT covered by this guard. If the maintainer wants that surface
covered, it needs a different signal than casing + scope (e.g. "is this
value referenced from more than one component" — that requires cross-file
analysis this guard doesn't attempt) rather than a heuristic that would
flag 152 legitimate local constants to catch a handful of real ones.

## CI cost

Added as its own job, `architecture-guards`, in `.github/workflows/ci.yml`
(parallel to `lint`, no shared dependency). Measured on this repo: **~0.9s**
for all five guards combined (see `run-all.mjs`'s own timing line), plus the
job's fixed `actions/checkout` + `npm ci` overhead
already paid by every other job in the pipeline. No `tokens:build` or other
prerequisite — the guards never touch generated token types, so this job
has no `needs:` and runs independently of the `tokens` job.
