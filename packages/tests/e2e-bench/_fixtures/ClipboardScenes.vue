<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-clipboard
						:value="state.value ?? 'arnaud@example.com'"
						:padding="state.padding"
						:margin="state.margin"
						:color="state.color"
						:bg-color="state.bgColor"
						:border="state.border"
						:border-color="state.borderColor"
						:border-style="state.borderStyle"
						:rounded="state.rounded"
						:tag="state.tag"
						:font-size="state.fontSize"
						:font-weight="state.fontWeight"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-clipboard
						:value="state.value ?? 'arnaud@example.com'"
						:feedback-duration="state.feedbackDuration"
						:feedback-text="state.feedbackText"
						:success-text="state.successText"
						:disabled="state.disabled"
						:icon="state.icon"
						:copied-icon="state.copiedIcon"
				/>
        </template>
    </template>
    <template v-if="variant === 'events-copy'">
<origam-clipboard
					value="counter-payload"
					@copy="logEvent('copy', $event)"
			/>
    </template>
    <template v-if="variant === 'events-error'">
<div class="story-shell">
				<button
						type="button"
						class="story-arm"
						@click="armErrorMode"
				>
					Block clipboard API
				</button>
				<origam-clipboard
						value="never-copied"
						@error="logEvent('error', $event)"
				/>
			</div>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-clipboard value="my-api-key-12345">
				<template #default="{ copy, copied }">
					<origam-btn @click="copy">
						{{ copied ? 'Copied!' : 'Copy API key' }}
					</origam-btn>
				</template>
			</origam-clipboard>
    </template>
    <template v-if="variant === 'slots-feedback'">
<origam-clipboard value="hello-from-origam">
				<template #feedback="{ copied }">
					<span>{{ copied ? 'Done!' : '' }}</span>
				</template>
			</origam-clipboard>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-clipboard
						v-bind="state"
						@copy="logEvent('copy', $event)"
						@error="logEvent('error', $event)"
				/>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import type { IClipboardProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamClipboard.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'events-copy' | 'events-error' | 'slots-default' | 'slots-feedback' | 'default' }>()
    defineSlots<Record<string, never>>()
    const armErrorMode = () => {
    	Object.defineProperty(navigator, 'clipboard', {
    		configurable: true,
    		value: {
    			writeText: () => Promise.reject(new Error('Simulated denial'))
    		}
    	})
    	document.execCommand = (() => false) as unknown as typeof document.execCommand
    }

    const logEvent = (..._args: unknown[]) => undefined
    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<IClipboardProps>>({
					value: 'arnaud@example.com',
					fontSize: undefined,
					fontWeight: undefined
				}))(),
    "functional": (() => useStoryInitState<Partial<IClipboardProps>>({
					value: 'arnaud@example.com',
					feedbackDuration: 2000,
					feedbackText: 'Copied!',
					disabled: false,
					icon: 'mdi:mdi-content-copy',
					copiedIcon: 'mdi:mdi-check'
				}))(),
    "default": (() => useStoryInitState<IClipboardProps>({
					value: 'arnaud@example.com',
					feedbackDuration: 2000,
					feedbackText: 'Copied!',
					disabled: false,
					fontSize: undefined,
					fontWeight: undefined
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
