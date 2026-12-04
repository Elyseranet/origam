/*********************************************************
 * TPlaygroundLocale
 *
 * @description
 * The locales the playground ships a dictionary for. A host may hand any
 * BCP 47 string (`fr-FR`); `resolvePlaygroundLocale` narrows it to one of
 * these, falling back to the default.
 ********************************************************/
export type TPlaygroundLocale = 'en' | 'fr'
