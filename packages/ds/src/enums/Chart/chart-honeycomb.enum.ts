export enum CHART_HONEYCOMB_COLOR_MODE {
    /** Each series gets a distinct categorical color. */
    CATEGORICAL = 'categorical',
    /** Cell color encodes a continuous intensity value via a gradient scale. */
    HEATMAP = 'heatmap'
}

export enum CHART_HONEYCOMB_ORIENTATION {
    /** Hexagons are oriented with a vertex pointing upward. */
    POINTY_TOP = 'pointy-top',
    /** Hexagons are oriented with a flat edge at the top. */
    FLAT_TOP = 'flat-top'
}
