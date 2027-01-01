const CSS_STRING_REGEX = /"(?:[^"\\\n\r\f]|\\.)*"|'(?:[^'\\\n\r\f]|\\.)*'/
const CSS_URL_REGEX = /url\(\s*[^\s"'()\\]*\s*\)/

/*********************************************************
 * CSS_LITERAL_REGEX
 *
 * @description
 * Matches quoted strings and unquoted `url(...)` bodies, where `;`
 * and braces are ordinary characters.
 *
 * @remarks
 * `useStyle()` writes values into the text of a stylesheet, so a
 * value is safe only if it cannot leave its declaration. These
 * matches are masked before the unsafe test, so `font-family: "A;B"`
 * or a data URL still passes.
 ********************************************************/
export const CSS_LITERAL_REGEX = new RegExp([CSS_STRING_REGEX.source, CSS_URL_REGEX.source].join('|'), 'gi')

/*********************************************************
 * CSS_UNSAFE_VALUE_REGEX
 *
 * @description
 * Matches characters that would let a style value break out of its
 * declaration.
 *
 * @remarks
 * Run on the masked value. It rejects `;` `{` `}`, `<` `>`, `@`,
 * backslash escapes (`\7d` spells `}`), line breaks, comments, a
 * quote left unbalanced by the mask and `expression(`.
 ********************************************************/
export const CSS_UNSAFE_VALUE_REGEX = /[;{}<>@\\\n\r\f"']|\/\*|\*\/|expression\s*\(/i

/*********************************************************
 * CSS_PROPERTY_NAME_REGEX
 *
 * @description
 * Matches a valid CSS property or custom property name.
 ********************************************************/
export const CSS_PROPERTY_NAME_REGEX = /^(?:--[\w-]+|-?[a-z][a-z0-9-]*)$/i
