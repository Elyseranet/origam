/**
 * reference-translation.spec.ts — traduction serveur de la référence d'API (#325) :
 * clés par ligne (portées ou dérivées), repli anglais, seed FR sans valeur vide.
 */
import { describe, expect, it, vi } from 'vitest'

// Les décorateurs TypeORM ne s'évaluent pas sous vitest : le barrel est simulé.
vi.mock('../../../marketing/src/server/db/entities', () => ({ DocTranslation: class {} }))

import frSeed from '../../../marketing/src/assets/seed/doc-translation.fr.json'
import { localizeReference } from '~/utils/doc-translation.util'
import { mapCssVarRow } from '~/utils/reference-mappers.util'
import { applyReferenceTranslations, referenceTranslationSlots } from '~/utils/reference-translation.util'

const component = () => ({
    slug: 'date-picker',
    descriptionKey: 'components.catalog.date_picker.description',
    descriptionFallback: 'A date picker.',
    props: [
        { label: 'bgColor', descriptionFallback: 'Background.' },
        { label: 'max', descriptionKey: 'custom.key', descriptionFallback: 'Upper bound.' },
        { label: 'empty', descriptionFallback: '' },
    ],
    emits: [{ label: 'update:modelValue', descriptionFallback: 'Fired on change.' }],
})

describe('referenceTranslationSlots', () => {
    it('garde la clé portée par la ligne, dérive les autres, ignore les descriptions vides', () => {
        expect(referenceTranslationSlots('component', component()).map(s => s.key)).toEqual([
            'components.catalog.date_picker.description',
            'components.date_picker.props.bg_color.description',
            'custom.key',
            'components.date_picker.emits.update_model_value.description',
        ])
    })

    it('couvre params, returns et symboles d\'un composable', () => {
        const keys = referenceTranslationSlots('composable', {
            slug: 'useHotkey',
            params: [{ label: 'keys', descriptionFallback: 'x' }],
            returns: [{ label: 'stop', descriptionFallback: 'x' }],
            symbols: [{ name: 'useHotkey', description: 'x', params: [{ label: 'fn', descriptionFallback: 'x' }] }],
        }).map(s => s.key)

        expect(keys).toEqual([
            'composables.detail.use_hotkey.param_keys',
            'composables.detail.use_hotkey.return_stop',
            'composables.detail.use_hotkey.symbol_use_hotkey',
            'composables.detail.use_hotkey.symbol_use_hotkey_param_fn',
        ])
    })
})

describe('applyReferenceTranslations', () => {
    it('remplace ce qui est traduit et garde l\'anglais ailleurs, y compris sur une valeur vide', () => {
        const doc = component()
        applyReferenceTranslations(referenceTranslationSlots('component', doc), new Map([
            ['components.date_picker.props.bg_color.description', 'Fond.'],
            ['custom.key', ''],
        ]))

        expect(doc.props[0]!.descriptionFallback).toBe('Fond.')
        expect(doc.props[1]!.descriptionFallback).toBe('Upper bound.')
        expect(doc.descriptionFallback).toBe('A date picker.')
    })

    it('s\'applique à la sortie du mapper de ligne', () => {
        const row = mapCssVarRow({ name: '--origam-btn---gap', defaultValue: '4px', descriptionFallback: 'Vertical density.' })
        const doc = { slug: 'btn', props: [row] }
        const [slot] = referenceTranslationSlots('component', doc)
        applyReferenceTranslations([slot!], new Map([[slot!.key, 'Densité verticale.']]))

        expect(row.descriptionFallback).toBe('Densité verticale.')
    })
})

describe('localizeReference', () => {
    const fakeDb = (rows: { key: string, value: string }[]) => {
        const find = vi.fn().mockResolvedValue(rows)

        return { db: { getRepository: () => ({ find }) } as any, find }
    }

    it('ne lit pas la base en anglais', async () => {
        const { db, find } = fakeDb([])
        const [doc] = await localizeReference(db, 'component', [component()], 'en')

        expect(find).not.toHaveBeenCalled()
        expect(doc!.descriptionFallback).toBe('A date picker.')
    })

    it('lit une seule fois pour toutes les entrées et applique le repli anglais', async () => {
        const { db, find } = fakeDb([{ key: 'components.catalog.date_picker.description', value: 'Un sélecteur de date.' }])
        const [first, second] = await localizeReference(db, 'component', [component(), { slug: 'btn', descriptionFallback: 'A button.' }] as any[], 'fr')

        expect(find).toHaveBeenCalledTimes(1)
        expect(first.descriptionFallback).toBe('Un sélecteur de date.')
        expect(second.descriptionFallback).toBe('A button.')
    })
})

describe('doc-translation.fr.json', () => {
    it('ne contient aucune valeur vide', () => {
        expect(Object.entries(frSeed).filter(([, value]) => !String(value).trim())).toEqual([])
    })
})
