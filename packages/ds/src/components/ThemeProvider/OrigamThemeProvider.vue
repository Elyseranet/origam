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
	const inheritedBrand = ref<string>()
	const systemPrefersDark = ensureSystemPreference()
	const isBrandName = (name?: string | null): name is string => !!name && !['auto', 'light', 'dark'].includes(name)
	let observer: MutationObserver | undefined

	function readInherited () {
		const parent = root.value?.parentElement
		const mode = parent?.closest('[data-mode]')?.getAttribute('data-mode')
		const theme = parent?.closest('[data-theme]')?.getAttribute('data-theme')
		inheritedMode.value = mode === 'light' || mode === 'dark' ? mode : undefined
		inheritedBrand.value = isBrandName(theme) ? theme : undefined
	}

	onMounted(() => {
		readInherited()
		observer = new MutationObserver(readInherited)
		observer.observe(document.documentElement, { attributes: true, subtree: true, attributeFilter: ['data-mode', 'data-theme'] })
	})
	onBeforeUnmount(() => observer?.disconnect())

	/*********************************************************
	 * effectiveTheme (#1910)
	 *
	 * @description
	 * The mirror of #1696. A provider given only `mode` writes `data-mode` on its
	 * element, and a brand's mode block is `[data-theme="X"][data-mode="Y"]`: both
	 * attributes on the SAME element. Without `data-theme` there, the sub-tree got
	 * the baseline palette of that mode and lost the brand. So when `theme` is
	 * `auto` and `mode` is concrete, the closest ancestor brand is written here
	 * too, which renders exactly like `theme="X" mode="Y"`. A built-in
	 * `light` / `dark` ancestor is NOT copied: it would override the mode asked
	 * for. With `mode="auto"` nothing is written, the sub-tree simply inherits.
	 ********************************************************/
	const effectiveTheme = computed<string | undefined>(() => {
		if (props.theme !== 'auto') return props.theme
		return props.mode === 'auto' ? undefined : inheritedBrand.value
	})
	const dataTheme = effectiveTheme
	const isBrand = computed(() => isBrandName(effectiveTheme.value))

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
		if (!effectiveTheme.value || !resolveThemeDefaults) return parentDefaults.value
		return resolveThemeDefaults(effectiveTheme.value, effectiveMode.value)
	})
	provideDefaults(scopedDefaults, { scoped: true })
</script>

<style
		lang="scss"
		scoped
>
	.origam-theme-provider {
		@at-root :global(#{&}) {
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
	}
</style>
