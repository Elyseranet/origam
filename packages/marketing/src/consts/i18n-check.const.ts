/**
 * i18n-check.const.ts — static rules of the i18n coverage check (scripts/i18n-check.mjs).
 */

// Attributes that carry genuinely user-facing text when static. Everything
// else (class, id, tag, href, item-title, data-cy, role, …) is layout/wiring,
// not copy — deliberately NOT included, or every config-string prop in the
// codebase (e.g. `item-title="title"` telling <origam-select> which field to
// read) would false-positive.
export const TRANSLATABLE_ATTRS = new Set(['aria-label', 'title', 'placeholder', 'alt'])

// Channel C — explicit allowlist for keys built via template-literal
// interpolation the static scan can't resolve from the call site. Each entry
// documents exactly where it comes from so a future reader can re-verify it
// against the source rather than trusting this list blindly.
export const DYNAMIC_KEY_ALLOWLIST = [
    // src/pages/changelog.vue:36-45 — `t(`changelog.type.${type}`, ...)`,
    // `type` ranges over the literal keys of the local `fallbacks` map.
    'changelog.type.unreleased',
    'changelog.type.major',
    'changelog.type.minor',
    'changelog.type.patch',
    // src/pages/changelog.vue:47-56 — `t(`changelog.highlight.${type}`, ...)`
    'changelog.highlight.added',
    'changelog.highlight.changed',
    'changelog.highlight.fixed',
    'changelog.highlight.deprecated',
    // src/pages/why-origam.vue + src/components/WhyOrigamThemeDemo.vue —
    // `t(`why_origam.demo.identity_${entry.key}`, ...)`, `entry.key` ranges
    // over the 8 brand identities in `WHY_DEMO_THEMES` (why-origam-demo.const.ts).
    'why_origam.demo.identity_origam',
    'why_origam.demo.identity_apple',
    'why_origam.demo.identity_cartoon',
    'why_origam.demo.identity_ecom',
    'why_origam.demo.identity_editorial',
    'why_origam.demo.identity_geek',
    'why_origam.demo.identity_glass',
    'why_origam.demo.identity_material'
]

// Fields whose translation is resolved at runtime from the database (doc
// reference tables), not from any static string in this repo — see
// `server/utils/reference-mappers.ts` (`descriptionKey: row.description_key`).
// Static extraction cannot enumerate these; documented here so check 1 does
// not misreport them, rather than silently missing them without explanation.
export const DB_BACKED_KEY_FIELDS_NOTE =
    'descriptionKey/descriptionFallback on components|directives|types|enums|interfaces|consts|composables|utils ' +
    'catalog pages are populated from server/db (reference-mappers.ts) at runtime, not from static literals in src/. ' +
    'Out of scope for static extraction by design.'

// Keys that live in ONE locale file on purpose. The English text of a
// component's anatomy legend is the editable `descriptionFallback` stored in
// the database; an `en.json` value would win over it (`t(key, fallback)` finds
// the key first) and hide every edit. Only `fr.json` carries these, so the
// EN/FR parity check (check 2) must not report them as "only in fr" (#1739).
export const LOCALE_ONLY_KEY_PATTERNS: RegExp[] = [/^components\.(?!detail\.)[^.]+\.anatomy\.[^.]+$/]

// Names that stay in English inside a French sentence.
export const PRODUCT_NAMES = /theme builder|open source/gi

// Words a FR value may share with EN: French cognates, developer vocabulary the
// French UI keeps on purpose, and proper nouns. Component names (folders of
// packages/ds/src/components) and camelCase / ACRONYM words are allowed without
// being listed. Adding a word here is the explicit justification of an identity.
export const IDENTICAL_ALLOWED_WORDS = new Set([
    // French words
    'action', 'actions', 'animation', 'auto', 'cadence', 'catalogue', 'commit', 'compact', 'contact', 'cookies',
    'danger', 'date', 'description', 'design', 'dimensions', 'directive', 'directives', 'double', 'export', 'focus',
    'global', 'horizon', 'import', 'installation', 'interaction', 'interface', 'interfaces',
    'internationalisation', 'introduction', 'message', 'mode', 'modifications', 'navigation', 'normal', 'note',
    'notes', 'pages', 'patch', 'performance', 'signature', 'source', 'standard', 'structure', 'surfaces', 'type',
    'types', 'usage', 'variable', 'variables', 'version', 'versions', 'vertical', 'horizontal', 'zone', 'zones',
    // Developer vocabulary
    'composable', 'composables', 'const', 'docs', 'emits', 'enum', 'enums', 'package', 'payload', 'playground',
    'preset', 'prop', 'props', 'slot', 'slots', 'slug', 'stable', 'tag', 'tokens', 'utils', 'wireframe',
    'wireframes', 'provide', 'inject',
    // Proper nouns and theme names
    'origam', 'npm', 'light', 'dark', 'brand', 'apple', 'cartoon', 'ecom', 'geek', 'glass', 'material', 'pro',
    'px', 'vue', 'nuxt', 'ada', 'lovelace', 'alan', 'turing', 'grace', 'hopper', 'my', 'theme',
    // Theming intents, kept as the names of the DS API
    'primary', 'secondary', 'accent', 'success', 'warning', 'info', 'neutral', 'ghost'
])

// Whole values identical on purpose, when allowing one of their words alone would be too wide.
export const IDENTICAL_ALLOWED_VALUES = new Set(['npm install origam', 'E-commerce', 'Data Table', 'Date Picker', 'Virtual Scroll'])

// English UI words with no French homograph, reported anywhere inside a FR value.
// `modifier`, `sort`, `list` and the like are French words and must stay out, as
// do words the DS uses as prop, slot or event names (value, close, default, …):
// in the anatomy legends they are identifiers, not prose.
export const ANGLICISMS = new Set([
    'modifiers', 'settings', 'overview', 'feature', 'features', 'preview', 'loading', 'related', 'search',
    'browse', 'showcase', 'download', 'upload', 'copied', 'next', 'previous', 'delete', 'save', 'remove',
    'cancel', 'click', 'theme', 'themes', 'getting', 'started', 'read', 'more', 'learn', 'and', 'the', 'with', 'your'
])
