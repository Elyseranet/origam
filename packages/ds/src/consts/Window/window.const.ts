import type { IGroupItemProvide } from '../../interfaces/Commons/group.interface'
import type { IWindowProvide } from '../../interfaces/Window/window.interface'

import type { InjectionKey } from 'vue'

export const ORIGAM_WINDOW_KEY: InjectionKey<IWindowProvide> = Symbol.for('origam:window')
export const ORIGAM_WINDOW_GROUP_KEY: InjectionKey<IGroupItemProvide> = Symbol.for('origam:window-group')

/*********************************************************
 * Default window icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const WINDOW_CHEVRON_LEFT_ICON = 'M15.41,16.58L10.83,12L15.41,7.41L14,6L8,12L14,18L15.41,16.58Z'
export const WINDOW_CHEVRON_RIGHT_ICON = 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z'
