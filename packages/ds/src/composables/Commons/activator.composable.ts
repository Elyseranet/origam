import { computed, effectScope, EffectScope, inject, nextTick, onScopeDispose, ref, Ref, watch, watchEffect } from 'vue'
import { useDelay } from './delay.composable'

import { IN_BROWSER } from '../../consts/Commons/commons.const'
import { ORIGAM_MENU_KEY } from '../../consts/Menu/menu.const'

import type { IActivatorProps } from '../../interfaces/Commons/activator.interface'

import { activator, getTargetActivator } from '../../utils/Commons/activator.util'
import { matchesSelector, refElement, tryOnScopeDispose } from '../../utils/Commons/commons.util'
import { getCurrentInstance } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * useActivator
 *
 * @description
 * Full activator wiring for floating components (Menu, Tooltip, Dialog…): derives from the
 * `openOn*` props the click, contextmenu, hover and focus handlers for the activator, the
 * content and the scrim, and resolves the positioning target, including the `'cursor'` mode
 * that follows the last click.
 *
 * Cablage complet de l'activateur pour les composants flottants (Menu,
 * Tooltip, Dialog…) : derive depuis les props (`openOnHover`,
 * `openOnFocus`, `openOnClick`, `openOnContextMenu`) les gestionnaires
 * click/contextmenu/hover/focus a poser sur l'activateur, le contenu et le
 * scrim, et resout la cible de positionnement (`target`, y compris le mode
 * `'cursor'` qui suit les coordonnees du dernier clic).
 *
 * @description
 * Le delai d'ouverture/fermeture est delegue a `useDelay` — ce composable
 * ne fait que decider QUAND appeler `runOpenDelay`/`runCloseDelay`, jamais
 * le minutage lui-meme. Quand `props.activator` (selecteur externe) est
 * fourni, un `EffectScope` dedie est demarre/arrete au fil du temps via un
 * `watch` sur sa presence — pas de scope permanent quand aucun activateur
 * externe n'est utilise.
 ********************************************************/
export function useActivator (props: IActivatorProps, {isActive, isTop}: {
    isActive: Ref<boolean>,
    isTop: Ref<boolean>
}) {
    const vm = getCurrentInstance('useActivator')
    const activatorEl = ref<HTMLElement>()

    let isHovered = false
    let isFocused = false
    let firstEnter = true

    const openOnFocus = computed(() => {
        return props.openOnFocus || (props.openOnFocus == null && props.openOnHover)
    })
    const openOnClick = computed(() => {
        return props.openOnClick || (props.openOnClick == null && !props.openOnHover && !openOnFocus.value)
    })
    const openOnContextMenu = computed(() => {
        return props.openOnContextMenu || (props.openOnContextMenu == null && !props.openOnHover && !openOnClick.value && !openOnFocus.value)
    })

    const delayCallback = (value: boolean) => {
        if (
            value === (
                (props.openOnHover && isHovered) ||
                (openOnFocus.value && isFocused)
            ) && !(props.openOnHover && isActive.value && !isTop.value)
        ) {
            if (isActive.value !== value) {
                firstEnter = true
            }
            isActive.value = value
        }
    }

    const {runOpenDelay, runCloseDelay} = useDelay(props, delayCallback)

    /*********************************************************
     * Events
     *
     * @description
     * Handlers bound to the activator, for the open-on-click, hover and focus
     * modes.
     ********************************************************/

    const cursorTarget = ref<[x: number, y: number]>()

    const handleClick = (e: MouseEvent) => {
        e.stopPropagation()

        activatorEl.value = (e.currentTarget || e.target) as HTMLElement

        if (!isActive.value) {
            cursorTarget.value = [e.clientX, e.clientY]
        }

        isActive.value = !isActive.value
    }
    const handleContextMenu = (e: MouseEvent) => {
        e.stopPropagation()
        e.preventDefault()

        activatorEl.value = (e.currentTarget || e.target) as HTMLElement

        cursorTarget.value = [e.clientX, e.clientY]

        isActive.value = !isActive.value
    }
    const handleMouseEnter = (e: MouseEvent) => {
        if (e.sourceCapabilities?.firesTouchEvents) return

        isHovered = true
        activatorEl.value = (e.currentTarget || e.target) as HTMLElement
        runOpenDelay()
    }
    const handleMouseLeave = () => {
        isHovered = false
        runCloseDelay()
    }
    const handleFocus = (e: FocusEvent) => {
        if (matchesSelector(e.target as HTMLElement, ':focus-visible') === false) return

        isFocused = true
        e.stopPropagation()
        activatorEl.value = (e.currentTarget || e.target) as HTMLElement

        runOpenDelay()
    }
    const handleBlur = (e: FocusEvent) => {
        isFocused = false
        e.stopPropagation()

        runCloseDelay()
    }

    const availableEvents = {
        onContextmenu: handleContextMenu,
        onClick: handleClick,
        onMouseenter: handleMouseEnter,
        onMouseleave: handleMouseLeave,
        onFocus: handleFocus,
        onBlur: handleBlur
    }

    const activatorEvents = computed(() => {
        const events: Partial<typeof availableEvents> = {}

        if (openOnClick.value) {
            events.onClick = availableEvents.onClick
        }
        if (openOnContextMenu.value) {
            events.onContextmenu = availableEvents.onContextmenu
        }
        if (props.openOnHover) {
            events.onMouseenter = availableEvents.onMouseenter
            events.onMouseleave = availableEvents.onMouseleave
        }
        if (openOnFocus.value) {
            events.onFocus = availableEvents.onFocus
            events.onBlur = availableEvents.onBlur
        }

        return events
    })
    const contentEvents = computed(() => {
        const events: Record<string, EventListener> = {}

        if (props.openOnHover) {
            events.onMouseenter = () => {
                isHovered = true
                runOpenDelay()
            }
            events.onMouseleave = () => {
                isHovered = false
                runCloseDelay()
            }
        }

        if (openOnFocus.value) {
            events.onFocusin = () => {
                isFocused = true
                runOpenDelay()
            }
            events.onFocusout = () => {
                isFocused = false
                runCloseDelay()
            }
        }

        if (props.closeOnContentClick) {
            const menu = inject(ORIGAM_MENU_KEY, null)
            events.onClick = () => {
                isActive.value = false
                menu?.closeParents()
            }
        }

        return events
    })
    const scrimEvents = computed(() => {
        const events: Record<string, EventListener> = {}

        if (props.openOnHover) {
            events.onMouseenter = () => {
                if (firstEnter) {
                    isHovered = true
                    firstEnter = false
                    runOpenDelay()
                }
            }
            events.onMouseleave = () => {
                isHovered = false
                runCloseDelay()
            }
        }

        return events
    })

    watch(isTop, (val) => {
        if (val && (
            (props.openOnHover && !isHovered && (!openOnFocus.value || !isFocused)) ||
            (openOnFocus.value && !isFocused && (!props.openOnHover || !isHovered))
        )) {
            isActive.value = false
        }
    })
    /*********************************************************
     * Timer borne a la duree de vie du scope (#753 — hors releve)
     *
     * @description
     * Absent de la liste du ticket, trouve par mon propre balayage. Le
     * `watch` s'arrete bien au dispose, mais un timer arme au DERNIER
     * tick avant le demontage, lui, survivait et ecrivait ensuite
     * `cursorTarget.value` sur un scope detruit. Le corps ne dereference
     * aucun global, donc ce n'est pas le profil #706 — c'est une
     * ecriture reactive post-mortem, le meme choix que #719 a fait pour
     * `useSsrBoot` : annuler coute une ligne et supprime la fenetre,
     * plutot que de debattre de son innocuite.
     ********************************************************/
    let cursorResetTimer: ReturnType<typeof setTimeout> | undefined

    watch(isActive, (val) => {
        if (!val) {
            clearTimeout(cursorResetTimer)
            cursorResetTimer = setTimeout(() => {
                cursorResetTimer = undefined
                cursorTarget.value = undefined
            })
        }
    }, {flush: 'post'})

    tryOnScopeDispose(() => {
        if (cursorResetTimer !== undefined) {
            clearTimeout(cursorResetTimer)
            cursorResetTimer = undefined
        }
    })

    /*********************************************************
     * Activator target
     *
     * @description
     * The element the overlay is anchored to.
     ********************************************************/

    const activatorRef = ref<HTMLElement>()

    watchEffect(() => {
        if (!activatorRef.value) return

        nextTick(() => {
            activatorEl.value = refElement(activatorRef.value)
        })
    })

    const targetRef = ref<HTMLElement>()
    const target = computed(() => {
        if (props.target === 'cursor' && cursorTarget.value) return cursorTarget.value
        if (targetRef.value) return refElement(targetRef.value)
        return getTargetActivator(props.target, vm) || activatorEl.value
    })
    const targetEl = computed(() => {
        return Array.isArray(target.value)
            ? undefined
            : target.value
    })

    /*********************************************************
     * Scope
     *
     * @description
     * Listeners set on an external activator live in their own effect scope,
     * so they can be stopped when that activator changes.
     ********************************************************/

    let scope: EffectScope

    watch(() => !!props.activator, val => {
        if (val && IN_BROWSER) {
            scope = effectScope()
            scope.run(() => {
                activator(props, vm, {activatorEl, activatorEvents})
            })
        } else if (scope) {
            scope.stop()
        }
    }, {flush: 'post', immediate: true})

    onScopeDispose(() => {
        scope?.stop()
    })

    return {activatorEl, activatorRef, target, targetEl, targetRef, activatorEvents, contentEvents, scrimEvents}
}
