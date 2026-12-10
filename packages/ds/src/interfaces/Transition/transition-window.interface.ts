import type { ITransitionNoOriginProps } from './transition-no-origin.interface'

/*********************************************************
 * ITransitionWindowProps
 *
 * @description
 * `ITransitionNoOriginProps` moins `hideOnLeave` et `leaveAbsolute` — pour
 * les quatre `Window{X,Y}{,Reverse}Translate`, qui passent par
 * `useWindowTransition`.
 *
 * @description
 * ⛔ Ce composable-la ne lit NI l'une NI l'autre : ses hooks font du suivi de
 * HAUTEUR (mesurer et figer la boite du conteneur pendant la transition).
 * Ce sont ceux de `useCssTransition` qui portent `hideOnLeave` et
 * `leaveAbsolute` — d'ou `ExpandX`/`ExpandY`/`Fade`, qui passent par lui,
 * gardent les deux props.
 *
 * @description
 * Les declarer sur les quatre Window etait donc une promesse que rien ne
 * tenait. Verifie le 2026-09-06 : les deux noms n'apparaissent nulle part
 * dans `windowTransition.composable.ts`, hors commentaire. Issue #550,
 * critere C1.
 *
 * @description
 * ⛔ CE `Omit` A ETE NEUTRALISE PENDANT DEUX SEMAINES par une SECONDE
 * declaration du meme nom, plus haut dans CE fichier
 * (`interface ITransitionWindowProps extends ITransitionProps { window?:
 * IWindowProvide }`). La fusion de declarations d'interfaces de TypeScript
 * REUNIT les clauses `extends` de toutes les declarations homonymes : le
 * type resultant reportait donc `origin`, `hideOnLeave` et `leaveAbsolute`
 * malgre le `Omit`, et le litteral `{origin, hideOnLeave, leaveAbsolute}`
 * compilait sans une erreur. Verifie par sonde `tsc --strict` isolee.
 * La declaration parasite a ete supprimee le 2026-09-07 ; elle portait au
 * passage un prop `window` que rien ne lisait — `useWindowTransition`
 * recupere le contexte par `inject(ORIGAM_WINDOW_KEY)`, jamais par les
 * props. Issue #550, critere C7.
 *
 * ⛔ NE PAS reintroduire une seconde declaration de ce nom : un `Omit`
 * n'est pas defendu contre la fusion, et rien ne signale la collision.
 ********************************************************/
export interface ITransitionWindowProps extends Omit<ITransitionNoOriginProps, 'hideOnLeave' | 'leaveAbsolute'> {}
