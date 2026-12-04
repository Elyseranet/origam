/*
 * Axe policy shared by the Histoire sweep (`a11y/components.spec.ts`) and the
 * playground bench sweep (`e2e-bench/a11y-components.spec.ts`, #1727): one
 * threshold, one ignore list, one tag set, so the two cannot drift while both run.
 */

/*********************************************************
 * IMPACT_FAIL_LEVEL — `serious` bloque depuis #777
 *
 * @description
 * Le seuil est passe de `['critical']` a `['serious', 'critical']`. La
 * raison d'etre de l'ancien reglage a disparu : il tolerait un arriere de
 * violations `serious` heritees de choix d'architecture. Cet arriere valait
 * DEUX violations, toutes deux `color-contrast`, toutes deux corrigees a la
 * source dans le meme lot (#777) — `OrigamCard` 1.37:1 -> 5.69:1,
 * `OrigamBreadcrumb` 3.69:1 -> 19.79:1, mesure axe-core dans Chromium.
 *
 * @description
 * ⛔ CE SEUIL A ETE PROUVE MORDANT, pas seulement elargi. Un seuil dont on
 * ne demontre pas qu'il echoue est indiscernable d'un seuil decoratif —
 * c'est exactement la panne que #573 / #575 ont laissee vivre trois mois.
 * Demonstration vert -> rouge -> vert executee avant merge : en
 * reintroduisant le premier plan neutre du sous-titre de Card
 * (`--origam-card-header__subtitle---color: var(--origam-color__text---secondary)`),
 * la suite passe de `36 passed` a `1 failed` en nommant OrigamCard ; le
 * correctif remis, elle repasse a `36 passed`. Rejouer exactement cette
 * sequence a toute modification de cette constante.
 *
 * @description
 * `moderate` et `minor` restent NON bloquants et continuent de s'afficher
 * en console pour triage. L'`aria-allowed-role` d'`OrigamChart`, corrige
 * dans le meme lot, etait `minor` : il n'aurait jamais bloque, et ne le
 * prouve donc pas.
 *
 * @description
 * ⚠️ MIS A JOUR PAR #818 (2026-09-22) — la portee etait alors 36 stories
 * sur 218 ; ce n'est plus le cas. `SWEPT_STORIES` couvre desormais 218/218
 * (voir son commentaire plus bas). CE SEUIL RESTE MORDANT SUR LES 36
 * COMPOSANTS D'ORIGINE (baseline vide pour eux) mais ne l'est PAS encore
 * sur les 182 nouvellement couverts : leurs violations `serious`/`critical`
 * deja connues sont documentees dans `a11y-violations.baseline.json`
 * (mecanisme de baseline a sens unique, voir `_support/violation-baseline.ts`)
 * plutot que bloquantes — un `serious` bloquant sur 218 composants du jour
 * au lendemain aurait fait rougir la suite sur 34 violations pre-existantes
 * jamais corrigees dans cette PR. Une NOUVELLE violation, elle, bloque
 * toujours, y compris sur les 182.
 ********************************************************/
export const IMPACT_FAIL_LEVEL: Array<'serious' | 'critical'> = ['serious', 'critical']

/*
 * Rules to ignore — these fire on Histoire's own DOM (sandbox
 * iframes without `title`, the responsive-preview wrapper, the
 * tabbed Variant selector). They're not actionable from inside
 * the components we test.
 *
 * `region` is excluded because component Variants are mounted in
 * an iframe and don't carry top-level `<main>` / `<nav>` landmarks
 * — that's a story-shell concern, not the component's.
 */
export const IGNORED_RULES = new Set<string>([
    'frame-title',
    'region',
    'page-has-heading-one',
    'landmark-one-main',
    'document-title',
    'html-has-lang',
    'html-lang-valid',
    /*
     * Tooltip / Menu overlays are teleported via the Overlay plugin
     * to a top-level portal element. When axe scans the iframe DOM
     * the teleport target may have no `text()` visible to it even
     * though the user-facing tooltip renders correctly on hover.
     * Tracked in the a11y backlog for restructuring.
     */
    'aria-tooltip-name'
])

/** The tag set both sweeps hand to `AxeBuilder.withTags`. */
export const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice']
