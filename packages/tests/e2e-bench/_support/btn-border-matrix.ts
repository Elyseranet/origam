import { btn, wrapper } from './btn-scenes'

/** Variant « Prop — border (VRT matrix) » de la story OrigamBtn. */
export const BORDER_MATRIX = wrapper('btn-border-matrix', 'display: flex; gap: 12px; flex-wrap: wrap; align-items: center;', [
    btn({ text: 'Unset', 'data-cy': 'btn-border-unset' }, { id: 'unset' }),
    btn({ border: 'none', text: 'None', 'data-cy': 'btn-border-none' }, { id: 'none' }),
    btn({ border: true, text: 'Bool', 'data-cy': 'btn-border-bool' }, { id: 'bool' }),
    btn({ border: 'thin', text: 'Thin', 'data-cy': 'btn-border-thin' }, { id: 'thin' }),
    btn({ border: 'thick', text: 'Thick', 'data-cy': 'btn-border-thick' }, { id: 'thick' }),
    btn({ border: 'top', text: 'Top', 'data-cy': 'btn-border-top' }, { id: 'top' }),
    btn({ border: 'bottom', text: 'Bottom', 'data-cy': 'btn-border-bottom' }, { id: 'bottom' }),
    btn({ border: 4, text: 'Four', 'data-cy': 'btn-border-four' }, { id: 'four' }),
    btn({ border: '2px dashed', text: 'String', 'data-cy': 'btn-border-string' }, { id: 'string' })
])
