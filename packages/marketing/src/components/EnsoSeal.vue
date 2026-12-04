<template>
  <figure
    class="enso-seal"
    data-cy="enso-seal"
  >
    <div
      class="enso-seal__ring enso-art"
      :style="vars"
    >
      <strong class="enso-seal__value">{{ value }}</strong>
    </div>

    <figcaption
      v-if="hasCaption"
      class="enso-seal__caption"
    >
      <slot name="caption" />
    </figcaption>
  </figure>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ENSO_SEAL } from '~/consts/enso.const'
import type { IEnsoSealProps, IEnsoSealSlots } from '~/interfaces/enso.interface'
import { ensoArtVars } from '~/utils/enso.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Le sceau enso : le cercle au pinceau du kit portant un chiffre (comme le « 97 » de la home), et sa
 * légende. Le chiffre suit la taille du cercle (`cqi`), qui se règle par `--enso-seal---size`.
 ********************************************************/
defineProps<IEnsoSealProps>()

defineEmits([])

const slots = defineSlots<IEnsoSealSlots>()

/*********************************************************
 * Rendu
 ********************************************************/
const vars = ensoArtVars(ENSO_SEAL, 220)
const hasCaption = computed(() => Boolean(slots.caption))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>

<style scoped lang="scss">
.enso-seal {
    --enso-seal---size: 220px;

    display: grid;
    justify-items: center;
    gap: 6px;
    margin: 0;

    &__ring {
        container-type: inline-size;
        display: grid;
        place-items: center;
        inline-size: var(--enso-seal---size);
        aspect-ratio: 1;
        background: var(--enso-art) center / contain no-repeat;
    }

    &__value {
        font-size: 29cqi;
        font-weight: 700;
        line-height: 1;
        letter-spacing: -0.04em;
        font-variant-numeric: tabular-nums;
        translate: -4% 2%;
        color: var(--origam-color__text---primary);
    }

    &__caption {
        max-inline-size: 22ch;
        font-size: 15px;
        font-weight: 600;
        text-align: center;
        color: var(--origam-color__text---primary);
    }
}

@media (max-width: 860px) {
    .enso-seal {
        --enso-seal---size: 76px;

        &__value {
            font-size: 30cqi;
        }

        &__caption {
            display: none;
        }
    }
}
</style>
