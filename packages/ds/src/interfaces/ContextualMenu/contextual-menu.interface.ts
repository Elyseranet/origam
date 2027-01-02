import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IMenuProps } from '../Commons/menu.interface'

export interface IContextualMenuProps extends ICommonsComponentProps, IMenuProps {

}

/*********************************************************
 * IContextualMenuEmits
 *
 * @description
 * Events of `<OrigamContextualMenu>`.
 ********************************************************/
export interface IContextualMenuEmits {}

/*********************************************************
 * IContextualMenuSlots
 *
 * @description
 * Every named slot is passed through to the inner `<OrigamMenu>`.
 *
 * @remarks
 * Keep the index signature, never an empty interface: the template does
 * `v-for="(_, name) in $slots"`, so vue-tsc fails with TS7053, which blocks
 * the type check of the whole package. It is loose on purpose, unknown slot
 * names are forwarded too; see `IMenuSlots` for those that reach the DOM.
 ********************************************************/
export interface IContextualMenuSlots {
    [name: string]: ((props: any) => any) | undefined
}

