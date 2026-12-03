/** Ouverture de la palette de recherche, partagée entre le layout (qui la rend) et les pages qui la déclenchent. */
export function useSearchPalette () {
    return useState<boolean>('search-palette-open', () => false)
}
