<template>
    <template v-if="variant === 'design'">
        <template v-for="state in [states['design']]" :key="state">
<origam-code-group
						:items="installItems"
						:rounded="state.rounded"
						:elevation="state.elevation"
						:border="state.border"
						:border-color="state.borderColor"
						:border-style="state.borderStyle"
						:margin="state.margin"
						:width="state.width"
						:max-width="state.maxWidth"
						data-cy="code-group-design"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<origam-code-group
						v-model="state.modelValue"
						:items="installItems"
						:label="state.label"
						:copyable="state.copyable"
						:line-numbers="state.lineNumbers"
						:wrap="state.wrap"
						:tag="state.tag"
						data-cy="code-group-functional"
						@copy="logEvent('copy', $event)"
				/>
        </template>
    </template>
    <template v-if="variant === 'functional-slot-form-origam-code-children'">
<origam-code-group data-cy="code-group-slot-form">
				<origam-code label="npm" lang="bash" code="npm install origam"/>
				<origam-code label="pnpm" lang="bash" code="pnpm add origam"/>
				<origam-code filename="yarn" lang="bash" code="yarn add origam"/>
			</origam-code-group>
    </template>
    <template v-if="variant === 'functional-several-groups-labels-keep-the-names-distinct'">
<origam-code-group label="Install origam" :items="installItems" data-cy="code-group-several-1"/>
			<origam-code-group label="Install shiki" :items="shikiItems" data-cy="code-group-several-2"/>
    </template>
    <template v-if="variant === 'events-copy'">
<origam-code-group
					:items="installItems"
					@copy="logEvent('copy', $event)"
			/>
    </template>
    <template v-if="variant === 'events-update-modelvalue'">
<origam-code-group
					:items="installItems"
					@update:model-value="logEvent('update:modelValue', $event)"
			/>
    </template>
    <template v-if="variant === 'slots-default'">
<origam-code-group>
				<origam-code label="Install" lang="bash" code="npm install origam"/>
				<origam-code label="Usage" lang="ts" code="import { createOrigam } from 'origam'"/>
			</origam-code-group>
    </template>
    <template v-if="variant === 'slots-copy'">
<origam-code-group :items="installItems">
				<template #copy="{ copy, copied }">
					<origam-btn
							variant="tonal"
							size="small"
							:text="copied ? 'Done' : 'Grab it'"
							data-cy="code-group-custom-copy"
							@click="copy"
					/>
				</template>
			</origam-code-group>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<origam-code-group
						v-bind="state"
						@copy="logEvent('copy', $event)"
				/>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { CODE_LANG } from 'origam/enums'
    import type { ICodeGroupItem, ICodeGroupProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamCodeGroup.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'functional-slot-form-origam-code-children' | 'functional-several-groups-labels-keep-the-names-distinct' | 'events-copy' | 'events-update-modelvalue' | 'slots-default' | 'slots-copy' | 'default' }>()
    defineSlots<Record<string, never>>()
    const installItems: ICodeGroupItem[] = [
    	{ label: 'npm', lang: CODE_LANG.BASH, code: 'npm install origam' },
    	{ label: 'pnpm', lang: CODE_LANG.BASH, code: 'pnpm add origam' },
    	{ label: 'yarn', lang: CODE_LANG.BASH, code: 'yarn add origam' }
    ]

    const shikiItems: ICodeGroupItem[] = [
    	{ label: 'npm', lang: CODE_LANG.BASH, code: 'npm install shiki' },
    	{ label: 'pnpm', lang: CODE_LANG.BASH, code: 'pnpm add shiki' },
    	{ label: 'yarn', lang: CODE_LANG.BASH, code: 'yarn add shiki' }
    ]

    const logEvent = (..._args: unknown[]) => undefined
    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "design": (() => useStoryInitState<Partial<ICodeGroupProps>>({
					rounded: undefined,
					elevation: undefined,
					border: undefined,
					borderColor: undefined,
					borderStyle: undefined,
					margin: undefined,
					width: undefined,
					maxWidth: undefined
				}))(),
    "functional": (() => useStoryInitState<Partial<ICodeGroupProps>>({
					modelValue: 'pnpm',
					label: 'Package manager',
					copyable: true,
					lineNumbers: false,
					wrap: false,
					tag: 'figure'
				}))(),
    "default": (() => useStoryInitState<Partial<ICodeGroupProps>>({
					items: installItems,
					modelValue: 'npm',
					label: 'Package manager',
					copyable: true,
					lineNumbers: false,
					wrap: false,
					rounded: undefined,
					elevation: undefined,
					border: undefined
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
