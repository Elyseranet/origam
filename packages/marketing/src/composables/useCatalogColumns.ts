import { onBeforeUnmount, onMounted, ref } from 'vue'
import { CATALOG_MOSAIC_BREAKPOINTS, CATALOG_MOSAIC_COLUMNS } from '~/consts/catalog-mosaic.const'
import type { TCatalogMosaicColumns } from '~/types/catalog-mosaic.type'

/**
 * Nombre de colonnes de la mosaïque à la largeur d'écran courante : 4 au bureau, 2 de 601 à 1000 px, 1 au-delà vers le bas.
 *
 * L'ordre de rendu en dépend (un util pur range les tuiles sans trou pour CE nombre de colonnes) : il
 * doit donc être connu du JS. Le rendu serveur et le premier rendu client prennent le bureau, puis le
 * montage lit les media queries : aucun écart d'hydratation.
 */
export function useCatalogColumns () {
    const columns = ref<TCatalogMosaicColumns>(CATALOG_MOSAIC_COLUMNS.DESKTOP)

    let desktop: MediaQueryList | null = null
    let tablet: MediaQueryList | null = null

    const update = () => {
        columns.value = desktop?.matches
            ? CATALOG_MOSAIC_COLUMNS.DESKTOP
            : tablet?.matches ? CATALOG_MOSAIC_COLUMNS.TABLET : CATALOG_MOSAIC_COLUMNS.MOBILE
    }

    onMounted(() => {
        desktop = window.matchMedia(`(min-width: ${ CATALOG_MOSAIC_BREAKPOINTS.DESKTOP_MIN }px)`)
        tablet = window.matchMedia(`(min-width: ${ CATALOG_MOSAIC_BREAKPOINTS.TABLET_MIN }px)`)
        desktop.addEventListener('change', update)
        tablet.addEventListener('change', update)
        update()
    })

    onBeforeUnmount(() => {
        desktop?.removeEventListener('change', update)
        tablet?.removeEventListener('change', update)
    })

    return { columns }
}
