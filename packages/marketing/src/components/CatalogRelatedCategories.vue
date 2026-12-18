<template>
  <div
    v-if="hasRelated"
    class="catalog-related"
    data-cy="catalog-related"
  >
    <origam-grid
      tag="ul"
      :columns="1"
      :gap="0"
      border-block-end
      :border-block-end-color="CATALOG_RELATED_RULE_COLOR"
    >
      <origam-row
        v-for="group in groups"
        :key="group.kind"
        tag="li"
        gutters="none"
        border-block-start
        :border-block-start-color="CATALOG_RELATED_RULE_COLOR"
        padding-block="4"
        :data-cy="`catalog-related-group-${group.kind}`"
      >
        <origam-col
          cols="12"
          md="3"
        >
          <origam-title
            :id="group.labelId"
            tag="h3"
            font-size="sm"
            font-weight="semibold"
          >
            <template #default>
              {{ group.label }}
            </template>
          </origam-title>
          <p
            class="catalog-related__count"
            :data-cy="`catalog-related-count-${group.kind}`"
          >
            {{ countLabel(group) }}
          </p>
        </origam-col>

        <origam-col
          cols="12"
          md="9"
        >
          <origam-list
            :id="group.listId"
            :items="group.items"
            :item-props="true"
            :limit="CATALOG_RELATED_LIMIT"
            :expanded="group.isOpen"
            :columns="CATALOG_RELATED_COLUMNS"
            gap="xs"
            density="compact"
            color="primary"
            padding="0"
            class="catalog-related__list"
            bg-color="transparent"
            :aria-labelledby="group.labelId"
            :data-cy="`catalog-related-list-${group.kind}`"
            @update:expanded="handleToggle(group.kind)"
          >
            <template #show-all="{ toggle: toggleList, controls }">
              <div class="catalog-related__more">
              <origam-btn
                variant="text"
                size="small"
                :border="false"
                :elevation="0"
                :append-icon="group.toggleIcon"
                :aria-expanded="group.isOpen"
                :aria-controls="controls"
                :data-cy="`catalog-related-toggle-${group.kind}`"
                @click="toggleList"
              >
                <template #default>
                  {{ group.toggleLabel }}
                </template>
              </origam-btn>
              </div>
            </template>
          </origam-list>
        </origam-col>
      </origam-row>
    </origam-grid>
  </div>
</template>

<script setup lang="ts">
import { useCatalogRelatedCategories } from '~/composables/useCatalogRelatedCategories'

import { CATALOG_RELATED_COLUMNS, CATALOG_RELATED_LIMIT, CATALOG_RELATED_RULE_COLOR } from '~/consts/catalog-detail-nav.const'
import { CATALOG_COUNT_FALLBACKS } from '~/consts/catalog-index.const'
import { useT } from '~/composables/useT'

import type { ICatalogDetailNavEmits, ICatalogDetailNavProps, ICatalogDetailNavSlots } from '~/interfaces/catalog-detail-nav.interface'
import type { ICatalogRelatedGroupView } from '~/interfaces/catalog-neighbours.interface'
import type { TReferenceKind } from '~/types/api-reference.type'

const props = defineProps<ICatalogDetailNavProps>()

defineEmits<ICatalogDetailNavEmits>()

defineSlots<ICatalogDetailNavSlots>()

/*********************************************************
 * Données
 *
 * @description
 * Une ligne par catégorie liée (piste B validée, #1172) : libellé et compteur étiqueté
 * à gauche, liens à droite. Au-delà de `CATALOG_RELATED_LIMIT` entrées la
 * ligne se replie ; les entrées repliées restent dans le DOM (`v-show`).
 ********************************************************/
const { groups, hasRelated, toggle } = useCatalogRelatedCategories(props)

/** Compteur étiqueté (§0.1) : « 6 composables », jamais « 6 ». */
const { tn } = useT()

const countLabel = (group: ICatalogRelatedGroupView) => tn(`catalog_index.count.${ group.kind }`, Number(group.count), CATALOG_COUNT_FALLBACKS[group.kind])

/*********************************************************
 * Repli
 *
 * @description
 * Le bouton « Show all N » déplie ou replie sa ligne.
 ********************************************************/
const handleToggle = (kind: TReferenceKind) => {
    toggle(kind)
}

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis le parent.
 ********************************************************/
defineExpose({})
</script>

<style lang="scss" scoped>
    .catalog-related {
        &__more {
            margin-block-start: var(--origam-grid---gap-xs, 4px);
            margin-block-end: var(--catalog-related__more---margin-block-end, 1rem);
        }

        &__list {
            margin-block: var(--catalog-related__list---margin-block, 1rem);
        }

        :deep(.origam-list-frame) > &__list {
            margin-block-end: 0;
        }

        &__count {
            margin: var(--catalog-related__count---margin, 2px 0 0);
            font-size: var(--catalog-related__count---font-size, 0.8125rem);
            color: var(--origam-color__text---secondary);
        }

    }
</style>

<style>
    :root {
        --catalog-related__count---margin: 2px 0 0;
        --catalog-related__count---font-size: 0.8125rem;
        --catalog-related__list---margin-block: 1rem;
        --catalog-related__more---margin-block-end: 1rem;
    }
</style>
