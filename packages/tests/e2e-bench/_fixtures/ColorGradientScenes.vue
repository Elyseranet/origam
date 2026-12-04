<template>
    <template v-if="variant === 'design'">
<div style="display: flex; flex-direction: column; gap: 16px; padding: 24px; align-items: flex-start;">
				<origam-btn
						bg-color="linear-gradient(135deg, #ff0080, #7928ca)"
						text="Pink to violet"
						data-cy="raw-string-btn-1"
				/>
				<origam-btn
						bg-color="linear-gradient(90deg, #00b09b, #96c93d)"
						text="Mint to lime"
						data-cy="raw-string-btn-2"
				/>
				<origam-btn
						bg-color="radial-gradient(circle, #fff, #2193b0)"
						text="Radial sky"
						data-cy="raw-string-btn-3"
				/>
				<origam-btn
						:bg-color="{ from: 'primary', to: 'success', direction: 135 }"
						text="primary → success"
						data-cy="object-btn-1"
				/>
				<origam-btn
						:bg-color="{ from: 'warning', to: 'danger', direction: 90 }"
						text="warning → danger"
						data-cy="object-btn-2"
				/>
				<origam-btn
						:bg-color="{ from: 'primary', via: 'warning', to: 'danger' }"
						text="primary → warning → danger"
						data-cy="object-btn-3"
				/>
				<origam-btn
						:bg-color="{
							stops: [
								{ color: 'primary', position: 0 },
								{ color: '#ffffff', position: 50 },
								{ color: 'success', position: 100 }
							]
						}"
						text="3-stop with positions"
						data-cy="object-btn-4"
				/>
				<origam-btn bg-color="gradient-sunset"   text="Sunset"   data-cy="preset-btn-sunset"/>
				<origam-btn bg-color="gradient-ocean"    text="Ocean"    data-cy="preset-btn-ocean"/>
				<origam-btn bg-color="gradient-forest"   text="Forest"   data-cy="preset-btn-forest"/>
				<origam-btn bg-color="gradient-fire"     text="Fire"     data-cy="preset-btn-fire"/>
				<origam-btn bg-color="gradient-midnight" text="Midnight" data-cy="preset-btn-midnight"/>
				<origam-title
						:color="{ from: 'primary', to: 'success' }"
						style="font-size: 48px; font-weight: 700;"
						data-cy="text-gradient-title"
				>
					Gradient title
				</origam-title>
				<origam-label
						color="gradient-sunset"
						style="font-size: 24px; font-weight: 600;"
						data-cy="text-gradient-label"
				>
					Sunset label
				</origam-label>
				<origam-title
						color="linear-gradient(90deg, #ff0080, #7928ca, #2193b0)"
						style="font-size: 36px; font-weight: 700;"
						data-cy="text-gradient-raw"
				>
					Raw CSS gradient
				</origam-title>
				<origam-btn   bg-color="gradient-sunset" text="Sunset button" data-cy="matrix-btn"/>
				<origam-card
						bg-color="gradient-ocean"
						style="padding: 24px; min-width: 240px; color: white;"
						data-cy="matrix-card"
				>
					Ocean card surface
				</origam-card>
				<origam-chip  bg-color="gradient-forest" text="Forest chip" data-cy="matrix-chip"/>
				<origam-badge :bg-color="{ from: 'primary', to: 'danger' }" content="3" data-cy="matrix-badge">
					<origam-btn text="Inbox" variant="outlined"/>
				</origam-badge>
			</div>
    </template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<div style="display: flex; flex-direction: column; gap: 16px; padding: 24px; align-items: flex-start;">
					<origam-btn
							:bg-color="buildGradient(state)"
							text="Gradient button"
							data-cy="functional-btn"
					/>
					<origam-card
							:bg-color="buildGradient(state)"
							style="padding: 24px; min-width: 240px; color: white;"
							data-cy="functional-card"
					>
						Gradient card surface
					</origam-card>
					<pre style="margin-top: 8px; padding: 12px; background: var(--origam-color__surface---overlay); border-radius: 8px; font-size: 12px; max-width: 100%;">{{ JSON.stringify(buildGradient(state), null, 2) }}</pre>
				</div>
        </template>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<div style="display: flex; flex-direction: column; gap: 16px; padding: 24px; align-items: flex-start;">
					<origam-btn
							:bg-color="buildGradient(state)"
							text="Gradient button"
							data-cy="playground-btn"
					/>
					<origam-card
							:bg-color="buildGradient(state)"
							style="padding: 24px; min-width: 240px; color: white;"
							data-cy="playground-card"
					>
						Gradient card surface
					</origam-card>
					<pre style="margin-top: 8px; padding: 12px; background: var(--origam-color__surface---overlay); border-radius: 8px; font-size: 12px; max-width: 100%;">{{ JSON.stringify(buildGradient(state), null, 2) }}</pre>
				</div>
        </template>
    </template>
    <template v-if="variant === 'injection-guard'">
<div style="display: flex; flex-direction: column; gap: 16px; padding: 24px; align-items: flex-start;">
				<origam-btn
						bg-color="#ff0080"
						text="Legit hex"
						data-cy="inj-btn-legit"
				/>
				<origam-btn
						bg-color="#ff0080; position: fixed; inset: 0; z-index: 99"
						text="Injected bg"
						data-cy="inj-btn-bg"
				/>
				<origam-btn
						color="#ff0080; outline: 9px solid red"
						text="Injected fg"
						data-cy="inj-btn-fg"
				/>
				<origam-title
						color="#ff0080; position: fixed; inset: 0"
						text="Injected title"
						data-cy="inj-title"
				/>
			</div>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import type { IGradient } from 'origam/interfaces'
    import type { TIntent } from 'origam/types'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamColorGradient.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'design' | 'functional' | 'default' | 'injection-guard' }>()
    defineSlots<Record<string, never>>()
    interface IFunctionalState {
    	type: 'linear' | 'radial' | 'conic'
    	from: TIntent
    	to: TIntent
    	via?: TIntent
    	direction: number
    }

    function buildGradient (state: IFunctionalState): IGradient {
    	return {
    		type:      state.type,
    		from:      state.from,
    		to:        state.to,
    		via:       state.via,
    		direction: state.direction
    	}
    }

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "functional": (() => useStoryInitState<IFunctionalState>({
					type: 'linear',
					from: 'primary',
					to: 'success',
					via: undefined,
					direction: 135
				}))(),
    "default": (() => useStoryInitState<IFunctionalState>({
					type: 'linear',
					from: 'primary',
					to: 'success',
					via: undefined,
					direction: 135
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
