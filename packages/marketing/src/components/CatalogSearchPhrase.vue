<template>
  <form
    class="catalog-phrase"
    role="search"
    :data-cy="`${dataCy}-phrase`"
    @submit.prevent
  >
    <span class="catalog-phrase__lead">{{ lead }}</span>

    <origam-text-field
      v-model="query"
      class="catalog-phrase__field enso-art"
      :style="brush"
      variant="underlined"
      prepend-inner-icon="mdi-magnify"
      :placeholder="placeholder"
      :aria-label="lead"
      clearable
      hide-details
      :data-cy="`${dataCy}-search`"
    />
  </form>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { CATALOG_PHRASE_BRUSH, CATALOG_PHRASE_BRUSH_WIDTH } from '~/consts/catalog-mosaic.const'
import { useT } from '~/composables/useT'
import type { ICatalogSearchPhraseEmits, ICatalogSearchPhraseProps } from '~/interfaces/catalog-index.interface'
import { ensoArtVars } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * La recherche est une phrase, pas une barre : « Je cherche … », le champ souligné au pinceau. Le
 * libellé accessible du champ est la phrase elle-même. Un `form` de rôle `search` (le compilateur de Vue
 * ne connaît pas l'élément `search`) : Entrée ne recharge pas la page. `v-model` relayé, la page garde le filtre.
 ********************************************************/
const props = defineProps<ICatalogSearchPhraseProps>()

const emits = defineEmits<ICatalogSearchPhraseEmits>()

defineSlots<Record<string, never>>()

/*********************************************************
 * Phrase et valeur
 ********************************************************/
const { t } = useT()

const brush = ensoArtVars(CATALOG_PHRASE_BRUSH, CATALOG_PHRASE_BRUSH_WIDTH)

const lead = computed(() => t('catalog_index.phrase_lead', 'I am looking for'))

const query = computed({
    get: () => props.modelValue,
    set: (value: string | null) => emits('update:modelValue', value ?? '')
})

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.catalog-phrase {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 6px 12px;
    margin-block-start: 10px;
    font-size: clamp(1.125rem, 2.2vw, 1.375rem);
    font-weight: 600;
    color: var(--origam-color__text---primary);

    &__field {
        --origam-field---font-size: inherit;
        --origam-field---font-weight: 500;

        flex: 1 1 280px;
        min-inline-size: min(300px, 100%);
        max-inline-size: 420px;
        padding-block-end: 6px;
        background: var(--enso-art) left bottom / 100% 10px no-repeat;

        :deep(input) {
            font: inherit;
        }
    }
}
</style>
