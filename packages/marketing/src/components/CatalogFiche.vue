<template>
  <div
    class="catalog-fiche"
    data-cy="catalog-fiche"
  >
    <catalog-toc
      v-if="hasToc"
      :sections="sections"
      :category="category"
    />

    <slot name="default" />
  </div>
</template>

<script setup lang="ts">
import { computed, provide } from 'vue'
import { CATALOG_FICHE_KEY, CATALOG_FICHE_MIN_SECTIONS, CATALOG_FICHE_SUNKEN_IDS } from '~/consts/catalog-fiche.const'
import type { ICatalogFicheProps, ICatalogFicheSlots } from '~/interfaces/catalog-fiche.interface'
import { ensoFicheRhythm } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Corps d'une fiche du catalogue (#1621) : une suite de `CatalogBand` et, au-dessus,
 * le sommaire collant. Le sommaire occupe la gouttière de gauche, hors flux : la fiche
 * en est le repère (`position: relative`), et elle seule sait combien de bandes elle porte.
 ********************************************************/
const props = defineProps<ICatalogFicheProps>()

defineEmits([])

defineSlots<ICatalogFicheSlots>()

/*********************************************************
 * Rythme et sommaire
 *
 * @description
 * Fonds et jonctions sont calculés ici, une seule fois, sur la liste des bandes : une
 * bande absente (`v-if`) ne laisse pas de trou dans l'alternance. Sous
 * `CATALOG_FICHE_MIN_SECTIONS` bandes, un sommaire n'aide personne : il n'y en a pas.
 ********************************************************/
const hasToc = computed(() => props.sections.length >= CATALOG_FICHE_MIN_SECTIONS)
const rhythm = computed(() => ensoFicheRhythm(props.sections.map(section => section.id), CATALOG_FICHE_SUNKEN_IDS))

provide(CATALOG_FICHE_KEY, { rhythm, hasToc })

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-fiche {
    position: relative;
}
</style>
