/**
 * catalog-import.util.spec.ts — ligne d'import des fiches (§5.1) et liste des
 * noms exportés par les barils (generate-catalog-exports.mjs), mesurée sur le
 * vrai packages/ds/src.
 */
import path from 'node:path'
import { describe, expect, it } from 'vitest'

import { measure } from '../../../marketing/scripts/generate-catalog-exports.mjs'
import { catalogExportName, catalogImportStatement } from '~/utils/catalog-import.util'

const exportsByKind = measure(path.resolve(__dirname, '../../../..')) as Record<string, string[]>

describe('catalogImportStatement', () => {
    it('sous-chemin canonique par catégorie', () => {
        expect(catalogImportStatement('component', 'Btn', ['OrigamBtn'])).toBe("import { OrigamBtn } from 'origam/components'")
        expect(catalogImportStatement('directive', 'v-click-outside', ['vClickOutside'])).toBe("import { vClickOutside } from 'origam/directives'")
        expect(catalogImportStatement('enum', 'ALIGN', ['ALIGN'])).toBe("import { ALIGN } from 'origam/enums'")
    })

    it('`import type` pour un type ou une interface', () => {
        expect(catalogImportStatement('type', 'TAlign', ['TAlign'])).toBe("import type { TAlign } from 'origam/types'")
        expect(catalogImportStatement('interface', 'IBtnProps', ['IBtnProps'])).toBe("import type { IBtnProps } from 'origam/interfaces'")
    })

    it('rien quand le baril n’exporte pas le symbole', () => {
        expect(catalogImportStatement('util', 'bracketDashArray', ['addDays'])).toBeNull()
    })

    it('nom du symbole exporté', () => {
        expect(catalogExportName('component', 'BtnGroup')).toBe('OrigamBtnGroup')
        expect(catalogExportName('directive', 'v-ripple')).toBe('vRipple')
    })
})

describe('generate-catalog-exports (barils réels)', () => {
    it('chaque catégorie a un baril non vide', () => {
        for (const names of Object.values(exportsByKind)) expect(names.length).toBeGreaterThan(0)
    })

    it('suit `export *`, `export { default as … }` et les déclarations', () => {
        expect(exportsByKind.component).toContain('OrigamBtn')
        expect(exportsByKind.directive).toContain('vRipple')
        expect(exportsByKind.enum).toContain('ALIGN')
        expect(exportsByKind.type).toContain('TAlign')
    })

    it('n’invente pas : un util hors baril (mesuré) reste absent', () => {
        expect(exportsByKind.util).not.toContain('bracketDashArray')
        expect(exportsByKind.type).not.toContain('TTokenName')
    })
})
