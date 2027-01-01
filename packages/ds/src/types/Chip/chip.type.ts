import type { CHIP_VARIANT } from '../../enums/Chip/chip.enum'
import OrigamChip from '../../components/Chip/OrigamChip.vue'

/*********************************************************
 * TOrigamChip
 *
 * @description
 * Instance type of `<OrigamChip>`, for typing a template ref.
 ********************************************************/
export type TOrigamChip = InstanceType<typeof OrigamChip>

/*********************************************************
 * TChipVariant
 *
 * @description
 * Value of the `variant` prop of `<OrigamChip>`.
 ********************************************************/
export type TChipVariant = `${CHIP_VARIANT}`
