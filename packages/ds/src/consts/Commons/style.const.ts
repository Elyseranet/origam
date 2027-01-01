const CSS_STRING_REGEX = /"(?:[^"\\\n\r\f]|\\.)*"|'(?:[^'\\\n\r\f]|\\.)*'/
const CSS_URL_REGEX = /url\(\s*[^\s"'()\\]*\s*\)/

/*********************************************************
 * CSS_LITERAL_REGEX
 *
 * @description
 * Matches quoted strings and unquoted `url(...)` bodies, where `;`
 * and braces are ordinary characters.
 ********************************************************/
export const CSS_LITERAL_REGEX = new RegExp([CSS_STRING_REGEX.source, CSS_URL_REGEX.source].join('|'), 'gi')

/*********************************************************
 * CSS_UNSAFE_VALUE_REGEX
 *
 * @description
 * Matches characters that would let a style value break out of its
 * declaration.
 ********************************************************/
export const CSS_UNSAFE_VALUE_REGEX = /[;{}<>@\\\n\r\f"']|\/\*|\*\/|expression\s*\(/i

/*********************************************************
 * CSS_PROPERTY_NAME_REGEX
 *
 * @description
 * Matches a valid CSS property or custom property name.
 ********************************************************/
export const CSS_PROPERTY_NAME_REGEX = /^(?:--[\w-]+|-?[a-z][a-z0-9-]*)$/i
