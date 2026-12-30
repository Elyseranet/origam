#!/usr/bin/env node
/**
 * Guard 2 — the DS ships no CSS rule that targets a `--variant-*` class,
 * and no `!important` inside such a rule.
 *
 * SOURCE OF THE RULE: ADR-005 (Obsidian vault, Origam/Décisions),
 * decision D3 — "The class survives; the DS ships no rule for it". The
 * `--variant-{value}` class (emitted by `useVariant()`) is kept as a pure
 * consumer override hook: the DS itself must never attach styling to it.
 * ADR-005 spells out the exact grep this guard formalises:
 *
 *   grep -rE '--variant-' packages/ds/src --include='*.vue' --include='*.scss'
 *   must return no *selector* (comments excepted).
 *
 * WHY THIS MATTERS (the incident that motivated the ADR): OrigamBtn shipped
 * `&--variant-outlined { background-color: transparent !important; }`. Per
 * the CSS cascade, an `!important` author rule outranks a normal inline
 * style, so no prop the consumer could set would ever paint over it — the
 * exact bug ADR-005 exists to fix. Re-introducing either half (a
 * variant-target selector, or `!important` inside one) reopens it.
 *
 * ⛔ WHAT EACH `!important` ACTUALLY WON AGAINST — MEASURED, NOT INFERRED
 * -------------------------------------------------------------------
 * If you are here because this guard blocked you from adding an
 * `!important` back, this is the paragraph you want. Reproduced in
 * Chromium (2026-09-30) with the DS's real specificities — utility class
 * (0,1,0), Vue-scoped variant rule (0,2,0), inline declaration:
 *
 *   variant rule NORMAL      vs utility class  -> the VARIANT RULE wins
 *   variant rule NORMAL      vs INLINE style   -> the INLINE STYLE wins
 *   variant rule !important  vs INLINE style   -> the VARIANT RULE wins
 *   variant rule !important  vs utility class  -> the VARIANT RULE wins
 *
 * So every `background-color: … !important` in a variant block existed
 * for ONE purpose: to beat the INLINE declaration. It was never needed
 * against a tokenised `bgColor` — the scoped rule already outranked that
 * utility on specificity alone, with no `!important` at all.
 *
 * The three inline channels it was beating: a CUSTOM (non-tokenised)
 * `bgColor` value; ANY value while hover/active/disabled is engaged
 * (`useColorEffect` emits no utility class then — CLAUDE.md
 * "Classes-first", rule 4); and `fgDecl`, which is always inline (#514).
 *
 * ⛔ AND WHY IT IS NOT NEEDED ANY MORE. For a consumer writing a PROP, the
 * preset and the prop are the same channel: the resolver keeps one value,
 * so there is nothing left to arbitrate. An `!important` reappearing here
 * is evidence that something went back to emitting CSS per variant.
 *
 * ⛔ FOR A THEME AUTHOR WRITING `cssVars` / `vars`, THE BATTLE IS NOT OVER,
 * IT HAS MOVED (#1017, measured in Chromium). A preset paints on the element
 * (inline for Kbd and Blockquote, `--{component}---preset-*` read by the base
 * rule for Btn and BtnGroup, #1027); a component token declared on the theme
 * selector is only inherited. So:
 *
 *   - the preset value chains through the token, `var(--token, …)`
 *       -> the theme's token WINS;
 *   - the preset paints that property without naming the token (semantic
 *     rung, literal, another token) -> the theme's token is SILENTLY DEAD
 *     under that variant (`--origam-btn---background-color` under `text`,
 *     `--origam-blockquote---font-size` under `pull`);
 *   - the theme also sets the PROP (`components['origam-btn'].elevation`)
 *     -> the prop beats the preset, and a token only the preset read is dead
 *     everywhere (`--origam-btn---box-shadow-elevated`).
 *
 * The way out is PROPS-FIRST: write the intent in `theme.components` or
 * `theme.variants`, both of which beat the DS preset. The third case is
 * pinned by `packages/tests/TU/marketing/theme-dead-preset-vars.spec.ts`.
 *
 * This is also, independently, why ADR-005 rejected its own alternative
 * A1 ("keep the variant CSS, just drop the `!important`"): per the table
 * above that would fix custom colours and leave tokenised ones broken by
 * specificity. A1 was a half-fix, and the measurement says so.
 *
 * WHAT COUNTS AS "IN CURRENT SCOPE" TODAY (documented, not silent)
 * -------------------------------------------------------------------
 * The ADR-005 conversions of `OrigamKbd`, `OrigamBlockquote`, `OrigamBtn`
 * and `OrigamBtnGroup` have landed; what is still grandfathered is whatever
 * `baseline/no-variant-css.json` lists. This guard performs no migration, it
 * only stops the debt from growing.
 *
 * DETECTION — see lib/scss-scan.mjs for the "why not a bare regex" story
 * (SCSS `#{$this}` interpolation braces would desync a naive brace
 * counter). Comments are stripped first so a `--variant-` mention inside a
 * `//` or `/* *\/` comment never counts, matching the ADR's "comments
 * excepted" clause literally.
 *
 * Scans every `<style>` block of every `.vue` file under `packages/ds/src`
 * (there are currently no standalone `.scss` component files, but the glob
 * covers them too for the same reason ADR-005's grep does).
 *
 * Run: `node packages/ds/scripts/guards/no-variant-css.mjs`
 * (or `npm run guards:variant-css -w origam`)
 */

import { readFileSync, readdirSync, statSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse as parseSFC } from 'vue/compiler-sfc'
import { stripComments, findBlocks, lineOf } from './lib/scss-scan.mjs'
import { report, writeBaseline } from './lib/baseline.mjs'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DS_ROOT = path.resolve(__dirname, '../..')
const REPO_ROOT = path.resolve(DS_ROOT, '../..')
const SRC_DIR = path.join(DS_ROOT, 'src')
const BASELINE_PATH = path.join(__dirname, 'baseline/no-variant-css.json')

// Matches `--variant-*` AND the aliases a component may introduce to hold the
// CSS that genuinely cannot become props.
//
// WHY THE ALIASES ARE WATCHED TOO. A variant's CSS does not always reduce to
// root props: Field styles BEM children (`__outlines`) and states, Blockquote
// draws a decorative glyph. Both tickets moved that residue onto a differently
// named class — `--chrome-{variant}`, `--has-quote-mark` — so the rule below
// would not see it. That is a defensible separation of concerns: the leftover
// is structural chrome, not a style preset.
//
// It is also, unwatched, an unbounded escape hatch. `chromeClasses` in
// `OrigamField.vue` resolves to `origam-field--chrome-${props.variant}` — the
// variant class under another name. If each conversion may coin its own alias,
// the guard protects a naming convention rather than the contract, and the CSS
// the chantier set out to remove simply relocates.
//
// So aliases are matched and baselined like everything else: existing ones are
// grandfathered, a NEW one fails the build. Adding a legitimate alias stays
// possible — it just becomes a deliberate act, reviewed once, instead of a
// silent side effect of a conversion.
const VARIANT_SELECTOR_RE = /--(?:variant|chrome)-[a-z0-9-]+|--has-quote-mark/

function walkFiles (dir, predicate) {
    const out = []
    for (const entry of readdirSync(dir)) {
        const full = path.join(dir, entry)
        const st = statSync(full)
        if (st.isDirectory()) out.push(...walkFiles(full, predicate))
        else if (predicate(full)) out.push(full)
    }
    return out
}

function scanStyleContent (rawContent, fileContent, blockOffsetInFile, relFile, violations) {
    const stripped = stripComments(rawContent)
    const blocks = findBlocks(stripped)

    for (const block of blocks) {
        if (!VARIANT_SELECTOR_RE.test(block.header)) continue

        const absoluteOpen = blockOffsetInFile + block.openIndex
        const line = lineOf(fileContent, absoluteOpen)
        const selectorId = `${relFile}::selector::${block.header.replace(/\s+/g, ' ')}`
        violations.set(selectorId, `${relFile}:${line} — selector targets a variant class: \`${block.header}\``)

        const blockBody = stripped.slice(block.openIndex, block.closeIndex + 1)
        if (blockBody.includes('!important')) {
            let searchFrom = 0
            let idx
            let occurrence = 0
            while ((idx = blockBody.indexOf('!important', searchFrom)) !== -1) {
                occurrence++
                const absoluteIdx = blockOffsetInFile + block.openIndex + idx
                const impLine = lineOf(fileContent, absoluteIdx)
                const impId = `${relFile}::important::${block.header.replace(/\s+/g, ' ')}::${occurrence}`
                violations.set(impId, `${relFile}:${impLine} — !important inside a variant-targeting block (\`${block.header}\`)`)
                searchFrom = idx + 1
            }
        }
    }
}

function run () {
    const vueFiles = walkFiles(SRC_DIR, f => f.endsWith('.vue'))
    const scssFiles = walkFiles(SRC_DIR, f => f.endsWith('.scss'))
    const violations = new Map()

    for (const file of vueFiles) {
        const content = readFileSync(file, 'utf8')
        const relFile = path.relative(REPO_ROOT, file)
        let descriptor
        try {
            ;({ descriptor } = parseSFC(content, { filename: file }))
        } catch (err) {
            console.error(`Failed to parse SFC ${relFile}: ${err.message}`)
            process.exitCode = 1
            continue
        }
        for (const styleBlock of descriptor.styles) {
            scanStyleContent(styleBlock.content, content, styleBlock.loc.start.offset, relFile, violations)
        }
    }

    for (const file of scssFiles) {
        const content = readFileSync(file, 'utf8')
        const relFile = path.relative(REPO_ROOT, file)
        scanStyleContent(content, content, 0, relFile, violations)
    }

    if (process.argv.includes('--update-baseline')) {
        const written = writeBaseline(BASELINE_PATH, violations.keys())
        console.log(`Baseline written: ${written.length} entr${written.length === 1 ? 'y' : 'ies'} -> ${BASELINE_PATH}`)
        process.exit(0)
    }

    const exitCode = report({
        guardName: 'no-variant-css (no DS rule may target a --variant-* class; no !important inside one)',
        baselinePath: BASELINE_PATH,
        currentIds: violations.keys(),
        detailsById: violations,
        fixHint: 'Per ADR-005 D1-D3: express the variant as a props preset instead of a CSS rule -- a TVariantPresets table in the EXISTING consts file of that component, consts/{Component}/{component}.const.ts (never a second consts file; owner decision 2026-10-01, frozen in the root CLAUDE.md section on variant presets). The --variant-{value} class must remain a bare, unstyled override hook.'
    })
    process.exit(exitCode || process.exitCode || 0)
}

run()
