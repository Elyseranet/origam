import type {
    IAdjacentInnerEmits
} from '../Commons/adjacent.interface'
import type { IBorderProps } from '../Commons/border.interface'
import type { IChipProps } from '../Chip/chip.interface'
import type { IColorProps } from '../Commons/color.interface'
import type { ICommonsComponentProps } from '../Commons/commons.interface'
import type { IDensityProps } from '../Commons/density.interface'
import type { IElevationProps } from '../Commons/elevation.interface'
import type { IFocusEmits } from '../Commons/focus.interface'
import type {
    IFieldProps,
    IFieldSlots
} from '../Field/field.interface'
import type {
    IInputEmits,
    IInputProps,
    IInputSlots
} from '../Input/input.interface'
import type { IMarginProps } from '../Commons/margin.interface'
import type { IPaddingProps } from '../Commons/padding.interface'
import type { IRoundedProps } from '../Commons/rounded.interface'

import type {
    TFile,
    TFileFieldDisplay,
    TFileSize
} from '../../types/FileField/file-field.type'

export interface IFileFieldProps extends ICommonsComponentProps, IColorProps, IDensityProps, IFieldProps, IInputProps, IPaddingProps, IMarginProps, IBorderProps, IRoundedProps, IElevationProps {
    chips?: boolean
    counter?: boolean
    /*****************************************************
     * counterSizeString
     *
     * @description
     * Locale key of the counter used when `showSize` is set; receives the file
     * count and total size.
     ****************************************************/
    counterSizeString?: string
    /*****************************************************
     * counterString
     *
     * @description
     * Locale key of the file counter; receives the file count.
     ****************************************************/
    counterString?: string
    placeholder?: string
    /*****************************************************
     * persistentPlaceholder
     *
     * @description
     * Keeps the field active so the placeholder stays visible without focus.
     ****************************************************/
    persistentPlaceholder?: boolean
    /*****************************************************
     * persistentCounter
     *
     * @description
     * Keeps the counter visible when the field is not focused.
     ****************************************************/
    persistentCounter?: boolean
    multiple?: boolean
    showSize?: TFileSize
    modelValue?: TFile
    /*****************************************************
     * chipProps
     *
     * @description
     * Extra props for the file chips.
     ****************************************************/
    chipProps?: IChipProps
    maxFileSize?: number
    dragndrop?: boolean
    dragndropIcon?: string
    fileIcon?: string
    removeIcon?: string
    downloadIcon?: string
    downloadable?: boolean
    progress?: Array<number>
    dropzoneTitle?: string
    dropzoneSubtitle?: string
    maxFileSizeErrorString?: string
    /**
     * How a multi-file selection is rendered:
     *   - `'list'`     (default) — vertical card stack under the field.
     *   - `'chips'`    — each file as a closable `<OrigamChip>` inline.
     *   - `'counter'`  — single text "{n} files" + an `<OrigamCounter>`.
     *
     * Single-file selection ignores this prop and always shows the file
     * name with a paperclip prepend.
     */
    display?: TFileFieldDisplay
    /**
     * Render the field as a large outlined drop-zone instead of an inline
     * input. Equivalent to (and aliased by) the legacy `dragndrop` prop —
     * keep both for backward-compat. When `true`, the wrapper accepts
     * native drag-and-drop events, paints a `--dragging` modifier on
     * dragover, and falls back to a click-to-browse interaction.
     */
    dropzone?: boolean
}

/*********************************************************
 * IFileFieldEmits
 *
 * @description
 * ⛔ Extends `IFocusEmits` + `IAdjacentInnerEmits` directly rather than the
 * full `IFieldEmits` — `<OrigamFileField>` wraps `<origam-field>` directly
 * and calls its OWN `useStateFlag(props, {state: 'focus', source: 'focused'})` and its OWN `useAdjacent(props)` /
 * `useAdjacentInner(props)`, so `update:focused` / `click:appendInner` /
 * `click:prependInner` are genuinely emitted at THIS level. `IActiveEmits`
 * (`update:active`) is deliberately excluded: this component passes its
 * OWN `isActive || isDirty` computed DOWN to `<origam-field>` as a plain
 * prop, with no `@update:active` listener wired to relay the child's
 * internal toggle — declaring it here promised an event nobody ever fired
 * (issue: guard `unemitted-declarations`, `FileField:update:active`).
 ********************************************************/
export interface IFileFieldEmits extends IFocusEmits, IAdjacentInnerEmits, IInputEmits {
    /*********************************************************
     * click:control
     *
     * @description
     * The field control was clicked.
     ********************************************************/
    (e: 'click:control', value: MouseEvent): void
    /*********************************************************
     * mousedown:control
     *
     * @description
     * The mouse button was pressed on the field control.
     ********************************************************/
    (e: 'mousedown:control', value: MouseEvent): void
    /*********************************************************
     * click:remove
     *
     * @description
     * The remove button of a file was clicked.
     ********************************************************/
    (e: 'click:remove', value: { file: File, index: number }): void
    /*********************************************************
     * click:download
     *
     * @description
     * The download button of a file was clicked.
     ********************************************************/
    (e: 'click:download', value: { file: File, index: number }): void
    /*********************************************************
     * drop
     *
     * @description
     * Fired when files are dropped onto the dropzone. Includes the raw DragEvent.
     ********************************************************/
    (e: 'drop', value: { files: Array<File>, event: DragEvent }): void
    /*********************************************************
     * error:max-size
     *
     * @description
     * Fired when one or more dropped/selected files exceed maxFileSize. Includes the list of rejected
     * files and generated error messages.
     ********************************************************/
    (e: 'error:max-size', value: { files: Array<File>, maxFileSize: number, message: Array<string> }): void
}

export interface IFileFieldSlots extends IFieldSlots, Omit<IInputSlots, 'default'> {
    counter?: (data: { counter: string, value: string | number, max?: string | number }) => any
    field?: (data: { id: string, isDisabled: boolean, isDirty: boolean, isValid: boolean | undefined, isReadonly: boolean }) => any
    dropzone?: (data: { isDragging: boolean, browse: () => void }) => any
    item?: (data: { file: File, index: number, progress: number, remove: () => void, download: () => void }) => any
    chip?: (data: { fileNames: string, totalBytes: number, totalBytesReadable: string, props: Record<string, any> }) => any
    selection?: () => any
}
