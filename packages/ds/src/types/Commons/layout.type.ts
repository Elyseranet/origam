import { ComponentObjectPropsOptions, Prop, PropType } from 'vue'
import type { TIfAny } from './commons.type'

/*********************************************************
 * TPartialKeys
 *
 * @description
 * Object that may define any of the keys of `T`.
 ********************************************************/
export type TPartialKeys<T> = { [P in keyof T]?: unknown }

/*********************************************************
 * TAppendDefault
 *
 * @description
 * Vue props options with new default values added.
 ********************************************************/
export type TAppendDefault<T extends ComponentObjectPropsOptions, D extends TPartialKeys<T>> = {
    [P in keyof T]-?: unknown extends D[P]
        ? T[P]
        : T[P] extends Record<string, unknown>
            ? Omit<T[P], 'type' | 'default'> & {
            type: PropType<TMergeDefault<T[P], D[P]>>
            default: TMergeDefault<T[P], D[P]>
        }
            : {
                type: PropType<TMergeDefault<T[P], D[P]>>
                default: TMergeDefault<T[P], D[P]>
            }
}

/*********************************************************
 * TMergeDefault
 *
 * @description
 * Type of a prop once a default value is added to it.
 ********************************************************/
export type TMergeDefault<T, D> = unknown extends D ? TInferPropType<T> : (NonNullable<TInferPropType<T>> | D)

/*********************************************************
 * TInferPropType
 *
 * @description
 * Value type described by a Vue prop definition.
 ********************************************************/
export type TInferPropType<T> = [T] extends [null]
    ? any
    : [T] extends [{ type: null | true }]
        /*********************************************************
         * any
         *
         * @description
         * TypeScript turns some constructors into `any` when it infers them:
         * https://github.com/Microsoft/TypeScript/issues/14829
         ********************************************************/
        ? any
        : [T] extends [ObjectConstructor | { type: ObjectConstructor }]
            ? Record<string, any>
            : [T] extends [BooleanConstructor | { type: BooleanConstructor }]
                ? boolean
                : [T] extends [DateConstructor | { type: DateConstructor }]
                    ? Date
                    : [T] extends [Array<(infer U)> | { type: Array<(infer U)> }]
                        ? U extends DateConstructor
                            ? Date | TInferPropType<U>
                            : TInferPropType<U>
                        : [T] extends [Prop<infer V, infer D>]
                            ? unknown extends V
                                ? TIfAny<V, V, D>
                                : V
                            : T
