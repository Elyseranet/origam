/**
 * catalog-category.util.spec.ts — catégories de la mosaïque, catégorisation des composables, lignes `doc_category` (#1680).
 */
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { CATALOG_CATEGORY_ICON_OVERRIDES } from '../../../marketing/src/consts/catalog-category-meta.const'
import { CATALOG_CATEGORY_ICONS } from '../../../marketing/src/consts/catalog-icon.const'
import { CATALOG_COMMONS_FALLBACK } from '../../../marketing/src/consts/catalog-api-category.const'
import { COMPOSABLE_FALLBACK_CATEGORY } from '../../../marketing/src/consts/composable-category.const'
import { buildCategoryRows, categoryIcon, categoryKeySegment, categoryLabelKey, resolveEntryCategory } from '../../../marketing/src/utils/catalog-category.util'

const COMPONENT_CATEGORIES = new Map([
    ['audio', 'Media'],
    ['badge', 'Data Display'],
    ['btn', 'Form & Input'],
    ['btn-group', 'Layout & Structure'],
    ['data-table', 'Data Display'],
    ['text-field', 'Form & Input']
])

const composable = (name: string, domain: string, category: string | null = null) => ({ name, domain, category })

describe('categoryKeySegment', () => {
    it.each([
        ['Form & Input', 'form_input'],
        ['Nuxt / SSR', 'nuxt_ssr'],
        ['Color & A11y', 'color_a11y'],
        ['DataTable', 'datatable'],
        ['Data Table', 'data_table'],
        ['QR Code', 'qr_code'],
        ['QrCode', 'qrcode']
    ])('%s → %s', (input, expected) => {
        expect(categoryKeySegment(input)).toBe(expected)
    })

    it('est du snake_case minuscule', () => {
        expect(categoryLabelKey('component', 'Overlay & Surface')).toMatch(/^catalog_categories\.component\.[a-z0-9_]+$/)
    })
})

describe('resolveEntryCategory', () => {
    it('composants et directives : la catégorie stockée, telle quelle', () => {
        expect(resolveEntryCategory('component', { name: 'X', category: 'Layout' }, COMPONENT_CATEGORIES)).toBe('Layout')
        expect(resolveEntryCategory('directive', { name: 'v-x', category: 'Directive' }, COMPONENT_CATEGORIES)).toBe('Directive')
        expect(resolveEntryCategory('component', { name: 'X', category: null }, COMPONENT_CATEGORIES)).toBe('')
    })

    it('listes API (#1733) : sans catégorie, aucune ; une famille curée reste elle-même', () => {
        expect(resolveEntryCategory('type', { name: 'TX', category: null }, COMPONENT_CATEGORIES)).toBe('')
        expect(resolveEntryCategory('interface', { name: 'IX', category: 'Navigation' }, COMPONENT_CATEGORIES)).toBe('Navigation')
    })

    it('listes API : un nom de composant prend la famille de ce composant', () => {
        expect(resolveEntryCategory('type', { name: 'TX', category: 'Audio' }, COMPONENT_CATEGORIES)).toBe('Media')
        expect(resolveEntryCategory('const', { name: 'X', category: 'DataTable' }, COMPONENT_CATEGORIES)).toBe('Data Display')
    })

    it('listes API : un thème transverse passe par la table, d\'après ce que l\'entrée fait', () => {
        expect(resolveEntryCategory('interface', { name: 'IX', category: 'Events & Emits' }, COMPONENT_CATEGORIES)).toBe('Interaction & State')
        expect(resolveEntryCategory('const', { name: 'X', category: 'Injection Keys' }, COMPONENT_CATEGORIES)).toBe('Internals & Reactivity')
        expect(resolveEntryCategory('type', { name: 'TX', category: 'Layout & Sizing' }, COMPONENT_CATEGORIES)).toBe('Layout & Structure')
    })

    it('listes API : props, slots et emits d\'un composant prennent la famille de ce composant, avant la table transverse', () => {
        const badge = (name: string, category: string) => resolveEntryCategory('interface', { name, category }, COMPONENT_CATEGORIES)

        expect(badge('IBadgeProps', 'Component Props')).toBe('Data Display')
        expect(badge('IBadgeSlots', 'Slots')).toBe(badge('IBadgeProps', 'Component Props'))
        expect(badge('IBadgeEmits', 'Events & Emits')).toBe(COMPONENT_CATEGORIES.get('badge'))
        expect(resolveEntryCategory('type', { name: 'TOrigamBadgeVariant', category: 'Shape & Appearance' }, COMPONENT_CATEGORIES)).toBe('Data Display')
        // `BtnGroup` avant `Btn`
        expect(badge('IBtnGroupProps', 'Component Props')).toBe('Layout & Structure')
        // ni un composant ni une famille : « Internals & Reactivity » reste pour ce qui est vraiment interne
        expect(badge('IBgColorProps', 'Component Props')).toBe('Internals & Reactivity')
    })

    it('listes API : un used_by qui ne cite qu\'un composant place l\'entrée dans sa famille', () => {
        expect(resolveEntryCategory('const', { name: 'BADGE_TONES', category: 'Injection Keys', soleUser: 'badge' }, COMPONENT_CATEGORIES)).toBe('Data Display')
        expect(resolveEntryCategory('const', { name: 'BADGE_TONES', category: 'Injection Keys' }, COMPONENT_CATEGORIES)).toBe('Internals & Reactivity')
    })

    it('listes API : Commons est classé par le nom de l\'entrée, sinon une aide partagée', () => {
        const at = (kind: string, name: string) => resolveEntryCategory(kind, { name, category: 'Commons' }, COMPONENT_CATEGORIES)

        expect(at('type', 'TElevation')).toBe('Style & Theming')
        expect(at('enum', 'FONT_SIZE')).toBe('Style & Theming')
        expect(at('util', 'endOfMonth')).toBe('Locale & Dates')
        expect(at('const', 'LAYOUT_ZINDEX')).toBe('Layout & Structure')
        expect(at('util', 'blockScrollStrategy')).toBe('Scroll & Observers')
        expect(at('util', 'chunk')).toBe(CATALOG_COMMONS_FALLBACK)
    })

    it('un composable hors Commons prend la catégorie du composant homonyme', () => {
        expect(resolveEntryCategory('composable', composable('useAudio', 'Audio'), COMPONENT_CATEGORIES)).toBe('Media')
        expect(resolveEntryCategory('composable', composable('useDataTable', 'DataTable', 'DataTable'), COMPONENT_CATEGORIES)).toBe('Data Display')
    })

    it('un domaine sans composant homonyme passe par la table', () => {
        expect(resolveEntryCategory('composable', composable('useTextarea', 'Textarea'), COMPONENT_CATEGORIES)).toBe('Form & Input')
    })

    it('un domaine inconnu retombe sur la catégorie de repli', () => {
        expect(resolveEntryCategory('composable', composable('useX', 'Nope'), COMPONENT_CATEGORIES)).toBe(COMPOSABLE_FALLBACK_CATEGORY)
    })

    it('Commons : classé par nom', () => {
        const at = (name: string) => resolveEntryCategory('composable', composable(name, 'Commons'), COMPONENT_CATEGORIES)

        expect(at('useBorder')).toBe('Style & Theming')
        expect(at('useBothColor')).toBe('Style & Theming')
        expect(at('useScroll')).toBe('Scroll & Observers')
        expect(at('useGroupItem')).toBe('Selection & Data')
        expect(at('useRouter')).toBe('Navigation')
        expect(at('useHover')).toBe('Interaction & State')
        expect(at('useValidation')).toBe('Form & Input')
    })

    it('la catégorie stockée d\'un composable n\'est pas lue (« Commons » ne veut rien dire)', () => {
        expect(resolveEntryCategory('composable', composable('useColor', 'Commons', 'Commons'), COMPONENT_CATEGORIES)).toBe('Style & Theming')
    })
})

describe('les 89 composables du dossier Commons (mesurés sur la base le 2026-12-02)', () => {
    const COMMONS = ('useAccessibleCommand useActivator useActive useAdjacent useAdjacentInner useAudio useBackButton useBackdrop '
        + 'useBackgroundColor useBorder useBothColor useColor useColorEffect useContent useCreateLayout useCssSupportClient useDate '
        + 'useDatePickerCalendar useDefaults useDelay useDensity useDimension useDisplay useDragResizer useElevation useEventListener '
        + 'useFilter useFocus useGoTo useGroup useGroupItem useGroupSiblingLink useHotkey useHover useHydration useIntersectionObserver '
        + 'useItems useLayoutItem useLayoutMain useLazy useLink useLoader useLocale useLocation useLocationStrategies useMargin useMessage '
        + 'useNested useNestedGroupActivator useNestedItem useOpacity usePadding usePassedProps usePopupDialogAria usePosition useProps '
        + 'useRefs useResizeObserver useRounded useRoute useRouter useRtl useScopeId useScroll useScrolling useScrollStrategies useSelectLink '
        + 'useSize useSsrBoot useStack useStateEffect useStateFlag useStatus useSticky useStyle useStyleTag useTeleport useTeleportTypography '
        + 'useTextColor useThrottleFn useToggleScope useTouch useTypography useUnsupportedProp useValidation useVariant useVelocity useVirtual useVModel').split(' ')

    const categories = new Map(COMMONS.map(n => [n, resolveEntryCategory('composable', composable(n, 'Commons'), COMPONENT_CATEGORIES)]))

    it('liste bien 89 noms', () => {
        expect(COMMONS).toHaveLength(89)
    })

    it('chaque composable est reconnu par une règle de nom, sauf ceux de la liste « Internals & Reactivity »', () => {
        const fallback = [...categories].filter(([, c]) => c === COMPOSABLE_FALLBACK_CATEGORY).map(([n]) => n)

        expect(fallback.sort()).toEqual([
            'useContent', 'useCssSupportClient', 'useDefaults', 'usePassedProps', 'useProps',
            'useRefs', 'useScopeId', 'useSsrBoot', 'useHydration', 'useStack', 'useTeleport', 'useToggleScope',
            'useUnsupportedProp', 'useVModel'
        ].sort())
    })

    it('« Commons » n\'est plus une catégorie', () => {
        expect([...categories.values()]).not.toContain('Commons')
    })
})

describe('categoryIcon', () => {
    it('catégorie curatée : son icône', () => {
        expect(categoryIcon('component', 'Form & Input')).toBe('og-g-text-box')
    })

    it('nom de composant : son aquarelle', () => {
        expect(categoryIcon('type', 'DataTable')).toBe('og-c-data-table')
        expect(categoryIcon('type', 'Btn')).toBe('og-c-button')
    })

    it('mot-clé : une icône de nature', () => {
        expect(categoryIcon('const', 'Date & Time')).toBe('og-g-calendar')
    })

    it('chaque icône de la table existe dans le sprite : jamais une carte sans image (#1733)', () => {
        const css = readFileSync(resolve(process.cwd(), '../marketing/src/assets/css/origam-icons.css'), 'utf8')

        for (const [category, icon] of Object.entries(CATALOG_CATEGORY_ICON_OVERRIDES)) {
            expect(css, `${ category } → ${ icon }`).toContain(`.${ icon }`)
        }
    })

    it('rien ne correspond : l\'icône de la famille', () => {
        expect(categoryIcon('enum', 'Zzz Qqq')).toBe(CATALOG_CATEGORY_ICONS.enum)
    })
})

describe('buildCategoryRows', () => {
    it('ordre curaté d\'abord, puis alphabétique, positions consécutives', () => {
        const rows = buildCategoryRows('component', ['Zeta', 'Media', 'Form & Input', 'Alpha', 'Media'])

        expect(rows.map(r => r.key)).toEqual(['Form & Input', 'Media', 'Alpha', 'Zeta'])
        expect(rows.map(r => r.position)).toEqual([0, 1, 2, 3])
    })

    it('porte kind, clé i18n, libellé de repli et icône', () => {
        expect(buildCategoryRows('component', ['Media'])[0]).toEqual({
            kind: 'component',
            key: 'Media',
            label_key: 'catalog_categories.component.media',
            label_fallback: 'Media',
            icon: 'og-g-gallery',
            position: 0
        })
    })

    it('ignore la catégorie vide', () => {
        expect(buildCategoryRows('util', ['', 'Color'])).toHaveLength(1)
    })
})
