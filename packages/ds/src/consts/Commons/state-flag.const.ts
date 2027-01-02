import type { TStateName } from '../../types/Commons/state-flag.type'

/*********************************************************
 * STATE_FLAG_CLASS_SUFFIX
 *
 * @description
 * Class suffix added for each active state; focus adds `--focused`.
 ********************************************************/
export const STATE_FLAG_CLASS_SUFFIX: Record<TStateName, string> = {
    /*********************************************************
     * hover
     *
     * @description
     * Class suffix of the hover state.
     ********************************************************/
    hover: 'hover',
    /*********************************************************
     * active
     *
     * @description
     * Class suffix of the active state.
     ********************************************************/
    active: 'active',
    /*********************************************************
     * focus
     *
     * @description
     * Class suffix of the focus state: focused.
     ********************************************************/
    focus: 'focused'
}
