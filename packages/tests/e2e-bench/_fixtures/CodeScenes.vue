<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-code
						:lang="state.lang"
						:padding="state.padding"
						:margin="state.margin"
						:color="state.color"
						:bg-color="state.bgColor"
						:rounded="state.rounded"
						:elevation="state.elevation"
						:border="state.border"
						:border-color="state.borderColor"
						:border-style="state.borderStyle"
						:width="state.width"
						:height="state.height"
						:max-height="state.maxHeight"
						:font-family="state.fontFamily"
						:font-size="state.fontSize"
						:line-height="state.lineHeight"
						:code="shortSnippet"
						line-numbers
						filename="design.ts"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-code
						:lang="state.lang"
						:line-numbers="state.lineNumbers"
						:highlight-lines="state.highlightLines || undefined"
						:copyable="state.copyable"
						:wrap="state.wrap"
						:format="state.format"
						:filename="state.filename"
						:tag="state.tag"
						:max-height="state.maxHeight"
						:hide-header="state.hideHeader"
						:flat="state.flat"
						:scroller-aria-label="state.scrollerAriaLabel"
						:code="tenLineSnippet"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional-open-lang-outside-the-bundled-set'">
        <template v-for="state in [states['functional-open-lang-outside-the-bundled-set']]" :key="state">
<origam-code
						:lang="state.lang"
						:code="dockerSnippet"
						data-cy="origam-code-open-lang"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional-no-filename-lang-badge-header'">
<origam-code
					:lang="CODE_LANG.BASH"
					copyable
					:code="installSnippet"
			/>
    </template>
    <template v-if="variant === 'functional-compact-install-pill'">
        <template v-for="state in [states['functional-compact-install-pill']]" :key="state">
<origam-code
						compact
						:lang="state.lang"
						:prompt="state.prompt"
						:copyable="state.copyable"
						:code="installSnippet"
						@copy="logEvent('copy', $event)"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional-empty-lines-1216'">
<origam-code
					data-cy="code-empty-lines"
					:lang="CODE_LANG.VUE"
					line-numbers
					:code="emptyLinesSnippet"
			/>
    </template>
    <template v-if="variant === 'events-copy'">
<origam-code
					:lang="CODE_LANG.TS"
					:code="shortSnippet"
					copyable
					filename="copy-event.ts"
					@copy="logEvent('copy', $event)"
			/>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-code :lang="CODE_LANG.TS">{{ shortSnippet }}</origam-code>
    </template>
    <template v-if="variant === 'slots-header'">
<origam-code :lang="slotHeaderState.lang" :code="vueSnippet" copyable filename="App.vue">
				<template #header="{ filename, copy, copied }">
					<span style="font-weight: 600;">{{ filename }}</span>
					<div style="display: inline-flex; gap: 0.5rem; align-items: center;">
						<select v-model="slotHeaderState.lang" style="font-size: 0.75rem;">
							<option v-for="opt in CODE_LANG_OPTIONS" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
						</select>
						<button type="button" style="font-size: 0.75rem; cursor: pointer;" @click="copy">
							{{ copied ? 'Done!' : 'Copy snippet' }}
						</button>
					</div>
				</template>
			</origam-code>
    </template>
    <template v-if="variant === 'slots-footer'">
<origam-code :lang="CODE_LANG.TS" :code="shortSnippet" filename="footer-slot.ts">
				<template #footer>
					<p style="font-size: 0.75rem; margin: 0.5rem 0 0; color: var(--origam-color-surface-variant, #666);">
						Source: <cite>origam design system</cite>
					</p>
				</template>
			</origam-code>
    </template>
    <template v-if="variant === 'subtree-mode'">
        <origam-theme-provider mode="dark" data-cy="code-mode-dark">
            <origam-code lang="ts" :code="shortSnippet"/>
        </origam-theme-provider>
        <origam-theme-provider mode="dark">
            <origam-theme-provider mode="light" data-cy="code-mode-light-in-dark">
                <origam-code lang="ts" :code="shortSnippet"/>
            </origam-theme-provider>
        </origam-theme-provider>
        <origam-theme-provider mode="light">
            <origam-theme-provider mode="dark" data-cy="code-mode-dark-in-light">
                <origam-code lang="ts" :code="shortSnippet"/>
            </origam-theme-provider>
        </origam-theme-provider>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-code v-bind="state" :code="playgroundSnippet" @copy="logEvent('copy', $event)"/>
        </template>
    </template>
</template>

<script setup lang="ts">
    /* eslint-disable no-useless-escape -- `<\/script>` inside a string must not close the SFC block */
    import { reactive as toState } from 'vue'
    import { reactive } from 'vue'
    import { CODE_LANG } from 'origam/enums'
    import type { ICodeProps, IOptions } from 'origam/interfaces'
    import type { TCodeLang } from 'origam/types'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamCode.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'functional-open-lang-outside-the-bundled-set' | 'functional-no-filename-lang-badge-header' | 'functional-compact-install-pill' | 'functional-empty-lines-1216' | 'events-copy' | 'slots-default' | 'slots-header' | 'slots-footer' | 'subtree-mode' | 'default' }>()
    defineSlots<Record<string, never>>()
    const dockerSnippet = 'FROM node:22\nRUN npm ci'

    const CODE_LANG_OPTIONS: Array<IOptions<TCodeLang>> = [
    	{ label: 'plaintext', value: CODE_LANG.PLAINTEXT },
    	{ label: 'vue', value: CODE_LANG.VUE },
    	{ label: 'ts', value: CODE_LANG.TS },
    	{ label: 'js', value: CODE_LANG.JS },
    	{ label: 'tsx', value: CODE_LANG.TSX },
    	{ label: 'jsx', value: CODE_LANG.JSX },
    	{ label: 'scss', value: CODE_LANG.SCSS },
    	{ label: 'css', value: CODE_LANG.CSS },
    	{ label: 'json', value: CODE_LANG.JSON },
    	{ label: 'bash', value: CODE_LANG.BASH },
    	{ label: 'html', value: CODE_LANG.HTML },
    	{ label: 'xml', value: CODE_LANG.XML },
    	{ label: 'yaml', value: CODE_LANG.YAML },
    	{ label: 'md', value: CODE_LANG.MD }
    ]

    const playgroundSnippet = `const greet = (name: string): string => {
      return \`Hello, \${name}!\`
    }

    console.log(greet('origam'))`

    const emptyLinesSnippet = '<script setup lang="ts">\nconst a = 1\n<\/script>\n\n<template>\n  <p>x</p>\n</template>\n'

    const installSnippet = 'npm install origam'

    const shortSnippet = `import { ref, computed } from 'vue'

    // derived state
    const count = ref(0)
    const double = computed(() => count.value * 2)`

    const tenLineSnippet = `import { defineStore } from 'pinia'

    export const useCounter = defineStore('counter', {
      state: () => ({ value: 0 }),
      getters: {
        double: (state) => state.value * 2
      },
      actions: {
        increment () { this.value++ },
        reset () { this.value = 0 }
      }
    })`

    const vueSnippet = `<template>
      <div class="user-card">
        <h2>{{ user.name }}</h2>
        <p>{{ user.email }}</p>
      </div>
    </template>

    <script setup lang="ts">
      defineProps<{ user: { name: string, email: string } }>()
    <\/script>`

    const slotHeaderState = reactive({ lang: CODE_LANG.VUE as TCodeLang })

    const logEvent = (..._args: unknown[]) => undefined
    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<ICodeProps>>({
					lang: CODE_LANG.TS,
					color: undefined,
					bgColor: undefined,
					rounded: undefined,
					elevation: undefined,
					border: undefined,
					borderColor: undefined,
					borderStyle: undefined,
					width: undefined,
					height: undefined,
					maxHeight: undefined,
					fontFamily: undefined,
					fontSize: undefined,
					lineHeight: undefined
				}))(),
    "functional": (() => useStoryInitState<Partial<ICodeProps>>({
					lang: CODE_LANG.TS,
					lineNumbers: true,
					highlightLines: '',
					copyable: true,
					wrap: false,
					format: false,
					filename: 'App.ts',
					tag: 'figure',
					maxHeight: undefined,
					hideHeader: false,
					flat: false,
					scrollerAriaLabel: undefined
				}))(),
    "functional-open-lang-outside-the-bundled-set": (() => useStoryInitState<Partial<ICodeProps>>({
					lang: 'dockerfile'
				}))(),
    "functional-compact-install-pill": (() => useStoryInitState<Partial<ICodeProps>>({
					lang: CODE_LANG.BASH,
					prompt: '$',
					copyable: true
				}))(),
    "default": (() => useStoryInitState<ICodeProps>({
					lang: CODE_LANG.TS,
					lineNumbers: true,
					highlightLines: '2',
					copyable: true,
					maxHeight: undefined,
					wrap: false,
					format: false,
					compact: false,
					prompt: undefined,
					filename: 'App.ts',
					fontFamily: undefined,
					fontSize: undefined,
					lineHeight: undefined
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
