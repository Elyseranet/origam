/**
 * Découpe un identifiant en segments où le navigateur peut passer à la ligne :
 * après chaque `_` (PARALLAX_DIRECTION) et avant une majuscule qui suit une
 * minuscule (ICommonsComponentProps). Jamais au milieu d'un mot.
 */
export function breakOpportunities (text: string): string[] {
    return text.split(/(?<=_)|(?<=[a-z0-9])(?=[A-Z])/).filter(Boolean)
}
