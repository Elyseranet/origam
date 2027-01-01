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
 * MENU_ROW_ONLY_KEYS
 *
 * @description
 * Item keys that only apply to a menu row and are not passed to a
 * submenu.
 ********************************************************/
export const MENU_ROW_ONLY_KEYS = [
    /*********************************************************
     * 'active'
     *
     * @description
     * The active item key applies to the menu row only and is not passed to its submenu.
     ********************************************************/
    'active',
        /*********************************************************
         * 'activeClass'
         *
         * @description
         * The activeClass item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'activeClass',
        /*********************************************************
         * 'exact'
         *
         * @description
         * The exact item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'exact',
        /*********************************************************
         * 'hover'
         *
         * @description
         * The hover item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'hover',
        /*********************************************************
         * 'hoverClass'
         *
         * @description
         * The hoverClass item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'hoverClass',
        /*********************************************************
         * 'href'
         *
         * @description
         * The href item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'href',
        /*********************************************************
         * 'link'
         *
         * @description
         * The link item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'link',
        /*********************************************************
         * 'replace'
         *
         * @description
         * The replace item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'replace',
        /*********************************************************
         * 'subtitle'
         *
         * @description
         * The subtitle item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'subtitle',
        /*********************************************************
         * 'tag'
         *
         * @description
         * The tag item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'tag',
        /*********************************************************
         * 'to'
         *
         * @description
         * The to item key applies to the menu row only and is not passed to its submenu.
         ********************************************************/
        'to'
]

/*********************************************************
 * MENU_WRAPPER_ARIA_RESET
 *
 * @description
 * Removes the menu ARIA attributes from a wrapper element that is
 * not the menu activator.
 ********************************************************/
export const MENU_WRAPPER_ARIA_RESET = {
	/*********************************************************
	 * 'aria-haspopup'
	 *
	 * @description
	 * Removes aria-haspopup from a wrapper that is not the menu activator.
	 ********************************************************/
	'aria-haspopup': undefined,
	/*********************************************************
	 * 'aria-expanded'
	 *
	 * @description
	 * Removes aria-expanded from a wrapper that is not the menu activator.
	 ********************************************************/
	'aria-expanded': undefined,
	/*********************************************************
	 * 'aria-owns'
	 *
	 * @description
	 * Removes aria-owns from a wrapper that is not the menu activator.
	 ********************************************************/
	'aria-owns': undefined
} as const

/*********************************************************
 * Default menu icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const MENU_CHEVRON_RIGHT_ICON = 'M8.59,16.58L13.17,12L8.59,7.41L10,6L16,12L10,18L8.59,16.58Z'
