import type { ICardProps } from '../Card/card.interface'
import type { IClickOutsideEmits } from '../Commons/clickOutside.interface'
import type {
    ICommonsComponentEmits,
    ICommonsComponentProps
} from '../Commons/commons.interface'
import type { IOverlayProps } from '../Overlay/overlay.interface'
import type { IStatusProps } from '../Commons/status.interface'
import type { TSize } from '../../types/Commons/size.type'

export interface IDialogProps extends ICommonsComponentProps, IOverlayProps, ICardProps, IStatusProps {
    fullscreen?: boolean
    /*****************************************************
     * retainFocus
     *
     * @description
     * Keeps keyboard focus inside the dialog while it covers the viewport
     * (default `true`); no effect with `contained`.
     ****************************************************/
    retainFocus?: boolean
    /*********************************************************
     * ⛔ `scrollable` a été RETIRÉ (#419) — ne pas le réintroduire.
     *
     * @description
     * La prop émettait une classe `origam-dialog--scrollable` qu'aucune règle
     * SCSS du dépôt ne ciblait, et la mise en page qu'elle prétendait activer
     * est déjà appliquée SANS condition (`.origam-card{overflow:hidden}` +
     * `.origam-card__content{overflow:auto}`). Elle était donc redondante, pas
     * seulement inerte : la passer, ou non, produisait exactement le même
     * rendu. Mesuré en navigateur réel, les deux relevés étant identiques
     * caractère pour caractère :
     *
     *     visible|visible|calc(100% - 48px)|430px|block|row
     *  // hidden|hidden|100%|430px|flex|column
     *  // auto|auto|100%|330px|flex|column
     *
     * @description
     * Le retrait ne change aucun rendu : la classe n'était lue par personne.
     *
     * @description
     * ⛔ Le défaut qu'un tel réglage aurait pu adresser est un sujet DISJOINT,
     * suivi par le ticket #563, et il n'a PAS été réglé ici : tout ce qui
     * déborde HORS de `.origam-card__content` — au premier chef le slot
     * `#asset`, rendu comme frère de ce bloc — devient inatteignable. Mesuré :
     * aucun ancêtre du contenu débordant n'est défilable, le document non plus
     * (`scrollStrategy: 'block'`), et 1219 px se retrouvent sous le bas du
     * viewport sans aucun moyen d'y accéder. La carte n'est pas tronquée à sa
     * propre frontière — elle GRANDIT ; c'est `.origam-overlay__content`
     * (`overflow: visible`) qui la laisse déborder hors écran.
     ********************************************************/
    size?: TSize
    /*****************************************************
     * closeLabel
     *
     * @description
     * Accessible label of the header close button, as a locale key or plain
     * text. Defaults to `origam.close`.
     ****************************************************/
    closeLabel?: string
}

/** Emits fired by `<OrigamDialog>` — v-model on the open state, outside
 *  click bubbling, and the `isRead` lifecycle hook that fires the first
 *  time the dialog body becomes visible (used for the "mark as read"
 *  pattern on terms-of-service / consent dialogs). */
export interface IDialogEmits extends ICommonsComponentEmits, IClickOutsideEmits {
    /*********************************************************
     * isRead
     *
     * @description
     * Fired the first time the bottom of the dialog content intersects the viewport (scroll-to-read
     * pattern for ToS / consent dialogs). Payload is always true.
     ********************************************************/
    (e: 'isRead', value: boolean): void
}

/*********************************************************
 * IDialogSlots
 *
 * @description
 * Slots of `<OrigamDialog>`: the activator, the dialog content and the
 * sections of its card.
 *
 * @remarks
 * The card slots are re-exposed under the dialog's own hyphenated
 * names. `activator` forwards only `props`, not the overlay's
 * `isActive`, as the template does.
 ********************************************************/
export interface IDialogSlots {
    /*****************************************************
     * activator
     *
     * @description
     * Element that opens the dialog; bind the received `props` on it.
     ****************************************************/
    activator?: (data: { props: Record<string, unknown> }) => any
    /*****************************************************
     * default
     *
     * @description
     * Replaces the whole dialog content; receives `isActive`.
     ****************************************************/
    default?: (data: { isActive: boolean }) => any
    /*****************************************************
     * loader
     *
     * @description
     * Replaces the loading indicator.
     ****************************************************/
    loader?: () => any
    /*****************************************************
     * header
     *
     * @description
     * Replaces the card header.
     ****************************************************/
    header?: () => any
    /*********************************************************
     * header-append
     *
     * @description
     * Content after the header text.
     ********************************************************/
    'header-append'?: () => any
    /*********************************************************
     * header-prepend
     *
     * @description
     * Content before the header text.
     ********************************************************/
    'header-prepend'?: () => any
    /*********************************************************
     * header-title
     *
     * @description
     * Title of the header; receives the id that labels the dialog.
     ********************************************************/
    'header-title'?: (data: { titleId: string }) => any
    /*********************************************************
     * header-subtitle
     *
     * @description
     * Subtitle of the header.
     ********************************************************/
    'header-subtitle'?: () => any
    /*********************************************************
     * header-content
     *
     * @description
     * Replaces the text block of the header.
     ********************************************************/
    'header-content'?: () => any
    /*****************************************************
     * asset
     *
     * @description
     * Media area of the card.
     ****************************************************/
    asset?: () => any
    /*****************************************************
     * text
     *
     * @description
     * Text section of the card.
     ****************************************************/
    text?: () => any
    /*****************************************************
     * content
     *
     * @description
     * Main content of the card.
     ****************************************************/
    content?: () => any
    /*****************************************************
     * footer
     *
     * @description
     * Footer of the card.
     ****************************************************/
    footer?: () => any
}
