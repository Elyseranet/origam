import type { CHIP_VARIANT } from '../../enums/Chip/chip.enum'
import OrigamChip from '../../components/Chip/OrigamChip.vue'

export type TOrigamChip = InstanceType<typeof OrigamChip>

export type TChipVariant = `${CHIP_VARIANT}`
