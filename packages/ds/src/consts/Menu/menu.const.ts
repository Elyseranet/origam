import type { InjectionKey } from 'vue'
import type { IMenuProvide } from '../../interfaces/Menu/menu.interface'

export const ORIGAM_MENU_KEY: InjectionKey<IMenuProvide> = Symbol.for('origam:menu')

/*********************************************************
 * Menu wrapper ARIA reset — #1247 / #1308
 *
 * @description
 * Neutralises OrigamMenu's default aria-haspopup/expanded/owns on a role-less
 * `activator="parent"` wrapper (`.origam-field`); `undefined` suppresses them.
 * The combobox ARIA lives on the field's <input>.
 ********************************************************/
/*********************************************************
 * Row-only item keys (#752)
 *
 * @description
 * An item may carry them for its row; a submenu declares none, so they would land on its DOM.
 ********************************************************/
export const MENU_ROW_ONLY_KEYS = [
    'active', 'activeClass', 'exact', 'hover', 'hoverClass', 'href', 'link', 'replace', 'subtitle', 'tag', 'to'
]

export const MENU_WRAPPER_ARIA_RESET = {
	'aria-haspopup': undefined,
	'aria-expanded': undefined,
	'aria-owns': undefined
} as const
