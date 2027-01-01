import { EMPTY_STATE_PRESET } from '../../enums/EmptyState/empty-state.enum'
import type { IEmptyStatePresetConfig } from '../../interfaces/EmptyState/empty-state.interface'
import type { TEmptyStateAlign, TEmptyStatePreset, TEmptyStateSize } from '../../types/EmptyState/empty-state.type'

/**
 * Closed list of valid `preset` values for `<OrigamEmptyState>`.
 * Exposed so stories / consumers can iterate the matrix without
 * re-typing the literals.
 */
export const EMPTY_STATE_PRESETS: ReadonlyArray<TEmptyStatePreset> = Object.values(EMPTY_STATE_PRESET)

/**
 * Closed list of valid `size` values.
 */
export const EMPTY_STATE_SIZES: ReadonlyArray<TEmptyStateSize> = [
    'sm',
    'md',
    'lg'
]

/**
 * Closed list of valid `align` values.
 */
export const EMPTY_STATE_ALIGNS: ReadonlyArray<TEmptyStateAlign> = [
    'center',
    'left'
]

export const EMPTY_STATE_PRESET_CONFIG: Record<TEmptyStatePreset, IEmptyStatePresetConfig> = {
    /*********************************************************
     * [EMPTY_STATE_PRESET.NO_DATA]
     *
     * @description
     * Default icon and intent of the no data empty state: neutral.
     ********************************************************/
    [EMPTY_STATE_PRESET.NO_DATA]: {
        icon: 'M2.39 1.73L1.11 3L4.21 6.1C4.08 6.39 4 6.69 4 7V17C4 19.21 7.59 21 12 21C14.3 21 16.38 20.5 17.84 19.73L20.84 22.73L22.11 21.46L2.39 1.73M6 9.64C6.76 10.07 7.7 10.42 8.76 10.65L12.11 14C12.07 14 12.04 14 12 14C9.58 14 7.3 13.4 6 12.45V9.64M12 19C8.13 19 6 17.5 6 17V14.77C7.61 15.55 9.72 16 12 16C12.68 16 13.34 15.95 14 15.87L16.34 18.23C15.33 18.65 13.87 19 12 19M8.64 5.44L7.06 3.86C8.42 3.33 10.13 3 12 3C16.42 3 20 4.79 20 7V16.8L18 14.8V14.77L18 14.78L16.45 13.25C17.05 13.03 17.58 12.76 18 12.45V9.64C16.97 10.22 15.61 10.65 14.06 10.86L12.19 9C15.94 8.94 18 7.5 18 7C18 6.5 15.87 5 12 5C10.66 5 9.54 5.18 8.64 5.44Z',
        intent: 'neutral'
    },
    /*********************************************************
     * [EMPTY_STATE_PRESET.NO_RESULTS]
     *
     * @description
     * Default icon and intent of the no results empty state: neutral.
     ********************************************************/
    [EMPTY_STATE_PRESET.NO_RESULTS]: {
        icon: 'M9,2A7,7 0 0,1 16,9C16,10.5 15.5,12 14.61,13.19L15.41,14H16L22,20L20,22L14,16V15.41L13.19,14.61C12,15.5 10.5,16 9,16A7,7 0 0,1 2,9A7,7 0 0,1 9,2M11.12,5.46L9,7.59L6.88,5.46L5.46,6.88L7.59,9L5.46,11.12L6.88,12.54L9,10.41L11.12,12.54L12.54,11.12L10.41,9L12.54,6.88L11.12,5.46Z',
        intent: 'neutral'
    },
    /*********************************************************
     * [EMPTY_STATE_PRESET.ERROR]
     *
     * @description
     * Default icon and intent of the error empty state: danger.
     ********************************************************/
    [EMPTY_STATE_PRESET.ERROR]: {
        icon: 'M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z',
        intent: 'danger'
    },
    /*********************************************************
     * [EMPTY_STATE_PRESET.OFFLINE]
     *
     * @description
     * Default icon and intent of the offline empty state: warning.
     ********************************************************/
    [EMPTY_STATE_PRESET.OFFLINE]: {
        icon: 'M2.28,3L1,4.27L2.47,5.74C2.04,6 1.61,6.29 1.2,6.6L3,9C3.53,8.6 4.08,8.25 4.66,7.93L6.89,10.16C6.15,10.5 5.44,10.91 4.8,11.4L6.6,13.8C7.38,13.22 8.26,12.77 9.2,12.47L11.75,15C10.5,15.07 9.34,15.5 8.4,16.2L12,21L14.46,17.73L17.74,21L19,19.72M12,3C9.85,3 7.8,3.38 5.9,4.07L8.29,6.47C9.5,6.16 10.72,6 12,6C15.38,6 18.5,7.11 21,9L22.8,6.6C19.79,4.34 16.06,3 12,3M12,9C11.62,9 11.25,9 10.88,9.05L14.07,12.25C15.29,12.53 16.43,13.07 17.4,13.8L19.2,11.4C17.2,9.89 14.7,9 12,9Z',
        intent: 'warning'
    },
    /*********************************************************
     * [EMPTY_STATE_PRESET.LOCKED]
     *
     * @description
     * Default icon and intent of the locked empty state: secondary.
     ********************************************************/
    [EMPTY_STATE_PRESET.LOCKED]: {
        icon: 'M12,17C10.89,17 10,16.1 10,15C10,13.89 10.89,13 12,13A2,2 0 0,1 14,15A2,2 0 0,1 12,17M18,20V10H6V20H18M18,8A2,2 0 0,1 20,10V20A2,2 0 0,1 18,22H6C4.89,22 4,21.1 4,20V10C4,8.89 4.89,8 6,8H7V6A5,5 0 0,1 12,1A5,5 0 0,1 17,6V8H18M12,3A3,3 0 0,0 9,6V8H15V6A3,3 0 0,0 12,3Z',
        intent: 'secondary'
    }
}
