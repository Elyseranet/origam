<template>
  <origam-btn
    class="catalog-import"
    variant="text"
    size="small"
    :aria-label="`${statement} — ${copied ? t('catalog_fiche.import_copied', 'Copied') : t('catalog_fiche.import_label', 'Copy import statement')}`"
    :data-cy="dataCy"
    @click="copy(statement)"
  >
    <span class="catalog-import__text">{{ statement }}</span>
    <origam-icon
      :icon="copied ? 'mdi-check' : 'mdi-content-copy'"
      size="14"
      aria-hidden="true"
    />
  </origam-btn>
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
    --origam-btn---font-size: var(--origam-font__size---sm, 0.75rem);

    border: 1px solid var(--origam-color__border---default);
    border-radius: var(--origam-radius---btn, 4px);
    background: var(--origam-color__surface---sunken);
    font-family: var(--origam-font__family---mono, monospace);
    font-size: var(--origam-font__size---sm, 0.75rem);
    white-space: nowrap;

    &__text {
        max-inline-size: 48ch;
        overflow: hidden;
        font-family: var(--origam-font__family---mono, monospace);
        font-size: var(--origam-font__size---sm, 0.75rem);
        text-overflow: ellipsis;

        @media (max-width: 48rem) {
            max-inline-size: 28ch;
        }
    }
}
</style>
