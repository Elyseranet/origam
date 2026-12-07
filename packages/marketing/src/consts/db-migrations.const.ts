/**
 * db-migrations.const.ts — SQL fragments and table lists shared by the TypeORM migrations
 * (server/db/migrations/*.ts). Frozen values: an already-applied migration must keep generating
 * the same SQL, so none of these may be derived from the live `DB_TABLES`.
 */

import { DB_TABLES } from './db.const'

export const DOC_SET_UPDATED_AT_FN = 'doc_set_updated_at'

// The exact set of tables THIS migration creates — the `updated_at` trigger is
// attached to each. Frozen here on purpose: it must NOT be derived from the live
// `Object.values(DB_TABLES)`, which drifts as later migrations add tables (e.g.
// AddDocMeta → doc_meta). Deriving it would make this already-applied migration
// try to trigger a not-yet-existing table on a FRESH database and fail (42P01).
export const INIT_DOC_REFERENCE_TABLES = [
    DB_TABLES.DOC_ENTRY, DB_TABLES.DOC_PROP, DB_TABLES.DOC_VALUE, DB_TABLES.DOC_PARAM,
    DB_TABLES.DOC_RETURN, DB_TABLES.DOC_EMIT, DB_TABLES.DOC_SLOT, DB_TABLES.DOC_EXAMPLE,
    DB_TABLES.DOC_DIRECTIVE_ARG, DB_TABLES.DOC_DIRECTIVE_MODIFIER, DB_TABLES.DOC_RELATION,
    DB_TABLES.DOC_CATEGORY, DB_TABLES.DOC_SYNC_RUN, DB_TABLES.THEME,
]

export const DOC_SQL_BASE_COLUMNS = `
    id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
    created_at timestamptz NOT NULL DEFAULT now(),
    updated_at timestamptz NOT NULL DEFAULT now()`

export const DOC_SQL_LOCK_COLUMNS = `
    edited_by_user boolean NOT NULL DEFAULT false,
    editorial_locked_at timestamptz`

export const DOC_SQL_ORPHAN_COLUMN = 'orphaned_at timestamptz'

export const DOC_SQL_POSITION_COLUMN = 'position integer NOT NULL DEFAULT 0'

export const DOC_SQL_ENTRY_FK_COLUMN = `entry_id uuid NOT NULL REFERENCES ${DB_TABLES.DOC_ENTRY}(id) ON DELETE CASCADE`

/**
 * FixDocReferenceDataQuality (#1699 #1694 #1762 #1746) — the values the data migration writes.
 * Frozen like the rest of this file: an applied migration must keep doing the same thing.
 */
export const DATA_QUALITY_PLACEHOLDER_BTN_DESCRIPTION = 'test camel'
export const DATA_QUALITY_PLACEHOLDER_STORY_URL = 'https://example.com'
export const DATA_QUALITY_BTN_DESCRIPTION = 'Polymorphic action element: renders a button, a link or any other tag, with the full intent, variant, size and density props.'
export const DATA_QUALITY_BTN_STORY_URL = '/stories/?story=components-btn--design'
export const DATA_QUALITY_RETIRED_CATEGORY = 'Surface'
export const DATA_QUALITY_MERGED_CATEGORY = 'Overlay & Surface'
export const DATA_QUALITY_CHART_SLUG_PATTERN = 'chart-%'
export const DATA_QUALITY_CHART_CATEGORY = 'Data Visualization'
/** `use-use-…` rows: the extractor kept the file's own `use-` prefix (#1694). */
export const DATA_QUALITY_DOUBLE_PREFIX_PATTERN = 'use-use-%'
/** `color` paints a Badge's text, `bgColor` its fill: the Badge examples set the wrong one (#1746). */
export const DATA_QUALITY_BADGE_COLOR_REGEX = '(<origam-badge[^>]*) color="'
export const DATA_QUALITY_BADGE_BG_COLOR_REPLACEMENT = '\\1 bg-color="'

/** The Alert « Dismissable » demo set `color` (paints the text) where it means a status (#1655). */
export const ALERT_DEMO_TITLE_MARKER_BEFORE = '"color": "primary", "title": "Dismissable"'
export const ALERT_DEMO_TITLE_MARKER_AFTER = '"status": "info", "title": "Dismissable"'

/**
 * FixCatalogueContentGaps (#1772 #1816 #1746) — the values the data migration writes. Frozen like the rest of this file.
 */
/** [curated slug kept, extracted twin removed]: the file was renamed, the curated row kept the old slug (#1772). */
export const CATALOGUE_RENAMED_COMPOSABLES: ReadonlyArray<readonly [string, string]> = [
    ['use-textarea-rich', 'use-textarea-field-rich'],
    ['use-parallax-transform', 'use-transform']
]
/** `slide-group` had neither category nor description, so it fell out of the index (#1816). */
export const CATALOGUE_SLIDE_GROUP_SLUG = 'slide-group'
export const CATALOGUE_SLIDE_GROUP_CATEGORY = 'Layout & Structure'
export const CATALOGUE_SLIDE_GROUP_DESCRIPTION = 'Scrollable container for a row or column of items, with previous and next controls, optional centering of the active item, and single, multiple or mandatory selection of its items.'
/** The Snackbar page had no preview: one variant per status (#1746). */
export const CATALOGUE_SNACKBAR_PREVIEW_VARIANTS = [
    { label: 'success', props: { text: 'Profile updated.', status: 'success' } },
    { label: 'info', props: { text: 'New version available.', status: 'info' } },
    { label: 'warning', props: { text: 'Session expires soon.', status: 'warning' } },
    { label: 'error', props: { text: 'An error occurred.', status: 'error' } }
]

/**
 * MergeStateFlagCatalogue (#1772) — `use-active` and `use-hover` were merged into `useStateFlag`: their curated
 * content moves onto `use-state-flag`, the two pages are hidden, and the relations that named them follow.
 */
export const STATE_FLAG_MERGED_SLUGS: ReadonlyArray<string> = ["use-active", "use-hover"]
export const STATE_FLAG_SLUG = "use-state-flag"
export const STATE_FLAG_NAME = "useStateFlag"
export const STATE_FLAG_DESCRIPTION = "Tracks one boolean UI state of a host element, `hover` or `active`, with v-model integration. It replaces the former `useHover` and `useActive`: the state is picked with `options.state`, and the prop it reads with `options.source` (default: the state name, use `'modelValue'` for components bound with v-model). The prop accepts a boolean (written through the v-model), `true` (forced on) or an `IStateEffectConfig` object (`enabled: true` forces it on, the other keys are style overrides read by `useStateEffect`)."
export const STATE_FLAG_KIND_EXTRA = {"consumedInterfaces": ["IStateFlagOptions", "IStateFlagReturn", "IActiveProps", "IHoverProps", "IStateEffectConfig"]}
export const STATE_FLAG_PARAM_DESCRIPTIONS: Readonly<Record<string, string>> = {
    "props": "Component props. Reads `props[source]`: undefined or a boolean (event-driven, written through the v-model), `true` (forced on) or an `IStateEffectConfig` object.",
    "options": "`{ state, source?, name? }`. `state` (`'hover'` or `'active'`) drives the class suffix and the default `source`; `source` is the prop actually read (e.g. `'modelValue'`); `name` is the component name used in the emitted class (default: `getCurrentInstanceName()`)."
}
export const STATE_FLAG_RETURNS: ReadonlyArray<{ name: string, type: string, description: string }> = [
    {
        "name": "isOn",
        "type": "ComputedRef<boolean>",
        "description": "Whether the state is engaged: forced, a true boolean prop, or the internal toggle."
    },
    {
        "name": "config",
        "type": "ComputedRef<IStateEffectConfig | undefined>",
        "description": "The `IStateEffectConfig` object when the consumer passed one, undefined otherwise. Consumed by `useStateEffect`."
    },
    {
        "name": "classes",
        "type": "ComputedRef<string[]>",
        "description": "Includes `{name}--{state}` while the state is engaged, plus the optional `hoverClass` / `activeClass` prop value."
    },
    {
        "name": "set",
        "type": "() => void",
        "description": "Engages the state. Bind it to `@mouseenter` for a hover state. Writes through the v-model for a boolean or undefined prop."
    },
    {
        "name": "unset",
        "type": "() => void",
        "description": "Disengages the state. Bind it to `@mouseleave` for a hover state. Writes through the v-model for a boolean or undefined prop."
    },
    {
        "name": "toggle",
        "type": "(force?: boolean | null) => void",
        "description": "Flips the state, or sets it to `force` when a boolean is passed. Flips the v-model for a boolean or undefined prop, the internal toggle otherwise."
    }
]
export const STATE_FLAG_EXAMPLES: ReadonlyArray<{ title: string, code: string, lang: string }> = [
    {
        "title": "Toggle button with v-model",
        "code": "<script setup lang=\"ts\">\nimport { useStateFlag } from 'origam'\n\nconst props = defineProps<{ modelValue?: boolean }>()\nconst emit = defineEmits(['update:modelValue'])\n\nconst { isOn, classes, toggle } = useStateFlag(props, { state: 'active', source: 'modelValue' })\n</script>\n\n<template>\n  <button\n    :class=\"['my-btn', classes]\"\n    :aria-pressed=\"isOn\"\n    @click=\"toggle()\"\n  >\n    <slot />\n  </button>\n</template>",
        "lang": "vue"
    },
    {
        "title": "Hover tracking",
        "code": "<script setup lang=\"ts\">\nimport { useStateFlag } from 'origam'\n\nconst props = defineProps<{ hover?: boolean }>()\n\nconst { isOn, classes, set, unset } = useStateFlag(props, { state: 'hover' })\n</script>\n\n<template>\n  <div\n    :class=\"classes\"\n    :data-hovered=\"isOn\"\n    @mouseenter=\"set\"\n    @mouseleave=\"unset\"\n  >\n    <slot />\n  </div>\n</template>",
        "lang": "vue"
    },
    {
        "title": "Forced state with style override",
        "code": "<!-- Always active, success surface override -->\n<origam-btn :active=\"{ enabled: true, bgColor: 'success' }\">\n  Always selected\n</origam-btn>\n\n<!-- Always rendered in hover state, useful for stories -->\n<origam-card :hover=\"true\" bg-color=\"primary\" />",
        "lang": "vue"
    }
]
export const STATE_FLAG_RELATED_SLUGS: ReadonlyArray<string> = ["use-state-effect", "use-color-effect"]
/** `passwordStrength.composable.ts` exports `computeStrength`, no `use…`: its curated row had no `source_file` (#1772). */
export const PASSWORD_STRENGTH_SLUG = "use-password-strength"
export const PASSWORD_STRENGTH_SOURCE_FILE = "packages/ds/src/composables/PasswordField/passwordStrength.composable.ts"
