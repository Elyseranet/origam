<template>
	<component
			:is="tag"
			ref="root"
			:class="themeProviderClasses"
			:data-theme="dataTheme"
			:data-mode="dataMode"
			v-bind="restAttrs"
	>
		<slot/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, inject, onBeforeUnmount, onMounted, ref, useAttrs } from 'vue'
	import { ensureSystemPreference } from '../../composables/Commons/theme.composable'
	import { provideDefaults } from '../../composables/Commons/defaults.composable'
	import { ORIGAM_DEFAULTS_KEY } from '../../consts/Commons/defaults.const'
	import { ORIGAM_THEME_DEFAULTS_KEY } from '../../consts/Commons/theme.const'
	import type { IDefault } from '../../interfaces/DefaultsProvider/defaults-provider.interface'
	import type {
		IThemeProviderEmits,
		IThemeProviderProps,
		IThemeProviderSlots
	} from '../../interfaces/ThemeProvider/theme-provider.interface'
	import type { TModeResolved } from '../../types/Commons/theme.type'
	import { omit } from '../../utils/Commons/commons.util'

	defineOptions({ inheritAttrs: false })

	/*********************************************************
	 * Global
	 ********************************************************/

	const props = withDefaults(defineProps<IThemeProviderProps>(), {
		theme: 'auto',
		mode: 'auto',
		tag: 'div'
	})

	defineEmits<IThemeProviderEmits>()

	defineSlots<IThemeProviderSlots>()

	const attrs = useAttrs()

	const dataTheme = computed(() => (props.theme === 'auto' ? undefined : props.theme))
	/*********************************************************
	 * effectiveMode (#1696)
	 *
	 * @description
	 * A BRAND block (`[data-theme="X"]`) redeclares the whole token set on the
	 * provider element, in light. With `mode="auto"` and no `data-mode` on that
	 * same element, the dark sheet can never match it, so a dark page was lost
	 * under every brand sub-tree. A CSS selector cannot copy an ancestor's
	 * attribute onto this element, so `auto` is resolved here instead: the mode
	 * of the closest ancestor `[data-mode]` (kept live by a MutationObserver),
	 * else the system preference. Without a brand nothing needs resolving: the
	 * element declares no tokens and inherits. Before mount (SSR) nothing is
	 * known, so the element renders as before and resolves on mount.
	 ********************************************************/
	const root = ref<HTMLElement | null>(null)
	const inheritedMode = ref<TModeResolved>()
	const systemPrefersDark = ensureSystemPreference()
	const isBrand = computed(() => !['auto', 'light', 'dark'].includes(props.theme))
	let observer: MutationObserver | undefined

	function readInheritedMode () {
		const attr = root.value?.parentElement?.closest('[data-mode]')?.getAttribute('data-mode')
		inheritedMode.value = attr === 'light' || attr === 'dark' ? attr : undefined
	}

	onMounted(() => {
		readInheritedMode()
		observer = new MutationObserver(readInheritedMode)
		observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-mode'] })
	})
	onBeforeUnmount(() => observer?.disconnect())

	const effectiveMode = computed<TModeResolved | undefined>(() => {
		if (props.mode !== 'auto') return props.mode
		if (!isBrand.value || !root.value) return undefined
		return inheritedMode.value ?? (systemPrefersDark.value ? 'dark' : 'light')
	})
	const dataMode = effectiveMode
	const themeProviderClasses = computed(() => {
		return ['origam-theme-provider', attrs.class]
	})
	/*********************************************************
	 * restAttrs
	 *
	 * @description
	 * `class` is merged explicitly into `themeProviderClasses` above — strip it
	 * from the raw `$attrs` fallthrough so it isn't applied twice. Everything
	 * else (`id`, `style`, `data-cy`, event listeners, …) reaches the root
	 * unmodified. Issue #492: `inheritAttrs: false` was set with no fallthrough
	 * binding at all, so every non-`class` attribute was silently dropped.
	 ********************************************************/
	const restAttrs = computed(() => omit(attrs as Record<string, unknown>, ['class']))

	/*********************************************************
	 * resolveThemeDefaults
	 *
	 * @description
	 * Re-apply the named brand's per-component DEFAULT PROPS (`theme.components`)
	 * to this sub-tree, so props-first theming works in a scoped sub-tree — not
	 * only the CSS-variable re-scoping done by `data-theme`. When `theme="auto"`
	 * (no brand) or the resolver is unavailable (component used outside
	 * `createOrigam`), fall back to the inherited parent defaults (no-op).
	 ********************************************************/
	const resolveThemeDefaults = inject(ORIGAM_THEME_DEFAULTS_KEY, null)
	const parentDefaults = inject(ORIGAM_DEFAULTS_KEY, ref<IDefault>({}))
	const scopedDefaults = computed<IDefault>(() => {
		if (props.theme === 'auto' || !resolveThemeDefaults) return parentDefaults.value
		return resolveThemeDefaults(props.theme, effectiveMode.value)
	})
	provideDefaults(scopedDefaults, { scoped: true })
</script>

<style
		lang="scss"
		scoped
>
	.origam-theme-provider {
		display: contents;
		/*********************************************************
		 * color
		 *
		 * @description
		 * Base text color for the sub-tree (#201): `color` is inherited and passes
		 * through `display: contents`, so a local `data-mode="dark"` sub-tree gets
		 * readable default text (and currentColor icons) without painting a box.
		 * No background here — a provider is not a surface.
		 ********************************************************/
		color: var(--origam-color__text---primary);
	}
</style>
