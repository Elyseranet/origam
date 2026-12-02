<template>
  <div class="catalog-definition">
    <p class="catalog-definition__summary">
      {{ summary }}
    </p>

    <details
      v-if="code"
      class="catalog-definition__code"
      :data-cy="dataCy"
    >
      <summary class="catalog-definition__toggle">
        {{ t('catalog_fiche.definition_toggle', 'See the TypeScript declaration') }}
      </summary>

      <origam-code
        :code="code"
        lang="typescript"
        copyable
        :line-numbers="true"
      />
    </details>
  </div>
</template>

<script setup lang="ts">
import { useT } from '~/composables/useT'
import type { ICatalogDefinitionProps } from '~/interfaces/catalog-definition.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bande « Définition » des types, enums, interfaces et constantes (§5.2-A) :
 * d'abord ce que c'est, en clair ; la déclaration TypeScript reste copiable
 * mais repliée — c'est l'appendice, pas le contenu.
 ********************************************************/
defineProps<ICatalogDefinitionProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-definition {
    display: grid;
    gap: var(--origam-space---4, 1rem);

    &__summary {
        max-inline-size: 72ch;
        margin: 0;
        font-size: var(--origam-font__size---lg, 1rem);
        line-height: 1.6;
        color: var(--origam-color__text---primary);
    }

    &__code {
        border: 1px solid var(--origam-color__border---default);
        border-radius: var(--origam-radius---lg, 8px);
        background: var(--origam-color__surface---raised);

        &[open] {
            padding-block-end: var(--origam-space---3, 0.75rem);
        }

        :deep(.origam-code) {
            margin-inline: var(--origam-space---3, 0.75rem);
        }
    }

    &__toggle {
        padding: var(--origam-space---3, 0.75rem) var(--origam-space---4, 1rem);
        font-size: var(--origam-font__size---md, 0.875rem);
        font-weight: 600;
        color: var(--origam-color__text---primary);
        cursor: pointer;

        &:focus-visible {
            outline: 2px solid var(--origam-color__action--primary---bg);
            outline-offset: 2px;
            border-radius: var(--origam-radius---lg, 8px);
        }
    }
}
</style>
