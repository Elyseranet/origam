import { FEATURE_QUERIES } from '../../consts/Commons/css-support.const'

/*********************************************************
 * TCssFeatureName
 *
 * @description
 * Name of a CSS feature detected by `useCssSupport()`.
 *
 * @remarks
 * Derived from `FEATURE_QUERIES`, so adding an entry there widens the type.
 * Filed under `Commons/` because feature detection is cross-cutting, not a
 * component's surface.
 ********************************************************/
export type TCssFeatureName = keyof typeof FEATURE_QUERIES

/*********************************************************
 * TCssSupportMap
 *
 * @description
 * Support state of every monitored CSS feature.
 ********************************************************/
export type TCssSupportMap = Readonly<Record<TCssFeatureName, boolean>>
