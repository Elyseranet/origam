import { getUid } from '../../utils/Commons/getCurrentInstance.util'

import { computed } from 'vue'

import type { Ref } from 'vue'

/*********************************************************
 * usePopupDialogAria
 *
 * @description
 * ARIA wiring for a combobox field whose menu is a `dialog` (calendar, color picker) rather
 * than a list of menu items: the menu gets `id`, `role="dialog"` and `aria-label`, and the
 * combobox points at it with `aria-controls`.
 *
 * ARIA d'un champ combobox dont le menu est un `dialog` (calendrier,
 * color picker), pas une liste de `menuitem` : le menu recoit `id` +
 * `role="dialog"` + `aria-label` (`menuAriaProps`), le combobox pointe
 * dessus par `aria-controls` (`comboboxAriaAttrs`). #1382 / #1458
 *
 * @param name Component name, used to build the menu id.
 * @param label Getter of the dialog's accessible label.
 * @param expanded Whether the menu is open.
 ********************************************************/
export function usePopupDialogAria (name: string, label: () => string | undefined, expanded: Ref<boolean>) {
    const menuId = `${name}-menu-${getUid()}`

    const comboboxAriaAttrs = computed(() => ({
        role: 'combobox',
        'aria-haspopup': 'dialog',
        'aria-controls': menuId,
        'aria-expanded': expanded.value ? 'true' : 'false'
    }))

    const menuAriaProps = computed(() => ({
        id: menuId,
        role: 'dialog',
        'aria-label': label()
    }))

    return { comboboxAriaAttrs, menuAriaProps }
}
