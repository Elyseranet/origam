export enum CHART_HONEYCOMB_COLOR_MODE {
    /*********************************************************
     * CATEGORICAL
     *
     * @description
     * Each series gets a distinct categorical color.
     ********************************************************/
    CATEGORICAL = 'categorical',
    /*********************************************************
     * HEATMAP
     *
     * @description
     * Cell color encodes a continuous intensity value via a gradient scale.
     ********************************************************/
    HEATMAP = 'heatmap'
}

export enum CHART_HONEYCOMB_ORIENTATION {
    /*********************************************************
     * POINTY_TOP
     *
     * @description
     * Hexagons are oriented with a vertex pointing upward.
     ********************************************************/
    POINTY_TOP = 'pointy-top',
    /*********************************************************
     * FLAT_TOP
     *
     * @description
     * Hexagons are oriented with a flat edge at the top.
     ********************************************************/
    FLAT_TOP = 'flat-top'
}
