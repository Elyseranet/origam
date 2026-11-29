import type { TEditorialSectionView } from '~/types/editorial.type'

/**
 * Rythme de fonds d'une suite de sections : elles alternent `default` et `overlay`, et la DERNIÈRE est
 * toujours `overlay` : c'est le fond d'où part le ciel de la scène « Crépuscule ». Chaque vue porte sa
 * `surface` et ce qui la précède (`after` : l'en-tête pour la première, sinon la surface d'avant), les deux
 * props d'`EnsoSection`, qui peint la jonction (#1620).
 */
export function editorialSectionViews<T> (sections: readonly T[]): TEditorialSectionView<T>[] {
    const surfaceAt = (index: number) => ((sections.length - 1 - index) % 2 === 0 ? 'overlay' : 'default')

    return sections.map((section, index) => ({
        ...section,
        surface: surfaceAt(index),
        after: index === 0 ? 'header' : surfaceAt(index - 1)
    }))
}
