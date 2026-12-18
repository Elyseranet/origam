/*********************************************************
 * no-networkidle — détecteur (#1491)
 *
 * @description
 * Trouve les usages EXECUTABLES de `networkidle` (`waitForLoadState('networkidle')`,
 * `waitUntil: 'networkidle'`) en ignorant commentaires `//` et `/* *\/`.
 * Les chaînes ne sont pas masquées : seule la forme d'appel/d'option est détectée,
 * ce qui suffit à ne pas flagger la prose.
 * shortcut: un commentaire ouvert dans une chaîne ou une regex peut masquer du code, à durcir si ça arrive.
 ********************************************************/

const CALL = /(waitForLoadState\s*\(\s*|waitUntil\s*:\s*)(['"`])networkidle\2/

export function stripComments (source) {
    let out = ''
    let i = 0
    while (i < source.length) {
        const two = source.slice(i, i + 2)
        if (two === '//') {
            while (i < source.length && source[i] !== '\n') i++
        } else if (two === '/*') {
            const end = source.indexOf('*/', i + 2)
            const stop = end === -1 ? source.length : end + 2
            out += source.slice(i, stop).replace(/[^\n]/g, ' ')
            i = stop
        } else {
            out += source[i++]
        }
    }
    return out
}

export function findNetworkidle (source) {
    return stripComments(source).split('\n')
        .map((text, idx) => ({ line: idx + 1, text: text.trim() }))
        .filter((l) => CALL.test(l.text))
}
