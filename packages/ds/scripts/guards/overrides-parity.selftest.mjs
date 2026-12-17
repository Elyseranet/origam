/*********************************************************
 * Self-test de `overrides-parity.mjs`.
 *
 * Run: node packages/ds/scripts/guards/overrides-parity.selftest.mjs
 ********************************************************/

import assert from 'node:assert/strict'

import { checkParity } from './overrides-parity.mjs'

const nested = { 'typeorm-naming-strategies': { typeorm: '^1' }, unbuild: { typescript: '$typescript' } }
const ok = () => ({
    pnpm: { overrides: { vue: '3.5.45', 'vite@7': '^7.3.7', 'vite@8': '^8.3.7', '@nuxt/devtools': '^3.4.4' } },
    overrides: { vue: '3.5.45', 'vite@8': '^8.3.7', '@nuxt/devtools': '^3.4.4', ...nested },
    resolutions: { vue: '3.5.45', '@nuxt/devtools': '^3.4.4' }
})

assert.deepEqual(checkParity(ok()), [], 'positif : miroirs conformes, cle a plage exclue de resolutions')

const missingNpm = ok(); delete missingNpm.overrides.vue
assert.match(checkParity(missingNpm).join('\n'), /overrides: cle manquante vue/)

const drift = ok(); drift.resolutions['@nuxt/devtools'] = '^3.0.0'
assert.match(checkParity(drift).join('\n'), /resolutions: @nuxt\/devtools/)

const extra = ok(); extra.resolutions['vite@8'] = '^8.3.7'
assert.match(checkParity(extra).join('\n'), /resolutions: cle en trop vite@8/)

const npmHasException = ok(); npmHasException.overrides['vite@7'] = '^7.3.7'
assert.match(checkParity(npmHasException).join('\n'), /overrides: cle en trop vite@7/)

const noNested = ok(); delete noNested.overrides.unbuild
assert.match(checkParity(noNested).join('\n'), /imbriquee manquante unbuild/)

console.log('overrides-parity selftest: 6/6')
