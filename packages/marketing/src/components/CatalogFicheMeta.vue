<template>
  <div
    class="catalog-fiche-meta"
    :data-cy="`${kind}-meta`"
  >
    <div class="catalog-fiche-meta__row">
      <ul
        v-if="tags.length > 0"
        class="catalog-fiche-meta__tags"
      >
        <li
          v-for="tag in tags"
          :key="tag.key"
        >
          <origam-chip
            size="large"
            color="var(--origam-color__text---primary)"
            pill
            border
            border-color="var(--origam-color__border---default)"
            class="catalog-fiche-meta__tag"
            :data-cy="`${kind}-tag-${tag.key}`"
          >
            <span
              v-if="tag.isStatus"
              class="catalog-fiche-meta__dot"
              aria-hidden="true"
            />
            {{ tag.label }}
          </origam-chip>
        </li>
      </ul>

      <nav
        v-if="sourceUrl || hasActions"
        class="catalog-fiche-meta__actions"
        :aria-label="linksLabel"
      >
        <origam-btn
          v-if="sourceUrl"
          :href="sourceUrl"
          target="_blank"
          rel="noopener noreferrer"
          variant="outlined"
          size="default"
          rounded="lg"
          class="catalog-fiche-meta__source"
          prepend-icon="mdi-github"
          :data-cy="`${kind}-source-link`"
        >
          {{ sourceLabel }}
        </origam-btn>

        <slot name="default" />
      </nav>
    </div>

    <enso-code-block
      v-if="importStatement"
      :code="importStatement"
      lang="typescript"
      inline
      class="catalog-fiche-meta__import"
      :data-cy="`${kind}-import-btn-${slug}`"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { ICatalogFicheMetaProps, ICatalogFicheMetaSlots } from '~/interfaces/catalog-fiche-meta.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Ce que l'en-tête d'une fiche porte sous l'introduction (#1700), le même pour
 * les 8 catégories : tags (catégorie, genre, statut), bouton Source, et la ligne
 * d'import dans le bloc de code sombre de /installation, bouton Copier doré
 * compris. La page compose ses tags ; ce composant ne connaît aucune catégorie.
 ********************************************************/
defineProps<ICatalogFicheMetaProps>()

defineEmits([])

const slots = defineSlots<ICatalogFicheMetaSlots>()

const hasActions = computed(() => Boolean(slots.default))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-fiche-meta {
    --catalog-fiche-meta---ok: var(--origam-color__green---700);

    display: grid;
    gap: 14px;

    &__row {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
    }

    &__tags {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin: 0;
        padding: 0;
        list-style: none;
    }

    &__tag {
        --origam-chip---background-color: transparent;
        --origam-chip---font-size: 13.5px;
        --origam-chip---font-weight: 600;
    }

    &__source {
        --origam-btn---min-height: 40px;
        --origam-btn---font-size: 13.5px;
        --origam-btn---letter-spacing: normal;
    }

    &__dot {
        display: inline-block;
        inline-size: 8px;
        block-size: 8px;
        margin-inline-end: 8px;
        border-radius: 50%;
        background-color: var(--catalog-fiche-meta---ok);
    }

    &__actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 8px;
    }

    &__import {
        max-inline-size: 564px;
    }
}
</style>

<style>
:root[data-mode='dark'] .catalog-fiche-meta {
    --catalog-fiche-meta---ok: var(--origam-color__green---400);
}
</style>
