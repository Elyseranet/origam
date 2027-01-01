import { h } from 'vue'
import { OrigamClassIcon } from '../../components/Icon/index'
import type { IIconAliases, IIconSet } from '../../interfaces/Icon/icon.interface'

export const MDI: IIconSet = {
    // The MDI font CSS exposes each glyph as `.mdi-<name>` (e.g. `.mdi-magnify`).
    // Consumers may pass either the bare name (`magnify`) — as is the case when
    // an `mdi:` prefix has been stripped by the icon resolver — or the already-
    // prefixed form (`mdi-magnify`, as found in MDI_ALIASES below). We
    // normalise to always emit the `mdi-` class so the font renders.
    component: (props: any) => h(OrigamClassIcon, {
        ...props,
        icon: typeof props.icon === 'string' && !props.icon.startsWith('mdi-')
            ? `mdi-${props.icon}`
            : props.icon,
        class: 'mdi'
    })
}

/*********************************************************
 * MDI_CORE_ALIASES
 *
 * @description
 * Semantic icon aliases (`$close`, `$loading`, ...) used by the
 * components, mapped to Material Design Icons.
 *
 * @remarks
 * Kept apart from the 7 000-entry `MDI_ICONS` enum so the lightweight entry
 * (`createOrigamCore`) carries them without it.
 *
 * The four statuses are set by the components themselves (`useStatus`): they are
 * SVG paths so they show without the MDI font (#2098). Paths from @mdi/js 7.4.47
 * (Apache-2.0), see ATTRIBUTION.md.
 ********************************************************/
export const MDI_CORE_ALIASES: IIconAliases = {
    collapse: 'mdi-chevron-up',
    complete: 'mdi-check',
    cancel: 'mdi-close-circle',
    close: 'mdi-close',
    delete: 'mdi-close-circle',
    clear: 'mdi-close-circle',
    success: 'M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z',
    info: 'M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    warning: 'M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    error: 'M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z',
    prev: 'mdi-chevron-left',
    next: 'mdi-chevron-right',
    checkboxOn: 'mdi-checkbox-marked',
    checkboxOff: 'mdi-checkbox-blank-outline',
    checkboxIndeterminate: 'mdi-minus-box',
    delimiter: 'mdi-circle',
    sortAsc: 'mdi-arrow-up',
    sortDesc: 'mdi-arrow-down',
    expand: 'mdi-chevron-down',
    menu: 'mdi-menu',
    subgroup: 'mdi-menu-down',
    dropdown: 'mdi-menu-down',
    radioOn: 'mdi-radiobox-marked',
    radioOff: 'mdi-radiobox-blank',
    edit: 'mdi-pencil',
    ratingEmpty: 'mdi-star-outline',
    ratingFull: 'mdi-star',
    ratingHalf: 'mdi-star-half-full',
    loading: 'mdi-cached',
    first: 'mdi-page-first',
    last: 'mdi-page-last',
    unfold: 'mdi-unfold-more-horizontal',
    file: 'mdi-paperclip',
    plus: 'mdi-plus',
    minus: 'mdi-minus',
    calendar: 'mdi-calendar',
    eyeDropper: 'mdi-eyedropper',
    eyeOff: 'mdi-eye-off-outline',
    eyeOn: 'mdi-eye-outline'
}
