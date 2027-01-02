import type { InjectionKey, Ref } from 'vue'
import type { TColor } from '../../types/Commons/color.type'
import type { IGroupProvide } from '../../interfaces/Commons/group.interface'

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
 *
 * @remarks
 * Reactive, so a tab paints its pill surface without a forwarded default.
 ********************************************************/
export const ORIGAM_TABS_COLOR_KEY: InjectionKey<Ref<TColor | undefined>> = Symbol.for('origam:tabs-color')

/*********************************************************
 * ORIGAM_TABS_LINK_KEY
 *
 * @description
 * Injection key through which `<OrigamTabPanels>` gives its panels
 * access to the sibling `<OrigamTabs>`.
 ********************************************************/
export const ORIGAM_TABS_LINK_KEY: InjectionKey<Ref<IGroupProvide | null>> = Symbol.for('origam:tabs-link')
