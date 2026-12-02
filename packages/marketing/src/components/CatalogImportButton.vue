<template>
  <div
    class="catalog-import"
    :data-cy="dataCy"
  >
    <origam-code
      class="catalog-import__code"
      :code="statement"
      lang="typescript"
      :copyable="false"
      wrap
    />

    <origam-btn
      class="catalog-import__copy"
      variant="text"
      size="small"
      :prepend-icon="copied ? 'mdi-check' : 'mdi-content-copy'"
      :aria-label="`${t('catalog_fiche.import_label', 'Copy import statement')} : ${statement}`"
      :data-cy="`${dataCy}-copy`"
      @click="copy(statement)"
    >
      <span aria-live="polite">{{ copied ? t('catalog_fiche.import_copied', 'Copied') : t('catalog_fiche.import_copy', 'Copy') }}</span>
    </origam-btn>
  </div>
</template>

<script setup lang="ts">
import { useCopy } from '~/composables/useCopy'
import { useT } from '~/composables/useT'
import type { ICatalogImportButtonProps } from '~/interfaces/catalog-import.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bouton « import » du hero des fiches (§5.1), le même pour les 8 catégories :
 * la ligne arrive vérifiée du serveur (`importStatement`), un clic la copie.
 ********************************************************/
defineProps<ICatalogImportButtonProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const { t } = useT()
const { copied, copy } = useCopy()

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-import {
    display: flex;
    align-items: stretch;
    align-self: stretch;
    max-inline-size: 44rem;
    overflow: hidden;
    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---lg, 8px);
    background: var(--origam-color__surface---sunken);

    &__code {
        flex: 1;
        min-inline-size: 0;
        margin: 0;
        border: 0;
        font-size: var(--origam-font__size---md, 0.875rem);
        overflow-wrap: anywhere;

        /* La ligne d'import passe à la ligne au lieu d'imposer sa largeur à l'en-tête. */
        :deep(.origam-code__pre),
        :deep(.origam-code__code) {
            white-space: pre-wrap;
        }
    }

    &__copy {
        flex: none;
        align-self: stretch;
        border-inline-start: 1px solid var(--origam-color__border---default);
        border-radius: 0;
        white-space: nowrap;
    }
}
</style>
