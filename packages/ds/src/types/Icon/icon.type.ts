import type { Component } from 'vue'
import type OrigamIcon from '../../components/Icon/OrigamIcon.vue'

import type { IIconAliases, IIconProps, IIconSet } from '../../interfaces/Icon/icon.interface'

/*********************************************************
 * TIcon
 *
 * @value (string | [path: string, opacity: number])[] :: Several SVG paths, each with an optional opacity.
 ********************************************************/
export type TIcon =
    /*********************************************************
     * string
     *
     * @description
     * An icon name, alias or SVG path.
     ********************************************************/
    | string
    | Array<(string | [path: string, opacity: number])>
    /*********************************************************
     * Component
     *
     * @description
     * A component that renders the icon.
     ********************************************************/
    | Component

/*********************************************************
 * TIconOptions
 *
 * @description
 * Icon options of the plugin: default set, aliases and icon sets.
 ********************************************************/
export type TIconOptions = {
    defaultSet?: string
    aliases?: Partial<IIconAliases>
    sets?: Record<string, IIconSet>
}

/*********************************************************
 * TNuxtIconOptions
 *
 * @description
 * Icon options usable from the Nuxt config: default set and aliases. Icon sets
 * and component aliases are not serialisable, so they are left out.
 ********************************************************/
export type TNuxtIconOptions = {
    defaultSet?: string
    aliases?: Record<string, Exclude<TIcon, Component>>
}

/*********************************************************
 * TIconInstance
 *
 * @description
 * Resolved icon: the component that renders it and the icon to render.
 ********************************************************/
export type TIconInstance = {
    component: TIconComponent
    icon?: TIcon
}

/*********************************************************
 * TIconComponent
 *
 * @description
 * Component able to render an icon.
 * @value ComponentOptions<IIconProps, any, any, ComputedOptions, MethodOptions, any, any, any, string, {}, {}, string, {}, {}, {}, string, ComponentProvideOptions> :: Component declared with options.
 * @value FunctionalComponent<IIconProps, {}, any, {}> :: Functional component.
 * @value ComponentPublicInstanceConstructor<IIconProps, any, any, any, ComputedOptions, MethodOptions> :: Component class or `defineComponent` result.
 ********************************************************/
export type TIconComponent = Component<IIconProps>

/*********************************************************
 * TOrigamIcon
 *
 * @description
 * Instance type of `<OrigamIcon>`, for typing a template ref.
 ********************************************************/
export type TOrigamIcon = InstanceType<typeof OrigamIcon>
