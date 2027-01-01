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
 * SettleComponentKindExtra (#1778) — `kind_extra` of the component rows, for databases that already hold them (the fixtures
 * carry the same values for an EMPTY database). Frozen like the rest of this file.
 */
/** A member the component exposes (`defineExpose`) and its catalogue entry lacked: `[type, description]`, keyed by member name. */
export const CATALOGUE_EXPOSED_MEMBERS: Readonly<Record<string, readonly [type: string, description: string]>> = {
    filterProps: ['<T extends object>(props: T, exclude?: string[]) => Partial<T>', 'Utility to forward a filtered subset of props to a child component.'],
    css: ['Ref<string>', 'Reactive CSS string generated by useStyle.'],
    id: ['string', 'Unique style-sheet ID for this instance.'],
    styleId: ['string', 'Alias of `id`: the unique style-sheet ID for this instance.'],
    load: ['() => void', 'Injects the computed style sheet into the document. Called automatically on mount.'],
    unload: ['() => void', 'Removes the injected style sheet. Called automatically on unmount.'],
    isLoaded: ['Ref<boolean>', 'True once the style sheet has been injected into the DOM.'],
    copied: ['Ref<boolean>', 'True while the "copied" feedback is displayed after a copy.'],
    model: ['Ref<unknown>', 'The active tab value (the `modelValue`, falling back to the first item).'],
    cancel: ['() => void', 'Leaves edit mode and discards the draft.'],
    confirm: ['() => void', 'Validates the draft and commits it.'],
    draft: ['Ref<string>', 'The value being edited, before it is confirmed.'],
    edit: ['() => void', 'Enters edit mode (a no-op when the component is disabled).'],
    error: ['Ref<string | null>', 'Validation or commit error message, or null when there is none.'],
    isEditing: ['Ref<boolean>', 'True while the field is in edit mode.'],
    isPending: ['Ref<boolean>', 'True while an asynchronous confirm is in flight.'],
    toggle: ['() => void', 'Toggles the selected state of this item within its group.'],
    itemRole: ['ComputedRef<TListItemRole>', 'ARIA role given to the list items: `option` when the list is selectable, `listitem` otherwise.'],
    listRole: ['ComputedRef<string>', 'ARIA role of the list: `listbox` when the list is selectable, `list` otherwise.'],
    formatted: ['ComputedRef<string>', 'The value formatted with the active locale and options.'],
    parts: ['ComputedRef<Intl.NumberFormatPart[]>', 'The formatted value split into `Intl.NumberFormat` parts.'],
    value: ['ComputedRef<number>', 'The value coerced to a finite number (0 when it cannot be parsed).'],
    activatorEl: ['Ref<HTMLElement | undefined>', 'The element that activates the overlay.'],
    animateClick: ['() => void', 'Plays the "bounce" feedback of a persistent overlay clicked outside.'],
    contentEl: ['Ref<HTMLElement | undefined>', 'The overlay content element.'],
    globalTop: ['Readonly<Ref<boolean>>', 'True when this overlay is the top-most one across the whole page.'],
    localTop: ['Readonly<Ref<boolean>>', 'True when this overlay is the top-most one of its own stack.'],
    scrimEl: ['Ref<TOrigamOverlayScrim | undefined>', 'The scrim (backdrop) instance of the overlay.'],
    target: ['Ref<HTMLElement | [x: number, y: number] | undefined>', 'The element or point the overlay is positioned against.'],
    updateLocation: ['(e?: Event) => void', 'Recomputes the position of the overlay content.'],
    cssScrollDriven: ['ComputedRef<boolean>', 'True when the layers are driven by a CSS scroll-driven animation rather than the JS runtime.'],
    progress: ['Ref<number>', 'Scroll progress of the host through the viewport, from 0 to 1.'],
    reducedMotion: ['Ref<boolean>', 'True when the user prefers reduced motion; the layers then stay still.'],
    svg: ['ComputedRef<string>', 'The SVG markup of the rendered QR code.'],
    next: ['() => number | undefined', 'Selects the next tab.'],
    prev: ['() => number | undefined', 'Selects the previous tab.'],
    select: ['(id: number, value?: boolean) => void', 'Selects (or deselects) the tab with the given group id.'],
    closeLinkPopover: ['() => void', 'Closes the link popover and clears its input.'],
    openLinkPopover: ['() => Promise<void>', 'Toggles the link popover and focuses its input when it opens.']
}
/** component slug → the members to add to its `exposed`, in the order of its `defineExpose`. */
export const CATALOGUE_EXPOSED_BY_SLUG: Readonly<Record<string, readonly string[]>> = {
    'checkbox-group': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded', 'styleId'],
    'code-group': ['copied', 'model'],
    'data-table-column-cell': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'data-table-headers-cell': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'icon': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'infinite-scroll': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'inline-edit': ['edit', 'confirm', 'cancel', 'isEditing', 'draft', 'error', 'isPending'],
    'input': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded', 'styleId'],
    'item-group-item': ['filterProps', 'toggle', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'list-group': ['styleId'],
    'list-item': ['id', 'styleId'],
    'list': ['listRole', 'itemRole'],
    'messages': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'number-format': ['formatted', 'parts', 'value'],
    'overlay': ['activatorEl', 'scrimEl', 'target', 'animateClick', 'contentEl', 'globalTop', 'localTop', 'updateLocation', 'filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'pagination': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'parallax': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded', 'progress', 'cssScrollDriven', 'reducedMotion'],
    'picker': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'progress': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'qr-code': ['svg'],
    'reverse-translate-picker': ['filterProps'],
    'skeleton-group': ['filterProps'],
    'slide-group': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'snack': ['filterProps'],
    'stepper': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'switch': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded', 'styleId'],
    'system-bar': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'table': ['filterProps', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'tabs': ['filterProps', 'next', 'prev', 'select', 'css', 'id', 'load', 'unload', 'isLoaded'],
    'textarea-field-rich-toolbar': ['openLinkPopover', 'closeLinkPopover'],
    'translate-bottom': ['filterProps'],
    'translate-picker': ['filterProps'],
    'translate-scale': ['filterProps'],
    'window-x-reverse-translate': ['filterProps'],
    'window-x-translate': ['filterProps'],
    'window-y-reverse-translate': ['filterProps'],
    'window-y-translate': ['filterProps']
}
/** component slug → `exposed` entries the component does not expose: `Skeleton` only exposes `filterProps`. */
export const CATALOGUE_PHANTOM_EXPOSED: Readonly<Record<string, readonly string[]>> = {
    'skeleton': ['css', 'id', 'isLoaded', 'load', 'unload']
}
/** component slug → playground controls driving a prop the component does not declare (removed from its API, or never one). */
export const CATALOGUE_STALE_CONTROLS: Readonly<Record<string, readonly string[]>> = {
    'class-icon': ['disabled'],
    'component-icon': ['disabled'],
    'data-table-headers': ['bgColor', 'mobile'],
    'data-table-row': ['mobile'],
    'data-table-rows': ['mobile'],
    'data-text': ['hoverBgColor', 'hoverColor'],
    'data-title': ['hoverBgColor', 'hoverColor'],
    'dialog': ['scrollable'],
    'field': ['flat'],
    'icon': ['disabled'],
    'input': ['label'],
    'ligature-icon': ['disabled'],
    'otp-input-field': ['persistentPlaceholder'],
    'skeleton': ['pulse'],
    'svg-icon': ['disabled'],
    'switch': ['flat'],
    'transition': ['group']
}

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

/** #2053 — `OrigamOverlay` now exposes `wasTopAt`: the `exposed` entry its catalogue row lacks (`AddOverlayWasTopAtExposed`). */
export const OVERLAY_WAS_TOP_AT_EXPOSED = {
    name: 'wasTopAt',
    type: '(e: Event) => boolean',
    descriptionKey: 'components.overlay.exposed.was_top_at',
    descriptionFallback: 'True when this overlay was the top-most one at the moment the event was dispatched.'
} as const

/** #2063 — `OrigamBtn.flat` is removed: the two rows that list it, and the texts that still write it (`RemoveBtnFlatProp`). */
export const BTN_FLAT_PROP_NAME = 'flat'
export const BTN_FLAT_ENTRIES: ReadonlyArray<{ kind: string, slug: string }> = [{ kind: 'component', slug: 'btn' }, { kind: 'interface', slug: 'i-btn-props' }]
/** The declaration inside `IBtnProps.definition`, matched with its JSDoc. */
export const BTN_FLAT_DEFINITION_PATTERN = '\\n[ \\t]*/\\*\\*[^/]*\\*/\\n[ \\t]*flat\\?: boolean,'
export const BTN_FLAT_ANATOMY_SLUGS: ReadonlyArray<string> = ['file-field-list-item', 'file-field-drag-n-drop-item']
/** `[before, after]`, as they read in `kind_extra::text` (quotes escaped). */
export const BTN_FLAT_ANATOMY_TEXTS: ReadonlyArray<readonly [string, string]> = [
    ['\\" flat size=', '\\" elevation=\\"none\\" size='],
    ['OrigamBtn (flat, size=', 'OrigamBtn (elevation=\\"none\\", size=']
]

/** #1011 — the structural `variant` props are renamed (ADR-005, family B): `[component slug, new prop name]` (`RenameStructuralVariants`). */
export const STRUCTURAL_PROP_RENAMES: ReadonlyArray<readonly [string, string]> = [
    ['audio', 'layout'],
    ['bracket', 'type'],
    ['skeleton', 'shape'],
    ['slider-field', 'type'],
    ['tab', 'indicator']
]
/** Catalogue rows whose slug follows the renamed symbol: `[kind, before, after]`. */
export const STRUCTURAL_SLUG_RENAMES: ReadonlyArray<readonly [string, string, string]> = [
    ['enum', 'audio-variant', 'audio-layout'],
    ['type', 'audio-variant', 'audio-layout'],
    ['enum', 'bracket-variant', 'bracket-type'],
    ['type', 'bracket-variant', 'bracket-type'],
    ['const', 'bracket-variants', 'bracket-types'],
    ['enum', 'skeleton-variant', 'skeleton-shape'],
    ['type', 'skeleton-variant', 'skeleton-shape'],
    ['enum', 'slider-field-variant', 'slider-field-type'],
    ['type', 'slider-field-variant', 'slider-field-type']
]
/** Exported symbols, `[before, after]`. */
export const STRUCTURAL_SYMBOL_RENAMES: ReadonlyArray<readonly [string, string]> = [
    ['AUDIO_VARIANT', 'AUDIO_LAYOUT'],
    ['TAudioVariant', 'TAudioLayout'],
    ['BRACKET_VARIANT', 'BRACKET_TYPE'],
    ['BRACKET_VARIANTS', 'BRACKET_TYPES'],
    ['TBracketVariant', 'TBracketType'],
    ['SKELETON_VARIANT', 'SKELETON_SHAPE'],
    ['TSkeletonVariant', 'TSkeletonShape'],
    ['SLIDER_FIELD_VARIANT', 'SLIDER_FIELD_TYPE'],
    ['TSliderFieldVariant', 'TSliderFieldType']
]
/** Curated sentences that still call the renamed prop a variant, `[before, after]`. */
export const STRUCTURAL_TEXTS: ReadonlyArray<readonly [string, string]> = [
    ['circular and pill variants', 'circular and pill shapes'],
    ['every variant (text, rectangular, circular, pill)', 'every shape (text, rectangular, circular, pill)'],
    ['shape="avatar"', 'shape="circular"'],
    ['the visual variant of OrigamAudio', 'the layout of OrigamAudio'],
    ['Visual variant of OrigamAudio', 'Layout of OrigamAudio'],
    ['valid variant values for OrigamBracket', 'valid type values for OrigamBracket'],
    ['for SliderField visual variant', 'for the SliderField type'],
    ['Visual and behavioural variant of OrigamSliderField', 'Type of OrigamSliderField'],
    ['Visual variant. \'field\'', 'Slider type. \'field\''],
    ['media-scrubber variants', 'media-scrubber types'],
    ['Rendered only in field variant.', 'Rendered only with the field type.'],
    ['Visual variant inherited from the parent OrigamTabs. Controls indicator and pill rendering.', 'Mounts the underline bar of the active tab. Set by the parent OrigamTabs when its variant is underline.']
]

/** #1687 — false reference texts, replaced only where the row still holds them. `[kind, slug, old, new]`. */
export const REFERENCE_TEXT_ENTRY_FIXES = [
    ['enum', 'density', 'Camelcase editorial update', 'Vertical spacing of a component: default, compact or comfortable.'],
    ['util', 'scroll-to', 'Scroll to.', 'Animates the scroll of a container to a target.']
] as const

/** Same, for text held inside `kind_extra` (theming tables, CSS variables, accessibility notes). */
export const REFERENCE_TEXT_EXTRA_FIXES = [
    // The `#append` slot of the menu (#2109).
    [
        'component',
        'menu',
        '          </origam-list-group>\n        </origam-list>',
        '          </origam-list-group>\n          <slot name="append"/>\n        </origam-list>'
    ],
    ['component', 'bottom-nav', 'Compact density offset (+8 px reduction).', 'Compact density offset token. In compact density the component takes 8px off its height and padding, and does not read this token.'],
    ['component', 'fade', '--origam-transition---default-duration', '--origam-transition--fade-enter-active---transition-duration'],
    ['component', 'fade', '{motion.duration.medium}', '{motion.duration.slow}'],
    ['component', 'fade', 'Fade enter/leave duration (300 ms). Hardcoded in the SCSS block as 0.3s; override via the token rebuild.', 'Duration of the fade-in (280 ms). The fade-out has its own variable, `--origam-transition--fade-leave-active---transition-duration`.'],
    ['component', 'fade', '--origam-transition---default-easing', '--origam-transition--fade-enter-active---transition-timing-function'],
    ['component', 'fade', 'Easing function for both enter and leave phases: cubic-bezier(0.4, 0, 0.2, 1).', 'Easing of the fade-in: cubic-bezier(0.4, 0, 0.2, 1). The fade-out has its own variable, `--origam-transition--fade-leave-active---transition-timing-function`.'],
    ['component', 'tab-panel', 'Inactive panels use v-show (not v-if) after first mount, so content remains in the DOM. Assistive technologies may still reach it via search — the v-show="false" (display: none) does hide it from AT per ARIA spec.', 'After their first mount, inactive panels are hidden with v-show (display: none): their content stays in the DOM, but assistive technologies do not read it.']
] as const

/** #2096 — what `bgColor` and `active` do on a button. `[slug, prop, old, new]`; a null `old` is an empty description. */
export const REFERENCE_TEXT_PROP_FIXES = [
    ['btn', 'bgColor', 'Background color override, independent of the intent color.', 'Background colour, independent of the intent color. In the active state it is darkened. To paint the exact colour, pass a CSS colour to both: `:active="{ bgColor, color }"`. An intent (`\'primary\'`, …) keeps its darker active shade.'],
    ['btn', 'active', 'Forces the button into its active/pressed visual state.', 'Active state: `true` forces it, an object overrides props while it is engaged. `bgColor` is darkened in this state; `{ bgColor, color }` with a CSS colour paints the exact one, while an intent keeps its darker shade.'],
    ['btn-toggle', 'bgColor', 'Background color propagated to all child buttons.', 'Background colour propagated to all child buttons. The selected one darkens it. To paint the exact colour, pass a CSS colour to both: `:active="{ bgColor, color }"`. An intent (`\'primary\'`, …) keeps its darker active shade.'],
    ['btn-toggle', 'active', null, 'Active state: `true` forces it, an object overrides props while it is engaged. `bgColor` is darkened in this state; `{ bgColor, color }` with a CSS colour paints the exact one, while an intent keeps its darker shade.']
] as const

/** Test data left on the `density` enum page. */
export const REFERENCE_TEXT_DENSITY_VALUE = ['Camel item description', 'Standard padding.'] as const
export const REFERENCE_TEXT_DENSITY_EXAMPLE = 'Camel example'

/** #2106 — `OrigamCard.type` is removed with `TCardType` / `CARD_TYPE` (`RemoveCardTypeProp`). */
export const CARD_TYPE_LABEL = 'TCardType'
export const CARD_TYPE_ENTRY_SLUG = 'card-type'
export const CARD_TYPE_ENTRY_KINDS: ReadonlyArray<string> = ['type', 'enum']
/** The declaration inside `ICardProps.definition`. */
export const CARD_TYPE_DEFINITION_PATTERN = '\\n[ \\t]*type\\?: TCardType,?'

/** #2104 — `OrigamInfiniteScroll` now exposes `reset`: the `exposed` entry its catalogue row lacks (`AddInfiniteScrollResetExposed`). */
export const INFINITE_SCROLL_RESET_EXPOSED = {
    name: 'reset',
    type: '() => void',
    descriptionKey: 'components.infinite_scroll.exposed.reset',
    descriptionFallback: 'Forgets the empty or error answer of both sides. Call it when the list is emptied or filtered.'
} as const

/** #2098 — icon defaults shown on the site, replaced only where the row still holds the old one. `[slug, prop, old, new]`. */
export const REFERENCE_ICON_DEFAULT_FIXES = [
    ['alert', 'closeIcon', '\'mdi-close\'', '\'mdi-close\' (embedded SVG)'],
    ['carousel', 'delimiterIcon', '\'mdi-circle\'', '\'mdi-circle\' (embedded SVG)'],
    ['checkbox-btn', 'indeterminateIcon', 'MDI_ICONS.MINUS_BOX', '\'mdi-minus-box\' (embedded SVG)'],
    ['chip', 'closeIcon', '\'mdi-close-circle-outline\'', '\'mdi-close-circle-outline\' (embedded SVG)'],
    ['chip', 'filterIcon', '\'mdi-check\'', '\'mdi-check\' (embedded SVG)'],
    ['chip-group', 'nextIcon', 'MDI_ICONS.CHEVRON_RIGHT', '\'mdi-chevron-right\' (embedded SVG)'],
    ['chip-group', 'prevIcon', 'MDI_ICONS.CHEVRON_LEFT', '\'mdi-chevron-left\' (embedded SVG)'],
    ['date-picker-controls', 'nextIcon', '\'mdi-chevron-right\'', '\'mdi-chevron-right\' (embedded SVG)'],
    ['date-picker-controls', 'prevIcon', '\'mdi-chevron-left\'', '\'mdi-chevron-left\' (embedded SVG)'],
    ['date-picker-controls', 'modeIcon', '\'mdi-menu-down-outline\'', '\'mdi-menu-down-outline\' (embedded SVG)'],
    ['date-picker-field', 'appendInnerIcon', '\'mdi-calendar\'', '\'mdi-calendar-outline\' (embedded SVG)'],
    ['expansion-panel-header', 'expandIcon', '\'mdi-chevron-down\'', '\'mdi-chevron-down\' (embedded SVG)'],
    ['expansion-panel-header', 'collapseIcon', '\'mdi-chevron-up\'', '\'mdi-chevron-up\' (embedded SVG)'],
    ['field', 'clearIcon', '\'mdi-close-circle-outline\'', '\'mdi-close-circle-outline\' (embedded SVG)'],
    ['file-field', 'dragndropIcon', '\'mdi-cloud-upload-outline\'', '\'mdi-cloud-upload-outline\' (embedded SVG)'],
    ['file-field', 'fileIcon', '\'mdi-file-outline\'', '\'mdi-file\' (embedded SVG)'],
    ['file-field', 'removeIcon', '\'mdi-close\'', '\'mdi-close\' (embedded SVG)'],
    ['file-field', 'downloadIcon', '\'mdi-download\'', '\'mdi-download\' (embedded SVG)'],
    ['file-field-drag-n-drop-item', 'fileIcon', 'MDI_ICONS.FILE', '\'mdi-file\' (embedded SVG)'],
    ['file-field-drag-n-drop-item', 'removeIcon', 'MDI_ICONS.CLOSE', '\'mdi-close\' (embedded SVG)'],
    ['file-field-list-item', 'fileIcon', 'MDI_ICONS.FILE', '\'mdi-file\' (embedded SVG)'],
    ['file-field-list-item', 'removeIcon', 'MDI_ICONS.CLOSE', '\'mdi-close\' (embedded SVG)'],
    ['list-group', 'expandIcon', '\'mdi-chevron-down\'', '\'mdi-chevron-down\' (embedded SVG)'],
    ['list-group', 'collapseIcon', '\'mdi-chevron-up\'', '\'mdi-chevron-up\' (embedded SVG)'],
    ['number-field', 'incrementIcon', 'mdi-plus', '\'mdi-plus\' (embedded SVG)'],
    ['number-field', 'decrementIcon', 'mdi-minus', '\'mdi-minus\' (embedded SVG)'],
    ['pagination', 'prevIcon', '\'mdi-chevron-left\'', '\'mdi-chevron-left\' (embedded SVG)'],
    ['pagination', 'nextIcon', '\'mdi-chevron-right\'', '\'mdi-chevron-right\' (embedded SVG)'],
    ['pagination', 'firstIcon', '\'mdi-page-first\'', '\'mdi-chevron-double-left\' (embedded SVG)'],
    ['pagination', 'lastIcon', '\'mdi-page-last\'', '\'mdi-chevron-double-right\' (embedded SVG)'],
    ['password-field', 'offIcon', 'mdi-eye', '\'mdi-eye-off\' (embedded SVG)'],
    ['password-field', 'onIcon', 'mdi-eye-off', '\'mdi-eye-outline\' (embedded SVG)'],
    ['radio-btn', 'trueIcon', '\'mdi-radiobox-marked\'', '\'mdi-radiobox-marked\' (embedded SVG)'],
    ['radio-btn', 'falseIcon', '\'mdi-radiobox-blank\'', '\'mdi-radiobox-blank\' (embedded SVG)'],
    ['rating-field-item', 'emptyIcon', '\'mdi-star-outline\'', '\'mdi-star-outline\' (embedded SVG)'],
    ['rating-field-item', 'fullIcon', '\'mdi-star\'', '\'mdi-star\' (embedded SVG)'],
    ['window', 'prevIcon', '\'mdi-chevron-left\'', '\'mdi-chevron-left\' (embedded SVG)'],
    ['window', 'nextIcon', '\'mdi-chevron-right\'', '\'mdi-chevron-right\' (embedded SVG)'],
    ['expansion-panel', 'expandIcon', '\'mdi-chevron-down\'', null],
    ['expansion-panel', 'collapseIcon', '\'mdi-chevron-up\'', null],
    ['expansion-panels', 'expandIcon', '\'mdi-chevron-down\'', null],
    ['expansion-panels', 'collapseIcon', '\'mdi-chevron-up\'', null]
] as const
