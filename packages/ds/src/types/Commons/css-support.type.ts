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
 * @value grid :: CSS grid layout.
 * @value subgrid :: Subgrid tracks.
 * @value flexGap :: `gap` in a flex container.
 * @value containerQueries :: Container queries.
 * @value has :: The `:has()` selector.
 * @value aspectRatio :: The `aspect-ratio` property.
 * @value colorMix :: The `color-mix()` function.
 * @value accentColor :: The `accent-color` property.
 * @value minMaxClamp :: `min()`, `max()` and `clamp()`.
 * @value mathFunctions :: CSS math functions.
 * @value anchorPositioning :: Anchor positioning.
 * @value scrollDrivenAnims :: Scroll-driven animations.
 * @value viewTransitions :: View transitions.
 * @value nestedSelectors :: Nested selectors.
 * @value individualTransforms :: Individual transform properties.
 * @value logicalProperties :: Logical properties.
 * @value backdropFilter :: The `backdrop-filter` property.
 * @value fieldSizing :: The `field-sizing` property.
 * @value textWrapBalance :: `text-wrap: balance`.
 * @value contentVisibility :: The `content-visibility` property.
 * @value masonry :: Native masonry layout.
 * @value startingStyle :: The `@starting-style` rule.
 ********************************************************/
export type TCssFeatureName = keyof typeof FEATURE_QUERIES

/*********************************************************
 * TCssSupportMap
 *
 * @description
 * Support state of every monitored CSS feature.
 ********************************************************/
export type TCssSupportMap = Readonly<Record<TCssFeatureName, boolean>>
