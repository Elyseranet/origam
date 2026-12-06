/**
 * Valeur d'exécution de chaque membre d'un enum, lue dans sa déclaration
 * (`VERTICAL = 'vertical'`) : la base ne stocke que la clé (`ENUM.KEY`), or
 * c'est la valeur qu'on écrit dans un template (§5.4).
 *
 * Un membre sans initialiseur (`A,`) n'a pas de valeur littérale à montrer :
 * il est absent du résultat plutôt que deviné.
 */
export function enumMemberValues (definition: string): Record<string, string> {
    const body = definition.slice(definition.indexOf('{') + 1, definition.lastIndexOf('}'))
    const out: Record<string, string> = {}

    for (const line of body.split('\n')) {
        const match = /^\s*['"]?([A-Za-z_$][\w$]*)['"]?\s*=\s*(.+?)\s*,?\s*(?:\/\/.*)?$/.exec(line)

        if (match?.[1] && match[2]) out[match[1]] = match[2]
    }

    return out
}
