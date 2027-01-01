import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IMenuProps } from '../Menu/menu.interface'

export interface IContextualMenuProps extends ICommonsComponentProps, IMenuProps {

}

export interface IContextualMenuEmits {}

/*********************************************************
 * IContextualMenuSlots
 *
 * @description
 * Every named slot is passed through to the inner `<OrigamMenu>`.
 ********************************************************/
export interface IContextualMenuSlots {
    [name: string]: ((props: any) => any) | undefined
}

