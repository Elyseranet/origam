import OrigamToolbar from '../../components/Toolbar/OrigamToolbar.vue'
import { SCROLL_BEHAVIOR } from '../../enums/Toolbar/toolbar.enum'

/*********************************************************
 * TScrollBehavior
 *
 * @description
 * Reaction of a toolbar to page scroll: hide, inverted, collapse, elevate or
 * active.
 ********************************************************/
export type TScrollBehavior = `${SCROLL_BEHAVIOR}`

/*********************************************************
 * TOrigamToolbar
 *
 * @description
 * Instance type of `<OrigamToolbar>`, for typing a template ref.
 ********************************************************/
export type TOrigamToolbar = InstanceType<typeof OrigamToolbar>
