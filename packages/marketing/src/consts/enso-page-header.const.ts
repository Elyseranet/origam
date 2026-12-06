import { ENSO_PAGE_HEADER_CATEGORY, ENSO_PAGE_HEADER_PLANE } from '~/enums/enso-page-header.enum'
import { ENSO_CLOUD, ENSO_CTA_FOREGROUND, ENSO_CTA_RIDGE, ENSO_HERO_LANDSCAPE, ENSO_PAGE_FOREGROUND, ENSO_PAGE_TEMPLE } from '~/consts/enso.const'
import type { IEnsoPageHeaderPlane } from '~/interfaces/enso.interface'

/**
 * Décor de l'en-tête « Vallée » (#1584) : deux plans du kit par catégorie de pages, le Fuji
 * n'y figure jamais (il reste au hero et au CTA). `forest-hills-wide` est
 * `ENSO_HERO_LANDSCAPE`, `forest-ridge` `ENSO_CTA_RIDGE`, `foreground-1`
 * `ENSO_CTA_FOREGROUND` (mêmes fichiers, vérifiés à l'écart de pixels).
 *
 * Parallaxe au défilement (`OrigamParallax origin="page-top"`, chemin JS) :
 * le plan lointain retarde plus que le proche. Amplitudes faibles, mesurées
 * dans la PR (scrollY 0 -> 300).
 */
export const ENSO_PAGE_HEADER_SPEED_BACK = 0.1
export const ENSO_PAGE_HEADER_SPEED_FRONT = 0.04

const BACK = ENSO_PAGE_HEADER_PLANE.BACK
const FRONT = ENSO_PAGE_HEADER_PLANE.FRONT

export const ENSO_PAGE_HEADER_PLANES: Record<ENSO_PAGE_HEADER_CATEGORY, readonly IEnsoPageHeaderPlane[]> = {
    [ENSO_PAGE_HEADER_CATEGORY.CATALOG]: [
        { key: BACK, art: ENSO_CTA_RIDGE, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_BACK },
        { key: FRONT, art: ENSO_HERO_LANDSCAPE, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_FRONT }
    ],
    [ENSO_PAGE_HEADER_CATEGORY.EDITORIAL]: [
        { key: BACK, art: ENSO_PAGE_FOREGROUND, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_BACK },
        { key: FRONT, art: ENSO_CTA_FOREGROUND, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_FRONT }
    ],
    [ENSO_PAGE_HEADER_CATEGORY.LEGAL]: [
        { key: BACK, art: ENSO_HERO_LANDSCAPE, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_BACK }
    ],
    [ENSO_PAGE_HEADER_CATEGORY.TOOL]: [
        { key: BACK, art: ENSO_PAGE_TEMPLE, displayWidth: 240, speed: ENSO_PAGE_HEADER_SPEED_BACK },
        { key: FRONT, art: ENSO_HERO_LANDSCAPE, displayWidth: 700, speed: ENSO_PAGE_HEADER_SPEED_FRONT }
    ]
}

/**
 * Dosage D1 « Brume légère » (#1623) : seules les pages éditoriales portent un nuage dans l'en-tête, côté paysage.
 * Les autres catégories n'ont que le coucher de soleil du CTA. Le nuage dérive plus lentement que le paysage (`speed`).
 */
export const ENSO_PAGE_HEADER_CLOUD_CATEGORIES: readonly ENSO_PAGE_HEADER_CATEGORY[] = [ENSO_PAGE_HEADER_CATEGORY.EDITORIAL]

export const ENSO_PAGE_HEADER_CLOUD = { art: ENSO_CLOUD, displayWidth: 250, speed: 0.18 } as const
