import { usePassedProps } from './passedProps.composable'
import { toDeclarations } from './style.composable'

import { PRESET_DECLARATION_PROPS } from '../../consts/Commons/preset-declaration.const'

import { getCurrentInstanceName } from '../../utils/Commons/getCurrentInstance.util'

/*********************************************************
 * useVariantPreset
 *
 * @description
 * Paints a variant preset at the weight of a stylesheet rule, so that consumer CSS can still override
 * it. Values coming from a prop, a theme or a state stay inline.
 *
 * @remarks
 * Lets a component paint a variant preset at the weight of a stylesheet rule
 * (#1027). `useStyle` writes a `#id` rule, which outranks every class: a
 * preset sent there would beat the CSS a wrapper or an application puts on
 * the button, which the variant's own rule never did.
 *
 * `toPresetStyles` renames each declaration that carries a preset value to
 * `--{name}---preset-{property}`, which the component's base rule reads. A
 * declaration that comes from an explicit prop, a theme or a state override
 * is left alone and stays inline.
 *
 * `isPreset(key)`: nobody passed that prop, so its value is the preset's.
 *
 * A preset `tonal` paints a fill and a text derived from an intent, which no
 * prop value holds: both follow the preset unless their prop was passed.
 *
 * @param props Component props.
 * @param name Class prefix; defaults to the current component name.
 ********************************************************/
export function useVariantPreset (props: object, name = getCurrentInstanceName()) {
    const wasPropPassed = usePassedProps(props)
    const values = props as Record<string, unknown>

    const isPreset = (key: string): boolean => !!values[key] && !wasPropPassed(key)

    const toPresetStyles = (styles: unknown): Array<string> => toDeclarations(styles).map((declaration) => {
        const separator = declaration.indexOf(': ')
        const property = declaration.slice(0, separator).replace(`--${name}---`, '')
        const value = declaration.slice(separator + 2)
        const key = PRESET_DECLARATION_PROPS[property]

        const isTonalPaint = (key === 'bgColor' || key === 'color') && isPreset('tonal') && !wasPropPassed(key)

        return key && (isTonalPaint || (isPreset(key) && String(values[key]).includes(value)))
            ? `--${name}---preset-${property}: ${value}`
            : declaration
    })

    return {isPreset, toPresetStyles, wasPropPassed}
}
