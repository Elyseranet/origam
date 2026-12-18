import { STATUS_POSITION } from '../../enums/Commons/status.enum'
import type { IAdjacentProps } from '../../interfaces/Commons/adjacent.interface'
import type { IStatusProps } from '../../interfaces/Commons/status.interface'
import type { TColor } from '../../types/Commons/color.type'
import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'
import { computed } from 'vue'

// A `status` carries its own semantic surface colour. It maps to the
// matching feedback intent — `error` becomes the `danger` intent
// (TStatus uses `error`, TIntent uses `danger`); the others map 1:1.
const STATUS_TO_INTENT: Record<string, TColor> = {
    success: 'success',
    info: 'info',
    warning: 'warning',
    error: 'danger'
}

/*********************************************************
 * useStatus
 *
 * @description
 * Turns `props.status` (`success`, `info`, `warning`, `error`) into an icon, its position, a
 * `{name}--{status}` class and a forced color intent that `color` and `bgColor` cannot
 * override.
 *
 * Traduit `props.status` (`success|info|warning|error`) en icone
 * (`$success`, `$error`…), position (`prependIcon`/`appendIcon`/`icon`
 * selon `statusIconPosition`), classe `{name}--{status}` et intention de
 * couleur forcee (`statusIntent`, non surchargeable par `color`/`bgColor`
 * — `error` mappe sur l'intent `danger`, les autres 1:1).
 *
 * @description
 * Sans `statusIconPosition` explicite, la position par defaut est
 * PREPEND, pas "partout" : l'ancienne logique traitait `undefined` comme
 * "rendre a chaque emplacement", peignant l'icone en double (prepend ET
 * append) dans `OrigamAlert`. Une icone `prependIcon`/`appendIcon`/`icon`
 * deja fournie par le consommateur passe toujours avant l'icone de statut.
 ********************************************************/
export function useStatus (props: IStatusProps & IAdjacentProps, name = getCurrentInstanceName()) {
    const statusIcon = computed(() => {
        return `$${props.status}`
    })

    // Intent forced by `status`, overriding any `color` / `bgColor` the
    // consumer passed (status colours are NOT overridable — otherwise the
    // status would be pointless). Undefined when no status is set.
    const statusIntent = computed<TColor | undefined>(() => {
        return props.status ? (STATUS_TO_INTENT[props.status] ?? (props.status as TColor)) : undefined
    })

    // Default position when `statusIconPosition` is unset: PREPEND.
    // The previous logic treated `undefined` as "render at every slot",
    // so passing `status="info"` painted the icon at BOTH the prepend
    // AND the append — a visible duplicate inside `OrigamAlert`. Now
    // omitting the prop yields a single prepend icon, which is the
    // common-case Material/Bootstrap pattern; consumers can opt into
    // 'append' / 'both' / 'replace' explicitly.
    const effectivePosition = computed(() => {
        return props.statusIconPosition ?? `${STATUS_POSITION.PREPEND}`
    })

    const prependIcon = computed(() => {
        if (!props.status || ![`${STATUS_POSITION.PREPEND}`, `${STATUS_POSITION.BOTH}`].includes(effectivePosition.value) || props.prependIcon) return props.prependIcon

        return statusIcon.value
    })
    const appendIcon = computed(() => {
        if (!props.status || ![`${STATUS_POSITION.APPEND}`, `${STATUS_POSITION.BOTH}`].includes(effectivePosition.value) || props.appendIcon) return props.appendIcon

        return statusIcon.value
    })
    const icon = computed(() => {
        if (!props.status || !props.statusIconPosition || props.statusIconPosition !== 'replace' || props.icon) return props.icon

        return statusIcon.value
    })

    const statusClasses = computed(() => {
        const classes: Array<string> = []

        if (props.status) {
            classes.push(`${name}--${props.status}`)
        }

        return classes
    })

    return {icon, appendIcon, prependIcon, statusClasses, statusIntent}
}
