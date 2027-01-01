/*********************************************************
 * DATA_LIST_MODE
 *
 * @description
 * Layout of `<OrigamDataList>`: `avatar` (default) stacks a title above its
 * text rows, `kv` is a table with the key on the left and the value on the
 * right.
 *
 * @remarks
 * `avatar` is the `<dl>` layout (`<dt>` title, `<dd>` rows), default for
 * backwards compatibility.
 ********************************************************/
export enum DATA_LIST_MODE {
    /*********************************************************
     * AVATAR
     *
     * @description
     * Title above text rows.
     ********************************************************/
    AVATAR = 'avatar',
    /*********************************************************
     * KV
     *
     * @description
     * Table with the key on the left and the value on the right.
     ********************************************************/
    KV = 'kv'
}
