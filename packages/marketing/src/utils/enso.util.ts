import { ENSO_DEMO_MODES, ENSO_SIL_MOUNTAINS, ENSO_SUN_SET, ENSO_GALLERY, ENSO_MASK_BRUSH_VIOLET_04, ENSO_MASK_BRUSH_VIOLET_07, ENSO_MASK_DRY_02, ENSO_PAPER_TILE_WIDTH, ENSO_PAPER_WASHI, ENSO_PETAL_FLIGHTS, ENSO_PETAL_WIDTH } from '~/consts/enso.const'
import { ENSO_SECTION_JUNCTION, ENSO_SECTION_SURFACE } from '~/enums/enso-section.enum'
import type { TEnsoSectionAfter } from '~/types/enso.type'
import type { TCatalogFicheRhythm } from '~/types/catalog-fiche.type'
import type { IEnsoArt, IEnsoDemoColumn, IEnsoPetalView, IEnsoSharedArt, IEnsoSrcsetCandidate } from '~/interfaces/enso.interface'
import { CTA_PLANES, CTA_SUN_DISPLAY_WIDTH } from '~/consts/cta.const'
import { HERO_PLANES } from '~/consts/hero.const'
import type { ICtaPlaneView } from '~/interfaces/cta.interface'
import type { IHeroPlaneView, IHeroVisual } from '~/interfaces/hero.interface'
import type { TEnsoArtVars } from '~/types/enso.type'
import { ENSO_PAGE_HEADER_CLOUD, ENSO_PAGE_HEADER_CLOUD_CATEGORIES, ENSO_PAGE_HEADER_PLANES } from '~/consts/enso-page-header.const'
import type { ENSO_PAGE_HEADER_CATEGORY } from '~/enums/enso-page-header.enum'
import type { IEnsoPageHeaderPlaneView } from '~/interfaces/enso.interface'

/** Le plus petit fichier qui couvre `target`, sinon le plus grand, sinon `src` (srcset vide). */
function pickCandidate (candidates: IEnsoSrcsetCandidate[], target: number, fallback: string): string {
    return (candidates.find(c => c.width >= target) ?? candidates.at(-1))?.url ?? fallback
}

/** Entrées `url Nw` d'un `srcset`, triées par largeur croissante ; une entrée mal formée est ignorée. */
function parseSrcset (srcset: string): IEnsoSrcsetCandidate[] {
    return srcset
        .split(',')
        .flatMap((entry) => {
            const [url, descriptor] = entry.trim().split(/\s+/)
            const width = Number.parseInt(descriptor ?? '', 10)

            return url && Number.isFinite(width) ? [{ url, width }] : []
        })
        .sort((a, b) => a.width - b.width)
}

/**
 * `image-set()` d'un fond CSS à partir d'un `srcset` en largeurs : le plus petit
 * fichier qui couvre `displayWidth` en 1x, puis `2 × displayWidth` en 2x.
 */
export function ensoImageSet (source: IHeroVisual, displayWidth: number): string {
    const candidates = parseSrcset(source.srcset)

    return `image-set(url("${pickCandidate(candidates, displayWidth, source.src)}") 1x, url("${pickCandidate(candidates, displayWidth * 2, source.src)}") 2x)`
}

/** Les deux variantes d'une illustration en variables CSS ; la classe globale `.enso-art` choisit selon `data-mode`. */
export function ensoArtVars (art: IEnsoArt | IEnsoSharedArt, displayWidth: number): TEnsoArtVars {
    const { light, dark } = 'light' in art ? art : { light: art, dark: art }

    return {
        '--enso-art-light': ensoImageSet(light, displayWidth),
        '--enso-art-dark': ensoImageSet(dark, displayWidth),
        '--enso-art-ratio': `${art.width} / ${art.height}`
    }
}

/** `url()` d'un masque (même origine, `src` et jamais `srcset` : `image-set()` n'est pas fiable dans `mask-image`). */
export function ensoMaskUrl (mask: IEnsoSharedArt): string {
    return `url("${mask.src}")`
}

/** Texture papier washi : variables d'`ensoArtVars` + taille de la tuile (`--enso-paper---tile`). */
export function ensoPaperVars (): TEnsoArtVars {
    return {
        ...ensoArtVars(ENSO_PAPER_WASHI, ENSO_PAPER_TILE_WIDTH),
        '--enso-paper---tile': `${ENSO_PAPER_TILE_WIDTH}px`
    }
}

/** Colonnes de la page de contrôle : chaque illustration de `ENSO_GALLERY` dans la variante du mode. */
export function ensoDemoColumns (): IEnsoDemoColumn[] {
    return ENSO_DEMO_MODES.map(demo => ({
        ...demo,
        items: ENSO_GALLERY.map(({ name, art }) => {
            const { src, srcset } = 'light' in art ? art[demo.mode] : art

            return { name, ratio: art.width / art.height, src, srcset }
        })
    }))
}

/** Les `count` premières trajectoires (bornées au nombre défini), prêtes à poser en `style`. */
export function ensoPetalViews (count: number): IEnsoPetalView[] {
    const total = Math.min(Math.max(Math.trunc(count), 0), ENSO_PETAL_FLIGHTS.length)

    return ENSO_PETAL_FLIGHTS.slice(0, total).map((flight, index) => ({
        key: index,
        style: {
            ...ensoArtVars(flight.art, ENSO_PETAL_WIDTH),
            '--petal-start': flight.start,
            '--petal-drift': flight.drift,
            '--petal-duration': flight.duration,
            '--petal-delay': flight.delay,
            '--petal-scale': flight.scale,
            '--petal-spin': flight.spin
        }
    }))
}

/** Plans du paysage du CTA, prêts à poser sur une `OrigamParallaxLayer` (`speed`) et son décor (`classes`, `style`). */
export function ctaPlaneViews (): ICtaPlaneView[] {
    return CTA_PLANES.map(plane => ({
        key: plane.key,
        speed: plane.speed,
        classes: ['enso-art', `home-cta__plane--${plane.key}`],
        style: ensoArtVars(plane.art, plane.displayWidth),
        silhouette: plane.silhouette === true
    }))
}

/** Coucher de soleil du CTA (#1623) : variables du disque (`--enso-art-*`) et masque de silhouette de la crête (`--home-cta-sil`). */
export function ctaSunsetVars (): { sun: TEnsoArtVars, sil: TEnsoArtVars } {
    return {
        sun: ensoArtVars(ENSO_SUN_SET, CTA_SUN_DISPLAY_WIDTH),
        sil: { '--home-cta-sil': ensoMaskUrl(ENSO_SIL_MOUNTAINS) }
    }
}

/** Plans du décor de l'en-tête de page d'une catégorie de pages, prêts à poser sur une `OrigamParallaxLayer`. */
export function ensoPageHeaderPlaneViews (category: `${ENSO_PAGE_HEADER_CATEGORY}`): IEnsoPageHeaderPlaneView[] {
    return ENSO_PAGE_HEADER_PLANES[category as ENSO_PAGE_HEADER_CATEGORY].map(plane => ({
        key: plane.key,
        speed: plane.speed,
        classes: ['enso-art', `enso-page-header__plane--${plane.key}`],
        style: ensoArtVars(plane.art, plane.displayWidth)
    }))
}

/** Nuage de l'en-tête d'une catégorie de pages (dosage D1, #1623), `null` pour les catégories sans nuage. */
export function ensoPageHeaderCloudView (category: `${ENSO_PAGE_HEADER_CATEGORY}`): IEnsoPageHeaderPlaneView | null {
    if (!ENSO_PAGE_HEADER_CLOUD_CATEGORIES.includes(category as ENSO_PAGE_HEADER_CATEGORY)) {
        return null
    }

    return {
        key: 'cloud',
        speed: ENSO_PAGE_HEADER_CLOUD.speed,
        classes: ['enso-art', 'enso-page-header__cloud'],
        style: ensoArtVars(ENSO_PAGE_HEADER_CLOUD.art, ENSO_PAGE_HEADER_CLOUD.displayWidth)
    }
}

/** Plans du hero (#1593) : variables d'art, puis `speed` / `mouseX` / `mouseY` pour OrigamParallaxLayer. */
export function heroPlaneViews (): IHeroPlaneView[] {
    return HERO_PLANES.map(plane => ({
        key: plane.key,
        cy: `hero-plane-${plane.key}`,
        classes: ['enso-art', `home-hero__plane--${plane.key}`, ...(plane.wideOnly ? ['home-hero__plane--wide-only'] : [])],
        style: ensoArtVars(plane.art, plane.displayWidth),
        speed: plane.speed,
        mouseX: plane.mouseX,
        mouseY: plane.mouseY
    }))
}

/**
 * Jonction que peint une bande de surface `surface` posée après `after` : la bande qui entre peint la
 * jonction dans sa propre couleur. Sous l'en-tête, un lavis court ; entre deux fonds identiques, rien.
 */
export function ensoSectionJunction (after: TEnsoSectionAfter | undefined, surface: `${ENSO_SECTION_SURFACE}`): ENSO_SECTION_JUNCTION {
    if (after === undefined || after === surface) {
        return ENSO_SECTION_JUNCTION.NONE
    }
    if (after === 'header') {
        return surface === ENSO_SECTION_SURFACE.DEFAULT ? ENSO_SECTION_JUNCTION.NONE : ENSO_SECTION_JUNCTION.HEADER
    }

    return {
        [ENSO_SECTION_SURFACE.OVERLAY]: ENSO_SECTION_JUNCTION.WASH,
        [ENSO_SECTION_SURFACE.DEFAULT]: ENSO_SECTION_JUNCTION.EDGE,
        [ENSO_SECTION_SURFACE.SUNKEN]: ENSO_SECTION_JUNCTION.DOUBLE
    }[surface]
}

/** Masques de pinceau qu'une jonction réclame (variables CSS lues par `EnsoSection`) ; les autres jonctions n'en ont pas. */
export function ensoSectionMaskVars (junction: ENSO_SECTION_JUNCTION): TEnsoArtVars {
    switch (junction) {
        case ENSO_SECTION_JUNCTION.EDGE:
            return { '--enso-section-mask-edge': ensoMaskUrl(ENSO_MASK_DRY_02) }
        case ENSO_SECTION_JUNCTION.DOUBLE:
            return {
                '--enso-section-mask-first': ensoMaskUrl(ENSO_MASK_BRUSH_VIOLET_04),
                '--enso-section-mask-second': ensoMaskUrl(ENSO_MASK_BRUSH_VIOLET_07)
            }
        default:
            return {}
    }
}

/**
 * Rythme d'une fiche : les bandes alternent `default` / `overlay` dans l'ordre de la page,
 * celles de `sunkenIds` sont posées sur `sunken`. La première suit l'en-tête de page.
 */
export function ensoFicheRhythm (ids: readonly string[], sunkenIds: readonly string[]): TCatalogFicheRhythm {
    const surfaces = ids.map((id, index) => {
        if (sunkenIds.includes(id)) {
            return ENSO_SECTION_SURFACE.SUNKEN
        }

        return index % 2 === 0 ? ENSO_SECTION_SURFACE.DEFAULT : ENSO_SECTION_SURFACE.OVERLAY
    })

    return Object.fromEntries(ids.map((id, index) => [id, { surface: surfaces[index], after: index === 0 ? 'header' : surfaces[index - 1] }]))
}
