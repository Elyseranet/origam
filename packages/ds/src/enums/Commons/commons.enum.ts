export enum FOCUS_LOCATION {
    /*********************************************************
     * NEXT
     *
     * @description
     * Move focus to the next focusable item.
     ********************************************************/
    NEXT = 'next',
    /*********************************************************
     * PREV
     *
     * @description
     * Move focus to the previous focusable item.
     ********************************************************/
    PREV = 'prev',
    /*********************************************************
     * FIRST
     *
     * @description
     * Move focus to the first focusable item.
     ********************************************************/
    FIRST = 'first',
    /*********************************************************
     * LAST
     *
     * @description
     * Move focus to the last focusable item.
     ********************************************************/
    LAST = 'last'
}

export enum CLIENT_POSITION {
    /*********************************************************
     * Y
     *
     * @description
     * Vertical axis — maps to the clientY property of a pointer event.
     ********************************************************/
    Y = 'clientY',
    /*********************************************************
     * X
     *
     * @description
     * Horizontal axis — maps to the clientX property of a pointer event.
     ********************************************************/
    X = 'clientX'
}
