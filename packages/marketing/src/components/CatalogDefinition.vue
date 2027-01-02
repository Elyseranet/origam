<template>
  <div class="catalog-definition">
    <p
      class="catalog-definition__summary"
      :class="{ 'catalog-definition__summary--undocumented': !summary }"
    >
      <inline-code-text :text="summary || t('reference.row_list.undocumented', 'Not documented yet')" />
    </p>

    <origam-data-list
      mode="kv"
      class="catalog-definition__facts"
      :items="factItems"
      :data-cy="`${dataCy}-facts`"
    >
      <template #value="{ key }">
        <code
          v-if="codeKeys.has(key)"
          class="catalog-definition__code-value"
        >{{ valueOf(key) }}</code>
        <template v-else>
          {{ valueOf(key) }}
        </template>
      </template>
    </origam-data-list>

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
        lang="ts"
        copyable
        line-numbers
      />
    </details>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useT } from '~/composables/useT'
import type { ICatalogDefinitionProps } from '~/interfaces/catalog-definition.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bande « Définition » des types, enums, interfaces et constantes (§5.2-A) :
 * une fiche d'identité — la phrase écrite, les faits étiquetés — puis la
 * déclaration TypeScript, copiable mais repliée.
 ********************************************************/
const props = defineProps<ICatalogDefinitionProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()

const factItems = computed(() => props.facts.map(fact => ({ key: fact.label, value: fact.value })))
const codeKeys = computed(() => new Set(props.facts.filter(fact => fact.code).map(fact => fact.label)))
const valueOf = (key: string) => props.facts.find(fact => fact.label === key)?.value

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

        &--undocumented {
            font-style: italic;
            color: var(--origam-color__text---secondary);
        }
    }

    &__facts {
        display: flex;
        flex-wrap: wrap;
        margin: 0;
        overflow: hidden;
        border: 1px solid var(--origam-color__border---default);
        border-radius: var(--origam-radius---lg, 8px);
        background: var(--origam-color__surface---raised);

        --origam-data-list__kv---row-columns: 1fr;

        :deep(.origam-data-list__kv-row) {
            flex: 1 1 8rem;
            gap: var(--origam-space---1, 0.25rem);
            padding: var(--origam-space---2, 0.5rem) var(--origam-space---4, 1rem);
            border-inline-end: 1px solid var(--origam-color__border---subtle);

            &:last-child {
                border-inline-end: 0;
            }
        }

        :deep(.origam-data-list__kv-key) {
            font-size: 0.625rem;
            font-weight: 600;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--origam-color__text---tertiary);
        }

        :deep(.origam-data-list__kv-value) {
            margin: 0;
            font-size: var(--origam-font__size---md, 0.875rem);
            font-weight: 500;
            color: var(--origam-color__text---primary);
        }
    }

    &__code-value {
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---sm, 0.75rem);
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
