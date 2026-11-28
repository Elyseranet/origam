<template>
  <enso-section
    :id="id"
    class="catalog-band"
    :surface="band.surface"
    :after="band.after"
    :aria-labelledby="titleId"
  >
    <origam-container
      class="home-container catalog-band__in"
      :class="{ 'catalog-band__in--toc': hasToc }"
    >
      <header class="catalog-band__header">
        <p class="catalog-band__eyebrow home-eyebrow">
          {{ eyebrow }}
        </p>

        <enso-section-title :id="titleId">
          {{ title }}
        </enso-section-title>

        <p
          v-if="lead"
          class="catalog-band__lead"
        >
          {{ lead }}
        </p>
      </header>

      <slot name="default" />
    </origam-container>
  </enso-section>
</template>

<script setup lang="ts">
import { computed, inject } from 'vue'
import { CATALOG_FICHE_KEY } from '~/consts/catalog-fiche.const'
import { ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'
import type { ICatalogBandProps, ICatalogBandSlots } from '~/interfaces/catalog-fiche.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Une bande de fiche : fond et jonction lus dans le rythme de la `CatalogFiche` qui la
 * porte, en-tête eyebrow doré + h2 (`EnsoSectionTitle`, comme la home), contenu en slot.
 * Hors fiche, elle se pose sur `default`, sans jonction.
 ********************************************************/
const props = withDefaults(defineProps<ICatalogBandProps>(), {
    lead: undefined
})

defineEmits([])

defineSlots<ICatalogBandSlots>()

/*********************************************************
 * Fond et sommaire
 *
 * @description
 * `titleId` est l'id du h2 : `aria-labelledby` de la bande le désigne.
 ********************************************************/
const fiche = inject(CATALOG_FICHE_KEY, null)

const titleId = computed(() => `${props.id}-title`)
const band = computed(() => fiche?.rhythm.value[props.id] ?? { surface: ENSO_SECTION_SURFACE.DEFAULT, after: undefined })
const hasToc = computed(() => fiche?.hasToc.value ?? false)

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
// Le rail occupe la gouttière de gauche : le contenu de la bande lui laisse la place.
.catalog-band {
    scroll-margin-block-start: var(--origam-layout---position-top, 0px);

    &__in {
        display: flex;
        flex-direction: column;
        gap: 30px;

        &--toc {
            padding-inline-start: calc(var(--site-gutter) + var(--catalog-fiche---toc-width));
        }
    }

    &__header {
        display: grid;
        gap: 10px;
    }

    &__eyebrow {
        margin: 0;
    }

    &__lead {
        max-inline-size: 62ch;
        margin: 0;
        font-size: var(--home-fs-lead);
        line-height: var(--home-lh-body);
        color: var(--origam-color__text---secondary);
    }
}
</style>
