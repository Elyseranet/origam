/*********************************************************
 * TUnionToIntersection
 *
 * @description
 * Turns a union type into the intersection of its members.
 ********************************************************/
export type TUnionToIntersection<U> =
    (U extends any ? (k: U) => void : never) extends ((k: infer I) => void) ? I : never

/*********************************************************
 * TOmitPrefix
 *
 * @description
 * `T` without the keys that start with the prefix `P`.
 ********************************************************/
export type TOmitPrefix<T, P extends string> = [Extract<keyof T, `${P}${any}`>] extends [never] ? T : Omit<T, `${P}${any}`>

/*********************************************************
 * TOmitProps
 *
 * @description
 * Component instance type without the keys of its props.
 ********************************************************/
export type TOmitProps<T> = T extends { $props: any } ? Omit<T, keyof T['$props']> : T