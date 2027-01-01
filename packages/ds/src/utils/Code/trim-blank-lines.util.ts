/*********************************************************
 * trimBlankLines
 *
 * @description
 * Drops the leading and trailing line breaks of a code block given
 * in a slot.
 *
 * @param text Code text.
 * @returns The text without leading and trailing line breaks.
 ********************************************************/
export function trimBlankLines (text: string): string {
    let start = 0
    let end = text.length
    while (start < end && text[start] === '\n') start++
    while (end > start && text[end - 1] === '\n') end--

    return text.slice(start, end)
}
