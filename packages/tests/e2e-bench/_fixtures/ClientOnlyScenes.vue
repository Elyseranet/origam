<template>
    <template v-if="variant === 'functional'">
        <template v-for="state in [states['functional']]" :key="state">
<div
						data-cy="client-only-functional"
						style="padding: 24px;"
				>
					<origam-client-only
							:key="`functional-${remountKey}`"
							:placeholder-tag="state.placeholderTag || undefined"
							:placeholder-class="state.placeholderClass || undefined"
					>
						<div class="demo-client">
							Client-only content — rendered after <code>onMounted</code>.
						</div>
					</origam-client-only>

					<button
							class="demo-remount"
							data-cy="client-only-remount"
							@click="remountKey++"
					>Remount</button>

					<p class="demo-note">
						The placeholder branch is what SSR emits, and on the client it
						lives for a single frame before <code>onMounted</code> swaps in
						the default slot — so pressing Remount will not hold it on
						screen. Inspect the SSR output, or a Vue devtools frame, to see
						it. With <code>placeholderTag</code> cleared, that branch renders
						nothing at all.
					</p>
				</div>
        </template>
    </template>
    <template v-if="variant === 'slots-default'">
<div
					data-cy="client-only-slot-default"
					style="padding: 24px;"
			>
				<origam-client-only>
					<article class="demo-client">
						<strong>Default slot</strong> — only reachable once mounted, so it
						is the right place for anything reading
						<code>window</code> / <code>matchMedia</code> /
						<code>IntersectionObserver</code>.
					</article>
				</origam-client-only>
			</div>
    </template>
    <template v-if="variant === 'slots-fallback'">
<div
					data-cy="client-only-slot-fallback"
					style="padding: 24px;"
			>
				<origam-client-only :key="`fallback-${remountKey}`">
					<div class="demo-client">Mounted content.</div>

					<template #fallback>
						<div class="demo-placeholder" aria-hidden="true">
							Fallback branch (SSR + pre-mount).
						</div>
					</template>
				</origam-client-only>

				<button
						class="demo-remount"
						data-cy="client-only-slot-remount"
						@click="remountKey++"
				>Remount</button>

				<p class="demo-note">
					A <code>#fallback</code> slot takes precedence over
					<code>placeholderTag</code>. Same caveat as above: on the client this
					branch is one frame long.
				</p>
			</div>
    </template>
    <template v-if="variant === 'default'">
        <template v-for="state in [states['default']]" :key="state">
<div
						data-cy="client-only-playground"
						style="padding: 24px;"
				>
					<origam-client-only
							:key="`playground-${remountKey}`"
							:placeholder-tag="state.placeholderTag || undefined"
							:placeholder-class="state.placeholderClass || undefined"
					>
						<div class="demo-client">{{ state.content }}</div>
					</origam-client-only>
				</div>
        </template>
    </template>
</template>

<script setup lang="ts">
    import { reactive as toState } from 'vue'
    import { ref } from 'vue'
    import type { IClientOnlyProps } from 'origam/interfaces'

    /*********************************************************
     * Global
     *
     * @description
     * #1727 L7c — the Variants of `OrigamClientOnly.story.vue` that the migrated spec
     * targets, markup and `data-cy` unchanged. A scene names the fixture and picks
     * one with `variant`. Generated from the story, then owned here: the story
     * itself is deleted with `packages/stories`.
     ********************************************************/
    defineProps<{ variant: 'functional' | 'slots-default' | 'slots-fallback' | 'default' }>()
    defineSlots<Record<string, never>>()
    const remountKey = ref(0)

    const useStoryInitState = <T extends object>(initial: T) => toState(initial) as T

    const states = {
    "functional": (() => useStoryInitState<IClientOnlyProps>({
					placeholderTag: 'div',
					placeholderClass: 'demo-placeholder'
				}))(),
    "default": (() => useStoryInitState<IClientOnlyProps & { content: string }>({
					placeholderTag: 'div',
					placeholderClass: 'demo-placeholder',
					content: 'Hydrated content'
				}))()
    } as Record<string, any>

    /*********************************************************
     * Expose
     ********************************************************/
    defineExpose({})
</script>
