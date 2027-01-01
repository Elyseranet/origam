import type { TIcon } from '../../types/Icon/icon.type'

/*********************************************************
 * IAdjacentProps
 *
 * @description
 * Media and accessible name of a component's OUTER prepend/append zone.
 *
 * @description
 * ⛔ issue #747 — `prependAriaLabel` / `appendAriaLabel` are what allow the
 * zone to become a real `role="button"` tab stop when `click:prepend` /
 * `click:append` is wired. Without one, `useAccessibleCommand` emits NO role
 * and NO tabindex rather than an anonymous ARIA button (WCAG 2.1 4.1.2), and
 * warns in development. Each accepts an i18n key or a literal string — the
 * same contract as the existing `closeLabel` on Alert / Chip / Dialog.
 ********************************************************/
export interface IAdjacentProps {
    /*********************************************************
     * appendAvatar
     *
     * @description
     * Image of an avatar shown after the content.
     ********************************************************/
    appendAvatar?: string
    /*********************************************************
     * appendIcon
     *
     * @description
     * Icon shown after the content.
     ********************************************************/
    appendIcon?: TIcon
    /*********************************************************
     * prependAvatar
     *
     * @description
     * Image of an avatar shown before the content.
     ********************************************************/
    prependAvatar?: string
    /*********************************************************
     * prependIcon
     *
     * @description
     * Icon shown before the content.
     ********************************************************/
    prependIcon?: TIcon
    /*********************************************************
     * prependAriaLabel
     *
     * @description
     * Accessible name of the prepended icon or avatar.
     ********************************************************/
    prependAriaLabel?: string
    /*********************************************************
     * appendAriaLabel
     *
     * @description
     * Accessible name of the appended icon or avatar.
     ********************************************************/
    appendAriaLabel?: string
}

/*********************************************************
 * IAdjacentInnerProps
 *
 * @description
 * Same surface for the INNER zone — the one rendered inside the field
 * chrome rather than outside it.
 *
 * @description
 * ⛔ issue #747 — `prependInnerAriaLabel` / `appendInnerAriaLabel` carry the
 * accessible name, under exactly the contract described on `IAdjacentProps`.
 ********************************************************/
export interface IAdjacentInnerProps {
    /*********************************************************
     * appendInnerAvatar
     *
     * @description
     * Image of an avatar shown at the end, inside the field.
     ********************************************************/
    appendInnerAvatar?: string
    /*********************************************************
     * appendInnerIcon
     *
     * @description
     * Icon shown at the end, inside the field.
     ********************************************************/
    appendInnerIcon?: TIcon
    /*********************************************************
     * prependInnerAvatar
     *
     * @description
     * Image of an avatar shown at the start, inside the field.
     ********************************************************/
    prependInnerAvatar?: string
    /*********************************************************
     * prependInnerIcon
     *
     * @description
     * Icon shown at the start, inside the field.
     ********************************************************/
    prependInnerIcon?: TIcon
    /*********************************************************
     * clearIcon
     *
     * @description
     * Icon of the clear button.
     ********************************************************/
    clearIcon?: TIcon
    /*********************************************************
     * clearable
     *
     * @description
     * Shows a button that empties the value.
     ********************************************************/
    clearable?: boolean
    /*********************************************************
     * prependInnerAriaLabel
     *
     * @description
     * Accessible name of the icon or avatar at the start of the field.
     ********************************************************/
    prependInnerAriaLabel?: string
    /*********************************************************
     * appendInnerAriaLabel
     *
     * @description
     * Accessible name of the icon or avatar at the end of the field.
     ********************************************************/
    appendInnerAriaLabel?: string
}

/** Click events emitted when the user clicks the prepend/append slots. */
export interface IAdjacentEmits {
    /*********************************************************
     * click:append
     *
     * @description
     * The appended icon or avatar was clicked.
     ********************************************************/
    (e: 'click:append', domEvent: MouseEvent): void
    /*********************************************************
     * click:prepend
     *
     * @description
     * The prepended icon or avatar was clicked.
     ********************************************************/
    (e: 'click:prepend', domEvent: MouseEvent): void
}

/** Slot signatures for adjacent prepend/append content. */
export interface IAdjacentSlots {
    /*********************************************************
     * prepend
     *
     * @description
     * Content before the component.
     ********************************************************/
    prepend?: () => any
    /*********************************************************
     * append
     *
     * @description
     * Content after the component.
     ********************************************************/
    append?: () => any
}

/**
 * Click events for the inner adjacent surface — these fire from icons
 * rendered INSIDE the input chrome (clear button, password toggle, etc.)
 * rather than from the outer prepend/append slots.
 */
export interface IAdjacentInnerEmits {
    /*********************************************************
     * click:appendInner
     *
     * @description
     * The appended icon or avatar inside the field was clicked.
     ********************************************************/
    (e: 'click:appendInner', domEvent: MouseEvent): void
    /*********************************************************
     * click:prependInner
     *
     * @description
     * The prepended icon or avatar inside the field was clicked.
     ********************************************************/
    (e: 'click:prependInner', domEvent: MouseEvent): void
    /*********************************************************
     * click:clear
     *
     * @description
     * The clear button was clicked.
     ********************************************************/
    (e: 'click:clear', domEvent: MouseEvent): void
}

/** Slot signatures for inner adjacent content (renders inside the input). */
export interface IAdjacentInnerSlots {
    /*********************************************************
     * prependInner
     *
     * @description
     * Content inside the field, before the value.
     ********************************************************/
    prependInner?: () => any
    /*********************************************************
     * appendInner
     *
     * @description
     * Content inside the field, after the value.
     ********************************************************/
    appendInner?: () => any
    /*********************************************************
     * clear
     *
     * @description
     * Content of the control that clears the value.
     ********************************************************/
    clear?: () => any
}
