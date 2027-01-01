import { computed, inject, Ref, unref } from 'vue'
import { OrigamComponentIcon, OrigamSvgIcon } from '../../components/Icon/index'

import { MDI, MDI_CORE_ALIASES } from '../../consts/Commons/mdi-core.const'
import { DEFAULT_SETS, ORIGAM_ICONS_KEY } from '../../consts/Icon/icon.const'

import type { TIcon, TIconInstance, TIconOptions } from '../../types/Icon/icon.type'

import { mergeDeep } from '../../utils/Commons/commons.util'

/*********************************************************
 * useIcon
 *
 * @description
 * Resolves an `icon` prop value into the component to render: follows aliases, picks the icon
 * set, and falls back to `OrigamComponentIcon` when the value is missing. It throws when
 * `createOrigam()` did not install the icon configuration.
 *
 * Resout une valeur de prop `icon` en composant a rendre : suit les alias,
 * choisit le jeu, et retombe sur `OrigamComponentIcon` quand la valeur est
 * absente.
 *
 * @description
 * ⛔ LEVE si `createOrigam()` n'a pas installe la configuration d'icones
 * (`Missing Origam Icons provide!`). C'est deliberement bruyant : une icone
 * qui ne resout pas silencieusement laisserait un trou dans l'interface sans
 * que rien ne l'explique.
 *
 * @example
 * ```ts
 * import { computed } from 'vue'
 * import { useIcon } from 'origam/composables'
 *
 * // Needs the icons provided by createOrigam() (throws 'Missing Origam Icons
 * // provide!' otherwise). Resolves '$alias', 'set:name', SVG paths and arrays.
 * const icon = computed(() => 'mdi:mdi-check')
 * const { iconData } = useIcon(icon)
 * // iconData.value => { component, icon }, to render with <component :is="iconData.component" :icon="iconData.icon" />
 * ```
 *
 * @example Resolve an icon inside a component
 * ```vue
 * <script setup lang="ts">
 * import { toRef } from 'vue'
 * import { useIcon } from 'origam/composables'
 * import type { TIcon } from 'origam/types'
 *
 * const props = defineProps<{ icon?: TIcon }>()
 * const { iconData } = useIcon(toRef(props, 'icon'))
 * </script>
 *
 * <template>
 *   <component
 *     :is="iconData.component"
 *     :icon="iconData.icon"
 *     aria-hidden="true"
 *   />
 * </template>
 * ```
 ********************************************************/
export const useIcon = (props: Ref<TIcon | undefined>) => {
    const icons = inject(ORIGAM_ICONS_KEY)

    if (!icons) throw new Error('Missing Origam Icons provide!')

    const iconData = computed<TIconInstance>(() => {
        const iconAlias = unref(props)

        if (!iconAlias) return {component: OrigamComponentIcon}

        let icon: TIcon | undefined = iconAlias

        if (typeof icon === 'string') {
            icon = icon.trim()

            if (icon.startsWith('$')) {
                icon = icons.aliases?.[icon.slice(1)]
            }
        }

        if (!icon) {
            console.warn('[Origam] useIcon: could not resolve the aliased icon, falling back to empty icon:', iconAlias)
            return {component: OrigamComponentIcon}
        }

        if (Array.isArray(icon)) {
            return {
                component: OrigamSvgIcon,
                icon
            }
        } else if (typeof icon !== 'string') {
            return {
                component: OrigamComponentIcon,
                icon
            }
        }

        /*********************************************************
         * Raw SVG path
         *
         * @description
         * A string that starts with a path command followed by a space or a
         * digit is path data, not the name of an icon.
         ********************************************************/
        if (/^[MmLlHhVvCcSsQqTtAaZz][\s\d,.-]/.test(icon)) {
            return {
                component: OrigamSvgIcon,
                icon
            }
        }

        const iconSetName = Object.keys(icons.sets).find(
            setName => typeof icon === 'string' && icon.startsWith(`${setName}:`)
        )

        const iconName = iconSetName ? icon.slice(iconSetName.length + 1) : icon
        const iconSet = icons.sets[iconSetName ?? icons.defaultSet]

        return {
            component: iconSet.component,
            icon: iconName
        }
    })

    return {iconData}
}

/*********************************************************
 * createIconsCore (#1384)
 *
 * @description
 * `createIcons` without the 7 000 `MDI_ICONS` aliases: the default set and
 * the ~45 semantic aliases only. Used by `createOrigamCore`, so the enum is
 * not bundled. `$ABACUS`-style aliases come back by passing
 * `icons: {aliases: MDI_ICONS}`.
 *
 * @example
 * ```ts
 * import { createIconsCore } from 'origam/composables'
 *
 * // Icon registry without the full MDI alias table: the default set is 'mdi'
 * // and the options are deep-merged over the defaults.
 * const icons = createIconsCore({ aliases: { close: 'mdi-close' } })
 * ```
 ********************************************************/
export function createIconsCore (options?: TIconOptions) {
    return mergeDeep({
        defaultSet: 'mdi',
        sets: {
            ...DEFAULT_SETS,
            mdi: MDI
        },
        aliases: {
            ...MDI_CORE_ALIASES
        }
    }, options)
}
