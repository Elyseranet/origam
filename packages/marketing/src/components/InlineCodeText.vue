<template>
  <template
    v-for="(part, index) in parts"
    :key="index"
  ><code v-if="index % 2">{{ part }}</code><template v-else>{{ part }}</template></template>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { splitInlineCode } from '../utils/inline-code.util'
import type { IInlineCodeTextProps } from '../interfaces/inline-code-text.interface'

/*********************************************************
 * Props
 *
 * @description
 * `a `b` c` rend `b` en `<code>`. Interpolation seule : le texte reste échappé,
 * et un accent grave sans paire s'affiche tel quel.
 ********************************************************/
const props = defineProps<IInlineCodeTextProps>()

const parts = computed(() => splitInlineCode(props.text))
</script>
