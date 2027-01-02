<template>
  <div class="catalog-used-by">
    <div class="catalog-used-by__head">
      <strong
        class="catalog-used-by__count"
        aria-live="polite"
        :data-cy="`${prefix}-used-by-count`"
      >
        {{ usedBy.countLabel.value }}
      </strong>

      <origam-btn
        v-if="usedBy.isCollapsible.value"
        variant="text"
        size="small"
        :append-icon="usedBy.isOpen.value ? 'mdi-chevron-up' : 'mdi-chevron-down'"
        :aria-expanded="usedBy.isOpen.value"
        :data-cy="`${prefix}-used-by-toggle`"
        @click="usedBy.toggle"
      >
        {{ usedBy.toggleLabel.value }}
      </origam-btn>
    </div>

    <ul
      class="catalog-used-by__list"
      :data-cy="`${prefix}-used-by-grid`"
    >
      <li
        v-for="entry in usedBy.shown.value"
        :key="entry.key"
        class="catalog-used-by__item"
      >
        <origam-list-item
          class="catalog-used-by__row"
          :to="entry.to"
          :data-cy="`${prefix}-used-by-card-${entry.key}`"
        >
          <span class="catalog-used-by__name">{{ entry.name }}</span>

          <span
            v-if="entry.context"
            class="catalog-used-by__context"
          >
            {{ entry.context }}
            <code v-if="entry.contextCode">{{ entry.contextCode }}</code>
          </span>

          <origam-icon
            v-if="entry.to"
            icon="mdi-arrow-right"
            size="x-small"
            class="catalog-used-by__arrow"
            aria-hidden="true"
          />
        </origam-list-item>
      </li>
    </ul>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useUsedBy } from '~/composables/useUsedBy'
import type { ICatalogUsedByProps } from '~/interfaces/catalog-used-by.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bande « Utilisé par » des types, enums, interfaces et constantes (§5.3-A) :
 * une ligne par référence — le consommateur, son contexte, une flèche. Tout
 * jusqu'à 12 références ; au-delà, « 12 des N » et « Voir les N » (`useUsedBy`).
 ********************************************************/
const props = defineProps<ICatalogUsedByProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const usedBy = useUsedBy(computed(() => props.entries))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-used-by {
    &__head {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: var(--origam-space---2, 0.5rem);
        margin-block-end: var(--origam-space---2, 0.5rem);
    }

    &__count {
        font-size: var(--origam-font__size---md, 0.875rem);
        color: var(--origam-color__text---primary);
    }

    &__list {
        display: grid;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__item {
        border-block-end: 1px solid var(--origam-color__border---subtle);
    }

    &__row {
        :deep(.origam-list-item__content) {
            display: grid;
            grid-template-columns: auto minmax(0, 1fr) auto;
            gap: var(--origam-space---3, 0.75rem);
            align-items: center;
        }
    }

    &__name {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 600;
        color: var(--origam-color__action--primary---fgSubtle);
    }

    &__context {
        font-size: var(--origam-font__size---sm, 0.75rem);
        color: var(--origam-color__text---secondary);

        code {
            font-family: var(--origam-font__family---mono, monospace);
        }
    }

    &__arrow {
        // A row without context would otherwise pull the arrow into the context column.
        grid-column: 3;
        color: var(--origam-color__text---tertiary);
    }
}
</style>
