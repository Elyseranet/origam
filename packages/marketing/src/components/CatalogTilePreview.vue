<template>
  <div
    ref="root"
    class="catalog-preview"
    inert
    aria-hidden="true"
    :data-cy="`preview-${slug}`"
  >
    <template v-if="isVisible && !hasFailed">
      <div
        v-for="variant in variants"
        :key="variant.label"
        class="catalog-preview__item"
      >
        <component
          :is="`origam-${slug}`"
          v-bind="variant.props"
        >
          {{ variant.slotContent }}
        </component>
      </div>
    </template>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onErrorCaptured, onMounted, ref } from 'vue'
import { CATALOG_PREVIEW_ROOT_MARGIN } from '~/consts/catalog-mosaic.const'
import type { ICatalogTilePreviewProps } from '~/interfaces/catalog-index.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Aperçu de variantes d'un composant : de VRAIES instances Origam, rendues seulement quand la tuile
 * approche de l'écran (une page de 95 tuiles ne monte pas 150 composants au chargement). Décoratif :
 * `inert` et `aria-hidden`, ni focus ni lecteur d'écran n'y entrent.
 ********************************************************/
defineProps<ICatalogTilePreviewProps>()

defineEmits([])

defineSlots<Record<string, never>>()

/*********************************************************
 * Rendu paresseux
 *
 * @description
 * Un `IntersectionObserver` décide du premier rendu ; sans lui (rendu serveur, vieux navigateur) l'aperçu
 * reste vide et la tuile garde sa place : la grille ne bouge pas.
 ********************************************************/
const root = ref<HTMLElement | null>(null)
const isVisible = ref(false)

let observer: IntersectionObserver | null = null

onMounted(() => {
    if (!root.value || typeof IntersectionObserver === 'undefined') {
        isVisible.value = true

        return
    }

    observer = new IntersectionObserver(([entry]) => {
        if (entry?.isIntersecting) {
            isVisible.value = true
            observer?.disconnect()
        }
    }, { rootMargin: `${ CATALOG_PREVIEW_ROOT_MARGIN }px` })

    observer.observe(root.value)
})

onBeforeUnmount(() => {
    observer?.disconnect()
})

/*********************************************************
 * Aperçu qui échoue
 *
 * @description
 * Une variante peut exiger des props que la base ne porte pas (`OrigamBracket` veut ses `rounds`) : son
 * rendu lève. L'erreur s'arrête ICI, l'aperçu se retire, et le reste de la mosaïque continue de se mettre
 * à jour (sans cela, une erreur de rendu figeait toute la liste filtrée).
 ********************************************************/
const hasFailed = ref(false)

onErrorCaptured(() => {
    hasFailed.value = true

    return false
})

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-preview {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    align-items: center;
    min-block-size: 36px;
    padding: 12px;
    border: 1px solid var(--origam-color__border---subtle);
    border-radius: 10px;
    background: var(--origam-color__surface---raised);
    overflow: hidden;

    &__item {
        display: inline-flex;
        max-inline-size: 100%;
    }
}
</style>
