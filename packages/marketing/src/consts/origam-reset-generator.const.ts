/**
 * origam-reset-generator.const.ts — guard rails of the origam theme reset generator (scripts/generate-origam-reset.mjs).
 */

/*
 * ⛔ Refuse to write an amputated reset. The previous version of this script
 * printed `dark: 0 vars` and exited 0 — a generator that silently empties half
 * its output is indistinguishable from one that is merely up to date. Same
 * failure family as #903 (`presets:generate`, 804 lines amputated).
 * Each mode is two blocks (`:root {` ~2400 vars, themed ~600) for ~3000 in
 * total (#2047): the threshold sits above either one alone, so losing a block
 * fails, while removing a few tokens does not.
 */
export const MIN_VARS = 2800
