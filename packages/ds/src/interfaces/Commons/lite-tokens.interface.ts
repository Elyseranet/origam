/*********************************************************
 * ITokenRule (#1911)
 *
 * @description
 * One innermost block of a token sheet: its wrapping at-rules and selector, outermost first, and its `[name, value]` declarations in source order.
 ********************************************************/
export interface ITokenRule {
    preludes: string[]
    decls: Array<[string, string]>
}

/*********************************************************
 * ILiteTokenIndex (#1911)
 *
 * @description
 * `baseline`: every declaration whose token is not owned by a component. `css(head)`: the declarations of one component token head, under their original selectors. `headsFor(file)`: the component heads an SFC reads, closed over the `var()` references between heads.
 ********************************************************/
export interface ILiteTokenIndex {
    baseline: string
    css: (head: string) => string
    headsFor: (file: string) => string[]
}
