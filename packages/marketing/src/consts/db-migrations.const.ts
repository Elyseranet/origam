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
