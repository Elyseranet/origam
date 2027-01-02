import type { InjectionKey, Ref } from 'vue'
import type { IGroupProvide } from '../../interfaces/Commons/group.interface'
import type { ITabPanelsProvide } from '../../interfaces/Tabs/tab-panels.interface'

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
 *
 * @remarks
 * Tabs and TabPanels are siblings, so `inject()` (ancestors only) cannot
 * reach the other. Tabs locates it with `useGroupSiblingLink` and
 * re-provides it here; the ref is `null` until the sibling has mounted, so
 * read it in a `computed`.
 ********************************************************/
export const ORIGAM_TAB_PANELS_LINK_KEY: InjectionKey<Ref<IGroupProvide | null>> = Symbol.for('origam:tab-panels-link')
