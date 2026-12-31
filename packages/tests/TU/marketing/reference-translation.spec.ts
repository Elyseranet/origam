/**
 * reference-translation.spec.ts — traduction serveur de la référence d'API (#325) :
 * clés par ligne (portées ou dérivées), repli anglais (absente ou périmée), seed FR complet.
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it, vi } from 'vitest'

// Les décorateurs TypeORM ne s'évaluent pas sous vitest : le barrel est simulé.
vi.mock('../../../marketing/src/server/db/entities', () => ({ DocTranslation: class {} }))

import frSeed from '../../../marketing/src/assets/seed/doc-translation.fr.json'
import { localizeReference, seedDocTranslations } from '~/utils/doc-translation.util'
import { seedTranslationTexts } from '~/utils/reference-seed-slots.util'
import { mapCssVarRow } from '~/utils/reference-mappers.util'
import { applyReferenceTranslations, referenceTranslationSlots, sharedTranslationKey, translationSourceHash } from '~/utils/reference-translation.util'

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

const of = (english: string, value: string) => ({ value, sourceHash: translationSourceHash(english) })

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
            ['components.date_picker.props.bg_color.description', of('Background.', 'Fond.')],
            ['custom.key', of('Upper bound.', '')],
        ]))

        expect(doc.props[0]!.descriptionFallback).toBe('Fond.')
        expect(doc.props[1]!.descriptionFallback).toBe('Upper bound.')
        expect(doc.descriptionFallback).toBe('A date picker.')
    })

    it('sert la traduction d\'une source inchangée, l\'anglais dès que la source a changé', () => {
        const translations = new Map([['components.catalog.date_picker.description', of('A date picker.', 'Un sélecteur de date.')]])
        const same = component()
        const changed = { ...component(), descriptionFallback: 'A date and time picker.' }
        applyReferenceTranslations(referenceTranslationSlots('component', same), translations)
        applyReferenceTranslations(referenceTranslationSlots('component', changed), translations)

        expect(same.descriptionFallback).toBe('Un sélecteur de date.')
        expect(changed.descriptionFallback).toBe('A date and time picker.')
    })

    it('s\'applique à la sortie du mapper de ligne', () => {
        const row = mapCssVarRow({ name: '--origam-btn---gap', defaultValue: '4px', descriptionFallback: 'Vertical density.' })
        const doc = { slug: 'btn', props: [row] }
        const [slot] = referenceTranslationSlots('component', doc)
        applyReferenceTranslations([slot!], new Map([[slot!.key, of('Vertical density.', 'Densité verticale.')]]))

        expect(row.descriptionFallback).toBe('Densité verticale.')
    })
})

describe('tout couple <x>Key / <x>Fallback d\'une fiche', () => {
    const rich = () => ({
        slug: 'date-picker',
        examples: [{ titleKey: '', titleFallback: 'Range.' }],
        noteFallback: 'Note.',
        anatomy: { svgTitle: 'Anatomy.', figcaption: 'Caption.', legend: [{ descriptionKey: 'l.key', descriptionFallback: 'Root.' }] },
        a11y: { keyboard: [{ actionKey: 'a.key', actionFallback: 'Opens.' }], notes: [{ key: 'n.key', fallback: 'Inert.' }] },
        playground: { controls: [{ labelKey: 'p.key', labelFallback: 'Disabled' }] },
        family: [{ slug: 'btn', descriptionKey: '', descriptionFallback: 'A button.' }],
    })

    it('est listé avec sa clé, ou une clé dérivée du champ et du texte', () => {
        expect(referenceTranslationSlots('component', rich()).map(s => s.key).sort()).toEqual([
            'a.key',
            'components.date_picker.anatomy.figcaption',
            'components.date_picker.anatomy.svg_title',
            `components.detail.date_picker.description_${translationSourceHash('A button.')}`,
            `components.detail.date_picker.note_${translationSourceHash('Note.')}`,
            `components.detail.date_picker.title_${translationSourceHash('Range.')}`,
            'l.key',
            'n.key',
            'p.key',
        ])
    })

    it('couvre les 8 kinds du seed : aucun `*Fallback` ni description de symbole oublié', () => {
        // Lu sur disque : transformer 20 Mo de JSON par Vite dépasse le délai.
        const read = (kind: string) => JSON.parse(readFileSync(resolve(__dirname, `../../../marketing/src/assets/seed/${kind}.json`), 'utf8'))
        const listed = new Set(seedTranslationTexts(read).map(t => t.english))
        const forgotten: string[] = []
        const walk = (node: any, kind: string) => {
            if (!node || typeof node !== 'object') return
            for (const [field, value] of Object.entries(node)) {
                // Colonnes du seed que la fiche affiche sous `<x>Fallback`.
                if (/_fallback$|Fallback$/.test(field) && typeof value === 'string' && value && !listed.has(value)) forgotten.push(`${kind} ${field}: ${value}`)
                walk(value, kind)
            }
        }
        for (const kind of ['component', 'composable', 'const', 'directive', 'enum', 'interface', 'type', 'util']) {
            // Les relations autres que family / related ne sont pas affichées.
            walk(read(kind).entries.map((f: any) => ({ ...f, relations: [] })), kind)
        }

        expect(forgotten).toEqual([])
    })

    it('clé partagée par deux textes : chaque texte a sa ligne `<clé>~<hash>`', () => {
        const doc = { slug: 'x', props: [{ descriptionKey: 'k', descriptionFallback: 'One.' }, { descriptionKey: 'k', descriptionFallback: 'Two.' }, { descriptionKey: 'k', descriptionFallback: 'Three.' }] }
        applyReferenceTranslations(referenceTranslationSlots('component', doc), new Map([
            ['k', of('One.', 'Un.')],
            [sharedTranslationKey('k', 'Two.'), of('Two.', 'Deux.')],
        ]))

        expect(doc.props.map(p => p.descriptionFallback)).toEqual(['Un.', 'Deux.', 'Three.'])
    })
})

describe('localizeReference', () => {
    const fakeDb = (rows: { key: string, value: string, source_hash: string, edited_by_user?: boolean }[]) => {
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
        const { db, find } = fakeDb([{ key: 'components.catalog.date_picker.description', value: 'Un sélecteur de date.', source_hash: translationSourceHash('A date picker.') }])
        const [first, second] = await localizeReference(db, 'component', [component(), { slug: 'btn', descriptionFallback: 'A button.' }] as any[], 'fr')

        expect(find).toHaveBeenCalledTimes(1)
        expect(first.descriptionFallback).toBe('Un sélecteur de date.')
        expect(second.descriptionFallback).toBe('A button.')
    })
})

describe('ligne éditée à la main', () => {
    it('n\'est plus servie quand la source diffère, et le seed ne la réécrit pas', async () => {
        const row = { key: 'components.catalog.date_picker.description', value: 'Texte édité.', source_hash: translationSourceHash('Old English.'), edited_by_user: true }
        const db = { getRepository: () => ({ find: async () => [row] }) } as any
        const [doc] = await localizeReference(db, 'component', [component()], 'fr')
        expect(doc!.descriptionFallback).toBe('A date picker.')

        const query = vi.fn().mockResolvedValue([])
        await seedDocTranslations({ query } as any, 'fr', { [row.key]: of('A date picker.', 'Un sélecteur de date.') })
        expect(query.mock.calls[0]![0]).toContain('t.edited_by_user = false')
    })
})

describe('doc-translation.fr.json', () => {
    it('porte une valeur et une empreinte sur chaque ligne', () => {
        expect(Object.entries(frSeed).filter(([, t]) => !t.value?.trim() || !/^[0-9a-f]{12}$/.test(t.sourceHash))).toEqual([])
    })
})
