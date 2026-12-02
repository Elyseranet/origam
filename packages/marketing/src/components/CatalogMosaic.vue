<template>
  <origam-grid
    tag="ul"
    class="catalog-mosaic"
    :class="{ 'catalog-mosaic--api': isApi }"
    :columns="columns"
    rows="none"
    :gap="`${CATALOG_MOSAIC_GAP}px`"
    :auto-rows="rowHeight"
    :data-cy="`${dataCy}-grid`"
    :data-columns="columns"
  >
    <origam-grid-item
      v-for="tile in ordered"
      :key="tile.slug"
      tag="li"
      class="catalog-mosaic__item"
      :column="spanOf(tile.cols)"
      :row="spanOf(tile.rows)"
    >
      <catalog-tile
        :tile="tile"
        :kind="kind"
        :compact="columns === 1"
        :active-tags="activeTags"
        :data-cy="`${dataCy}-card-${tile.slug}`"
        @tag="handleTag"
      />
    </origam-grid-item>
  </origam-grid>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_API_KINDS, CATALOG_MOSAIC_GAP, CATALOG_MOSAIC_ROW_HEIGHT, CATALOG_MOSAIC_ROW_HEIGHT_API } from '~/consts/catalog-mosaic.const'
import { useCatalogColumns } from '~/composables/useCatalogColumns'
import type { ICatalogMosaicEmits, ICatalogMosaicProps, ICatalogFilterTag } from '~/interfaces/catalog-index.interface'
import type { TCatalogTileSpan } from '~/types/catalog-tile.type'
import { orderMosaic } from '~/utils/catalog-mosaic.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * La mosaïque : `origam-grid` + `origam-grid-item`, des tuiles qui couvrent 1 ou 2 colonnes et 1 ou 2
 * rangées, placées ligne par ligne SANS `dense`. Un util pur range d'avance les tuiles filtrées pour
 * qu'elles ne laissent aucun trou, et le DOM est rendu dans cet ordre : Tab suit la lecture. À une
 * colonne l'ordre ne bouge pas et aucune étendue n'est posée (une 2e colonne implicite apparaîtrait).
 * `rows="none"` : sans lui la 1re rangée est une rangée explicite `auto` qui grandit avec son contenu et
 * décale toutes les tailles ; les rangées implicites ont toutes la hauteur de `autoRows`.
 ********************************************************/
const props = defineProps<ICatalogMosaicProps>()

const emits = defineEmits<ICatalogMosaicEmits>()

defineSlots<Record<string, never>>()

/*********************************************************
 * Placement
 ********************************************************/
const { columns } = useCatalogColumns()

const isApi = computed(() => CATALOG_API_KINDS.includes(props.kind))
const rowHeight = computed(() => (columns.value === 1 ? 'auto' : `${ isApi.value ? CATALOG_MOSAIC_ROW_HEIGHT_API : CATALOG_MOSAIC_ROW_HEIGHT }px`))

const ordered = computed(() => orderMosaic(props.tiles, columns.value))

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
