import type { InjectionKey } from 'vue'
import OrigamClassIcon from '../../components/Icon/OrigamClassIcon.vue'
import OrigamSvgIcon from '../../components/Icon/OrigamSvgIcon.vue'

import type { IIconSet } from '../../interfaces/Icon/icon.interface'

import type { TIconOptions } from '../../types/Icon/icon.type'

export const ORIGAM_ICONS_KEY: InjectionKey<Required<TIconOptions>> = Symbol.for('origam:icons')

export const DEFAULT_SETS: Record<string, IIconSet> = {
    svg: {
        component: OrigamSvgIcon
    },
    class: {
        component: OrigamClassIcon
    }
}
