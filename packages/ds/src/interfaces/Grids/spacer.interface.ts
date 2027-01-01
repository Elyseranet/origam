import type {
    ICommonsComponentProps,
    ICommonsComponentSlots,
    ITagProps
} from '../Commons/commons.interface'

export interface ISpacerProps extends ICommonsComponentProps, ITagProps {

}

/*********************************************************
 * ISpacerEmits
 *
 * @description
 * `<OrigamSpacer>` emits no events.
 ********************************************************/
export interface ISpacerEmits {}

/*********************************************************
 * ISpacerSlots
 *
 * @description
 * Slots of `<OrigamSpacer>`: an optional default slot.
 ********************************************************/
export interface ISpacerSlots extends ICommonsComponentSlots {}
