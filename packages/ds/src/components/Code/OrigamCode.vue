<template>
	<component
			:is="tag"
			:id="id"
			v-contrast
			:class="codeClasses"
			:style="codeStyles"
	>
		<component :is="headerTag" v-if="showHeader" class="origam-code__header">
			<slot
					name="header"
					:filename="filename"
					:lang-name="lang"
					:copy="handleCopy"
					:copied="copied"
			>
				<span v-if="filename" class="origam-code__filename" data-cy="origam-code-filename">{{ filename }}</span>
				<span v-else class="origam-code__lang-badge" data-cy="origam-code-lang">{{ lang }}</span>
				<origam-btn
						v-if="isMounted && copyable"
						variant="text"
						class="origam-code__copy origam-code__copy--header"
						rounded="var(--origam-code__copy---border-radius, 4px)"
						size="small"
						:text="copyButtonLabel"
						:aria-label="copyAriaLabel"
						:style="copyBtnStyle"
						aria-live="polite"
						data-cy="origam-code-copy"
						@click="handleCopy"
				/>
			</slot>
		</component>

		<origam-btn
				v-if="isMounted && copyable && !showHeader && !compact"
				variant="text"
				class="origam-code__copy origam-code__copy--floating"
				rounded="var(--origam-code__copy---border-radius, 4px)"
				size="small"
				:text="copyButtonLabel"
				:aria-label="copyAriaLabel"
				:style="copyBtnStyle"
				aria-live="polite"
				data-cy="origam-code-copy"
				@click="handleCopy"
		/>

		<span v-if="compact && prompt" class="origam-code__prompt" aria-hidden="true" data-cy="origam-code-prompt">{{ prompt }}</span>

		<!--
			#781: a section element, not a div with an explicit region role.
			It maps to the region role natively once named, and the scroller
			label is never empty. Tabindex 0 stays on purpose: the box scrolls,
			and a scroll container no keyboard can reach fails WCAG 2.1.1
			(axe-core scrollable-region-focusable).
		-->
		<section
				class="origam-code__scroller"
				:aria-label="scrollerLabel"
				:style="scrollerStyles"
				tabindex="0"
		>
			<!-- eslint-disable vue/no-v-html -- rowsHtml is HTML-escaped text or shiki output (#1996) -->
			<pre class="origam-code__pre" :class="preClasses"><code
					ref="codeRef"
					class="origam-code__code"
					:data-lang="lang"
					v-html="rowsHtml"
			></code></pre>
			<!-- eslint-enable vue/no-v-html -->
		</section>

		<origam-btn
				v-if="isMounted && copyable && compact"
				variant="text"
				size="x-small"
				class="origam-code__copy origam-code__copy--compact"
				rounded="var(--origam-code__copy---border-radius, 4px)"
				:icon="compactCopyIcon"
				:aria-label="copyAriaLabel"
				aria-live="polite"
				data-cy="origam-code-copy"
				@click="handleCopy"
		/>

		<footer v-if="$slots.footer" class="origam-code__footer">
			<slot name="footer"/>
		</footer>

		<slot/>
	</component>
</template>

<script
		lang="ts"
		setup
>
	import { computed, onMounted, ref, toRef, useSlots, watch } from 'vue'

	import OrigamBtn from '../Btn/OrigamBtn.vue'

	import { useBorder } from '../../composables/Commons/border.composable'
	import { useBothColor } from '../../composables/Commons/bothColor.composable'
	import { useClipboard } from '../../composables/Clipboard/clipboard.composable'
	import { useCode } from '../../composables/Code/code.composable'
	import { useDimension } from '../../composables/Commons/dimension.composable'
	import { useElevation } from '../../composables/Commons/elevation.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { useMargin } from '../../composables/Commons/margin.composable'
	import { usePadding } from '../../composables/Commons/padding.composable'
	import { useRounded } from '../../composables/Commons/rounded.composable'
	import { useTypography } from '../../composables/Commons/typography.composable'

	import vContrast from '../../directives/Contrast/contrast.directive'

	import {
		CODE_CHECK_ICON,
		CODE_CONTENT_COPY_ICON,
		CODE_DEFAULTS
	} from '../../consts/Code/code.const'
	import { CODE_LANG } from '../../enums/Code/code.enum'

	import type { ICodeEmits, ICodeProps, ICodeSlots } from '../../interfaces/Code/code.interface'

	import { INTENT } from '../../enums/Commons/intent.enum'
	import { intentFgExpr, surfaceBackgroundFor } from '../../utils/Commons/color.util'
	import { parseHighlightLines } from '../../utils/Code/parse-highlight-lines.util'
	import { trimBlankLines } from '../../utils/Code/trim-blank-lines.util'
	import { warnAsyncRejection } from '../../utils/Commons/console.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props + defaults for `<OrigamCode>`. The component is a thin wrapper
	 * around shiki: it owns the DOM (header / copy button / line gutter /
	 * scroller) while the highlighted HTML is produced by the `useCode`
	 * singleton and injected via `innerHTML` on a `<code>` ref. We do NOT
	 * use `v-html` because we need to post-process shiki's output to add
	 * row-level classes for line-numbers + highlight-lines.
	 *
	 * Theme integration:
	 * shiki v4.3.1 no longer ships a `css-variables` built-in theme (the
	 * mechanism this comment used to describe, and that the now-removed
	 * `--origam-code__syntax---*` tokens targeted — see #661/C2). Syntax
	 * colouring is therefore NOT themeable via origam design tokens: it
	 * comes from TWO real shiki themes (light + dark) highlighted once,
	 * each span carrying both colours via `--shiki-light` / `--shiki-dark`
	 * inline custom properties (shiki's own `defaultColor: false` dual-theme
	 * output). The scoped `<style>` block below just picks whichever of
	 * the two the active `data-theme`/`data-mode` calls for — see the
	 * "Dual-theme shiki" block further down. Still no JS re-render on
	 * theme switch, just a different `var()` resolving.
	 ********************************************************/
	const props = withDefaults(defineProps<ICodeProps>(), {
		tag: 'figure',
		lang: CODE_LANG.PLAINTEXT,
		lineNumbers: false,
		copyable: true,
		wrap: false,
		format: false,
		compact: false,
		prompt: undefined,
		code: undefined,
		highlightLines: null,
		filename: undefined,
		hideHeader: false,
		flat: false,
		scrollerAriaLabel: undefined
	})

	const emit = defineEmits<ICodeEmits>()

	defineSlots<ICodeSlots>()

	const slots = useSlots()

	/*********************************************************
	 * Composables (chrome)
	 ********************************************************/
	const { borderClasses, borderStyles } = useBorder(props)
	const { roundedClasses, roundedStyles } = useRounded(props)
	const { elevationClasses } = useElevation(props)
	const { paddingClasses, paddingStyles } = usePadding(props)
	const { marginClasses, marginStyles } = useMargin(props)
	const { colorClasses, colorStyles } = useBothColor(toRef(props, 'bgColor'), toRef(props, 'color'))
	const { dimensionStyles } = useDimension(props)
	const { typographyStyles } = useTypography(props, 'code')
	const { highlight } = useCode()
	const { t } = useLocale()

	/*********************************************************
	 * Zone defilante — accessibilite (#535)
	 *
	 * @description
	 * ⛔ Un conteneur qui defile doit etre atteignable au clavier : sans
	 * `tabindex`, un utilisateur qui ne se sert pas d'une souris ne peut pas
	 * lire un bloc de code plus large que sa colonne. C'est la regle axe
	 * `scrollable-region-focusable`, et c'etait la seconde violation relevee
	 * par la suite a11y marketing du 2026-08-31.
	 *
	 * @description
	 * `role="region"` accompagne le `tabindex` : une zone focusable sans nom
	 * accessible est annoncee « groupe, vide » par un lecteur d'ecran. Le
	 * couple role + `aria-label` la nomme.
	 ********************************************************/
	/*********************************************************
	 * @description
	 * ⛔ Le nom etait la chaine statique « Code block, scrollable region »
	 * pour TOUTES les instances. Une page qui en aligne cinq presentait donc
	 * cinq regions rigoureusement homonymes dans la liste des reperes d'un
	 * lecteur d'ecran — un nom qui ne distingue rien ne nomme rien. La doc
	 * annoncait deja « an `aria-label` that includes the filename (or
	 * language fallback) » ; c'est cette promesse qui est ici tenue.
	 *
	 * @description
	 * Ordre de resolution : `filename` s'il est fourni (c'est ce que
	 * l'auteur a choisi de montrer dans l'en-tete), sinon `lang` tant qu'il
	 * n'est pas `plaintext` (qui ne distingue rien non plus), sinon le nom
	 * generique d'origine.
	 ********************************************************/
	const scrollerLabel = computed(() => {
		if (props.scrollerAriaLabel) return props.scrollerAriaLabel

		if (props.filename) return t('origam.code.scroller_aria_label_filename', {filename: props.filename})

		if (props.lang && props.lang !== CODE_LANG.PLAINTEXT) return t('origam.code.scroller_aria_label_lang', {lang: props.lang})

		return t('origam.code.scroller_aria_label')
	})

	/*********************************************************
	 * Source extraction — prop wins over slot, slot used as fallback.
	 *
	 * The slot path is what authors usually want for multi-line snippets
	 * that read better in the template. We re-extract every time the
	 * default slot changes (rare, but possible with v-if), so the
	 * computed depends on `slots.default?.()` length.
	 ********************************************************/
	function extractSlotText (): string {
		const nodes = slots.default?.()
		if (!nodes || nodes.length === 0) return ''
		const parts: string[] = []
		const visit = (vnode: unknown) => {
			if (vnode == null) return
			if (typeof vnode === 'string') { parts.push(vnode); return }
			if (typeof vnode === 'number' || typeof vnode === 'boolean') { parts.push(String(vnode)); return }
			if (Array.isArray(vnode)) { vnode.forEach(visit); return }
			const obj = vnode as { children?: unknown }
			if (obj && 'children' in obj) visit(obj.children)
		}
		visit(nodes)
		return parts.join('')
	}

	const sourceCode = computed(() => {
		if (typeof props.code === 'string') return props.code
		const fromSlot = extractSlotText()
		return trimBlankLines(fromSlot)
	})

	/*********************************************************
	 * Format — currently a no-op past whitespace normalisation.
	 *
	 * Prettier weighs ~600 KB and we don't want to bundle it at runtime
	 * for a niche convenience. When `format` is true we collapse Windows
	 * line endings + strip trailing whitespace, which is enough for the
	 * 90 % of cases where the input came from a copy-paste.
	 ********************************************************/
	let _formatWarned = false
	const formattedCode = computed(() => {
		const raw = sourceCode.value
		if (!props.format) return raw
		if (!_formatWarned) {
			_formatWarned = true
			console.warn(
				'[origam] OrigamCode: the `format` prop is a stub in v2.x. ' +
				'Prettier is intentionally not bundled at runtime; the current ' +
				'implementation normalises whitespace only. Full formatting is planned for v3.'
			)
		}
		return raw.replace(/\r\n/g, '\n').split('\n').map((l) => l.replace(/[ \t]+$/, '')).join('\n')
	})

	/*********************************************************
	 * Highlight pipeline.
	 *
	 * We track:
	 *   - `renderedHtml`: shiki's raw `<pre class="shiki"><code>...</code></pre>`
	 *
	 * The watcher re-runs on source / lang changes. We swallow stale promise
	 * results so a fast lang-switch doesn't paint the wrong tokens.
	 *
	 * Theme changes are handled entirely by CSS, NOT origam design tokens
	 * (#661/C2 — see the "Global" block's doc-comment above): each span
	 * shiki emits already carries both `--shiki-light` and `--shiki-dark`
	 * inline, and the scoped `<style>` block picks whichever one the
	 * current `data-theme`/`data-mode` calls for.
	 ********************************************************/
	const codeRef = ref<HTMLElement | null>(null)
	// #1996 — the copy button needs JS: render it only once mounted, never as a dead control in SSR HTML.
	const isMounted = ref(false)
	const isHighlighting = ref(false)
	let _renderToken = 0

	const highlightedLines = computed<Set<number>>(() => {
		const arr = parseHighlightLines(props.highlightLines)
		return new Set(arr)
	})

	const onRebuildRejection = (err: unknown): void => warnAsyncRejection('OrigamCode', err)

	async function rebuild () {
		const token = ++_renderToken
		isHighlighting.value = true
		try {
			const html = await highlight(formattedCode.value, props.lang)
			if (token !== _renderToken) return
			paintIntoDom(html)
		} catch (err) {
			/*********************************************************
			 * #1189 — safety net
			 *
			 * @description
			 * Whatever rejects upstream, the block must never stay empty:
			 * paint the code as plain escaped rows, same path as the `null`
			 * highlighter fallback.
			 ********************************************************/
			console.warn('[origam] OrigamCode: highlighting failed — rendering plain code.', err)
			if (token === _renderToken) {
				paintIntoDom(escapeHtml(formattedCode.value))
			}
		} finally {
			if (token === _renderToken) isHighlighting.value = false
		}
	}

	/**
	 * Post-process shiki's HTML to expose per-row hooks for line numbers +
	 * line-highlighting. shiki emits `<pre class="shiki ...">\n<code>\n<span class="line">…</span>\n…</code>\n</pre>`.
	 * We extract only the inner `<code>...</code>` and wrap each `.line`
	 * span with a `.origam-code__row` element that carries our data-* hooks.
	 */
	function buildRows (rawHtml: string): string {
		// Strip outer <pre>... </pre> — we already render our own.
		const innerMatch = rawHtml.match(/<code[^>]*>([\s\S]*?)<\/code>/)
		const inner = innerMatch ? innerMatch[1] : rawHtml

		// Split on line spans. shiki emits `<span class="line">…</span>\n`
		// per logical line; the regex preserves the order and lets us wrap
		// each one with our own row container.
		/*********************************************************
		 * Trailing newline (#1216)
		 *
		 * @description
		 * A source ending in a newline makes shiki emit a last EMPTY `.line`
		 * span: drop it so the trailing newline gets no line number.
		 ********************************************************/
		const lines = inner.split(/\n/).filter((l, idx, arr) => !(idx === arr.length - 1 && l.replace(/<span class="line"><\/span>/, '').trim() === ''))
		const highlightSet = highlightedLines.value
		return lines.map((line, i) => {
			const lineNo = i + 1
			const isHl = highlightSet.has(lineNo) ? ' origam-code__row--highlighted' : ''
			return `<span class="origam-code__row${isHl}" data-line="${lineNo}">${line || '&nbsp;'}</span>`
		}).join('')
	}

	/*********************************************************
	 * #1996 — raw code in the SSR HTML
	 *
	 * @description
	 * `rowsHtml` is bound with `v-html`: it starts as the escaped plain rows
	 * (rendered on the server, identical on hydration), then `rebuild()` swaps
	 * in shiki's highlighted rows once mounted. Background colour comes from
	 * origam tokens via SCSS — shiki's own background is ignored.
	 ********************************************************/
	function escapeHtml (text: string): string {
		return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
	}

	const rowsHtml = ref('')
	rowsHtml.value = buildRows(escapeHtml(formattedCode.value))
	const paintIntoDom = (rawHtml: string): void => { rowsHtml.value = buildRows(rawHtml) }

	watch(
		[formattedCode, () => props.lang],
		() => { rebuild().catch(onRebuildRejection) },
		{ immediate: false }
	)

	// Highlight-lines is purely a class swap on already-rendered rows — no
	// shiki re-render needed.
	watch(highlightedLines, () => {
		const target = codeRef.value
		if (!target) return
		target.querySelectorAll<HTMLElement>('.origam-code__row').forEach((row) => {
			const lineNo = Number(row.dataset.line)
			row.classList.toggle('origam-code__row--highlighted', highlightedLines.value.has(lineNo))
		})
	})

	onMounted(() => { isMounted.value = true; rebuild().catch(onRebuildRejection) })

	/*********************************************************
	 * Copy-to-clipboard with feedback.
	 ********************************************************/
	const { copy, copied } = useClipboard({ feedbackDuration: CODE_DEFAULTS.copyFeedbackDurationMs })

	async function handleCopy () {
		const text = formattedCode.value
		if (await copy(text)) emit('copy', text)
	}

	/*********************************************************
	 * Labels — localised through the DS i18n provider (`useLocale`).
	 * Keys live under `origam.code.*` in the shipped locale messages.
	 ********************************************************/
	const copyButtonLabel = computed(() => copied.value
		? t('origam.code.copied')
		: t('origam.code.copy')
	)
	const copyAriaLabel = computed(() => copied.value
		? t('origam.code.copied_aria_label')
		: t('origam.code.copy_aria_label')
	)

	const copyBtnStyle = {
		padding: 'var(--origam-code__copy---padding-block) var(--origam-code__copy---padding-inline)'
	}

	/*********************************************************
	 * Class & Style.
	 ********************************************************/
	const showHeader = computed(() => !props.compact && !props.hideHeader && (!!props.filename || !!slots.header || props.copyable))

	/**
	 * Compact-mode copy control is an icon button, not a text "Copy". It swaps
	 * to a check mark while the "copied" feedback window is open so the inline
	 * pill never grows / reflows (a text label would).
	 */
	const compactCopyIcon = computed(() => copied.value ? CODE_CHECK_ICON : CODE_CONTENT_COPY_ICON)

	/**
	 * `<figcaption>` is only valid as a child of `<figure>` (W3C HTML5 Living
	 * Standard). When the consumer overrides `tag` to something other than
	 * `'figure'` (back-compat usage with `tag="div"`) we fall back to a
	 * plain `<div>` for the header so the rendered markup stays W3C-correct.
	 */
	const headerTag = computed(() => props.tag === 'figure' ? 'figcaption' : 'div')

	const codeClasses = computed(() => [
		'origam-code',
		`origam-code--lang-${props.lang}`,
		{
			'origam-code--compact': props.compact,
			'origam-code--line-numbers': props.lineNumbers && !props.compact,
			'origam-code--wrap': props.wrap,
			'origam-code--has-header': showHeader.value,
			'origam-code--copyable': props.copyable,
			'origam-code--max-height': props.maxHeight != null,
			'origam-code--flat': props.flat
		},
		props.flat ? [] : borderClasses.value,
		props.flat ? [] : roundedClasses.value,
		props.flat ? [] : elevationClasses.value,
		paddingClasses.value,
		props.flat ? [] : marginClasses.value,
		colorClasses.value,
		props.class
	])

	const headerSurfaceStyles = computed(() => {
		const bg = surfaceBackgroundFor(props.headerBgColor as string | undefined)
		if (!bg) return {}
		if (props.headerBgColor !== INTENT.ACCENT) return { '--origam-code__header---background-color': bg }
		const ink = intentFgExpr(INTENT.ACCENT, 'default')
		return {
			'--origam-code__header---background-color': bg,
			'--origam-code__header---color': ink,
			'--origam-code__filename---color': ink,
			'--origam-code__copy---color': ink
		}
	})

	const codeStyles = computed(() => [
		props.flat ? {} : borderStyles.value,
		props.flat ? {} : roundedStyles.value,
		paddingStyles.value,
		props.flat ? {} : marginStyles.value,
		colorStyles.value,
		headerSurfaceStyles.value,
		dimensionStyles.value,
		typographyStyles.value,
		props.style
	])

	const preClasses = computed(() => ({
		'origam-code__pre--line-numbers': props.lineNumbers,
		'origam-code__pre--wrap': props.wrap
	}))

	const scrollerStyles = computed(() => {
		if (props.maxHeight == null) return {}
		const value = typeof props.maxHeight === 'number' ? `${props.maxHeight}px` : props.maxHeight
		return { '--origam-code---max-height': value, maxHeight: value }
	})

	defineExpose({ rebuild, copied, codeRef })

	/*********************************************************
	 * Undeclared CSS variables (#598)
	 *
	 * @description
	 * `--origam-code---max-height`: written per instance from the prop;
	 * unset means no limit.
	 ********************************************************/
</script>

<style lang="scss">
	.origam-code {
		position: relative;
		display: block;
		margin: 0;
		background-color: var(--origam-code---background-color);
		color: var(--origam-code---color);
		border: var(--origam-code---border-width) solid var(--origam-code---border-color);
		border-radius: var(--origam-code---border-radius);
		padding: var(--origam-code---padding-block) var(--origam-code---padding-inline);
		font-family: var(--origam-code---font-family);
		font-size: var(--origam-code---font-size);
		line-height: var(--origam-code---line-height);
		overflow: hidden;

	}

	/* Non-compact blocks lay their regions out as a vertical flex column so the
	 * scroller fills the leftover height when the host CONSTRAINS the block
	 * (grid cell, explicit height, max-height). With an auto height the column
	 * collapses to content, so unconstrained consumers are unaffected. Scoped
	 * to :not(.--compact) because the compact variant is an inline-flex ROW. */
	.origam-code:not(.origam-code--compact) {
		display: flex;
		flex-direction: column;
	}

	.origam-code:not(.origam-code--compact) .origam-code__scroller {
		flex: 1 1 auto;
		min-height: 0;
	}

	.origam-code--compact {
		display: inline-flex;
		align-items: center;
		gap: var(--origam-code__compact---gap, 0.5rem);
		padding: var(--origam-code__compact---padding-block) var(--origam-code__compact---padding-inline);
		line-height: var(--origam-code__compact---line-height);
		max-inline-size: 100%;
	}

	.origam-code--compact .origam-code__scroller {
		overflow: hidden;
		min-inline-size: 0;
	}

	.origam-code--compact .origam-code__pre,
	.origam-code--compact .origam-code__code,
	.origam-code--compact .origam-code__row {
		min-height: 0;
		white-space: nowrap;
	}

	.origam-code--flat {
		border: 0;
		border-radius: 0;
		box-shadow: none;
		margin: 0;
	}

	.origam-code__prompt {
		flex: none;
		color: var(--origam-code__prompt---color);
		user-select: none;
	}

	.origam-code__copy--compact {
		flex: none;
		--origam-btn---min-width: 0px;
		--origam-btn---height: auto;
		--origam-btn---padding-block: var(--origam-code__compact-copy---padding-block);
		--origam-btn---padding-inline: var(--origam-code__compact-copy---padding-inline);
		--origam-btn---border-radius: var(--origam-code__compact-copy---border-radius);
		--origam-btn---font-size: var(--origam-code__compact-copy---font-size);
		--origam-btn---color: var(--origam-code__copy---color);
		--origam-btn---background-color: var(--origam-code__compact-copy---background-color);
	}

	.origam-code__copy--compact:hover {
		--origam-btn---color: var(--origam-code__copy---color-hover);
		background-color: var(--origam-code__copy---background-color-hover) !important;
	}


	.origam-code__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--origam-code__header---gap);
		padding: var(--origam-code__header---padding-block) var(--origam-code__header---padding-inline);
		background-color: var(--origam-code__header---background-color);
		color: var(--origam-code__header---color);
		border-bottom: var(--origam-code---border-width) solid var(--origam-code---border-color);
		margin: calc(-1 * var(--origam-code---padding-block)) calc(-1 * var(--origam-code---padding-inline));
		margin-bottom: var(--origam-code---padding-block);
	}

	.origam-code__filename {
		font-weight: var(--origam-code__filename---font-weight);
		font-size: var(--origam-code__filename---font-size);
		color: var(--origam-code__filename---color);
	}

	.origam-code__lang-badge {
		font-size: var(--origam-code__filename---font-size);
		color: var(--origam-code__filename---color);
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.origam-code__copy {
		--origam-btn---min-width: 0px;
		--origam-btn---border-radius: var(--origam-code__copy---border-radius);
		--origam-btn---font-size: var(--origam-code__copy---font-size);
		--origam-btn---color: var(--origam-code__copy---color);
		--origam-btn---background-color: var(--origam-code__copy---background-color);
		gap: var(--origam-code__copy---gap);
	}

	.origam-code__copy:hover {
		--origam-btn---color: var(--origam-code__copy---color-hover);
		background-color: var(--origam-code__copy---background-color-hover) !important;
	}

	.origam-code__copy--floating {
		position: absolute;
		top: var(--origam-code__copy---offset);
		right: var(--origam-code__copy---offset);
		z-index: 1;
	}

	.origam-code__scroller {
		overflow: auto;
	}

	.origam-code--max-height .origam-code__scroller {
		max-height: var(--origam-code---max-height);
	}

	.origam-code__pre {
		margin: 0;
		padding: 0;
		background: transparent;
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		counter-reset: line;
	}

	.origam-code__code {
		display: block;
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
	}

	.origam-code__row {
		display: block;
		padding-inline: var(--origam-code__row---padding-inline);
		white-space: pre;
		/**
		 * 1lh = the row's own computed line-height. The token is unitless (1.6),
		 * so it was an invalid min-height and an empty row collapsed to 0 px (#1216).
		 */
		min-height: 1lh;
	}

	.origam-code--wrap .origam-code__row {
		white-space: pre-wrap;
		word-break: break-word;
	}

	.origam-code--line-numbers .origam-code__row {
		counter-increment: line;
		position: relative;
		padding-inline-start: var(--origam-code---line-number-width);
	}

	.origam-code--line-numbers .origam-code__row::before {
		content: counter(line);
		position: absolute;
		left: 0;
		top: 0;
		box-sizing: border-box;
		width: var(--origam-code---line-number-width);
		padding-right: var(--origam-code---line-number-padding-right);
		text-align: right;
		color: var(--origam-code---line-number-color);
		user-select: none;
		font-variant-numeric: tabular-nums;
	}

	.origam-code__row--highlighted {
		background-color: var(--origam-code__line-highlight---background-color);
		box-shadow: inset 3px 0 0 var(--origam-code__line-highlight---accent-color);
	}

	.origam-code__footer {
		padding: var(--origam-code__header---padding-block) var(--origam-code__header---padding-inline);
		border-top: var(--origam-code---border-width) solid var(--origam-code---border-color);
		margin: var(--origam-code---padding-block) calc(-1 * var(--origam-code---padding-inline)) calc(-1 * var(--origam-code---padding-block));
		color: var(--origam-code__header---color);
	}

	.origam-code__scroller::-webkit-scrollbar {
		height: 8px;
		width: 8px;
	}

	.origam-code__scroller::-webkit-scrollbar-thumb {
		background-color: var(--origam-code__scrollbar---color);
		border-radius: 4px;
	}
</style>

<style lang="scss">
	/* Dual-theme shiki — UNSCOPED on purpose. shiki injects token spans
	 * via v-html, so they don't carry the parent SFC's data-v scoping
	 * attribute. A scoped selector (even :deep) doesn't reliably match
	 * the deeply-nested untagged spans. An unscoped block keeps the
	 * selector simple and reliable. We scope by the dedicated
	 * `.origam-code__code` class instead — collisions are impossible.
	 *
	 * shiki output per token: `<span style="--shiki-light:#X;--shiki-dark:#Y">`.
	 *
	 * The DS theming is TWO-AXIS: `data-theme` carries the brand identity and
	 * `data-mode` (always concrete: "light" | "dark") carries the light/dark
	 * choice (see useTheme). The light/dark token swap MUST therefore key on
	 * `data-mode`, NOT on `data-theme="dark"` — a brand theme like
	 * `data-theme="brand"` is never named "dark", so the old selector silently
	 * fell through to the `prefers-color-scheme` block and painted the dark
	 * (near-white) github-dark foreground on a LIGHT surface whenever the OS
	 * was in dark mode. We resolve `--shiki-light` by default, `--shiki-dark`
	 * when `data-mode="dark"`. Legacy single-axis `data-theme="dark"` (no
	 * `data-mode` present) is still honoured, and `prefers-color-scheme` is the
	 * fallback ONLY when neither axis pins a choice (SSR / un-themed host). */
	/* #1532 — the mode is read from the NEAREST `[data-mode]` ancestor, not from
	 * `html` only, so an `<OrigamThemeProvider mode>` sub-tree (dark in a light
	 * page, light in a dark page) paints its own colours. `--origam-code-dark-on`
	 * is an INHERITED switch: empty value (valid) = dark, `initial` (guaranteed
	 * invalid) = light; the nearest declaration wins. A token's dark colour
	 * `var(--origam-code-dark-on) var(--shiki-dark)` is therefore invalid in light,
	 * and `color` falls back to `--shiki-light`. */
	:where(:root) {
		--origam-code-dark-on: initial;
	}

	[data-mode="dark"],
	html:not([data-mode])[data-theme="dark"] {
		--origam-code-dark-on: ;
	}

	[data-mode="light"] {
		--origam-code-dark-on: initial;
	}

	@media (prefers-color-scheme: dark) {
		html:not([data-mode]):not([data-theme="light"]):not([data-theme="dark"]) {
			--origam-code-dark-on: ;
		}
	}

	.origam-code__code span {
		--origam-code-dark-fg: var(--origam-code-dark-on) var(--shiki-dark);
		color: var(--origam-code-dark-fg, var(--shiki-light));
	}

	.origam-code .shiki {
		--origam-code-dark-bg: var(--origam-code-dark-on) var(--shiki-dark-bg, transparent);
		background-color: var(--origam-code-dark-bg, var(--shiki-light-bg, transparent));
	}
</style>
