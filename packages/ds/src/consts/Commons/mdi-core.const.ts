import { h } from 'vue'
import { OrigamClassIcon } from '../../components/Icon/index'
import type { IIconAliases, IIconSet } from '../../interfaces/Icon/icon.interface'

export const MDI: IIconSet = {
    // The MDI font CSS exposes each glyph as `.mdi-<name>` (e.g. `.mdi-magnify`).
    // Consumers may pass either the bare name (`magnify`) — as is the case when
    // an `mdi:` prefix has been stripped by the icon resolver — or the already-
    // prefixed form (`mdi-magnify`, as found in MDI_ALIASES below). We
    // normalise to always emit the `mdi-` class so the font renders.
    /*********************************************************
     * component
     *
     * @description
     * Renders an MDI font icon, adding the mdi- prefix to bare names.
     ********************************************************/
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
    /*********************************************************
     * collapse
     *
     * @description
     * Icon alias for collapsing.
     ********************************************************/
    collapse: 'mdi-chevron-up',
    /*********************************************************
     * complete
     *
     * @description
     * Icon alias for a completed step.
     ********************************************************/
    complete: 'mdi-check',
    /*********************************************************
     * cancel
     *
     * @description
     * Icon alias for cancelling.
     ********************************************************/
    cancel: 'mdi-close-circle',
    /*********************************************************
     * close
     *
     * @description
     * Icon alias for closing.
     ********************************************************/
    close: 'mdi-close',
    /*********************************************************
     * delete
     *
     * @description
     * Icon alias for deleting.
     ********************************************************/
    delete: 'mdi-close-circle',
    /*********************************************************
     * clear
     *
     * @description
     * Icon alias for clearing a field.
     ********************************************************/
    clear: 'mdi-close-circle',
    /*********************************************************
     * success
     *
     * @description
     * Icon alias for success messages.
     ********************************************************/
    success: 'M12 2C6.5 2 2 6.5 2 12S6.5 22 12 22 22 17.5 22 12 17.5 2 12 2M10 17L5 12L6.41 10.59L10 14.17L17.59 6.58L19 8L10 17Z',
    /*********************************************************
     * info
     *
     * @description
     * Icon alias for information messages.
     ********************************************************/
    info: 'M13,9H11V7H13M13,17H11V11H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    /*********************************************************
     * warning
     *
     * @description
     * Icon alias for warning messages.
     ********************************************************/
    warning: 'M13,13H11V7H13M13,17H11V15H13M12,2A10,10 0 0,0 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2Z',
    /*********************************************************
     * error
     *
     * @description
     * Icon alias for error messages.
     ********************************************************/
    error: 'M12,2C17.53,2 22,6.47 22,12C22,17.53 17.53,22 12,22C6.47,22 2,17.53 2,12C2,6.47 6.47,2 12,2M15.59,7L12,10.59L8.41,7L7,8.41L10.59,12L7,15.59L8.41,17L12,13.41L15.59,17L17,15.59L13.41,12L17,8.41L15.59,7Z',
    /*********************************************************
     * prev
     *
     * @description
     * Icon alias for going to the previous item.
     ********************************************************/
    prev: 'mdi-chevron-left',
    /*********************************************************
     * next
     *
     * @description
     * Icon alias for going to the next item.
     ********************************************************/
    next: 'mdi-chevron-right',
    /*********************************************************
     * checkboxOn
     *
     * @description
     * Icon alias for a checked checkbox.
     ********************************************************/
    checkboxOn: 'mdi-checkbox-marked',
    /*********************************************************
     * checkboxOff
     *
     * @description
     * Icon alias for an unchecked checkbox.
     ********************************************************/
    checkboxOff: 'mdi-checkbox-blank-outline',
    /*********************************************************
     * checkboxIndeterminate
     *
     * @description
     * Icon alias for an indeterminate checkbox.
     ********************************************************/
    checkboxIndeterminate: 'mdi-minus-box',
    /*********************************************************
     * delimiter
     *
     * @description
     * Icon alias for slide delimiters.
     ********************************************************/
    delimiter: 'mdi-circle',
    /*********************************************************
     * sortAsc
     *
     * @description
     * Icon alias for ascending sort.
     ********************************************************/
    sortAsc: 'mdi-arrow-up',
    /*********************************************************
     * sortDesc
     *
     * @description
     * Icon alias for descending sort.
     ********************************************************/
    sortDesc: 'mdi-arrow-down',
    /*********************************************************
     * expand
     *
     * @description
     * Icon alias for expanding.
     ********************************************************/
    expand: 'mdi-chevron-down',
    /*********************************************************
     * menu
     *
     * @description
     * Icon alias for opening a menu.
     ********************************************************/
    menu: 'mdi-menu',
    /*********************************************************
     * subgroup
     *
     * @description
     * Icon alias for opening a subgroup.
     ********************************************************/
    subgroup: 'mdi-menu-down',
    /*********************************************************
     * dropdown
     *
     * @description
     * Icon alias for dropdowns.
     ********************************************************/
    dropdown: 'mdi-menu-down',
    /*********************************************************
     * radioOn
     *
     * @description
     * Icon alias for a selected radio button.
     ********************************************************/
    radioOn: 'mdi-radiobox-marked',
    /*********************************************************
     * radioOff
     *
     * @description
     * Icon alias for an unselected radio button.
     ********************************************************/
    radioOff: 'mdi-radiobox-blank',
    /*********************************************************
     * edit
     *
     * @description
     * Icon alias for editing.
     ********************************************************/
    edit: 'mdi-pencil',
    /*********************************************************
     * ratingEmpty
     *
     * @description
     * Icon alias for an empty rating item.
     ********************************************************/
    ratingEmpty: 'mdi-star-outline',
    /*********************************************************
     * ratingFull
     *
     * @description
     * Icon alias for a full rating item.
     ********************************************************/
    ratingFull: 'mdi-star',
    /*********************************************************
     * ratingHalf
     *
     * @description
     * Icon alias for a half rating item.
     ********************************************************/
    ratingHalf: 'mdi-star-half-full',
    /*********************************************************
     * loading
     *
     * @description
     * Icon alias for loading.
     ********************************************************/
    loading: 'mdi-cached',
    /*********************************************************
     * first
     *
     * @description
     * Icon alias for going to the first page.
     ********************************************************/
    first: 'mdi-page-first',
    /*********************************************************
     * last
     *
     * @description
     * Icon alias for going to the last page.
     ********************************************************/
    last: 'mdi-page-last',
    /*********************************************************
     * unfold
     *
     * @description
     * Icon alias for unfolding.
     ********************************************************/
    unfold: 'mdi-unfold-more-horizontal',
    /*********************************************************
     * file
     *
     * @description
     * Icon alias for file attachments.
     ********************************************************/
    file: 'mdi-paperclip',
    /*********************************************************
     * plus
     *
     * @description
     * Icon alias for adding or increasing.
     ********************************************************/
    plus: 'mdi-plus',
    /*********************************************************
     * minus
     *
     * @description
     * Icon alias for removing or decreasing.
     ********************************************************/
    minus: 'mdi-minus',
    /*********************************************************
     * calendar
     *
     * @description
     * Icon alias for the calendar.
     ********************************************************/
    calendar: 'mdi-calendar',
    /*********************************************************
     * eyeDropper
     *
     * @description
     * Icon alias for the color eye dropper.
     ********************************************************/
    eyeDropper: 'mdi-eyedropper',
    /*********************************************************
     * eyeOff
     *
     * @description
     * Icon alias for a hidden value.
     ********************************************************/
    eyeOff: 'mdi-eye-off-outline',
    /*********************************************************
     * eyeOn
     *
     * @description
     * Icon alias for a visible value.
     ********************************************************/
    eyeOn: 'mdi-eye-outline'
}
