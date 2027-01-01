import type { TStateName } from '../../types/Commons/state-flag.type'

/*********************************************************
 * STATE_FLAG_CLASS_SUFFIX
 *
 * @description
 * Class suffix added for each active state; focus adds `--focused`.
 ********************************************************/
export const STATE_FLAG_CLASS_SUFFIX: Record<TStateName, string> = {
    hover: 'hover',
    active: 'active',
    focus: 'focused'
}
