import type { InjectionKey } from 'vue'
import type { IGroupProvide } from '../../interfaces/Commons/group.interface'

export const ORIGAM_BTN_TOGGLE_KEY: InjectionKey<IGroupProvide> = Symbol.for('origam:btn-toggle')

/*********************************************************
 * BTN_TOGGLE_PASSED_ONLY_KEYS
 *
 * @description
 * Group props that `OrigamBtnGroup` pushes down to its buttons as defaults only when the consumer passed them (#274). The toggle relays them under the same condition (#1848).
 ********************************************************/
export const BTN_TOGGLE_PASSED_ONLY_KEYS = ['density', 'color', 'bgColor', 'size', 'hover', 'active', 'hoverClass', 'activeClass']
