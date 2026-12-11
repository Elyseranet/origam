/*********************************************************
 * Self-test de la detection de « spread de props » (#1024)
 *
 * @description
 * `/\.\.\.\s*props\b/` matchait aussi `[...props.rules]` et `{ ...props.chipProps }`
 * (le `\b` tombe avant le point) : 12 composants dont TextField et Select
 * etaient exclus a tort comme « indecidables ». Seul le spread de l'objet
 * ENTIER est un wildcard ; le spread d'un membre est une lecture explicite.
 *
 * Run: node packages/ds/scripts/guards/lib/props-spread.selftest.mjs
 ********************************************************/
import { scanPropReads } from '../../audit-unconsumed-props.mjs'

const MUST_BE_WILDCARD = [
	'const a = { ...props, x: 1 }',
	'const a = [...props]',
	'const a = Object.keys(props)'
]
const MUST_NOT_BE_WILDCARD = [
	'const a = [...props.rules]',
	'const a = { ...props.chipProps, x: 1 }',
	'const a = { ...props?.active, enabled: true }',
	'const a = [...props["rules"]]'
]

let failures = 0
for (const s of MUST_BE_WILDCARD) {
	if (!scanPropReads(s).wildcard) { failures++; console.log(`✗ doit etre wildcard : ${ s }`) }
}
for (const s of MUST_NOT_BE_WILDCARD) {
	if (scanPropReads(s).wildcard) { failures++; console.log(`✗ faux wildcard : ${ s }`) }
}
const total = MUST_BE_WILDCARD.length + MUST_NOT_BE_WILDCARD.length
if (failures) { console.log(`⛔ ${ failures }/${ total } fixture(s) en echec.`); process.exit(1) }
console.log(`✅ ${ total }/${ total } fixtures OK.`)
