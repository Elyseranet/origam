import type { TEventProp, TInnerVal } from './commons.type'

import { Ref } from 'vue'

/*********************************************************
 * TVModel
 *
 * @description
 * Writable ref of a `v-model` prop, with the value passed by the parent in
 * `externalValue`.
 ********************************************************/
export type TVModel<
    Props extends object & { [key in Prop as `onUpdate:${Prop}`]?: TEventProp | undefined },
    Prop extends Extract<keyof Props, string>,
    Inner = Props[Prop]
> = Ref<TInnerVal<Inner>> & { readonly externalValue: Props[Prop] }
