import { ENSO_CTA_FOREGROUND, ENSO_CTA_MOUNTAINS, ENSO_CTA_RIDGE } from '~/consts/enso.const'
import type { ICtaPlane } from '~/interfaces/cta.interface'
import type { TCtaSurface } from '~/types/cta.type'

/**
 * Constants for the HomeCta section.
 * CTA_START_HREF is the installation entry point (the hero's primary button).
 */
export const CTA_START_HREF = '/installation'

/** Commande copiable du CTA global (#1619). */
export const CTA_INSTALL_COMMAND = 'npm i origam'

/** Invite de commande affichée avant la commande (décorative : jamais copiée). */
export const CTA_INSTALL_PROMPT = '$'

/** Les mêmes, pour les autres gestionnaires : en ligne fine sous la commande. */
export const CTA_INSTALL_ALTERNATIVES: readonly string[] = ['pnpm add origam', 'yarn add origam']

/** Surface de la dernière section quand la page ne déclare rien (`definePageMeta({ ctaSurface })`) : le fond du site. */
export const CTA_DEFAULT_SURFACE: TCtaSurface = 'default'

/** Sun accent (kit A1) has no DS intent: primitive ramp from #1514. */
export const CTA_SUN_COLOR = 'var(--origam-color__sun---500)'

/** Ink text on the sun button: `--home-cta-ink` (HomeCta) is #1b1127 in both modes, as in the mockup. */
export const CTA_INK_COLOR = 'var(--home-cta-ink)'

/** Text of the outlined button: the page text colour, so it follows the mode. */
export const CTA_LINE_COLOR = 'var(--origam-color__text---primary)'

/**
 * Boutons du CTA (maquette v12) : 22 px de padding horizontal, texte 600. La hauteur (48 px),
 * le texte (15 px, entre les crans `md` 14 et `lg` 16) et le rayon (10 px) sont posés en CSS
 * dans HomeCta : aucun cran de l'échelle ne les porte.
 */
export const CTA_BTN = {
    size: 'large',
    fontWeight: 'semibold',
    letterSpacing: 'normal',
    paddingInline: '22px'
} as const

/**
 * Plans du paysage du CTA « Crépuscule » (#1596), du plus lointain au plus proche.
 * Course du défilement (chemin JS de l'hôte) : de −vitesse × H à +vitesse × H (H = hauteur de la
 * section, 848 px depuis #1619), soit ±14 / ±9 / ±4 px (±13 / ±8 / ±4 sur les 800 px de la maquette)
 * (`--cy × k` avec k = 0,22 / 0,14 / 0,06 et `--cy` de −60 à 60).
 */
export const CTA_PLANES: readonly ICtaPlane[] = [
    { key: 'mountains', art: ENSO_CTA_MOUNTAINS, displayWidth: 1600, speed: -0.0165, silhouette: true },
    { key: 'ridge', art: ENSO_CTA_RIDGE, displayWidth: 1600, speed: -0.0105 },
    { key: 'foreground', art: ENSO_CTA_FOREGROUND, displayWidth: 1600, speed: -0.0045 }
]

/** Largeur d'affichage maximale du disque du coucher de soleil (px CSS) : choisit le fichier 1x / 2x. */
export const CTA_SUN_DISPLAY_WIDTH = 210

/** Dosage D1 « Brume légère » (#1623) : nombre de pétales de la scène sur les pages éditoriales. */
export const CTA_PETAL_COUNT = 5

/** Fond de départ du ciel, par surface de la dernière section (`var()` littéraux : gardés par `token-var-channels`). `sunken` n'y est pas : la feuille du CTA suit le mode. */
export const CTA_SURFACE_BG: Partial<Record<TCtaSurface, string>> = {
    default: 'var(--origam-color__surface---default)',
    overlay: 'var(--origam-color__surface---overlay)'
}
