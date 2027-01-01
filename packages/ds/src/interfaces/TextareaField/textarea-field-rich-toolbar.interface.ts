import type {
    TTextareaToolbarCommand,
    TTextareaToolbarPosition
} from '../../types/TextareaField/textarea-field-rich-toolbar.type'

import type { ITextareaRichActiveState } from './textarea-field-rich.interface'

/*********************************************************
 * ITextareaFieldRichToolbarProps
 *
 * @description
 * Props of the internal formatting toolbar of `<OrigamTextareaField>`.
 *
 * @remarks
 * Private to the package (reached through the `OrigamTextareaField`
 * slots), so its API can change without breaking consumers.
 ********************************************************/
export interface ITextareaFieldRichToolbarProps {
    /*********************************************************
     * items
     *
     * @description
     * Formatting commands to show, in order.
     ********************************************************/
    items: ReadonlyArray<TTextareaToolbarCommand>
    /*********************************************************
     * active
     *
     * @description
     * Formats active at the caret, used to mark the buttons as pressed.
     ********************************************************/
    active: ITextareaRichActiveState
    /*********************************************************
     * position
     *
     * @description
     * Position of the toolbar. Defaults to `top`.
     ********************************************************/
    position?: TTextareaToolbarPosition
    /*********************************************************
     * disabled
     *
     * @description
     * Disables the toolbar buttons.
     ********************************************************/
    disabled?: boolean
}

/**
 * Emits the toolbar surfaces upwards. `format` carries the command id
 * and, for link insertion, the URL the user typed.
 */
export interface ITextareaFieldRichToolbarEmits {
    /*********************************************************
     * format
     *
     * @description
     * A toolbar formatting command was chosen.
     ********************************************************/
    (e: 'format', command: TTextareaToolbarCommand, value?: string): void
}

/*********************************************************
 * ITextareaFieldRichToolbarSlots
 *
 * @description
 * `#toolbar-item` replaces each button of the row; the link popover stays.
 ********************************************************/
export interface ITextareaFieldRichToolbarSlots {
    /*********************************************************
     * toolbar-item
     *
     * @description
     * Replaces one toolbar button. `icon` is the button's SVG path.
     ********************************************************/
    'toolbar-item'?: (data: {
        command: TTextareaToolbarCommand
        label: string
        icon: string
        isActive: boolean
        onClick: () => void
    }) => any
}

/**
 * Public payload exposed by the `#toolbar` slot of `OrigamTextareaField`.
 * Consumers can render a fully custom toolbar while still reusing the
 * core formatting machinery.
 */
export interface ITextareaToolbarSlotProps {
    format: (command: TTextareaToolbarCommand, value?: string) => void
    isFormat: (command: TTextareaToolbarCommand) => boolean
    items: ReadonlyArray<TTextareaToolbarCommand>
    active: ITextareaRichActiveState
}
