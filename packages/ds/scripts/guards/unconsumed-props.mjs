#!/usr/bin/env node
/**
 * Guard 5 — a component must not DECLARE a prop it never CONSUMES.
 *
 * THE DEFECT THIS EXISTS FOR
 * --------------------------
 * The project's own CLAUDE.md calls it "bug n°1": *a half-implemented
 * surface, where a documented prop silently does nothing*. It is the worst
 * cost/discovery ratio in the catalogue, because it produces no signal at
 * all — the prop is declared, so the type-check is happy; it is ignored, so
 * nothing throws; nothing exercises it, so no test reddens. The consumer
 * reads the doc, passes the prop, and watches nothing happen.
 *
 * On 2026-08-13 four instances were found in a single day, all four BY
 * ACCIDENT while working on something else (`borderBlock`/`borderInline`,
 * `IAdjacentProps` on OrigamBadge, `defaultDuration` on OrigamSnackbarGroup,
 * `filter` on OrigamChipGroup). The subsequent audit measured 1 997
 * runtime-confirmed inert (component, prop) pairs. This guard exists so that
 * stock can only shrink.
 *
 * WHAT COUNTS AS CONSUMED
 * -----------------------
 * The prop influences the render or the behaviour. Reached through any of:
 * a `<template>` binding expression, a `props.x` read in `<script setup>`,
 * or a composable the component hands the whole `props` object to (followed
 * transitively, including tables iterated by `props[key]`).
 *
 * TWO TRAPS THE DETECTION HANDLES DELIBERATELY
 * --------------------------------------------
 * 1. HOMONYMS. `grep filter packages/ds/src/components/Chip/OrigamChipGroup.vue`
 *    returns four hits, every one of them `filterProps` — an unrelated
 *    prop-filtering helper. The prop itself is read nowhere. Detection is
 *    token-based, not substring-based, so `filterProps` never credits
 *    `filter`.
 * 2. INDIRECT READS. `useDimension` reads `props[dimension]` while iterating
 *    `DIMENSIONS_ARRAY`; `useTypography` iterates a module-local tuple table;
 *    `useActive` reads `(props as any).activeClass` through a TS cast. Each
 *    of those shapes, unmodelled, produced a false-positive cluster. They are
 *    now credited — see `scanPropReads` in the audit script.
 *
 * PRECISION, MEASURED — AND THE MISTAKE THAT INFLATED IT
 * -----------------------------------------------------
 * The analysis is cross-checked against a runtime sweep that mounts each
 * component twice with two distinct values and diffs the rendered surface
 * (markup + the stylesheet `useStyle` injects): **precision 100 %** — 0 false
 * positives over 1 317 flagged pairs — for **recall 82.3 %**. That trade is
 * deliberate and right for a blocking guard: a false positive blocks an
 * innocent PR, a false negative only fails to catch some debt.
 * Re-run the cross-check with `npm run audit:inert-props -w @origam/tests`.
 *
 * The first baseline held 3 340 entries and was WRONG. `filterProps(props, …)`
 * was recorded as "an explicit key list, not a wildcard" — it is neither: it
 * hands a child every prop the two components share. All 42 call sites in
 * this catalogue pass the whole `props` object; not one passes an object
 * literal. Correcting it removed **1 677 entries (50.2 %)** and took the
 * excluded-component count from 15 to 49.
 *
 * That first number also LOOKED validated, and was not. Precision was
 * computed only over pairs the runtime sweep could decide, and the
 * forwarding-heavy components are overlays (`Dialog`, `ContextualMenu`,
 * `Menu`, `Tooltip`, `Snackbar`…) which render nothing while closed. They
 * landed in `not-rendered` / `unmountable` and were silently outside the
 * measurement. A precision figure is only as good as the population it was
 * measured over — check that population before trusting the percentage.
 *
 * COMPONENTS THIS GUARD DOES NOT JUDGE — the count is printed by the verdict
 * -------------------------------------------------------------------
 * A component that spreads its whole props object (`...props`,
 * `v-bind="props"`, `mergeProps(props, …)`, or hands them to a composable
 * that enumerates them) can forward anything anywhere; no static pass can
 * decide those. They are skipped wholesale rather than guessed at, and each
 * one carries its written reason in `--why`.
 *
 * ⛔ THE COVERAGE IS PART OF THE VERDICT (#608). It used to live behind
 * `--why` only, and `PASS — 0 violation` was cited as a full sweep to close
 * #548; that closure had to be corrected. The pass line now reads
 * `PASS — … N/M components analysed, K excluded` (re-read it, never quote it).
 *
 * WHY 51 BECAME 17 (#608)
 * -----------------------
 * 43 of the 51 exclusions were `filterProps(props, …)`, and that call is NOT
 * undecidable: `useProps(props).filterProps(parentProps, excludes)` hands the
 * child exactly `keys(childProps) − excludes`, picked off the parent. The
 * chain is now followed to the child through the typed template ref
 * (`ref<TOrigamInput>()` → `TOrigamInput` → `OrigamInput.vue` →
 * `defineProps<IInputProps>()`), so a parent prop counts as forwarded only
 * when the CHILD declares it. See `resolveFilterPropsChain` in the audit.
 *
 * Measured, same commit: 51 → 17 excluded, 32 components newly judged, and
 * ZERO component that was analysed before became excluded.
 *
 * ⛔ THE 108 BASELINE ENTRIES ARE NOT NEW DEBT — THEY ARE NEWLY VISIBLE DEBT.
 * The baseline held 0 entries when the guard looked at 167 components; it
 * holds 108 now that it looks at 201. Two changes produced them, both in the
 * analysis and none in any component:
 *   - the `filterProps` chain above (107 pairs, on 32 components);
 *   - the diamond fix of #723, which added `OrigamRatingField.letterSpacing`
 *     to the surface the guard can even see. That prop was structurally
 *     invisible before — not "clean", unlooked-at.
 * ⚠️ These 108 are CANDIDATES, not runtime-confirmed inert pairs. The 100 %
 * precision figure quoted above was measured over the population the guard
 * judged BEFORE this change; it does not transfer to the 108. Confirm with
 * `npm run audit:inert-props -w @origam/tests` before calling any of them dead.
 *
 * Run: `node packages/ds/scripts/guards/unconsumed-props.mjs`
 *      `node packages/ds/scripts/guards/unconsumed-props.mjs --why`
 *      (or `npm run guards:unconsumed-props -w origam`)
 */

import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { report, writeBaseline } from './lib/baseline.mjs'
import { runInterfaceResolutionSelfTest } from './lib/interface-resolution.selftest.mjs'
import { analyse } from '../audit-unconsumed-props.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const BASELINE_PATH = path.join(__dirname, 'baseline/unconsumed-props.json')

/*********************************************************
 * Les fixtures tournent AVANT le garde, pas a cote
 *
 * @description
 * ⛔ Un jeu de fixtures que rien n'execute decore. Celui de la traversee
 * d'interfaces (#723 — losange vs cycle) est donc sur le chemin du garde
 * bloquant : si une seule fixture tombe, le garde sort en 1 sans meme
 * calculer son verdict. Un verdict rendu par une traversee cassee vaut moins
 * que pas de verdict du tout — c'est toute la lecon de #723.
 *
 * @description
 * Le detail des fixtures et leur intention : `lib/interface-resolution.selftest.mjs`.
 * Pour les jouer seules : `npm run guards:unconsumed-props:self -w origam`.
 ********************************************************/
const selfTest = runInterfaceResolutionSelfTest()
if (selfTest.failures.length > 0) {
    console.log('─'.repeat(70))
    console.log('Guard: unconsumed-props — ABANDON, la traversee d\'interfaces est cassee')
    console.log('─'.repeat(70))
    console.log(`${selfTest.failures.length}/${selfTest.total} fixtures de resolution en echec :\n`)
    for (const f of selfTest.failures) console.log(`  ✗ ${f}`)
    console.log('\nDetail : packages/ds/scripts/guards/lib/interface-resolution.selftest.mjs')
    console.log('─'.repeat(70))
    process.exit(1)
}

const results = analyse()
const skipped = results.filter((r) => r.wildcard)

/*
 * Violation ID = `Component.prop`. Deliberately NOT line-based: a baseline
 * keyed on line numbers goes stale on every unrelated edit above it.
 */
/*
 * PROVEN CONSUMED, but invisible to the heuristic.
 *
 * This guard decides "consumed" by following the composables a component
 * calls. `OrigamBracket` does not use them: it paints `rounded` / `border` /
 * `elevation` — and, since 249ac7d1, their directional rungs — onto the MATCH
 * CARD rather than its own root, by handing `props` wholesale to
 * `bracket-surface.util.ts`, which emits `--origam-bracket-match---*` custom
 * properties. The heuristic cannot see through a util call that takes the
 * props object, so it reports every one of these as unconsumed.
 *
 * They are not. Consumption was proven at runtime — 14 assertions driving two
 * distinct values per prop and reading the emitted custom property — before
 * this list was written.
 *
 * WHY AN EXCLUSION AND NOT A BASELINE ENTRY. The baseline is meant to hold
 * real debt awaiting repair; its count is the number people look at to judge
 * progress. Parking 17 provably-correct props in it makes that number lie in
 * the reassuring direction, which is the exact failure mode this guard family
 * exists to prevent. An exclusion list states, in code, that these were
 * checked and found fine.
 *
 * ⚠️ This list is a claim about the CODE, not a waiver. If `OrigamBracket`
 * stops routing props through `bracket-surface.util.ts`, these entries become
 * silently wrong. Re-prove them (or delete the list) when that file changes.
 *
 * The better fix is to teach the heuristic to follow a util that receives
 * `props` — deliberately not attempted here: it widens the guard's blast
 * radius across all 210 components, and would need its own before/after
 * measurement.
 */
/*********************************************************
 * PROVEN_CONSUMED_INDIRECTLY
 *
 * @description
 * Props que l'audit ne sait pas suivre, et dont la consommation a ete
 * ETABLIE A LA MAIN. Chaque entree doit citer OU la lecture a lieu — une
 * liste d'exemptions sans preuve redeviendrait vite un tapis sous lequel on
 * pousse les vrais defauts.
 *
 * @description
 * ⛔ `OrigamOverlay` : ses quatre props de placement partent dans une
 * FONCTION STOCKEE DANS UN DICTIONNAIRE —
 * `LOCATION_STRATEGIES[props.locationStrategy](data, props, contentStyles)`.
 * L'audit suit `useX(props)` vers un composable, pas un appel indirect a
 * travers une table. Les quatre sont lues dans
 * `utils/Commons/location.util.ts` : `props.location`, `props.offset`,
 * `props.origin` en clair, et `viewportMargin` derriere un cast
 * `(props as { viewportMargin?: number }).viewportMargin ?? 12` (ligne 118).
 * Verifie le 2026-09-06 ; les retirer aurait casse le placement de tout
 * composant flottant.
 ********************************************************/
const PROVEN_CONSUMED_INDIRECTLY = new Set([
    'OrigamOverlay.location', 'OrigamOverlay.offset',
    'OrigamOverlay.origin', 'OrigamOverlay.viewportMargin',

    /*
     * `replace` part dans une fonction TIERCE : `useLink` passe l'objet props
     * entier a `RouterLink.useLink(props as UseLinkOptions)`
     * (`link.composable.ts:81`), et `UseLinkOptions` de vue-router est
     * exactement `{ to, replace }`. L'audit ne suit pas un appel vers une
     * dependance externe — il ne peut pas, il ne lit que ce depot.
     * Verifie le 2026-09-06 sur les quatre composants concernes.
     */
    'OrigamCard.replace', 'OrigamChip.replace',
    'OrigamListItem.replace', 'OrigamBreadcrumbItem.replace',
    // #752 — same `useLink` → `RouterLink.useLink(props)` path
    'OrigamBtn.replace',

    'OrigamBracket.border', 'OrigamBracket.borderTop', 'OrigamBracket.borderRight',
    'OrigamBracket.borderBottom', 'OrigamBracket.borderLeft',
    'OrigamBracket.borderBlock', 'OrigamBracket.borderInline',
    'OrigamBracket.borderColor', 'OrigamBracket.borderStyle',
    'OrigamBracket.borderTopColor', 'OrigamBracket.borderRightColor',
    'OrigamBracket.borderBottomColor', 'OrigamBracket.borderLeftColor',
    'OrigamBracket.rounded',
    'OrigamBracket.roundedTopLeft', 'OrigamBracket.roundedTopRight',
    'OrigamBracket.roundedBottomLeft', 'OrigamBracket.roundedBottomRight',
    'OrigamBracket.elevation',
    'OrigamBracket.borderBlockStart', 'OrigamBracket.borderBlockEnd',
    'OrigamBracket.borderBlockStartColor', 'OrigamBracket.borderBlockEndColor',
    'OrigamBracket.borderInlineStart', 'OrigamBracket.borderInlineEnd',
    'OrigamBracket.borderInlineStartColor', 'OrigamBracket.borderInlineEndColor',
    'OrigamBracket.roundedStartStart', 'OrigamBracket.roundedStartEnd',
    'OrigamBracket.roundedEndStart', 'OrigamBracket.roundedEndEnd'
])

const currentIds = new Set()
const detailsById = new Map()

for (const r of results) {
    if (r.wildcard) continue
    for (const u of r.unconsumed) {
        const id = `${r.name}.${u.prop}`
        if (PROVEN_CONSUMED_INDIRECTLY.has(id)) continue
        currentIds.add(id)
        detailsById.set(id, `declared by ${u.declaredBy} — ${r.file}`)
    }
}

const analysed = results.length - skipped.length
const COVERAGE = `${analysed}/${results.length} components analysed, ${skipped.length} excluded (see --why).`

if (process.argv.includes('--why')) {
    console.log(`${results.length} components analysed, ${skipped.length} skipped (undecidable by a static pass):`)
    for (const r of skipped) console.log(`  - ${r.name}: ${r.wildcardReasons.join('; ')}`)
    console.log(`\n${currentIds.size} candidate (component, prop) pairs.`)
    process.exit(0)
}

if (process.argv.includes('--update-baseline')) {
    const written = writeBaseline(BASELINE_PATH, currentIds)
    console.log(`Wrote ${written.length} entries to ${BASELINE_PATH}`)
    process.exit(0)
}

process.exit(report({
    guardName: 'unconsumed-props — a declared prop must reach the render or the behaviour',
    baselinePath: BASELINE_PATH,
    currentIds,
    detailsById,
    coverageNote: COVERAGE,
    fixHint:
        'A NEW entry means a prop was added (or inherited via `extends`) and nothing reads it.\n'
        + 'Fix it, do not baseline it. Three shapes cover almost every case:\n'
        + '  1. The component extends a Commons interface but never calls its composable\n'
        + '     -> call it, and BIND its return (a `usePosition(props)` whose `positionStyles`\n'
        + '        is destructured away paints nothing — OrigamCard:361 does exactly that).\n'
        + '  2. The composable itself ignores the prop (useMargin reads only `props.margin`).\n'
        + '     -> that is a transverse change; raise it rather than patching one caller.\n'
        + '  3. The prop was never meant to be on this component -> drop it from the interface.\n'
        + 'Verify the fix at runtime, not by reading: `npm run audit:inert-props -w @origam/tests`.'
}))
