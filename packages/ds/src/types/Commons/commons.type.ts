import { ComponentPublicInstance } from 'vue'
import { CLIENT_POSITION, FOCUS_LOCATION } from '../../enums/Commons/commons.enum'
import { IOrigamPluginOptionsObject } from '../../interfaces/Commons/commons.interface'

/*********************************************************
 * TNotAUnion
 *
 * @description
 * Type guard used to reject a union type as a generic argument.
 ********************************************************/
export type TNotAUnion<T> = [T] extends [infer U] ? _TNotAUnion<U, U> : never
/*********************************************************
 * _TNotAUnion
 *
 * @description
 * Internal helper of `TNotAUnion`: checks each member of the union.
 ********************************************************/
export type _TNotAUnion<T, U> = U extends any ? [T] extends [U] ? unknown : never : never

/*********************************************************
 * TAnyString
 *
 * @description
 * Any string, without losing autocompletion on the literals it is combined
 * with: `'a' | 'b' | TAnyString`.
 *
 * @remarks
 * A plain `string` in the union would absorb the literals. `string & {}` works
 * too but is reported by SonarQube as a bug, hence the member every string
 * already has.
 ********************************************************/
export type TAnyString = string & { readonly length: number }

/*********************************************************
 * TEventProp
 *
 * @description
 * Type of a Vue event handler prop, such as `onUpdate:modelValue`.
 ********************************************************/
export type TEventProp<T extends Array<any> = Array<any>, F = (...args: T) => void> = F

/*********************************************************
 * TInnerVal
 *
 * @description
 * Internal value type of a `v-model` binding: arrays are read-only.
 ********************************************************/
export type TInnerVal<T> = T extends Array<any> ? Readonly<T> : T

/*********************************************************
 * TSelectItemKey
 *
 * @description
 * How to read a value from a list item: a key (dot notation reaches nested objects), an array of keys walked
 * level by level, a function, or a boolean.
 * @value readonly (string | number)[] :: Path of keys followed through the item.
 * @value (item: T, fallback?: any) => any :: Function that reads the value from the item.
 ********************************************************/
export type TSelectItemKey<T = Record<string, any>> =
    /*********************************************************
     * boolean
     *
     * @description
     * true returns the item itself; false returns the fallback.
     ********************************************************/
    | boolean | null | undefined // Ignored
    /*********************************************************
     * string
     *
     * @description
     * Property key of the item; dot notation reaches nested objects.
     ********************************************************/
    | string // Lookup by key, can use dot notation for nested objects
    | Readonly<Array<(string | number)>> // Nested lookup by key, each array item is a key in the next level
    | ((item: T, fallback?: any) => any)

/*********************************************************
 * TMaybePick
 *
 * @description
 * Picks keys `U` of `T`, made optional when `T` accepts any key.
 ********************************************************/
export type TMaybePick<
    T extends object,
    U extends Extract<keyof T, string>
> = Record<string, unknown> extends T ? Partial<Pick<T, U>> : Pick<T, U>

/*********************************************************
 * TFocusLocation
 *
 * @description
 * Which element to focus: next, previous, first, last, or an index.
 ********************************************************/
export type TFocusLocation = `${FOCUS_LOCATION}` |
    /*********************************************************
     * number
     *
     * @description
     * Index of the element to focus.
     ********************************************************/
    number

/*********************************************************
 * TTemplateRef
 *
 * @description
 * Function ref that also exposes the referenced value and its DOM element
 * (`el`).
 ********************************************************/
export type TTemplateRef = {
    (target: Element | ComponentPublicInstance | null): void
    value: HTMLElement | ComponentPublicInstance | null | undefined
    readonly el: HTMLElement | undefined
}

/*********************************************************
 * TClientPosition
 *
 * @description
 * Pointer coordinate to read from an event: `clientX` or `clientY`.
 ********************************************************/
export type TClientPosition = `${CLIENT_POSITION}`

/*********************************************************
 * TIfAny
 *
 * @description
 * Resolves to `Y` when `T` is `any`, otherwise to `N`.
 ********************************************************/
export type TIfAny<T, Y, N> = 0 extends (1 & T) ? Y : N

/*********************************************************
 * TWrapInArrayResult
 *
 * @description
 * Return type of `wrapInArray`: the input as an array.
 ********************************************************/
export type TWrapInArrayResult<T> = T extends Readonly<Array<any>>
    ? TIfAny<T, Array<T>, T>
    : Array<NonNullable<T>>

/*********************************************************
 * TValueOf
 *
 * @description
 * Union of all the property values of `T`.
 ********************************************************/
export type TValueOf<T> = T[keyof T];

/*********************************************************
 * TFn
 *
 * @description
 * Function with no argument and no return value.
 ********************************************************/
export type TFn = () => void

/*********************************************************
 * TOrigamPluginOptionsImport
 *
 * @description
 * Value of the plugin's `autoImport` option: a boolean or an options object.
 ********************************************************/
export type TOrigamPluginOptionsImport =
    /*********************************************************
     * boolean
     *
     * @description
     * Turns automatic import on or off.
     ********************************************************/
    | boolean
    /*********************************************************
     * IOrigamPluginOptionsObject
     *
     * @description
     * Automatic import with options.
     ********************************************************/
    | IOrigamPluginOptionsObject
