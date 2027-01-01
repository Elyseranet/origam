/*********************************************************
 * renameDeclarations
 *
 * @description
 * Renames the property of each `prop: value` declaration found in `names`, leaves the others as they are.
 *
 * @param declarations `property: value` declarations.
 * @param names New name of each property to rename.
 * @returns The renamed declarations.
 ********************************************************/
export function renameDeclarations (declarations: Array<string>, names: Readonly<Record<string, string>>): Array<string> {
    return declarations.map((declaration) => {
        const colon = declaration.indexOf(':')
        const property = declaration.slice(0, colon)

        return `${names[property] ?? property}${declaration.slice(colon)}`
    })
}
