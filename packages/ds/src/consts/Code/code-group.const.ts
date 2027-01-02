import type { ICodeProps } from '../../interfaces/Commons/code.interface'

/*********************************************************
 * CODE_GROUP_EMBED_PROPS
 *
 * @description
 * What `<OrigamCodeGroup>` forces on every `<OrigamCode>` it hosts: the tab
 * already shows the label, the group already owns the one surface and the
 * one copy button.
 ********************************************************/
export const CODE_GROUP_EMBED_PROPS: Pick<ICodeProps, 'hideHeader' | 'flat' | 'copyable'> = {
    /*********************************************************
     * hideHeader
     *
     * @description
     * Hides the header of each code block inside the group.
     ********************************************************/
    hideHeader: true,
    /*********************************************************
     * flat
     *
     * @description
     * Renders each code block inside the group flat.
     ********************************************************/
    flat: true,
    /*********************************************************
     * copyable
     *
     * @description
     * Turns off the copy button of each code block inside the group.
     ********************************************************/
    copyable: false
}

/*********************************************************
 * CODE_GROUP_DEFAULTS
 *
 * @description
 * Default values of the CodeGroup props.
 ********************************************************/
export const CODE_GROUP_DEFAULTS = {
    /*********************************************************
     * tag
     *
     * @description
     * Default root element: figure.
     ********************************************************/
    tag: 'figure',
    /*********************************************************
     * copyable
     *
     * @description
     * The copy button is shown by default.
     ********************************************************/
    copyable: true,
    /*********************************************************
     * lineNumbers
     *
     * @description
     * Line numbers are hidden by default.
     ********************************************************/
    lineNumbers: false,
    /*********************************************************
     * wrap
     *
     * @description
     * Long lines are not wrapped by default.
     ********************************************************/
    wrap: false
} as const
