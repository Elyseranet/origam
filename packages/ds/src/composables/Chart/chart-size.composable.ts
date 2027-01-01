import { computed } from 'vue'

import { useResizeObserver } from '../Commons/resizeObserver.composable'

/*********************************************************
 * useChartSize
 *
 * @description
 * Measures the chart's drawing surface (the rendered box of the element carrying `resizeRef`)
 * so the `viewBox` follows the container instead of a constant. It renders `fallback` until
 * something is measured (SSR, before mount, empty box), and its `aspectRatio` mode keeps
 * radial charts, gauges and maps undistorted.
 *
 * Dimensions de la surface de dessin d'un chart (#1317) : la boite
 * rendue de l'element portant `resizeRef`, afin que `viewBox` suive le
 * conteneur au lieu d'une constante. Tant que rien n'est mesure (SSR,
 * avant montage, boite nulle) on rend `fallback`, identique entre
 * serveur et premier rendu client — pas de mismatch d'hydratation.
 *
 * @description
 * `aspectRatio` (#1324, hauteur / largeur) est le mode des charts a
 * geometrie non deformable (radiaux : `1`, jauge, carte) : la surface a
 * ce rapport exact, sa largeur suit le conteneur et une hauteur imposee
 * (prop `height`) la plafonne — le cercle ou la carte n'est jamais
 * ecrase.
 *
 * @example
 * ```ts
 * import { useChartSize } from 'origam/composables'
 *
 * // Template: <svg :ref="resizeRef" :viewBox="`0 0 ${width} ${height}`">.
 * // Until the first measure, the fallback size is used; with an aspectRatio
 * // (height / width) the height follows the width.
 * const { resizeRef, width, height } = useChartSize({ width: 300, height: 180 }, { aspectRatio: 0.6 })
 * ```
 *
 * @param fallback Width and height used until the drawing surface is
 * measured.
 * @param options `aspectRatio` (height / width) keeps the drawing
 * area at that ratio.
 ********************************************************/
export function useChartSize (fallback: { width: number, height: number }, options: { aspectRatio?: number } = {}) {
    const { resizeRef, contentRect } = useResizeObserver<SVGSVGElement>()

    const measuredWidth = computed(() => contentRect.value?.width || fallback.width)
    const measuredHeight = computed(() => contentRect.value?.height || fallback.height)

    const width = computed(() => {
        const ratio = options.aspectRatio
        return ratio ? Math.min(measuredWidth.value, measuredHeight.value / ratio) : measuredWidth.value
    })
    const height = computed(() => options.aspectRatio ? width.value * options.aspectRatio : measuredHeight.value)

    return { resizeRef, width, height }
}
