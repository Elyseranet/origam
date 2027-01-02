export enum FOCUS_LOCATION {
    /** Move focus to the next focusable item. */
    NEXT = 'next',
    /** Move focus to the previous focusable item. */
    PREV = 'prev',
    /** Move focus to the first focusable item. */
    FIRST = 'first',
    /** Move focus to the last focusable item. */
    LAST = 'last'
}

export enum CLIENT_POSITION {
    /** Vertical axis — maps to the clientY property of a pointer event. */
    Y = 'clientY',
    /** Horizontal axis — maps to the clientX property of a pointer event. */
    X = 'clientX'
}
