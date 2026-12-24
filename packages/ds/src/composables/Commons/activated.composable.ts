import { onActivated, onDeactivated, shallowRef } from 'vue'

/*********************************************************
 * useActivated
 *
 * @description
 * False while a `<KeepAlive>` ancestor keeps the component deactivated: a layer
 * in that state must release its scroll lock, listeners and stack entry.
 ********************************************************/
export function useActivated () {
    const isActivated = shallowRef(true)

    onActivated(() => {
        isActivated.value = true
    })
    onDeactivated(() => {
        isActivated.value = false
    })

    return isActivated
}
