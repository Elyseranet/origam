<template>
  <origam-grid
    tag="ul"
    class="catalog-mosaic"
    :columns="columns"
    rows="none"
    :gap="`${CATALOG_MOSAIC_GAP}px`"
    :auto-rows="rowHeight"
    :data-cy="`${dataCy}-grid`"
    :data-columns="columns"
  >
    <template
      v-for="entry in entries"
      :key="entry.key"
    >
      <origam-grid-item
        v-if="entry.air"
        tag="li"
        class="catalog-mosaic__item catalog-mosaic__item--air"
        aria-hidden="true"
        inert
        :column="entry.column"
        :row="entry.row"
        :data-cy="`${dataCy}-air`"
        :data-air-rank="entry.air.rank"
      >
        <catalog-air-tile
          :air="entry.air"
          :compact="columns === 1"
        />
      </origam-grid-item>
      <origam-grid-item
        v-else-if="entry.tile"
        tag="li"
        class="catalog-mosaic__item"
        :column="spanOf(entry.tile.cols)"
        :row="spanOf(entry.tile.rows)"
        :style="itemStyle(entry.tile.slug)"
      >
        <catalog-tile
          :tile="entry.tile"
          :kind="kind"
          :compact="columns === 1"
          :active-tags="activeTags"
          :data-cy="`${dataCy}-card-${entry.tile.slug}`"
          @tag="handleTag"
        >
          <template
            v-if="$slots.preview"
            #preview="{ tile: previewTile }"
          >
            <slot
              name="preview"
              :tile="previewTile"
            />
          </template>
        </catalog-tile>
      </origam-grid-item>
    </template>
  </origam-grid>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_AIR_EVERY_ROWS } from '~/consts/catalog-air.const'
import { CATALOG_MOSAIC_COLUMNS, CATALOG_MOSAIC_GAP, CATALOG_MOSAIC_ROW_HEIGHT } from '~/consts/catalog-mosaic.const'
import { useCatalogColumns } from '~/composables/useCatalogColumns'
import type { ICatalogMosaicEmits, ICatalogMosaicEntry, ICatalogMosaicProps, ICatalogFilterTag, ICatalogTile } from '~/interfaces/catalog-index.interface'
import type { TCatalogTileSpan } from '~/types/catalog-tile.type'
import { estimateRows, isAirShownCompact, planAirSlots, toAirTile } from '~/utils/catalog-air.util'
import { layoutMosaic } from '~/utils/catalog-mosaic.util'
import { VIEW_TRANSITION_MAX_NAMED_TILES } from '~/consts/view-transition.const'
import { tileTransitionName } from '~/utils/view-transition.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * La mosaïque : `origam-grid` + `origam-grid-item`, des tuiles qui couvrent 1 ou 2 colonnes et 1 ou 2
 * rangées, placées ligne par ligne SANS `dense`. Un util pur range d'avance les tuiles filtrées pour
 * qu'elles ne laissent aucun trou, et le DOM est rendu dans cet ordre : Tab suit la lecture. À une
 * colonne aucune étendue n'est posée (une 2e colonne implicite apparaîtrait).
 * Les tuiles d'air (#1680, décor : ni lien ni bouton, `aria-hidden` + `inert`) réservent leurs cases AVANT les cartes, posées explicitement ; chacune est insérée dans le DOM
 * avant la première carte de sa rangée. À une colonne l'ordre et les rangées sont ceux du bureau (4 colonnes) : un bandeau sur deux.
 * `rows="none"` : sans lui la 1re rangée est une rangée explicite `auto` qui grandit avec son contenu et
 * décale toutes les tailles ; les rangées implicites ont toutes la hauteur de `autoRows`.
 ********************************************************/
const props = defineProps<ICatalogMosaicProps>()

const emits = defineEmits<ICatalogMosaicEmits>()

// `preview` : l'aperçu vivant d'une tuile, posé sur sa planche à la place de l'aquarelle (#1648).
defineSlots<{ preview?: (props: { tile: ICatalogTile }) => unknown }>()

/*********************************************************
 * Placement
 ********************************************************/
const { columns } = useCatalogColumns()

const rowHeight = computed(() => (columns.value === 1 ? 'auto' : `${ CATALOG_MOSAIC_ROW_HEIGHT }px`))

// À une colonne la grille n'a pas de rangées : le plan (cartes ET tuiles d'air) est celui du bureau.
const planColumns = computed(() => (columns.value === 1 ? CATALOG_MOSAIC_COLUMNS.DESKTOP : columns.value))

const entries = computed<ICatalogMosaicEntry[]>(() => {
    const airs = planAirSlots(estimateRows(props.tiles, planColumns.value), planColumns.value, CATALOG_AIR_EVERY_ROWS)
    const { placements } = layoutMosaic(props.tiles, planColumns.value, airs)
    const result: ICatalogMosaicEntry[] = []
    let next = 0

    const pushAir = () => {
        const slot = airs[next++]!

        if (columns.value === 1 && !isAirShownCompact(slot.rank)) return

        result.push({
            key: `air-${ slot.rank }`,
            air: toAirTile(slot),
            column: columns.value === 1 ? undefined : `${ slot.col + 1 } / span ${ slot.cols }`,
            row: columns.value === 1 ? undefined : `${ slot.row + 1 } / span 1`
        })
    }

    for (const placement of placements) {
        while (next < airs.length && placement.row >= airs[next]!.row) pushAir()
        result.push({ key: placement.item.slug, tile: placement.item })
    }

    while (next < airs.length) pushAir()

    return result
})

// Chaque carte porte un nom de View Transition pour être animée d'une place à l'autre ; passé un seuil, aucune n'est nommée (coût de capture).
const isNamed = computed(() => props.tiles.length <= VIEW_TRANSITION_MAX_NAMED_TILES)
const itemStyle = (slug: string) => (isNamed.value ? { viewTransitionName: tileTransitionName(slug) } : undefined)

const spanOf = (span: TCatalogTileSpan) => (columns.value === 1 || span === 1 ? undefined : 'span 2')

/*********************************************************
 * Tags
 ********************************************************/
const handleTag = (tag: ICatalogFilterTag) => {
    emits('tag', tag)
}

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-mosaic {
    margin: 0;
    padding: 0;
    list-style: none;

    &__item {
        display: flex;
        min-inline-size: 0;
        min-block-size: 0;
    }

    &__item > :deep(*) {
        flex: 1;
    }
}
</style>
