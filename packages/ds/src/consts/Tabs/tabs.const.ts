import type { InjectionKey, Ref } from 'vue'
import type { TColor } from '../../types/Commons/color.type'
import type { IGroupProvide } from '../../interfaces/Commons/group.interface'
import type { ITabPanelsProvide } from '../../interfaces/Tabs/tab-panels.interface'

/**
 * Injection key shared by `<OrigamTabs>` (provider) and `<OrigamTab>`
 * (consumer). Mirrors the `ORIGAM_BTN_TOGGLE_KEY` pattern but reserves
 * its own symbol so that an `<OrigamTabs>` rendered inside an
 * `<OrigamBtnToggle>` (e.g. composing toolbars) does not cross-register
 * its items with the outer group.
 */
export const ORIGAM_TABS_KEY: InjectionKey<IGroupProvide> = Symbol.for('origam:tabs')

/*********************************************************
 * ORIGAM_TABS_COLOR_KEY
 *
 * @description
 * Injection key passing the `color` of `<OrigamTabs>` to each
 * `<OrigamTab>`.
 ********************************************************/
export const ORIGAM_TABS_COLOR_KEY: InjectionKey<Ref<TColor | undefined>> = Symbol.for('origam:tabs-color')

/**
 * Injection key shared by `<OrigamTabPanels>` (provider) and
 * `<OrigamTabPanel>` (consumer). The panels group is kept distinct
 * from the tab list so the two can be rendered as siblings under a
 * common ancestor, with `modelValue` sync handled by the consumer.
 */
export const ORIGAM_TAB_PANELS_KEY: InjectionKey<IGroupProvide> = Symbol.for('origam:tab-panels')

/**
 * Auxiliary context exposed by `<OrigamTabPanels>` so child panels can
 * read transition + swipe settings without re-declaring the same
 * props at every level.
 */
export const ORIGAM_TAB_PANELS_CTX_KEY: InjectionKey<ITabPanelsProvide> = Symbol.for('origam:tab-panels-ctx')

/*********************************************************
 * ORIGAM_TAB_PANELS_LINK_KEY
 *
 * @description
 * Injection key through which `<OrigamTabs>` gives its tabs access
 * to the sibling `<OrigamTabPanels>`, for their ARIA attributes.
 ********************************************************/
export const ORIGAM_TAB_PANELS_LINK_KEY: InjectionKey<Ref<IGroupProvide | null>> = Symbol.for('origam:tab-panels-link')

/*********************************************************
 * ORIGAM_TABS_LINK_KEY
 *
 * @description
 * Injection key through which `<OrigamTabPanels>` gives its panels
 * access to the sibling `<OrigamTabs>`.
 ********************************************************/
export const ORIGAM_TABS_LINK_KEY: InjectionKey<Ref<IGroupProvide | null>> = Symbol.for('origam:tabs-link')
