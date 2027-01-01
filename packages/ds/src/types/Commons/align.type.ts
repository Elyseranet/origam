import { ALIGN, TEXT_ALIGN } from '../../enums/Commons/align.enum'

/*********************************************************
 * TAlign
 *
 * @description
 * Logical box alignment: start, end, center, baseline or stretch.
 ********************************************************/
export type TAlign = `${ALIGN}`

/*********************************************************
 * TTextAlign
 *
 * @description
 * Physical text alignment: left, center or right. See `TAlign` for box
 * alignment.
 ********************************************************/
export type TTextAlign = `${TEXT_ALIGN}`
