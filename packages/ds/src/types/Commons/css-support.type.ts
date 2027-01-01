import { FEATURE_QUERIES } from '../../consts/Commons/css-support.const'

/*********************************************************
 * TCssFeatureName
 *
 * @description
 * Name of a CSS feature detected by `useCssSupport()`.
 ********************************************************/
export type TCssFeatureName = keyof typeof FEATURE_QUERIES

/*********************************************************
 * TCssSupportMap
 *
 * @description
 * Support state of every monitored CSS feature.
 ********************************************************/
export type TCssSupportMap = Readonly<Record<TCssFeatureName, boolean>>
