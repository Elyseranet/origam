import type { IDateAdapter } from '../../interfaces/Commons/date.interface'

/*********************************************************
 * TCustomDateFormat
 *
 * @description
 * Custom date format: `Intl.DateTimeFormat` options or your own formatting
 * function.
 * @value (date: Date, formatString: string, locale: string) => string :: Function that formats the date itself.
 ********************************************************/
export type TCustomDateFormat =
    /*********************************************************
     * Intl.DateTimeFormatOptions
     *
     * @description
     * Options of Intl.DateTimeFormat.
     ********************************************************/
    Intl.DateTimeFormatOptions
    | ((date: Date, formatString: string, locale: string) => string)

/*********************************************************
 * TAdapter
 *
 * @description
 * Custom date adapter type. As `object`, the DS uses `IDateAdapter`.
 ********************************************************/
export type TAdapter = object

/*********************************************************
 * TInternalAdapter
 *
 * @description
 * Date adapter type used internally: `IDateAdapter`, unless `TAdapter` names
 * another one.
 ********************************************************/
export type TInternalAdapter = object extends TAdapter ? IDateAdapter : TAdapter
