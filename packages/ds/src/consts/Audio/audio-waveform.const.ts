/*********************************************************
 * WAVEFORM_VIEW_BOX
 *
 * @description
 * SVG view box of the waveform: bar positions are computed as
 * percentages of it, then stretched to the rendered size.
 *
 * @remarks
 * The SVG uses `preserveAspectRatio="none"`, so the value has no
 * effect on the rendering: it only sets the scale of the
 * computations.
 ********************************************************/
export const WAVEFORM_VIEW_BOX = '0 0 100 100'
