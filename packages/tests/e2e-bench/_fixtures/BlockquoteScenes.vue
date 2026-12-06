<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-blockquote
						:variant="state.variant"
						:color="state.color"
						:accent-color="state.accentColor"
						:rounded="state.rounded"
						:elevation="state.elevation"
						:border="state.border"
						:border-color="state.borderColor"
						:border-style="state.borderStyle"
						:padding="state.padding"
						:margin="state.margin"
						:align="state.align"
						:lang="state.lang"
						:quote-mark="state.quoteMark"
						:font-family="state.fontFamily"
						:font-size="state.fontSize"
						:font-weight="state.fontWeight"
						:line-height="state.lineHeight"
						:letter-spacing="state.letterSpacing"
						:font-style="state.fontStyle"
						:text-transform="state.textTransform"
						author="Linus Torvalds"
						source="LKML, 2003"
						cite="https://lkml.org/lkml/2003/8/26/142"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-blockquote
						:tag="state.tag"
						:author="state.author"
						:source="state.source"
						:cite="state.cite"
						variant="default"
						color="primary"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>
        </template>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-blockquote variant="default" author="Linus Torvalds" source="LKML, 2003">
				<em>Talk is cheap.</em> Show me the <strong>code</strong>.
			</origam-blockquote>
    </template>
    <template v-if="variant === 'slots-author'">
<origam-blockquote
					variant="elegant"
					source="Stanford Commencement, 2005"
					cite="https://news.stanford.edu/2005/06/14/jobs-061505/"
			>
				Stay hungry. Stay foolish.

				<template #author>
					<a
							class="story-link"
							href="https://en.wikipedia.org/wiki/Steve_Jobs"
					>Steve Jobs</a>
				</template>
			</origam-blockquote>
    </template>
    <template v-if="variant === 'slots-source'">
<origam-blockquote
					variant="default"
					author="René Descartes"
					color="success"
			>
				Je pense, donc je suis.

				<template #source>
					<a
							class="story-link"
							href="https://fr.wikipedia.org/wiki/Discours_de_la_m%C3%A9thode"
					>Discours de la méthode, 1637</a>
				</template>
			</origam-blockquote>
    </template>
    <template v-if="variant === 'prop-variant-preset-matrix'">
<div
					class="story-matrix"
					data-cy="bq-preset-matrix"
			>
				<origam-blockquote
						variant="default"
						accent-color="primary"
						data-cy="bq-preset-default"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="elegant"
						accent-color="primary"
						data-cy="bq-preset-elegant"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="quoted"
						accent-color="primary"
						lang="en"
						data-cy="bq-preset-quoted"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="minimal"
						accent-color="primary"
						data-cy="bq-preset-minimal"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="pull"
						accent-color="primary"
						data-cy="bq-preset-pull"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="elegant"
						accent-color="primary"
						font-size="sm"
						data-cy="bq-override-elegant-font-size"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="pull"
						accent-color="primary"
						align="left"
						data-cy="bq-override-pull-align"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>

				<origam-blockquote
						variant="minimal"
						accent-color="primary"
						padding-inline="10"
						data-cy="bq-override-minimal-padding"
				>
					Talk is cheap. Show me the code.
				</origam-blockquote>
			</div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-blockquote v-bind="state">
					Talk is cheap. Show me the code.
				</origam-blockquote>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'

    import type { IBlockquoteProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamBlockquote.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'slots-default' | 'slots-author' | 'slots-source' | 'prop-variant-preset-matrix' | 'default' }>()
    defineSlots<Record<string, never>>()

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IBlockquoteProps>>({
					variant: 'default',
					color: undefined,
					accentColor: 'primary',
					align: 'left',
					lang: 'auto'
				}))(),
    "functional": (() => useStoryInitState<Partial<IBlockquoteProps>>({
					tag: 'blockquote',
					author: 'Linus Torvalds',
					source: 'LKML, 2003',
					cite: 'https://lkml.org/lkml/2003/8/26/142'
				}))(),
    "default": (() => useStoryInitState<IBlockquoteProps>({
					variant: 'default',
					color: undefined,
					accentColor: 'primary',
					align: 'left',
					lang: 'auto',
					author: 'Linus Torvalds',
					source: 'LKML, 2003',
					cite: 'https://lkml.org/lkml/2003/8/26/142',
					tag: 'blockquote'
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
