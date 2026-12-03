<template>
  <origam-theme-provider
    mode="dark"
    class="enso-code-block"
    :class="{ 'enso-code-block--inline': inline }"
  >
    <origam-code
      :code="code"
      :lang="lang"
      copyable
      class="enso-code-block__code"
      :data-cy="dataCy"
    >
      <template #header="{ copy, copied }">
        <slot name="lead" />

        <origam-btn
          variant="flat"
          size="small"
          prepend-icon="mdi-content-copy"
          class="enso-code-block__copy"
          :data-cy="`${dataCy}-copy`"
          @click="copy"
        >
          {{ copied ? t('installation.steps.install.copied', 'Copied') : t('installation.steps.install.copy', 'Copy') }}
        </origam-btn>
      </template>
    </origam-code>
  </origam-theme-provider>
</template>

<script setup lang="ts">
import { useT } from '~/composables/useT'
import type { IEnsoCodeBlockProps, IEnsoCodeBlockSlots } from '~/interfaces/enso.interface'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Le bloc de code sombre de /installation (#1700) : `OrigamCode` sous un thème
 * sombre, en-tête transparent, bouton Copier doré. Extrait de la page pour que
 * la ligne d'import des fiches soit CE bloc et non une seconde copie de son
 * style. Le texte du bouton garde les clés de l'installation.
 ********************************************************/
defineProps<IEnsoCodeBlockProps>()

defineEmits([])

defineSlots<IEnsoCodeBlockSlots>()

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
.enso-code-block {
    min-inline-size: 0;

    &__code {
        --origam-code---background-color: var(--origam-color__surface---sunken);
        --origam-code---border-color: var(--origam-color__border---subtle);
        --origam-code---border-radius: 16px;
        --origam-code---padding-block: 18px;
        --origam-code---padding-inline: 20px;
        --origam-code---font-size: 13.5px;
        --origam-code---line-height: 1.75;
        --origam-code__header---background-color: transparent;
        --origam-code__header---padding-block: 8px;
        --origam-code__header---padding-inline: 14px;

        box-shadow: 0 24px 60px -34px color-mix(in srgb, var(--origam-color__neutral---900) 80%, transparent);

        :deep(.origam-code__code span) {
            color: var(--shiki-dark);
        }

        :deep(.shiki) {
            background-color: transparent;
        }

        :deep(.origam-code__header) {
            align-items: stretch;
            gap: var(--origam-space---4, 1rem);
            overflow-x: auto;
            scrollbar-width: none;
        }
    }

    &__copy {
        flex-shrink: 0;
        align-self: center;
        margin-inline-start: auto;
        --origam-btn---background-color: var(--origam-color__amber---400);
        --origam-btn---color: var(--origam-color__neutral---900);
    }

    // Une ligne : le code à gauche, Copier à droite, sur la même rangée.
    &--inline &__code {
        --origam-code---padding-block: 12px;
        --origam-code---padding-inline: 20px 12px;

        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        align-items: center;

        :deep(.origam-code__header) {
            grid-column: 2;
            grid-row: 1;
            margin: 0;
            padding: 0;
        }

        :deep(.origam-code__scroller) {
            grid-column: 1;
            grid-row: 1;
        }

        // Une ligne d'import longue passe à la ligne au lieu de défiler sous le bouton.
        :deep(.origam-code__pre),
        :deep(.origam-code__code),
        :deep(.origam-code__code *) {
            white-space: pre-wrap;
            overflow-wrap: anywhere;
        }
    }
}
</style>
