import OrigamKbd from '../../components/Kbd/OrigamKbd.vue'
import { KBD_VARIANT } from '../../enums/Kbd/kbd.enum'

export type TKbdVariant = `${KBD_VARIANT}`

/*********************************************************
 * TOrigamKbd
 *
 * @description
 * Instance type of `<OrigamKbd>`, for typing a template ref.
 ********************************************************/
export type TOrigamKbd = InstanceType<typeof OrigamKbd>
