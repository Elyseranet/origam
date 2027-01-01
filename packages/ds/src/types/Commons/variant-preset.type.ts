/*********************************************************
 * TVariantPresets
 *
 * @description
 * Preset table of a component: for each `variant` value, the props it
 * preconfigures. Typing a table with it rejects unknown variants and props.
 *
 * @remarks
 * A table lives in the component's existing consts file, carries no SCSS, and
 * repeats the `var()` string of the theme token instead of a semantic step, so
 * brand overrides keep working.
 ********************************************************/
export type TVariantPresets<V extends string, P> = Record<V, Partial<P>>

/*********************************************************
 * TVariantPresetTable
 *
 * @description
 * Map from a variant value to the props it sets.
 ********************************************************/
export type TVariantPresetTable = Record<string, Record<string, unknown>>

/*********************************************************
 * TVariantPresetRegistry
 *
 * @description
 * Variant preset tables by kebab-case component name (`'origam-btn'`), the
 * shape of `IOrigamTheme.variants`.
 ********************************************************/
export type TVariantPresetRegistry = Record<string, TVariantPresetTable>
