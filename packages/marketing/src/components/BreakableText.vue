<template>
  <span class="breakable-text"><template
    v-for="(part, index) in parts"
    :key="index"
  >{{ part }}<wbr v-if="index < parts.length - 1"></template></span>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import type { IBreakableTextProps } from '~/interfaces/breakable-text.interface'
import { breakOpportunities } from '~/utils/break-opportunities.util'

/*********************************************************
 * Props, emits & slots
 *
 * @description
 * Texte dont les coupures de ligne tombent aux frontières de l'identifiant
 * (`_`, majuscule de bosse de chameau) via `<wbr>` — jamais au milieu d'un mot.
 ********************************************************/
const props = defineProps<IBreakableTextProps>()

defineEmits([])

defineSlots<Record<string, never>>()

const parts = computed(() => breakOpportunities(props.text))

/*********************************************************
 * Expose
 *
 * @description
 * Rien à piloter depuis l'extérieur.
 ********************************************************/
defineExpose({})
</script>
