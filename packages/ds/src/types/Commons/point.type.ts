declare class As<T extends string> {
    private readonly as: T
}

/*********************************************************
 * TPoint
 *
 * @description
 * Point with `x` and `y` coordinates.
 ********************************************************/
export type TPoint = { x: number, y: number }

/*********************************************************
 * TElementPoint
 *
 * @description
 * Point relative to an element.
 ********************************************************/
export type TElementPoint = TPoint & As<'element'>
/*********************************************************
 * TViewportPoint
 *
 * @description
 * Point relative to the viewport.
 ********************************************************/
export type TViewportPoint = TPoint & As<'viewport'>
/*********************************************************
 * TOffset
 *
 * @description
 * Point used as an offset.
 ********************************************************/
export type TOffset = TPoint & As<'offset'>
