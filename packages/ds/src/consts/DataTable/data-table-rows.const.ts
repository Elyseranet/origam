/*********************************************************
 * DATA_TABLE_ROWS_SLOT_NAMES
 *
 * @description
 * Slot names `<OrigamDataTable>` relays verbatim down to
 * `<OrigamDataTableRows>`, which owns the loading / empty / per-row
 * rendering. `data-table-group` and `data-table-select` travel one hop
 * further, to `<OrigamDataTableGroupHeaderRow>`.
 *
 * @description
 * They are listed rather than inferred because the relay is an
 * INTERSECTION: only a name a descendant actually renders is worth
 * forwarding, and a `v-for` over `$slots` would also push `top` /
 * `bottom` / `thead` — names `<OrigamDataTableRows>` does not declare —
 * into its `$slots`.
 ********************************************************/
export const DATA_TABLE_ROWS_SLOT_NAMES = [
    /*********************************************************
     * 'loading'
     *
     * @description
     * The loading slot, forwarded by the data table to its rows.
     ********************************************************/
    'loading',
    /*********************************************************
     * 'no-data'
     *
     * @description
     * The no-data slot, forwarded by the data table to its rows.
     ********************************************************/
    'no-data',
    /*********************************************************
     * 'item'
     *
     * @description
     * The item slot, forwarded by the data table to its rows.
     ********************************************************/
    'item',
    /*********************************************************
     * 'group-header'
     *
     * @description
     * The group-header slot, forwarded by the data table to its rows.
     ********************************************************/
    'group-header',
    /*********************************************************
     * 'expanded-row'
     *
     * @description
     * The expanded-row slot, forwarded by the data table to its rows.
     ********************************************************/
    'expanded-row',
    /*********************************************************
     * 'data-table-group'
     *
     * @description
     * The data-table-group slot, forwarded by the data table to its rows.
     ********************************************************/
    'data-table-group',
    /*********************************************************
     * 'data-table-select'
     *
     * @description
     * The data-table-select slot, forwarded by the data table to its rows.
     ********************************************************/
    'data-table-select'
] as const
