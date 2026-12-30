import { SITE_TEXT_MAX_LENGTH, SITE_TEXT_PAGES } from '../consts/site-text.const'
import type { ISiteTextItem } from '../interfaces/site-text.interface'
import type { TSiteTextError } from '../types/site-text.type'

export function flattenMessages (messages: object, prefix = ''): Record<string, string> {
    return Object.entries(messages).reduce<Record<string, string>>((out, [key, value]) => Object.assign(out, typeof value === 'object' && value
        ? flattenMessages(value, `${ prefix }${ key }.`)
        : { [prefix + key]: String(value) }), {})
}

export function siteTextKeys (page: string, messages: Record<string, string>): string[] {
    const prefixes = Object.hasOwn(SITE_TEXT_PAGES, page) ? SITE_TEXT_PAGES[page]!.prefixes : []

    return Object.keys(messages).filter(key => prefixes.some(prefix => key.startsWith(prefix)))
}

/** Remplace les `{nom}` connus ; tout le reste (`@`, `|`, `{`) reste tel quel. */
export function interpolateSiteText (text: string, named: Record<string, unknown> = {}): string {
    return Object.entries(named).reduce((out, [name, value]) => out.replaceAll(`{${ name }}`, () => String(value)), text)
}

export function checkSiteTextValue (value: string, original: string): TSiteTextError | null {
    if (!value.trim()) return 'empty'
    if (value.length > SITE_TEXT_MAX_LENGTH) return 'too_long'
    if ((original.match(/\{\w+\}/g) ?? []).some(placeholder => !value.includes(placeholder))) return 'placeholder_missing'

    return null
}

/** Filtre de l'écran d'édition : la clé, un texte d'origine ou un texte saisi contient la recherche. */
export function siteTextMatches (item: ISiteTextItem, query: string): boolean {
    const needle = query.trim().toLowerCase()

    return !needle || [item.key, ...Object.values(item.locales).flatMap(text => [text.original, text.value ?? ''])]
        .some(text => text.toLowerCase().includes(needle))
}
