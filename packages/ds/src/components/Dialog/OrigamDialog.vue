<template>
	<origam-overlay
			:id="id"
			ref="origamOverlayRef"
			v-model="isActive"
			:activator-props="activatorProps"
			:class="dialogClasses"
			:style="dialogStyles"
			v-bind="{...overlayProps, ...scopeId}"
			@click:outside="handleClickOutside"
	>
			<template #activator="{props}">
			<slot
					name="activator"
					v-bind="{props}"
			/>
		</template>

		<template #default="{isActive}">
			<slot
					name="default"
					v-bind="{isActive}"
			>
				<origam-card
						:aria-labelledby="dialogTitleId"
						:title-id="dialogTitleId"
						aria-modal="true"
						role="dialog"
						v-bind="cardProps"
				>
					<template
							v-if="slots.loader"
							#loader
					>
						<slot name="loader"/>
					</template>

					<template
							v-if="slots.header"
							#header
					>
						<slot name="header"/>
					</template>

					<!--
						#412: the target names below address the Card's OWN slots, read as
						point-notation keys. Dialog's public slots stay dash-named; the two
						identifiers are independent and the target must match the child's slot name.
					-->
					<template #header.append>
						<slot name="header-append">
							<origam-btn
									size="small"
									:icon="DIALOG_CLOSE_ICON"
									:rounded="0"
									:aria-label="t(closeLabel)"
									bg-color="transparent"
									@click="handleClose"
							/>
						</slot>
					</template>

					<template
							v-if="hasPrepend"
							#header.prepend
					>
						<slot name="header-prepend">
							<origam-icon
									v-if="hasIcon"
									key="prepend-icon"
									:icon="icon"
									:size="28"
							/>
						</slot>
					</template>

					<template
							v-if="slots['header-title']"
							#header.title
					>
						<slot
								name="header-title"
								v-bind="{titleId: dialogTitleId}"
						/>
					</template>

					<template
							v-if="slots['header-subtitle']"
							#header.subtitle
					>
						<slot name="header-subtitle"/>
					</template>

					<template
							v-if="slots['header-content']"
							#header.content
					>
						<slot name="header-content"/>
					</template>

					<template
							v-if="slots.asset"
							#asset
					>
						<slot name="asset"/>
					</template>

					<template
							v-if="slots.text"
							#text
					>
						<slot name="text"/>
					</template>

					<template #default>
						<slot name="content"/>
						<div
								ref="endText"
								v-intersect="handleIntersect"
						></div>
					</template>

					<template
							v-if="slots.footer"
							#footer
					>
						<slot name="footer"/>
					</template>
				</origam-card>
			</slot>
		</template>
	</origam-overlay>
</template>

<script
		lang="ts"
		setup
>
	import { computed, mergeProps, nextTick, onBeforeUnmount, ref, StyleValue, useSlots, watch } from 'vue'
	import { getUid } from '../../utils/Commons/getCurrentInstance.util'
	import OrigamBtn from '../Btn/OrigamBtn.vue'
	import OrigamCard from '../Card/OrigamCard.vue'
	import OrigamIcon from '../Icon/OrigamIcon.vue'
	import OrigamOverlay from '../Overlay/OrigamOverlay.vue'
	import OrigamTranslateScale from '../Transition/OrigamTranslateScale.vue'
	import { useActivated } from '../../composables/Commons/activated.composable'
	import { useLocale } from '../../composables/Commons/locale.composable'
	import { usePassedProps } from '../../composables/Commons/passedProps.composable'
	import { filterPropsOf, pickPassed, useProps } from '../../composables/Commons/props.composable'
	import { useScopeId } from '../../composables/Commons/scopeId.composable'
	import { useSize } from '../../composables/Commons/size.composable'
	import { useStatus } from '../../composables/Commons/status.composable'
	import { useStyle } from '../../composables/Commons/style.composable'
	import { useVModel } from '../../composables/Commons/vModel.composable'
	import { IN_BROWSER } from '../../consts/Commons/commons.const'
	import { DIALOG_CLOSE_ICON } from '../../consts/Dialog/dialog.const'
	import { KEYBOARD_VALUES } from '../../enums/Commons/hotkey.enum'
	import vIntersect from '../../directives/Intersect/intersect.directive'
	import type { IDialogProps, IDialogEmits, IDialogSlots } from '../../interfaces/Dialog/dialog.interface'

	import type { TOrigamOverlay } from '../../types/Overlay/overlay.type'
	import type { TTransitionProps } from '../../types/Transition/transition.type'
	import { coversViewport, holdsFocus, tabbableChildren, trapFocus } from '../../utils/Commons/commons.util'
	import { forwardRefs } from '../../utils/Commons/forwardRefs.util'

	/*********************************************************
	 * Global
	 *
	 * @description
	 * Props, emits, and top-level composable bootstrapping.
	 * openOnClick and scrim default to `true` here because Vue 3's
	 * Boolean prop coercion would otherwise resolve them to `false`,
	 * breaking the activator click chain (openOnClick) and hiding the
	 * scrim entirely (scrim) — see the comments on each below.
	 ********************************************************/
	const props = withDefaults(defineProps<IDialogProps>(), {
		retainFocus: true,
		origin: 'center center',
		scrollStrategy: 'block',
		transition: () => ({component: OrigamTranslateScale}) as unknown as TTransitionProps,
		zIndex: 2400,
		// Vue 3's Boolean prop coercion turns `undefined` into `false`,
		// so without an explicit default here Dialog's resolved
		// `props.openOnClick` is `false` even though OrigamOverlay's
		// withDefaults declares `true`. The chain `Dialog → Overlay →
		// useActivator.activatorEvents` then drops `onClick` from the
		// activator merge, the consumer's button receives no click
		// handler, and the dialog never opens. Anchoring the default
		// here lines up the resolved prop with the parent's intent.
		openOnClick: true,
		// Same coercion class as `openOnClick` above: `scrim?: boolean |
		// string` (IOverlayScrimProps) includes a boolean in its type,
		// so an unset `scrim` on Dialog resolves to the concrete value
		// `false` — never `undefined`. Dialog explicitly forwards its
		// OWN resolved `props.scrim` into `overlayProps` (filterProps),
		// so that `false` WINS over OrigamOverlay's own `withDefaults({
		// scrim: true })` default and the backdrop never renders,
		// regardless of theme/consumer intent. Anchoring the default
		// here lines up the resolved prop with OrigamOverlay's (see #279).
		scrim: true,
		closeLabel: 'origam.close',
		elevation: 'xl'
	})

	const emits = defineEmits<IDialogEmits>()

	defineSlots<IDialogSlots>()

	const {filterProps} = useProps<IDialogProps>(props)

	/*********************************************************
	 * Value
	 ********************************************************/

	const isActive = useVModel(props, 'modelValue')

	/*********************************************************
	 * Composables
	 ********************************************************/

	const {scopeId} = useScopeId()
	const {t} = useLocale()
	const slots = useSlots()
	const uid = getUid()
	const dialogTitleId = computed(() => `origam-dialog-title-${uid}`)

	const origamOverlayRef = ref<TOrigamOverlay>()
	
	/*********************************************************
	 * Focus
	 *
	 * @description
	 * The dialog takes the focus when it opens, keeps `Tab` inside while it
	 * is modal (same trap as OrigamDrawer), and gives the focus back on close.
	 *
	 * @description
	 * Modal = `retainFocus`, not `contained`, and covering the viewport. A
	 * dialog embedded in a box of the page never steals the focus of the rest
	 * of it (#1698): focus only moves in when it comes from its own activator.
	 *
	 * @description
	 * Focus goes to the element carrying the dialog role, so it is announced.
	 * The enter transition keeps the panel `visibility: hidden` for two frames,
	 * where `focus()` is a no-op: it is retried on the next ones.
	 ********************************************************/
	const overlayContent = () => origamOverlayRef.value?.contentEl as HTMLElement | undefined

	const dialogElement = () => {
		const content = overlayContent()

		return content?.querySelector<HTMLElement>(':scope > [role$="dialog"]') ?? content
	}

	const isModal = () => {
		const root = overlayContent()?.closest('.origam-overlay')

		return props.retainFocus && !props.contained && !!root && coversViewport(root)
	}

	/*********************************************************
	 * Note
	 *
	 * @description
	 * Where the focus was last seen outside: an opener (menu, palette) may give it back after we opened.
	 ********************************************************/
	let returnFocusEl: HTMLElement | null = null

	const rememberFocus = () => {
		const active = document.activeElement as HTMLElement | null

		if (active && active !== document.body && !overlayContent()?.contains(active)) returnFocusEl = active
	}

	const focusDialog = (framesLeft = 5) => {
		const el = dialogElement()

		if (!isActive.value || !el || el.contains(document.activeElement)) return
		if (!isModal() && document.activeElement !== origamOverlayRef.value?.activatorEl) return
		if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')

		rememberFocus()
		el.focus({preventScroll: true})

		if (framesLeft && document.activeElement !== el) requestAnimationFrame(() => focusDialog(framesLeft - 1))
	}

	/*********************************************************
	 * Note
	 *
	 * @description
	 * `Tab` out of a popup of the dialog lands on the page or on `body`: bring it back once it has moved.
	 ********************************************************/
	const recoverFocus = (shift: boolean) => {
		const el = dialogElement()

		if (!isActive.value || !el || !origamOverlayRef.value?.globalTop || !isModal()) return
		if (el.contains(document.activeElement)) return

		const tabbable = tabbableChildren(el)

		;((shift ? tabbable.at(-1) : tabbable[0]) ?? el).focus({preventScroll: true})
	}

	const handleKeydown = (e: KeyboardEvent) => {
		const el = dialogElement()

		if (!el) return
		if (origamOverlayRef.value?.wasTopAt(e) && isModal()) trapFocus(e, el)
		if (e.key === KEYBOARD_VALUES.TAB && !e.defaultPrevented) setTimeout(recoverFocus, 0, e.shiftKey)
	}

	const giveFocusBack = () => {
		if (!holdsFocus(overlayContent())) return

		const target = [origamOverlayRef.value?.activatorEl, returnFocusEl].find(el => el?.isConnected)

		target?.focus({preventScroll: true})
	}

	const isActivated = useActivated()

	if (IN_BROWSER) {
		watch(() => isActivated.value && isActive.value, (val) => {
			if (val) rememberFocus()
			window[val ? 'addEventListener' : 'removeEventListener']('keydown', handleKeydown as EventListener)
		}, {immediate: true})

		onBeforeUnmount(() => {
			window.removeEventListener('keydown', handleKeydown as EventListener)
			if (isActive.value) giveFocusBack()
		})

		watch(() => isActivated.value && isActive.value ? overlayContent() : undefined, (el) => {
			if (el) focusDialog()
		}, {flush: 'post'})

		watch(isActive, async (val) => {
			if (val) return

			await nextTick()
			giveFocusBack()
		})
	}

	/*********************************************************
	 * Icon & Status
	 *
	 * @description
	 * Resolves the status icon shown in the header-prepend area.
	 ********************************************************/

	/*********************************************************
	 * Icon
	 ********************************************************/

	const {icon, statusClasses} = useStatus(props)
	const {sizeClasses} = useSize(props, 'origam-dialog', false)

	const hasPrepend = computed(() => {
		return !!(slots['header-prepend'] || icon.value)
	})
	const hasIcon = computed(() => {
		return !!(props.icon || props.status)
	})

	/*********************************************************
	 * Activator & Overlay
	 *
	 * @description
	 * Merges ARIA props onto the activator element and forwards
	 * filtered props to the inner overlay and card instances.
	 ********************************************************/
	const activatorProps = computed(() => {
		return mergeProps({
			'aria-haspopup': 'dialog',
			'aria-expanded': String(isActive.value)
		}, props.activatorProps)
	})

	const wasPropPassed = usePassedProps(props)

	/*********************************************************
	 * Forwarded props
	 ********************************************************/

	const overlayProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamOverlay, props, ['activatorProps', 'class', 'style', 'modelValue']), wasPropPassed, OrigamOverlay)
	})
	const cardProps = computed(() => {
		return pickPassed(filterPropsOf(OrigamCard, props), wasPropPassed, OrigamCard)
	})

	/*********************************************************
	 * Events
	 *
	 * @description
	 * Handles close and scroll-to-bottom (isRead) interactions.
	 ********************************************************/
	const handleClose = () => {
		isActive.value = false
	}
	/*********************************************************
	 * handleClickOutside (#416)
	 *
	 * @description
	 * `IDialogEmits extends IClickOutsideEmits` puts `click:outside` in
	 * Dialog's OWN `emits` option. From that point on Vue strips any
	 * `onClick:outside` LISTENER out of `$attrs` before the fallthrough
	 * merge — on purpose, so the same event can't fire twice (once via
	 * `emit()`, once via attrs fallthrough). Since Dialog's template
	 * never called `emits('click:outside', …)` itself, declaring the
	 * emit without ever firing it silently cut the one channel that used
	 * to carry the event by accident (attrs fallthrough onto
	 * `<origam-overlay>`, which DOES emit it — see
	 * `OrigamOverlay.vue:259`). Relaying it explicitly here restores the
	 * channel without giving up the typed `emits` declaration.
	 ********************************************************/
	const handleClickOutside = (e: MouseEvent) => {
		emits('click:outside', e)
	}
	const handleIntersect = (_isIntersecting: boolean, entries: Array<IntersectionObserverEntry>) => {
		if (entries[entries.length - 1].isIntersecting) {
			emits('isRead', true)
		}
	}

	/*********************************************************
	 * Class & Style
	 *
	 * @description
	 * dialogClasses and dialogStyles computed properties for the root element.
	 ********************************************************/
	const dialogStyles = computed(() => {
		return [
			props.style
		] as StyleValue
	})
	const dialogClasses = computed(() => {
		return [
			'origam-dialog',
			{
				'origam-dialog--fullscreen': props.fullscreen
			},
			sizeClasses.value,
			statusClasses.value,
			props.class
		]
	})
	const {id, css, load, isLoaded, unload} = useStyle(dialogStyles, () => props.id)


	/*********************************************************
	 * Expose
	 *
	 * @description
	 * Forwards filterProps and the overlay ref to parent components.
	 ********************************************************/
	defineExpose(forwardRefs({filterProps,
		css,
		id,
		load,
		unload,
		isLoaded
	}, origamOverlayRef))
</script>

<style
		lang="scss"
		scoped
>
	.origam-dialog {
		$this: &;

		@at-root :global(#{&}) {
			align-items: center;
			justify-content: center;
			margin: auto;
		}

		// #2051 — the container takes the focus on open; a ring around the whole panel is not wanted.
		> :deep(.origam-overlay__content) > [tabindex="-1"]:focus {
			outline: none;
		}

		&--size-x-small  { --origam-dialog---width: var(--origam-dialog---width-xs, 320px); }
		&--size-small    { --origam-dialog---width: var(--origam-dialog---width-sm, 400px); }
		&--size-default  { --origam-dialog---width: var(--origam-dialog---width-md, 720px); }
		&--size-large    { --origam-dialog---width: var(--origam-dialog---width-lg, 960px); }
		&--size-x-large  { --origam-dialog---width: var(--origam-dialog---width-xl, 1080px); }

		> :deep(.origam-overlay__content) {
			max-height: var(--origam-dialog---max-height, calc(100vh - 48px));
			width: min(var(--origam-dialog---width, auto), calc(100vw - 48px));
			max-width: var(--origam-dialog---max-width, calc(100vw - 48px));
			margin: 24px;
			border-radius: var(--origam-dialog---border-radius, 12px);
			// #1753 — jeton NON declare : l'ombre vit sur la carte (`elevation`). Une marque peut y ajouter un halo ; par defaut, aucune.
			box-shadow: var(--origam-dialog---box-shadow, none);

			// #563 — la boite qui porte le PLAFOND doit porter le DEFILEMENT.
			//
			// `.origam-overlay__content` est `position: absolute` et de hauteur
			// AUTO : le `max-height: 100%` pose plus bas sur `.origam-card` se
			// resout donc en `none` (pourcentage contre un parent sans hauteur
			// definie). La carte grandit sans plafond, et cette boite la laissait
			// deborder en `overflow: visible`. Mesure Chromium sur `develop`,
			// dialogue Design + 900px injectes dans `#footer` :
			//
			//   .origam-card       overflow hidden  clientH 1047  scrollH 1047  -> ne defile pas
			//   .origam-overlay__content  visible                               -> ne rogne pas
			//   document                                                        -> bloque (scrollStrategy 'block')
			//   => pied du dialogue 459px SOUS le viewport, aucun recours.
			//
			// Contrairement a ce que decrit le ticket, `.origam-card__content`
			// ne defilait pas davantage : sans hauteur definie en amont il
			// grandit lui aussi (clientH 1647 === scrollH 1647). AUCUNE boite du
			// dialogue ne defilait.
			//
			// La branche `&--fullscreen` ci-dessous pose deja exactement cette
			// declaration : ceci aligne le mode par defaut sur elle.
			overflow-y: auto;

			&,
			> form {
				> .origam-card {
					display: flex;
					flex: 1 1 100%;
					flex-direction: column;
					max-height: 100%;
					max-width: 100%;
					overflow: hidden;

					.origam-card__content {
						display: flex;
						flex: 1 1 100%;
						flex-direction: column;
						max-height: 100%;
						max-width: 100%;
						overflow: auto;
					}
				}
			}
		}

		&--fullscreen {
			--origam-dialog---width: 100vw;
			--origam-dialog---max-width: 100vw;
			--origam-dialog---max-height: 100vh;
			--origam-dialog---border-radius: 0;

			> :deep(.origam-overlay__content) {
				border-radius: var(--origam-dialog---border-radius, 0px);
				margin: 0;
				padding: 0;
				width: 100%;
				height: 100%;
				max-width: var(--origam-dialog---max-width, 100%);
				max-height: var(--origam-dialog---max-height, 100%);
				overflow-y: auto;
				top: 0;
				left: 0;

				&,
				> form {
					> .origam-card,
					> .origam-sheet {
						min-height: 100%;
						min-width: 100%;
						border-radius: var(--origam-dialog__fullscreen---border-radius, 0px);
					}
				}
			}
		}
	}
</style>
