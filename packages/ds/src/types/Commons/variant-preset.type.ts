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
 *
 * @remarks
 * The type is erased on purpose: the resolver is generic over every
 * component and cannot be parameterised by one `IXxxProps`. Strong typing
 * lives in the authoring table (`TVariantPresets`).
 ********************************************************/
export type TVariantPresetTable = Record<string, Record<string, unknown>>

/*********************************************************
 * TVariantPresetRegistry
 *
 * @description
 * Variant preset tables by kebab-case component name (`'origam-btn'`), the
 * shape of `IOrigamTheme.variants`.
 *
 * @remarks
 * Keep it identical to the theme shape: shipped presets and theme variants
 * then merge through a single resolution path.
 ********************************************************/
export type TVariantPresetRegistry = Record<string, TVariantPresetTable>
