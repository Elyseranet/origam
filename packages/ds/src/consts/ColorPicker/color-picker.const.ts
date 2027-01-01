import type { IColorPickerMode } from '../../interfaces/ColorPicker/color-picker.interface'

import type { THSLA, TRGBA } from '../../types/Commons/color.type'

// Deep import, NOT the `../../utils` barrel — deliberate.
//
// `utils/index.ts` re-exports with `export *`, and a dozen `utils/*` modules
// import back from the `../../consts` barrel, so consts <-> utils is a cycle.
// Whether this file sees real functions or `undefined` then depends purely on
// which barrel the module graph entered first. Entering through `composables`
// (which every ColorPicker SFC does, before it imports `consts`) starts
// `utils/index.ts` first; by the time this file runs, that barrel is still
// mid-execution and its namespace has no `HSVtoRGB` yet — so `to` / `from`
// below were captured as `undefined`, permanently, for all six modes.
//
// Deep-importing the defining module sidesteps the barrel: the exports of
// `color.util` are hoisted function declarations, available even mid-cycle.
import { HexToHSV, HSLtoHSV, HSVtoHex, HSVtoHSL, HSVtoRGB, RGBtoHSV } from "../../utils/Commons/color.util"

export const COLOR_NULL = {h: 0, s: 0, v: 0, a: 1}

const COLOR_PICKER_MODE_RGBA: IColorPickerMode = {
    inputProps: {
        type: 'number',
        min: 0
    },
    inputs: [
        {
            label: 'R',
            max: 255,
            step: 1,
            getValue: (c: TRGBA) => Math.round(c.r),
            getColor: (c: TRGBA, v: string): TRGBA => ({...c, r: Number(v)})
        },
        {
            label: 'G',
            max: 255,
            step: 1,
            getValue: (c: TRGBA) => Math.round(c.g),
            getColor: (c: TRGBA, v: string): TRGBA => ({...c, g: Number(v)})
        },
        {
            label: 'B',
            max: 255,
            step: 1,
            getValue: (c: TRGBA) => Math.round(c.b),
            getColor: (c: TRGBA, v: string): TRGBA => ({...c, b: Number(v)})
        },
        {
            label: 'A',
            max: 1,
            step: 0.01,
            getValue: ({a}: TRGBA) => a != null ? Math.round(a * 100) / 100 : 1,
            getColor: (c: TRGBA, v: string): TRGBA => ({...c, a: Number(v)})
        }
    ],
    to: HSVtoRGB,
    from: RGBtoHSV
}

const COLOR_PICKER_MODE_RGB: IColorPickerMode = {
    ...COLOR_PICKER_MODE_RGBA,
    inputs: COLOR_PICKER_MODE_RGBA.inputs?.slice(0, 3)
}

const COLOR_PICKER_MODE_HSLA: IColorPickerMode = {
    inputProps: {
        type: 'number',
        min: 0
    },
    inputs: [
        {
            label: 'H',
            max: 360,
            step: 1,
            getValue: (c: THSLA) => Math.round(c.h),
            getColor: (c: THSLA, v: string): THSLA => ({...c, h: Number(v)})
        },
        {
            label: 'S',
            max: 1,
            step: 0.01,
            getValue: (c: THSLA) => Math.round(c.s * 100) / 100,
            getColor: (c: THSLA, v: string): THSLA => ({...c, s: Number(v)})
        },
        {
            label: 'L',
            max: 1,
            step: 0.01,
            getValue: (c: THSLA) => Math.round(c.l * 100) / 100,
            getColor: (c: THSLA, v: string): THSLA => ({...c, l: Number(v)})
        },
        {
            label: 'A',
            max: 1,
            step: 0.01,
            getValue: ({a}: THSLA) => a != null ? Math.round(a * 100) / 100 : 1,
            getColor: (c: THSLA, v: string): THSLA => ({...c, a: Number(v)})
        }
    ],
    to: HSVtoHSL,
    from: HSLtoHSV
}

const COLOR_PICKER_MODE_HSL: IColorPickerMode = {
    ...COLOR_PICKER_MODE_HSLA,
    inputs: COLOR_PICKER_MODE_HSLA.inputs.slice(0, 3)
}

const COLOR_PICKER_MODE_HEXA: IColorPickerMode = {
    inputProps: {
        type: 'text'
    },
    inputs: [
        {
            label: 'HEXA',
            getValue: (c: string) => c,
            getColor: (_c: string, v: string) => v
        }
    ],
    to: HSVtoHex,
    from: HexToHSV
}

const COLOR_PICKER_MODE_HEX = {
    ...COLOR_PICKER_MODE_HEXA,
    inputs: [
        {
            label: 'HEX',
            getValue: (c: string) => c.slice(0, 7),
            getColor: (_c: string, v: string) => v
        }
    ]
}

export const COLOR_PICKER_MODES = {
    rgb: COLOR_PICKER_MODE_RGB,
    rgba: COLOR_PICKER_MODE_RGBA,
    hsl: COLOR_PICKER_MODE_HSL,
    hsla: COLOR_PICKER_MODE_HSLA,
    hex: COLOR_PICKER_MODE_HEX,
    hexa: COLOR_PICKER_MODE_HEXA
} satisfies Record<string, IColorPickerMode>

/*********************************************************
 * Default color picker icons
 *
 * @description
 * SVG paths from @mdi/js 7.4.47 (Apache-2.0), see ATTRIBUTION.md. Embedded so the
 * icons show without the MDI font (#2098).
 ********************************************************/
export const COLOR_PICKER_CHECK_CIRCLE_OUTLINE_ICON = 'M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M12 20C7.59 20 4 16.41 4 12S7.59 4 12 4 20 7.59 20 12 16.41 20 12 20M16.59 7.58L10 14.17L7.41 11.59L6 13L10 17L18 9L16.59 7.58Z'
export const COLOR_PICKER_EYEDROPPER_ICON = 'M19.35,11.72L17.22,13.85L15.81,12.43L8.1,20.14L3.5,22L2,20.5L3.86,15.9L11.57,8.19L10.15,6.78L12.28,4.65L19.35,11.72M16.76,3C17.93,1.83 19.83,1.83 21,3C22.17,4.17 22.17,6.07 21,7.24L19.08,9.16L14.84,4.92L16.76,3M5.56,17.03L4.5,19.5L6.97,18.44L14.4,11L13,9.6L5.56,17.03Z'
export const COLOR_PICKER_UNFOLD_LESS_HORIZONTAL_ICON = 'M16.59,5.41L15.17,4L12,7.17L8.83,4L7.41,5.41L12,10M7.41,18.59L8.83,20L12,16.83L15.17,20L16.58,18.59L12,14L7.41,18.59Z'
