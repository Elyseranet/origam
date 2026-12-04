<template>
  <origam-clipboard
    size="x-small"
    elevation="0"
    :value="value"
  >
    <template #default="{ copy, copied }">
      <origam-tooltip
        :model-value="copied"
        :text="copiedLabel"
        :aria-label="copiedLabel"
        location="top"
      >
        <template #activator="{ props: tooltipProps }">
          <origam-btn
            v-bind="tooltipProps"
            :icon="copied ? 'mdi-check' : 'mdi-content-copy'"
            variant="text"
            size="small"
            :aria-label="buttonLabel"
            data-cy="origam-clipboard-default-trigger"
            @click="copy"
          />
        </template>
      </origam-tooltip>
    </template>
  </origam-clipboard>
</template>

<script setup lang="ts">
import { computed } from 'vue'

import { useT } from '~/composables/useT'

import type { ICopyButtonEmits, ICopyButtonProps, ICopyButtonSlots } from '~/interfaces/copy-button.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Bouton « copier » des listes de référence. L'infobulle « Copié » de
 * `OrigamClipboard` rend son `role="tooltip"` sans nom accessible tant qu'elle
 * est fermée (contenu en `display: none`) : on la rend ici, avec un
 * `aria-label`, plutôt que d'utiliser le déclencheur par défaut.
 ********************************************************/
const props = defineProps<ICopyButtonProps>()

defineEmits<ICopyButtonEmits>()

defineSlots<ICopyButtonSlots>()

/*********************************************************
 * Libellés
 ********************************************************/
const { t } = useT()

const buttonLabel = computed(() => `${ t('reference.row_list.copy_label', 'Copy') } ${ props.label }`)
const copiedLabel = computed(() => t('reference.row_list.copied_label', 'Copied'))

/*********************************************************
 * Expose
 ********************************************************/
defineExpose({})
</script>
