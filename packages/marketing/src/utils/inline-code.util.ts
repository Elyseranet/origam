/** Passage entre accents graves d'un texte de la référence. */
const INLINE_CODE = /`([^`\n]+)`/

/** Morceaux du texte : les indices impairs sont du code. */
export const splitInlineCode = (text: string) => text.split(INLINE_CODE)

/** Le même texte sans ses accents graves, pour les balises `meta`. */
export const stripInlineCode = (text: string) => splitInlineCode(text).join('')
