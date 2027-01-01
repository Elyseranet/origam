/*********************************************************
 * ITokenRule (#1911)
 *
 * @description
 * One innermost block of a token sheet: its wrapping at-rules and selector, outermost first, and its `[name, value]` declarations in source order.
 ********************************************************/
export interface ITokenRule {
    /*********************************************************
     * preludes
     *
     * @description
     * At-rules and selector that wrap the block, outermost first.
     ********************************************************/
    preludes: string[]
    /*********************************************************
     * decls
     *
     * @description
     * Declarations of the block, as `[name, value]` pairs in source order.
     ********************************************************/
    decls: Array<[string, string]>
}

/*********************************************************
 * ILiteTokenIndex (#1911)
 *
 * @description
 * `baseline`: every declaration not moved to a component block. `css(head)`: the declarations of one component token head, under their original selectors. `headsFor(file)`: the component heads an SFC and the DS modules it imports read, closed over the `var()` references between heads.
 ********************************************************/
export interface ILiteTokenIndex {
    /*********************************************************
     * baseline
     *
     * @description
     * CSS of every declaration that stays in the entry stylesheet.
     ********************************************************/
    baseline: string
    /*********************************************************
     * css
     *
     * @description
     * Returns the CSS of one component's tokens, under their original selectors.
     ********************************************************/
    css: (head: string) => string
    /*********************************************************
     * headsFor
     *
     * @description
     * Returns the component token families read by a file and the DS modules it
     * imports.
     ********************************************************/
    headsFor: (file: string) => string[]
}

/*********************************************************
 * ILiteTokenState (#1911)
 *
 * @description
 * The live index, the sheet paths it is built from, and `reload()` to rebuild it after a sheet edit.
 ********************************************************/
export interface ILiteTokenState {
    /*********************************************************
     * index
     *
     * @description
     * Token index in use.
     ********************************************************/
    index: ILiteTokenIndex
    /*********************************************************
     * sheets
     *
     * @description
     * Paths of the token sheets the index is built from.
     ********************************************************/
    sheets: string[]
    /*********************************************************
     * reload
     *
     * @description
     * Rebuilds the index after a token sheet changes.
     ********************************************************/
    reload: () => void
}
