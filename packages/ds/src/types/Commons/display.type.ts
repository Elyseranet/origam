import { BREAKPOINTS } from '../../enums/Commons/display.enum'

/*********************************************************
 * TBreakpoint
 *
 * @description
 * Display breakpoint, from `xs` to `xxl`.
 ********************************************************/
export type TBreakpoint = `${BREAKPOINTS}`

/*********************************************************
 * TDisplayThresholds
 *
 * @description
 * Minimum width in pixels of each breakpoint.
 ********************************************************/
export type TDisplayThresholds = {
    [key in TBreakpoint]: number
}

/*********************************************************
 * TSSROptions
 *
 * @description
 * Server-side rendering option: `true`, or the client width and height to
 * assume on the server.
 ********************************************************/
export type TSSROptions = boolean | {
    clientWidth: number
    clientHeight?: number
}
