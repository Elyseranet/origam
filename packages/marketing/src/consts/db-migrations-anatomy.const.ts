/*********************************************************
 * db-migrations-anatomy — les zones ajoutées aux schémas d'anatomie (#1738).
 *
 * @description
 * [slug, md5 du schéma remplacé, nouvelles clés de `kind_extra.anatomy`].
 * L'empreinte laisse intacte une fiche déjà réécrite à la main.
 ********************************************************/
export const ANATOMY_ZONES_CHARTS: ReadonlyArray<readonly [slug: string, oldSvgMd5: string, patch: object]> = [
    [
        "chart-box-plot",
        "ce790d3606c70483286b231b51b0a21a",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"160\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"200\" y1=\"40\" x2=\"200\" y2=\"170\" stroke=\"var(--origam-color__border---default, #d1c4e9)\" stroke-width=\"1\"/>\n  <line x1=\"420\" y1=\"40\" x2=\"420\" y2=\"170\" stroke=\"var(--origam-color__border---default, #d1c4e9)\" stroke-width=\"1\"/>\n  <line x1=\"200\" y1=\"60\" x2=\"200\" y2=\"80\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <rect x=\"170\" y=\"80\" width=\"60\" height=\"60\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.15))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <line x1=\"170\" y1=\"110\" x2=\"230\" y2=\"110\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <line x1=\"200\" y1=\"140\" x2=\"200\" y2=\"160\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <line x1=\"185\" y1=\"60\" x2=\"215\" y2=\"60\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <line x1=\"185\" y1=\"160\" x2=\"215\" y2=\"160\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <circle cx=\"200\" cy=\"170\" r=\"4\" fill=\"var(--origam-color__feedback--danger---bg, #dc2626)\"/>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"200\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"200\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"110\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"114\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"200\" cy=\"60\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"200\" y=\"64\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"200\" cy=\"170\" r=\"9\" fill=\"var(--origam-color__feedback--danger---bg, #dc2626)\"/>\n  <text x=\"200\" y=\"174\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n\n  <rect x=\"44\" y=\"22\" width=\"612\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"34\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header: #title</text>\n  <circle cx=\"56\" cy=\"30\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"34\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <rect x=\"0\" y=\"216\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"224\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"248\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"243\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"247\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>",
            "svgViewBox": "0 0 700 274",
            "svgDesc": "Schematic showing a box, whiskers and outlier dot.",
            "legend": [
                {
                    "cls": ".origam-chart-box-plot",
                    "num": 1,
                    "slots": [
                        "tooltip",
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_box_plot.anatomy.root",
                    "descriptionFallback": "Root SVG element containing all box plots."
                },
                {
                    "cls": ".origam-chart-box-plot__box",
                    "num": 2,
                    "descriptionKey": "components.chart_box_plot.anatomy.box",
                    "descriptionFallback": "IQR rectangle from Q1 to Q3."
                },
                {
                    "cls": ".origam-chart-box-plot__median",
                    "num": 3,
                    "descriptionKey": "components.chart_box_plot.anatomy.median",
                    "descriptionFallback": "Horizontal line at the median (Q2)."
                },
                {
                    "cls": ".origam-chart-box-plot__whisker",
                    "num": 4,
                    "descriptionKey": "components.chart_box_plot.anatomy.whisker",
                    "descriptionFallback": "Vertical whisker lines extending from Q1/Q3 to min/max fences, plus cap segments."
                },
                {
                    "cls": ".origam-chart-box-plot__outlier",
                    "num": 5,
                    "descriptionKey": "components.chart_box_plot.anatomy.outlier",
                    "descriptionFallback": "Outlier dot circles rendered when showOutliers=true."
                },
                {
                    "cls": ".origam-chart-box-plot__header",
                    "num": 6,
                    "descriptionKey": "components.chart_box_plot.anatomy.header",
                    "descriptionFallback": "Header above the chart. Shows `title` and `subtitle`; the `#title` slot replaces both.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-chart-box-plot__empty",
                    "num": 7,
                    "descriptionKey": "components.chart_box_plot.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-bullet",
        "2646e8c62a2da8d121dc63e47df6c9cd",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"260\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"220\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"32\" y=\"30\" width=\"636\" height=\"20\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"350\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header (title + subtitle)</text>\n  <rect x=\"140\" y=\"62\" width=\"480\" height=\"22\" rx=\"2\" fill=\"rgba(239,68,68,0.25)\"/>\n  <rect x=\"140\" y=\"62\" width=\"200\" height=\"22\" rx=\"2\" fill=\"rgba(234,179,8,0.35)\"/>\n  <rect x=\"140\" y=\"62\" width=\"340\" height=\"22\" rx=\"2\" fill=\"rgba(34,197,94,0.30)\"/>\n  <rect x=\"140\" y=\"67\" width=\"260\" height=\"12\" rx=\"1\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.85\"/>\n  <line x1=\"400\" y1=\"56\" x2=\"400\" y2=\"88\" stroke=\"var(--origam-color__feedback--danger---bg, #ef4444)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <text x=\"32\" y=\"77\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\" text-anchor=\"start\">Revenue</text>\n  <rect x=\"140\" y=\"100\" width=\"480\" height=\"22\" rx=\"2\" fill=\"rgba(239,68,68,0.25)\"/>\n  <rect x=\"140\" y=\"100\" width=\"200\" height=\"22\" rx=\"2\" fill=\"rgba(234,179,8,0.35)\"/>\n  <rect x=\"140\" y=\"100\" width=\"340\" height=\"22\" rx=\"2\" fill=\"rgba(34,197,94,0.30)\"/>\n  <rect x=\"140\" y=\"105\" width=\"290\" height=\"12\" rx=\"1\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.85\"/>\n  <line x1=\"440\" y1=\"94\" x2=\"440\" y2=\"126\" stroke=\"var(--origam-color__feedback--danger---bg, #ef4444)\" stroke-width=\"3\" stroke-linecap=\"round\"/>\n  <text x=\"32\" y=\"115\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\" text-anchor=\"start\">Profit</text>\n  <line x1=\"140\" y1=\"148\" x2=\"620\" y2=\"148\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"140\" y=\"160\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">0</text>\n  <text x=\"260\" y=\"160\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">100</text>\n  <text x=\"380\" y=\"160\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">200</text>\n  <text x=\"500\" y=\"160\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">300</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"148\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"148\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"260\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"260\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"400\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__feedback--danger---bg, rgba(239,68,68,0.85))\"/>\n  <text x=\"400\" y=\"66\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"140\" cy=\"148\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"140\" y=\"152\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"48\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"42\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n\n  <rect x=\"0\" y=\"256\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"264\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"288\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"283\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"287\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>",
            "svgViewBox": "0 0 700 314",
            "svgDesc": "Schematic of the ChartBullet component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-bullet",
                    "num": 1,
                    "slots": [
                        "tooltip",
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_bullet.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid with areas: header / body / legend. role=\"figure\" + aria-label from title."
                },
                {
                    "cls": ".origam-chart__bullet-range",
                    "num": 2,
                    "descriptionKey": "components.chart_bullet.anatomy.range",
                    "descriptionFallback": "SVG <rect> for each qualitative range band. Fill driven by rangeColors palette or per-range color."
                },
                {
                    "cls": ".origam-chart__bullet-bar",
                    "num": 3,
                    "descriptionKey": "components.chart_bullet.anatomy.bar",
                    "descriptionFallback": "SVG <rect> for the actual-value bar. tabindex=\"0\" and role=\"button\" — keyboard activatable."
                },
                {
                    "cls": ".origam-chart__bullet-target",
                    "num": 4,
                    "descriptionKey": "components.chart_bullet.anatomy.target",
                    "descriptionFallback": "SVG <line> representing the target/goal tick. stroke-linecap: round."
                },
                {
                    "cls": ".origam-chart__bullet-axis-line",
                    "num": 5,
                    "descriptionKey": "components.chart_bullet.anatomy.axis",
                    "descriptionFallback": "SVG axis baseline and tick labels. Visible when showAxis=true."
                },
                {
                    "cls": ".origam-chart-bullet__header",
                    "num": 6,
                    "slots": [
                        "title"
                    ],
                    "descriptionKey": "components.chart_bullet.anatomy.header",
                    "descriptionFallback": "Title + subtitle block. Grid area: header. Rendered only when title or subtitle is provided."
                },
                {
                    "cls": ".origam-chart-bullet__empty",
                    "num": 7,
                    "descriptionKey": "components.chart_bullet.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-heatmap",
        "3877524dfc6c1cf0a93893e7f1b1cad3",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"32\" y=\"28\" width=\"636\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"350\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header (title + subtitle)</text>\n  <rect x=\"70\" y=\"52\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 10%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"156\" y=\"52\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 35%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"242\" y=\"52\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 60%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"328\" y=\"52\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 80%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"414\" y=\"52\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 95%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"70\" y=\"92\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 20%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"156\" y=\"92\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 55%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"242\" y=\"92\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 40%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"328\" y=\"92\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 75%, rgba(8,145,178,0.8))\"/>\n  <rect x=\"414\" y=\"92\" width=\"82\" height=\"36\" rx=\"2\" fill=\"color-mix(in srgb, rgba(239,68,68,0.8) 30%, rgba(8,145,178,0.8))\"/>\n  <text x=\"50\" y=\"74\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\">Mon</text>\n  <text x=\"50\" y=\"114\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\">Tue</text>\n  <text x=\"111\" y=\"142\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">9h</text>\n  <text x=\"197\" y=\"142\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">12h</text>\n  <rect x=\"70\" y=\"150\" width=\"426\" height=\"10\" rx=\"2\" fill=\"url(#origam-hm-grad)\"/>\n  <defs><linearGradient id=\"origam-hm-grad\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"rgba(8,145,178,0.8)\"/><stop offset=\"100%\" stop-color=\"rgba(239,68,68,0.8)\"/></linearGradient></defs>\n  <text x=\"70\" y=\"173\" font-size=\"7\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\">0</text>\n  <text x=\"496\" y=\"173\" font-size=\"7\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\">50</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"78\" cy=\"60\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"78\" y=\"64\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"94\" cy=\"74\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"94\" y=\"78\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"111\" cy=\"142\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"111\" y=\"146\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"78\" cy=\"155\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"78\" y=\"159\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n\n  <rect x=\"0\" y=\"236\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"244\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"268\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"263\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"267\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>",
            "svgViewBox": "0 0 700 294",
            "svgDesc": "Schematic of the ChartHeatmap component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-heatmap",
                    "num": 1,
                    "slots": [
                        "tooltip"
                    ],
                    "descriptionKey": "components.chart_heatmap.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid with areas: header / body. role=\"figure\" + aria-label from title."
                },
                {
                    "cls": ".origam-chart__heatmap-cell",
                    "num": 2,
                    "descriptionKey": "components.chart_heatmap.anatomy.cell",
                    "descriptionFallback": "SVG <rect> for each data cell. Fill is CSS color-mix interpolated between colorRange endpoints. tabindex=\"0\" + role=\"button\"."
                },
                {
                    "cls": ".origam-chart__heatmap-axis-label--y",
                    "num": 3,
                    "descriptionKey": "components.chart_heatmap.anatomy.y_label",
                    "descriptionFallback": "Y-axis row labels (left side). Hidden when showAxis=false."
                },
                {
                    "cls": ".origam-chart__heatmap-axis-label--x",
                    "num": 4,
                    "descriptionKey": "components.chart_heatmap.anatomy.x_label",
                    "descriptionFallback": "X-axis column labels (bottom). Hidden when showAxis=false."
                },
                {
                    "cls": ".origam-chart__heatmap-gradient-legend",
                    "num": 5,
                    "descriptionKey": "components.chart_heatmap.anatomy.gradient_legend",
                    "descriptionFallback": "Inline SVG gradient bar with min/max value labels. Visible when showGradientLegend=true and legendPosition is top or bottom."
                },
                {
                    "cls": ".origam-chart-heatmap__header",
                    "num": 6,
                    "slots": [
                        "title"
                    ],
                    "descriptionKey": "components.chart_heatmap.anatomy.header",
                    "descriptionFallback": "Title and subtitle block. Rendered only when title or subtitle is provided."
                },
                {
                    "cls": ".origam-chart-heatmap__empty",
                    "num": 7,
                    "descriptionKey": "components.chart_heatmap.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-honeycomb",
        "d5414e3e6d2a0622862000f8049c292e",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"260\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"220\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"32\" y=\"28\" width=\"636\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"350\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header (title)</text>\n  <polygon points=\"140,95 165,81 190,95 190,122 165,136 140,122\" fill=\"var(--origam-color__action--primary---bg, rgba(124,58,237,0.8))\" stroke=\"var(--origam-color__surface---raised,#fff)\" stroke-width=\"2\"/>\n  <text x=\"165\" y=\"110\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"'JetBrains Mono',monospace\">A</text>\n  <polygon points=\"193,95 218,81 243,95 243,122 218,136 193,122\" fill=\"var(--origam-color__feedback--success---bg, rgba(34,197,94,0.8))\" stroke=\"var(--origam-color__surface---raised,#fff)\" stroke-width=\"2\"/>\n  <text x=\"218\" y=\"110\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"'JetBrains Mono',monospace\">B</text>\n  <polygon points=\"246,95 271,81 296,95 296,122 271,136 246,122\" fill=\"var(--origam-color__feedback--warning---bg, rgba(234,179,8,0.8))\" stroke=\"var(--origam-color__surface---raised,#fff)\" stroke-width=\"2\"/>\n  <text x=\"271\" y=\"110\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"'JetBrains Mono',monospace\">C</text>\n  <polygon points=\"166,136 191,122 216,136 216,163 191,177 166,163\" fill=\"var(--origam-color__feedback--danger---bg, rgba(239,68,68,0.8))\" stroke=\"var(--origam-color__surface---raised,#fff)\" stroke-width=\"2\"/>\n  <text x=\"191\" y=\"151\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"'JetBrains Mono',monospace\">D</text>\n  <polygon points=\"219,136 244,122 269,136 269,163 244,177 219,163\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.8))\" stroke=\"var(--origam-color__surface---raised,#fff)\" stroke-width=\"2\"/>\n  <text x=\"244\" y=\"151\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" dominant-baseline=\"middle\" font-family=\"'JetBrains Mono',monospace\">E</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"148\" cy=\"103\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"148\" y=\"107\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"165\" cy=\"115\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"165\" y=\"119\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"177\" cy=\"132\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"177\" y=\"136\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n\n  <rect x=\"0\" y=\"256\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"264\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"288\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"283\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"287\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>",
            "svgViewBox": "0 0 700 314",
            "svgDesc": "Schematic of the ChartHoneycomb component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-honeycomb",
                    "num": 1,
                    "slots": [
                        "tooltip",
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_honeycomb.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid with areas: header / body / legend. role=\"figure\" + aria-label from title."
                },
                {
                    "cls": ".origam-chart__honeycomb-tile",
                    "num": 2,
                    "descriptionKey": "components.chart_honeycomb.anatomy.tile",
                    "descriptionFallback": "SVG <polygon> for each tile. Points computed from tileSize, col/row index and orientation. tabindex=\"0\" + role=\"button\"."
                },
                {
                    "cls": ".origam-chart__honeycomb-label",
                    "num": 3,
                    "slots": [
                        "tile-label"
                    ],
                    "descriptionKey": "components.chart_honeycomb.anatomy.label",
                    "descriptionFallback": "Text centred at the tile's (cx, cy). Shows name or formatted value. Hidden when showLabel=false."
                },
                {
                    "cls": ".origam-chart__honeycomb-tile--active",
                    "num": 4,
                    "descriptionKey": "components.chart_honeycomb.anatomy.tile_active",
                    "descriptionFallback": "BEM modifier applied on hover/focus — adds brightness filter."
                },
                {
                    "cls": ".origam-chart-honeycomb__header",
                    "num": 5,
                    "slots": [
                        "title"
                    ],
                    "descriptionKey": "components.chart_honeycomb.anatomy.header",
                    "descriptionFallback": "Title and subtitle block. Rendered only when title or subtitle is provided."
                },
                {
                    "cls": ".origam-chart-honeycomb__empty",
                    "num": 6,
                    "descriptionKey": "components.chart_honeycomb.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-map",
        "e6a1b4647264b3c200e599ea83ca9fc9",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"32\" y=\"28\" width=\"636\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"350\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header (title + subtitle)</text>\n  <rect x=\"32\" y=\"50\" width=\"636\" height=\"120\" rx=\"3\" fill=\"rgba(8,145,178,0.05)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <ellipse cx=\"200\" cy=\"100\" rx=\"50\" ry=\"30\" fill=\"color-mix(in srgb,rgba(239,68,68,0.7) 80%,rgba(8,145,178,0.7))\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"0.5\"/>\n  <ellipse cx=\"310\" cy=\"90\" rx=\"60\" ry=\"35\" fill=\"color-mix(in srgb,rgba(239,68,68,0.7) 40%,rgba(8,145,178,0.7))\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"0.5\"/>\n  <ellipse cx=\"430\" cy=\"110\" rx=\"40\" ry=\"28\" fill=\"color-mix(in srgb,rgba(239,68,68,0.7) 65%,rgba(8,145,178,0.7))\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"0.5\"/>\n  <ellipse cx=\"540\" cy=\"95\" rx=\"45\" ry=\"30\" fill=\"rgba(0,0,0,0.08)\" stroke=\"rgba(0,0,0,0.2)\" stroke-width=\"0.5\"/>\n  <path d=\"M 200,100 Q 255,60 310,90\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\" fill=\"none\" opacity=\"0.7\" stroke-linecap=\"round\"/>\n  <circle cx=\"200\" cy=\"100\" r=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"310\" cy=\"90\" r=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <rect x=\"32\" y=\"178\" width=\"200\" height=\"10\" rx=\"2\" fill=\"url(#origam-map-grad-anatomy)\"/>\n  <defs><linearGradient id=\"origam-map-grad-anatomy\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0%\" stop-color=\"rgba(8,145,178,0.8)\"/><stop offset=\"100%\" stop-color=\"rgba(239,68,68,0.8)\"/></linearGradient></defs>\n  <text x=\"32\" y=\"200\" font-size=\"7\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\">0</text>\n  <text x=\"232\" y=\"200\" font-size=\"7\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\">500</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"40\" cy=\"58\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"40\" y=\"62\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"110\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"200\" y=\"114\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"540\" cy=\"105\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"540\" y=\"109\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"257\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"257\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"220\" cy=\"100\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\" opacity=\"0.8\"/>\n  <text x=\"220\" y=\"104\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"40\" cy=\"183\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"40\" y=\"187\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <rect x=\"0\" y=\"236\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"244\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"268\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"263\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"267\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>",
            "svgViewBox": "0 0 700 294",
            "svgDesc": "Schematic of the ChartMap component with 9 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-map",
                    "num": 1,
                    "slots": [
                        "tooltip"
                    ],
                    "descriptionKey": "components.chart_map.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid: header / body areas. role=\"figure\" + aria-label from title."
                },
                {
                    "cls": ".origam-chart__map-backdrop",
                    "num": 2,
                    "descriptionKey": "components.chart_map.anatomy.backdrop",
                    "descriptionFallback": "<g> rendering all country <path> elements. Built from WORLD_GEOGRAPHIC_DATA projected to 1000 × 500 via Mercator."
                },
                {
                    "cls": ".origam-chart__map-country--has-data",
                    "num": 3,
                    "descriptionKey": "components.chart_map.anatomy.country_has_data",
                    "descriptionFallback": "BEM modifier for countries with data. cursor: pointer + brightness filter on hover. tabindex=\"0\" + role=\"button\"."
                },
                {
                    "cls": ".origam-chart__map-country (no data)",
                    "num": 4,
                    "descriptionKey": "components.chart_map.anatomy.country_no_data",
                    "descriptionFallback": "Countries absent from the dataset. Fill = defaultCountryFill. cursor: default, not focusable."
                },
                {
                    "cls": ".origam-chart__map-route",
                    "num": 5,
                    "descriptionKey": "components.chart_map.anatomy.route",
                    "descriptionFallback": "Quadratic Bezier arc in flight-routes mode (M x1,y1 Q cx,cy x2,y2). Stroke width driven by log(value + 1) × 1.5."
                },
                {
                    "cls": ".origam-chart__map-node",
                    "num": 6,
                    "descriptionKey": "components.chart_map.anatomy.node",
                    "descriptionFallback": "Endpoint circles on each route, deduplicated. pointer-events: none."
                },
                {
                    "cls": ".origam-chart__map-gradient-legend",
                    "num": 7,
                    "descriptionKey": "components.chart_map.anatomy.gradient_legend",
                    "descriptionFallback": "Inline SVG gradient bar with min/max labels. Bottom-left corner of the SVG. Visible when showLegend=true and mode=choropleth."
                },
                {
                    "cls": ".origam-chart-map__header",
                    "num": 8,
                    "descriptionKey": "components.chart_map.anatomy.header",
                    "descriptionFallback": "Header above the chart. Shows `title` and `subtitle`; the `#title` slot replaces both.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-chart-map__empty",
                    "num": 9,
                    "descriptionKey": "components.chart_map.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-pareto",
        "73bb1f1cccc99569e5523c9e2476a9dd",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"668\" height=\"224\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"32\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"700\">origam-chart-pareto ①</text>\n  <text x=\"350\" y=\"46\" font-size=\"8.5\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"sans-serif\">__header ②</text>\n  <rect x=\"24\" y=\"50\" width=\"660\" height=\"20\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"24\" y=\"76\" width=\"660\" height=\"152\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"40\" y=\"94\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">__body ③</text>\n  <rect x=\"64\" y=\"84\" width=\"8\" height=\"128\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" rx=\"1\"/>\n  <rect x=\"92\" y=\"104\" width=\"8\" height=\"108\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" rx=\"1\"/>\n  <rect x=\"120\" y=\"124\" width=\"8\" height=\"88\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" rx=\"1\"/>\n  <rect x=\"148\" y=\"144\" width=\"8\" height=\"68\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" rx=\"1\"/>\n  <rect x=\"176\" y=\"172\" width=\"8\" height=\"40\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" rx=\"1\"/>\n  <text x=\"130\" y=\"96\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__bar ④</text>\n  <polyline points=\"68,84 96,104 124,124 152,144 180,172\" stroke=\"var(--origam-color__feedback--danger---bg, #ef4444)\" stroke-width=\"2\" fill=\"none\" stroke-linecap=\"round\"/>\n  <circle cx=\"68\" cy=\"84\" r=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <circle cx=\"96\" cy=\"104\" r=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <circle cx=\"124\" cy=\"124\" r=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <circle cx=\"152\" cy=\"144\" r=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <circle cx=\"180\" cy=\"172\" r=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <text x=\"250\" y=\"128\" font-size=\"8\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\" font-family=\"'JetBrains Mono',monospace\">__line ⑤  __line-dot ⑥</text>\n  <line x1=\"24\" y1=\"228\" x2=\"684\" y2=\"228\" stroke=\"var(--origam-color__border---default, #d1d5db)\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"248\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__axis--x ⑦  |  __axis--y-left  __axis--y-right ⑧</text>\n  <rect x=\"200\" y=\"252\" width=\"300\" height=\"18\" rx=\"2\" fill=\"var(--origam-color__surface---sunken, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"264\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-chart-legend (grid-area: legend)</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"274\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"261\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"265\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <rect x=\"0\" y=\"276\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"284\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"308\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"303\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"307\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>",
            "svgViewBox": "0 0 700 334",
            "svgDesc": "Schematic of the ChartPareto component with 10 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-pareto",
                    "num": 1,
                    "slots": [
                        "tooltip"
                    ],
                    "descriptionKey": "components.chart_pareto.anatomy.root",
                    "descriptionFallback": "Root wrapper. CSS grid: header / body / legend rows."
                },
                {
                    "cls": ".origam-chart-pareto__header",
                    "num": 2,
                    "descriptionKey": "components.chart_pareto.anatomy.header",
                    "descriptionFallback": "Optional title + subtitle block (grid-area: header). Hidden when neither title nor subtitle is set.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-chart-pareto__body",
                    "num": 3,
                    "descriptionKey": "components.chart_pareto.anatomy.body",
                    "descriptionFallback": "Plot area (grid-area: body). Contains the SVG and the empty-state slot."
                },
                {
                    "cls": ".origam-chart-pareto__bar",
                    "num": 4,
                    "descriptionKey": "components.chart_pareto.anatomy.bar",
                    "descriptionFallback": "One <rect> per datum, sorted descending. Keyboard-focusable (role=\"button\", tabindex=\"0\")."
                },
                {
                    "cls": ".origam-chart-pareto__line",
                    "num": 5,
                    "descriptionKey": "components.chart_pareto.anatomy.line",
                    "descriptionFallback": "SVG <path> tracing the cumulative percentage. Conditionally rendered when showLine=true."
                },
                {
                    "cls": ".origam-chart-pareto__line-dot",
                    "num": 6,
                    "descriptionKey": "components.chart_pareto.anatomy.line_dot",
                    "descriptionFallback": "Circle markers on the cumulative line, one per bar centre."
                },
                {
                    "cls": ".origam-chart-pareto__axis--x",
                    "num": 7,
                    "descriptionKey": "components.chart_pareto.anatomy.axis_x",
                    "descriptionFallback": "X-axis line + category tick marks and labels."
                },
                {
                    "cls": ".origam-chart-pareto__axis--y-left / --y-right",
                    "num": 8,
                    "descriptionKey": "components.chart_pareto.anatomy.axis_y",
                    "descriptionFallback": "Left Y-axis (values) and right Y-axis (cumulative %). Conditionally rendered when showLine=true."
                },
                {
                    "cls": ".origam-chart-legend",
                    "num": 9,
                    "slots": [
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_pareto.anatomy.legend",
                    "descriptionFallback": "Legend under the chart, one entry per item. The `#legend-item` slot replaces each entry."
                },
                {
                    "cls": ".origam-chart-pareto__empty",
                    "num": 10,
                    "descriptionKey": "components.chart_pareto.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-pictorial",
        "ab642d1ddefaaf9682d0e37dd8587ae1",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"260\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"668\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"32\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"700\">origam-chart-pictorial ①</text>\n  <rect x=\"24\" y=\"40\" width=\"660\" height=\"18\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"354\" y=\"52\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header ②</text>\n  <rect x=\"24\" y=\"64\" width=\"660\" height=\"140\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"40\" y=\"78\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">__body ③</text>\n  <g transform=\"translate(80, 80)\">\n    <text x=\"20\" y=\"0\" font-size=\"7\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__column ④</text>\n    <rect x=\"8\" y=\"6\" width=\"24\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\"/>\n    <rect x=\"8\" y=\"34\" width=\"24\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\"/>\n    <rect x=\"8\" y=\"62\" width=\"24\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n    <rect x=\"8\" y=\"90\" width=\"24\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n    <rect x=\"8\" y=\"118\" width=\"24\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n    <text x=\"20\" y=\"154\" font-size=\"7\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__axis-label</text>\n  </g>\n  <text x=\"160\" y=\"95\" font-size=\"7.5\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\" font-family=\"'JetBrains Mono',monospace\">__icon--empty ⑤</text>\n  <text x=\"160\" y=\"110\" font-size=\"7.5\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"'JetBrains Mono',monospace\">__icon--filled ⑥</text>\n  <text x=\"160\" y=\"125\" font-size=\"7.5\" fill=\"var(--origam-color__text---secondary, #6b7280)\" font-family=\"'JetBrains Mono',monospace\">__value-label ⑦</text>\n  <rect x=\"200\" y=\"228\" width=\"300\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__surface---sunken, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"239\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-chart-legend</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"254\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"236\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"240\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <rect x=\"0\" y=\"256\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"264\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"288\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"283\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"287\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>",
            "svgViewBox": "0 0 700 314",
            "svgDesc": "Schematic of the ChartPictorial component with 9 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-pictorial",
                    "num": 1,
                    "slots": [
                        "tooltip"
                    ],
                    "descriptionKey": "components.chart_pictorial.anatomy.root",
                    "descriptionFallback": "Root wrapper. CSS grid: header / body / legend rows."
                },
                {
                    "cls": ".origam-chart-pictorial__header",
                    "num": 2,
                    "descriptionKey": "components.chart_pictorial.anatomy.header",
                    "descriptionFallback": "Optional title + subtitle block.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-chart-pictorial__body",
                    "num": 3,
                    "descriptionKey": "components.chart_pictorial.anatomy.body",
                    "descriptionFallback": "Plot area hosting the SVG and the empty slot."
                },
                {
                    "cls": ".origam-chart-pictorial__column",
                    "num": 4,
                    "descriptionKey": "components.chart_pictorial.anatomy.column",
                    "descriptionFallback": "One column per data point. Keyboard-focusable (role=\"button\", tabindex=\"0\")."
                },
                {
                    "cls": ".origam-chart-pictorial__icon--empty",
                    "num": 5,
                    "descriptionKey": "components.chart_pictorial.anatomy.icon_empty",
                    "descriptionFallback": "Background (unfilled) icon slots filled with emptyIconColor."
                },
                {
                    "cls": ".origam-chart-pictorial__icon--filled",
                    "num": 6,
                    "descriptionKey": "components.chart_pictorial.anatomy.icon_filled",
                    "descriptionFallback": "Filled icon slots. In fill mode these use a <clipPath> for the thermometer effect."
                },
                {
                    "cls": ".origam-chart-pictorial__value-label",
                    "num": 7,
                    "descriptionKey": "components.chart_pictorial.anatomy.value_label",
                    "descriptionFallback": "Formatted value text rendered adjacent to the column when showLabel=true."
                },
                {
                    "cls": ".origam-chart-legend",
                    "num": 8,
                    "slots": [
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_pictorial.anatomy.legend",
                    "descriptionFallback": "Legend under the chart, one entry per item. The `#legend-item` slot replaces each entry."
                },
                {
                    "cls": ".origam-chart-pictorial__empty",
                    "num": 9,
                    "descriptionKey": "components.chart_pictorial.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chart-polar-bar",
        "a5a54e4b73800792bfc88a49dacf4762",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"668\" height=\"228\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"32\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"700\">origam-chart-polar-bar ①</text>\n  <rect x=\"24\" y=\"40\" width=\"660\" height=\"18\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"354\" y=\"52\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__header ②</text>\n  <rect x=\"24\" y=\"64\" width=\"660\" height=\"168\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"40\" y=\"78\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">__body ③</text>\n  <g transform=\"translate(350,148)\">\n    <path d=\"M0,-60 A60,60 0 0,1 58,-17 L29,-8 A30,30 0 0,0 0,-30 Z\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.9\"/>\n    <path d=\"M58,-17 A60,60 0 0,1 36,50 L18,25 A30,30 0 0,0 29,-8 Z\" fill=\"var(--origam-color__feedback--info---bg, #0ea5e9)\" opacity=\"0.9\"/>\n    <path d=\"M36,50 A60,60 0 0,1 -36,50 L-18,25 A30,30 0 0,0 18,25 Z\" fill=\"var(--origam-color__feedback--success---bg, #22c55e)\" opacity=\"0.9\"/>\n    <path d=\"M-36,50 A60,60 0 0,1 -58,-17 L-29,-8 A30,30 0 0,0 -18,25 Z\" fill=\"var(--origam-color__feedback--warning---bg, #f59e0b)\" opacity=\"0.9\"/>\n    <path d=\"M-58,-17 A60,60 0 0,1 0,-60 L0,-30 A30,30 0 0,0 -29,-8 Z\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\" opacity=\"0.9\"/>\n    <circle cx=\"0\" cy=\"0\" r=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  </g>\n  <text x=\"465\" y=\"100\" font-size=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"'JetBrains Mono',monospace\">origam-chart__polar-bar-wedge ④</text>\n  <text x=\"465\" y=\"114\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" font-family=\"'JetBrains Mono',monospace\">--active modifier on hover</text>\n  <text x=\"465\" y=\"132\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" font-family=\"'JetBrains Mono',monospace\">__polar-bar-category-label ⑤</text>\n  <text x=\"465\" y=\"146\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" font-family=\"'JetBrains Mono',monospace\">__polar-bar-value-label ⑥</text>\n  <rect x=\"200\" y=\"248\" width=\"300\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__surface---sunken, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"259\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-chart-legend</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"274\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"48\" cy=\"36\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"40\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"256\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"260\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <rect x=\"0\" y=\"276\" width=\"700\" height=\"58\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"284\" width=\"300\" height=\"38\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"34\" y=\"308\" font-size=\"13\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">empty state: #empty</text>\n  <circle cx=\"300\" cy=\"303\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"307\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>",
            "svgViewBox": "0 0 700 334",
            "svgDesc": "Schematic of the ChartPolarBar component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart-polar-bar",
                    "num": 1,
                    "slots": [
                        "tooltip"
                    ],
                    "descriptionKey": "components.chart_polar_bar.anatomy.root",
                    "descriptionFallback": "Root wrapper. CSS grid: header / body / legend rows."
                },
                {
                    "cls": ".origam-chart-polar-bar__header",
                    "num": 2,
                    "descriptionKey": "components.chart_polar_bar.anatomy.header",
                    "descriptionFallback": "Optional title + subtitle block.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-chart-polar-bar__body",
                    "num": 3,
                    "descriptionKey": "components.chart_polar_bar.anatomy.body",
                    "descriptionFallback": "Plot area containing the SVG and empty-state slot."
                },
                {
                    "cls": ".origam-chart__polar-bar-wedge",
                    "num": 4,
                    "descriptionKey": "components.chart_polar_bar.anatomy.wedge",
                    "descriptionFallback": "SVG <path> arc for one data point. Keyboard-focusable (role=\"button\", tabindex=\"0\"). Gets --active modifier on hover."
                },
                {
                    "cls": ".origam-chart__polar-bar-category-label",
                    "num": 5,
                    "descriptionKey": "components.chart_polar_bar.anatomy.category_label",
                    "descriptionFallback": "Category text anchored outside the outer radius. text-anchor driven by wedge midpoint quadrant."
                },
                {
                    "cls": ".origam-chart__polar-bar-value-label",
                    "num": 6,
                    "descriptionKey": "components.chart_polar_bar.anatomy.value_label",
                    "descriptionFallback": "Optional numeric value label inside the wedge. Hidden when angular space is insufficient (showValueLabel flag)."
                },
                {
                    "cls": ".origam-chart-legend",
                    "num": 7,
                    "slots": [
                        "legend-item"
                    ],
                    "descriptionKey": "components.chart_polar_bar.anatomy.legend",
                    "descriptionFallback": "Legend under the chart, one entry per item. The `#legend-item` slot replaces each entry."
                },
                {
                    "cls": ".origam-chart-polar-bar__empty",
                    "num": 8,
                    "descriptionKey": "components.chart_polar_bar.anatomy.empty",
                    "descriptionFallback": "Replaces the chart when `series` has no data. The `#empty` slot replaces the default \"no data\" text.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ]
]

export const ANATOMY_ZONES_FIELDS: ReadonlyArray<readonly [slug: string, oldSvgMd5: string, patch: object]> = [
    [
        "app-bar",
        "53c7956ab1bb85fc8ae5a908eec8b3b4",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"20\" width=\"668\" height=\"64\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"20\" width=\"60\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"76\" y=\"20\" width=\"480\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.18))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"556\" y=\"20\" width=\"128\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"24\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"46\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <circle cx=\"84\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"84\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"316\" y=\"57\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default (title / nav)</text>\n  <circle cx=\"564\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"564\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"620\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"16\" y=\"84\" width=\"668\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"24\" cy=\"88\" r=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"91.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"200\" y=\"112\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\">#content slot (progress bar, custom content)</text>\n  <line x1=\"16\" y1=\"28\" x2=\"4\" y2=\"16\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"60\" y=\"14\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-app-bar (header)</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"154\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>",
            "svgViewBox": "0 0 700 160",
            "svgDesc": "Schematic of the AppBar component with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-bar__img / #prepend",
                    "num": 1,
                    "descriptionKey": "components.app_bar.anatomy.prepend",
                    "descriptionFallback": "Prepend area. Hosts navigation icon, logo, or optional background image via #img slot.",
                    "slots": [
                        "img"
                    ]
                },
                {
                    "cls": "#default",
                    "num": 2,
                    "descriptionKey": "components.app_bar.anatomy.default",
                    "descriptionFallback": "Main content area forwarded to OrigamToolbar. Typically holds title text and spacers."
                },
                {
                    "cls": "#append",
                    "num": 3,
                    "descriptionKey": "components.app_bar.anatomy.append",
                    "descriptionFallback": "Trailing zone. Action icons, account avatar, search trigger."
                },
                {
                    "cls": "#content",
                    "num": 4,
                    "descriptionKey": "components.app_bar.anatomy.content",
                    "descriptionFallback": "Optional full-width content slot rendered below the bar row (e.g. a progress indicator)."
                },
                {
                    "cls": ".origam-app-bar",
                    "num": 5,
                    "slots": [
                        "append",
                        "prepend",
                        "title",
                        "content",
                        "default"
                    ],
                    "descriptionKey": "components.app-bar.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                }
            ]
        }
    ],
    [
        "checkbox",
        "71436ec8f6614f4b15511b5eea4424f7",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"120\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"50\" y=\"76\" width=\"40\" height=\"40\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <polyline points=\"58,97 68,108 82,84\" stroke=\"white\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/>\n  <rect x=\"110\" y=\"86\" width=\"220\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"220\" y=\"100\" font-size=\"12\" fill=\"var(--origam-color__text---primary, #1a0f3c)\" text-anchor=\"middle\" font-family=\"sans-serif\">Checkbox label</text>\n  <rect x=\"20\" y=\"130\" width=\"660\" height=\"20\" rx=\"3\" fill=\"none\"/>\n  <text x=\"360\" y=\"143\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"sans-serif\">Hint / validation messages</text>\n  <circle cx=\"28\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"70\" cy=\"70\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"70\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"220\" cy=\"80\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"220\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"360\" cy=\"134\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"360\" y=\"138\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"68\" cy=\"96\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"68\" y=\"100\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"350\" y=\"185\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">Checkbox wraps OrigamInput (frame) + OrigamCheckboxBtn (control)</text>\n\n  <rect x=\"34\" y=\"56\" width=\"620\" height=\"70\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"560\" cy=\"56\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"560\" y=\"60\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"573\" y=\"69\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the Checkbox component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-checkbox",
                    "num": 1,
                    "descriptionKey": "components.checkbox.anatomy.root",
                    "descriptionFallback": "Root element extending OrigamInput. Holds the label, hint and messages frame."
                },
                {
                    "cls": ".origam-checkbox-btn",
                    "num": 2,
                    "descriptionKey": "components.checkbox.anatomy.btn",
                    "descriptionFallback": "Visual checkbox control (OrigamCheckboxBtn). Contains the box and icon."
                },
                {
                    "cls": ".origam-selection-control__label",
                    "num": 3,
                    "descriptionKey": "components.checkbox.anatomy.label",
                    "descriptionFallback": "Text label. Bound via htmlFor to the hidden native <input>.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 4,
                    "descriptionKey": "components.checkbox.anatomy.details",
                    "descriptionFallback": "Messages/hint area. Hidden when hideDetails=true."
                },
                {
                    "cls": ".origam-selection-control__input",
                    "num": 5,
                    "descriptionKey": "components.checkbox.anatomy.input",
                    "descriptionFallback": "Hidden native <input type=\"checkbox\"> that carries the value for form submissions.",
                    "slots": [
                        "input"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 6,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.checkbox.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it."
                }
            ]
        }
    ],
    [
        "checkbox-btn",
        "c58727f72afcf57cb0bffd0219392743",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"24\" width=\"668\" height=\"96\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"16\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"700\">origam-checkbox-btn</text>\n  <rect x=\"32\" y=\"40\" width=\"636\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"100\" y=\"72\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-selection-control</text>\n  <rect x=\"300\" y=\"50\" width=\"44\" height=\"44\" rx=\"22\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.10))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"322\" y=\"76\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">icon</text>\n  <rect x=\"360\" y=\"60\" width=\"120\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__surface---sunken, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\"/>\n  <text x=\"420\" y=\"76\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #6b7280)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">label / #label</text>\n  <text x=\"350\" y=\"148\" font-size=\"8.5\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" text-anchor=\"middle\" font-family=\"sans-serif\">Delegates all selection logic to OrigamSelectionControl (trueIcon / falseIcon / indeterminateIcon)</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"174\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"292\" y=\"44\" width=\"60\" height=\"56\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"300\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"300\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"313\" y=\"127\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"446\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"446\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"182\" cy=\"69\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"182\" y=\"73\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"348\" cy=\"50\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"348\" y=\"54\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"480\" cy=\"60\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"480\" y=\"64\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the CheckboxBtn component — delegates to origam-selection-control.",
            "legend": [
                {
                    "cls": ".origam-checkbox-btn",
                    "num": 1,
                    "descriptionKey": "components.checkbox_btn.anatomy.root",
                    "descriptionFallback": "Root element. Hosts origam-selection-control and passes through computed classes and styles."
                },
                {
                    "cls": "origam-selection-control",
                    "num": 2,
                    "descriptionKey": "components.checkbox_btn.anatomy.selection_control",
                    "descriptionFallback": "The underlying selection primitive. Manages model binding, focus, keyboard, ARIA and icon display."
                },
                {
                    "cls": "icon (via #input slot)",
                    "num": 3,
                    "descriptionKey": "components.checkbox_btn.anatomy.icon",
                    "descriptionFallback": "Checkbox icon: falseIcon (unchecked) → trueIcon (checked) → indeterminateIcon (mixed). Swappable via the #input slot.",
                    "slots": [
                        "input"
                    ]
                },
                {
                    "cls": ".origam-selection-control__label",
                    "num": 4,
                    "descriptionKey": "components.checkbox_btn.anatomy.label",
                    "descriptionFallback": "Label text area. Replaces the label prop when the #label slot is used.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-selection-control__wrapper",
                    "num": 5,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.checkbox_btn.anatomy.wrapper_zone",
                    "descriptionFallback": "Wrapper of the input and the default slot."
                }
            ]
        }
    ],
    [
        "color-picker-field",
        "962027c5532454dfa9c1be08daba517c",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"315\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"299\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-color-picker-field</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"171\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"95.10000000000001\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"133.15\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"133.15\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">swatch</text>\n  <circle cx=\"133.15\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"133.15\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"184.7\" y=\"99\" width=\"54.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"212.14999999999998\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212.14999999999998\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"212.14999999999998\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"243.6\" y=\"99\" width=\"174\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"330.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"330.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <circle cx=\"330.6\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"330.6\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">input</text>\n  <circle cx=\"330.6\" cy=\"206\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"210\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"330.6\" y=\"229\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#colorSelection</text>\n  <rect x=\"421.6\" y=\"99\" width=\"54.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"449.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"449.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"449.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"480.5\" y=\"99\" width=\"48.2\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"504.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"504.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"504.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"532.7\" y=\"99\" width=\"88.4\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"576.9000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"576.9000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">chevron</text>\n  <circle cx=\"576.9000000000001\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"576.9000000000001\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"262.76666666666665\" y=\"246\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"259\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"263\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"353.34999999999997\" y=\"282\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 319",
            "svgDesc": "Schematic of the ColorPickerField with 15 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-color-picker-field",
                    "num": 1,
                    "descriptionKey": "components.color_picker_field.anatomy.root",
                    "descriptionFallback": "Root element — extends OrigamTextField with a colour swatch prefix."
                },
                {
                    "cls": ".origam-color-picker-field__swatch",
                    "num": 2,
                    "descriptionKey": "components.color_picker_field.anatomy.swatch",
                    "descriptionFallback": "Small coloured square inside the input prefix. Shows the current selected colour. Clicking opens the picker."
                },
                {
                    "cls": ".origam-text-field__input",
                    "num": 3,
                    "descriptionKey": "components.color_picker_field.anatomy.input",
                    "descriptionFallback": "Editable text input showing the colour value (hex string). Clearing triggers openOnClear if enabled."
                },
                {
                    "cls": ".origam-color-picker-field__chevron",
                    "num": 4,
                    "descriptionKey": "components.color_picker_field.anatomy.chevron",
                    "descriptionFallback": "Append icon indicating the dropdown can be opened."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 5,
                    "descriptionKey": "components.color_picker_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 6,
                    "descriptionKey": "components.color_picker_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 7,
                    "descriptionKey": "components.color_picker_field.anatomy.prepend_inner_zone",
                    "descriptionFallback": "Start of the field, inside its border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 8,
                    "descriptionKey": "components.color_picker_field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 9,
                    "descriptionKey": "components.color_picker_field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 10,
                    "descriptionKey": "components.color_picker_field.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 11,
                    "descriptionKey": "components.color_picker_field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 12,
                    "descriptionKey": "components.color_picker_field.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__append-inner",
                    "num": 13,
                    "descriptionKey": "components.color_picker_field.anatomy.append_inner_zone",
                    "descriptionFallback": "End of the field, inside its border.",
                    "slots": [
                        "appendInner"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 14,
                    "descriptionKey": "components.color_picker_field.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-color-picker-field__selection-text",
                    "num": 15,
                    "descriptionKey": "components.color_picker_field.anatomy.selection_text_zone",
                    "descriptionFallback": "Text of the selected colour.",
                    "slots": [
                        "colorSelection"
                    ]
                }
            ]
        }
    ],
    [
        "field",
        "04601ff10a89b19d65569f8a79a49430",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"283\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"267\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-field</text>\n  <rect x=\"12\" y=\"81\" width=\"676\" height=\"139\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"99\" width=\"95.10000000000001\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"63.550000000000004\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"63.550000000000004\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"63.550000000000004\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"115.10000000000001\" y=\"99\" width=\"54.9\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"142.55\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"142.55\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"142.55\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"174\" y=\"99\" width=\"306.5\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"327.25\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"327.25\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"327.25\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <text x=\"327.25\" y=\"150\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <circle cx=\"327.25\" cy=\"174\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"327.25\" y=\"178\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"327.25\" y=\"197\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">overlay</text>\n  <rect x=\"484.5\" y=\"99\" width=\"54.9\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"511.95\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"511.95\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"511.95\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"543.4\" y=\"99\" width=\"48.2\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"567.5\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"567.5\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"567.5\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"595.6\" y=\"99\" width=\"88.4\" height=\"111\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"639.8000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"639.8000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"639.8000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"36\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"36\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"86.9\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"86.9\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"86.9\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"237.33333333333334\" y=\"214\" width=\"225.33333333333334\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"350\" cy=\"227\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"231\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"350\" y=\"250\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 287",
            "svgDesc": "Schematic of the Field component with 10 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-field",
                    "num": 1,
                    "descriptionKey": "components.field.anatomy.root",
                    "descriptionFallback": "Root grid container. display: grid; grid-template-areas: \"prepend-inner field clear append-inner\"."
                },
                {
                    "cls": ".origam-field__overlay",
                    "num": 2,
                    "descriptionKey": "components.field.anatomy.overlay",
                    "descriptionFallback": "Interaction scrim (hover/focus ripple). pointer-events: none."
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 3,
                    "descriptionKey": "components.field.anatomy.prepend_inner",
                    "descriptionFallback": "Leading icon/avatar zone inside the field border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 4,
                    "descriptionKey": "components.field.anatomy.field",
                    "descriptionFallback": "Input area containing label, prefix, #default slot and suffix.",
                    "slots": [
                        "default",
                        "label"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 5,
                    "descriptionKey": "components.field.anatomy.clearable",
                    "descriptionFallback": "Clear icon button. Shown when clearable=true and field is dirty/focused.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__append-inner",
                    "num": 6,
                    "descriptionKey": "components.field.anatomy.append_inner",
                    "descriptionFallback": "Trailing icon/avatar zone inside the field border.",
                    "slots": [
                        "appendInner"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 7,
                    "descriptionKey": "components.field.anatomy.loader",
                    "descriptionFallback": "Progress bar at the bottom of the field. Rendered when loading is active and kind !== skeleton.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 8,
                    "descriptionKey": "components.field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 9,
                    "descriptionKey": "components.field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 10,
                    "descriptionKey": "components.field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                }
            ]
        }
    ],
    [
        "file-field",
        "df2d5f630970700e92e9cd0fe4cb0df6",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"402\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"386\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-file-field</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"186\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"95.10000000000001\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"133.15\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"133.15\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"184.7\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"212.14999999999998\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212.14999999999998\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"212.14999999999998\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"243.6\" y=\"99\" width=\"174\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"330.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"330.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <text x=\"330.6\" y=\"150\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"330.6\" cy=\"174\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"178\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">16</text>\n  <text x=\"330.6\" y=\"197\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#chip</text>\n  <circle cx=\"330.6\" cy=\"221\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"225\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">17</text>\n  <text x=\"330.6\" y=\"244\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#selection</text>\n  <rect x=\"421.6\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"449.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"449.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"449.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"480.5\" y=\"99\" width=\"48.2\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"504.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"504.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"504.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"532.7\" y=\"99\" width=\"88.4\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"576.9000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"576.9000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"544.9\" y=\"70\" width=\"70.2\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"556.9\" cy=\"81\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"556.9\" y=\"85\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">20</text>\n  <text x=\"569.9\" y=\"85\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#field</text>\n  <rect x=\"262.76666666666665\" y=\"261\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"274\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"278\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"353.34999999999997\" y=\"297\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>\n  <rect x=\"81.6\" y=\"320\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"169.51666666666665\" cy=\"333\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"169.51666666666665\" y=\"337\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">18</text>\n  <text x=\"169.51666666666665\" y=\"356\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"169.51666666666665\" y=\"371\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"265.43333333333334\" y=\"320\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"353.35\" cy=\"333\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.35\" y=\"337\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">19</text>\n  <text x=\"353.35\" y=\"356\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>\n  <rect x=\"449.26666666666665\" y=\"320\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"537.1833333333333\" cy=\"333\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"537.1833333333333\" y=\"337\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">21</text>\n  <text x=\"537.1833333333333\" y=\"356\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#counter</text>\n  <rect x=\"0\" y=\"406\" width=\"700\" height=\"170\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"412\" width=\"660\" height=\"156\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"36\" cy=\"428\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"432\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"52\" y=\"432\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-file-field__dragndrop </text>\n  <rect x=\"36\" y=\"446\" width=\"300\" height=\"112\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"52\" cy=\"464\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"468\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"68\" y=\"468\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#dropzone</text>\n  <circle cx=\"52\" cy=\"496\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"500\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"68\" y=\"500\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">icon, title, subtitle</text>\n  <rect x=\"356\" y=\"446\" width=\"308\" height=\"112\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"372\" cy=\"464\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"372\" y=\"468\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"388\" y=\"468\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">list #item</text>",
            "svgViewBox": "0 0 700 576",
            "svgDesc": "Schematic of the FileField component with 21 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-file-field",
                    "num": 1,
                    "descriptionKey": "components.file_field.anatomy.root",
                    "descriptionFallback": "Root element. Extends OrigamInput which itself renders an OrigamField with label, prepend/append zones, and clearable."
                },
                {
                    "cls": ".origam-file-field__dragndrop",
                    "num": 2,
                    "descriptionKey": "components.file_field.anatomy.dragndrop",
                    "descriptionFallback": "Drag-and-drop wrapper rendered when dropzone/dragndrop=true. Houses the <label> dropzone area and the file list below it."
                },
                {
                    "cls": ".origam-file-field__dropzone",
                    "num": 3,
                    "descriptionKey": "components.file_field.anatomy.dropzone",
                    "descriptionFallback": "<label> element acting as the drop target. Accepts drag events, triggers the hidden file input on click. Has --dragging modifier on dragover.",
                    "slots": [
                        "dropzone"
                    ]
                },
                {
                    "cls": ".origam-file-field__list",
                    "num": 4,
                    "descriptionKey": "components.file_field.anatomy.list",
                    "descriptionFallback": "Vertical list of OrigamFileFieldListItem cards shown below the field in list display mode.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-file-field__dropzone-icon / __dropzone-title / __dropzone-subtitle",
                    "num": 5,
                    "descriptionKey": "components.file_field.anatomy.dropzone_content",
                    "descriptionFallback": "Inner dropzone content zones: upload icon, primary title text, and secondary subtitle text."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 6,
                    "descriptionKey": "components.file_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 7,
                    "descriptionKey": "components.file_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 8,
                    "descriptionKey": "components.file_field.anatomy.prepend_inner_zone",
                    "descriptionFallback": "Start of the field, inside its border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 9,
                    "descriptionKey": "components.file_field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 10,
                    "descriptionKey": "components.file_field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 11,
                    "descriptionKey": "components.file_field.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 12,
                    "descriptionKey": "components.file_field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 13,
                    "descriptionKey": "components.file_field.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__append-inner",
                    "num": 14,
                    "descriptionKey": "components.file_field.anatomy.append_inner_zone",
                    "descriptionFallback": "End of the field, inside its border.",
                    "slots": [
                        "appendInner"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 15,
                    "descriptionKey": "components.file_field.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label",
                        "default"
                    ]
                },
                {
                    "cls": ".origam-file-field__selection",
                    "num": 16,
                    "descriptionKey": "components.file_field.anatomy.selection_zone",
                    "descriptionFallback": "One selected file, as a chip or a text item.",
                    "slots": [
                        "chip"
                    ]
                },
                {
                    "cls": ".origam-file-field__selection-text",
                    "num": 17,
                    "descriptionKey": "components.file_field.anatomy.selection_text_zone",
                    "descriptionFallback": "Text of the selected files.",
                    "slots": [
                        "selection"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 18,
                    "descriptionKey": "components.file_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 19,
                    "descriptionKey": "components.file_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 20,
                    "descriptionKey": "components.file_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "field"
                    ]
                },
                {
                    "cls": ".origam-counter",
                    "num": 21,
                    "descriptionKey": "components.file_field.anatomy.counter_zone",
                    "descriptionFallback": "Character or file counter in the details row.",
                    "slots": [
                        "counter"
                    ]
                }
            ]
        }
    ],
    [
        "file-field-list-item",
        "56b07e236d596d21e0f05c11d3e9de0f",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"30\" width=\"660\" height=\"100\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"28\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"42\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"40\" y=\"44\" width=\"60\" height=\"72\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f3eeff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"70\" y=\"83\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">icon</text>\n  <circle cx=\"48\" cy=\"52\" r=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"56\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"116\" y=\"44\" width=\"450\" height=\"72\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f9f5ff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"210\" y=\"64\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #3b1c6e)\" font-weight=\"600\" font-family=\"'JetBrains Mono',monospace\">document.docx</text>\n  <text x=\"210\" y=\"80\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #7e5fb0)\" font-family=\"'JetBrains Mono',monospace\">320 kB</text>\n  <rect x=\"136\" y=\"90\" width=\"410\" height=\"6\" rx=\"3\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.12))\"/>\n  <rect x=\"136\" y=\"90\" width=\"267\" height=\"6\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"124\" cy=\"52\" r=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"124\" y=\"56\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"340\" cy=\"95\" r=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"340\" y=\"99\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"580\" y=\"44\" width=\"72\" height=\"72\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f3eeff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"616\" y=\"83\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">remove</text>\n  <circle cx=\"588\" cy=\"52\" r=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"588\" y=\"56\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n",
            "svgViewBox": "0 0 700 160",
            "svgDesc": "Schematic of the list file item with 5 numbered parts: root <li>, icon, content column, progress bar, actions.",
            "legend": [
                {
                    "cls": ".origam-file-field-list-item",
                    "num": 1,
                    "descriptionKey": "components.file_field_list_item.anatomy.root",
                    "descriptionFallback": "Root <li> element. display: flex; align-items: center. Has background-color, border (1px solid), border-radius and padding from design tokens."
                },
                {
                    "cls": ".origam-file-field-list-item__icon",
                    "num": 2,
                    "descriptionKey": "components.file_field_list_item.anatomy.icon",
                    "descriptionFallback": "OrigamIcon rendered from the fileIcon prop. flex-shrink: 0; color from --origam-file-field-list-item__icon---color.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": ".origam-file-field-list-item__content",
                    "num": 3,
                    "descriptionKey": "components.file_field_list_item.anatomy.content",
                    "descriptionFallback": "Flex column: stacks __name, __meta and optional __progress. flex-grow: 1; min-width: 0 for truncation support."
                },
                {
                    "cls": ".origam-file-field-list-item__progress",
                    "num": 4,
                    "descriptionKey": "components.file_field_list_item.anatomy.progress",
                    "descriptionFallback": "OrigamProgress bar. Rendered only when the progress prop is a number. height: 4px; rounded; has margin-top from token."
                },
                {
                    "cls": ".origam-file-field-list-item__actions",
                    "num": 5,
                    "descriptionKey": "components.file_field_list_item.anatomy.actions",
                    "descriptionFallback": "Flex row of action buttons. flex-shrink: 0. Contains the remove OrigamBtn (elevation=\"none\", size=\"small\")."
                }
            ]
        }
    ],
    [
        "number-field",
        "6774fceffe7e9fa3fddbf33242969863",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"432\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"416\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-number-field</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"216\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"54.9\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"113.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"113.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"113.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"144.5\" y=\"99\" width=\"266.4\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"277.7\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"277.7\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"277.7\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"277.7\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"277.7\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"277.7\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <rect x=\"414.9\" y=\"99\" width=\"54.9\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"442.34999999999997\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"442.34999999999997\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"442.34999999999997\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"473.79999999999995\" y=\"99\" width=\"48.2\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"497.9\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"497.9\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"497.9\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"526\" y=\"99\" width=\"95.10000000000001\" height=\"188\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"573.55\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"573.55\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"573.55\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#increment</text>\n  <text x=\"573.55\" y=\"150\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#decrement</text>\n  <text x=\"573.55\" y=\"165\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <text x=\"573.55\" y=\"180\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <circle cx=\"573.55\" cy=\"204\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"573.55\" y=\"208\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"573.55\" y=\"227\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">increment</text>\n  <circle cx=\"573.55\" cy=\"251\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"573.55\" y=\"255\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"573.55\" y=\"274\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">decrement</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"544.9\" y=\"70\" width=\"70.2\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"556.9\" cy=\"81\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"556.9\" y=\"85\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">17</text>\n  <text x=\"569.9\" y=\"85\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#field</text>\n  <rect x=\"262.76666666666665\" y=\"291\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"304\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"308\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"353.34999999999997\" y=\"327\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>\n  <rect x=\"81.6\" y=\"350\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"169.51666666666665\" cy=\"363\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"169.51666666666665\" y=\"367\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"169.51666666666665\" y=\"386\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">messages</text>\n  <rect x=\"265.43333333333334\" y=\"350\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"353.35\" cy=\"363\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.35\" y=\"367\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"353.35\" y=\"386\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"353.35\" y=\"401\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"449.26666666666665\" y=\"350\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"537.1833333333333\" cy=\"363\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"537.1833333333333\" y=\"367\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">16</text>\n  <text x=\"537.1833333333333\" y=\"386\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>",
            "svgViewBox": "0 0 700 436",
            "svgDesc": "Schematic of the NumberField component with 17 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-number-field",
                    "num": 1,
                    "descriptionKey": "components.number_field.anatomy.root",
                    "descriptionFallback": "Root OrigamField container. Holds the label, input area, and details zone."
                },
                {
                    "cls": ".origam-messages (details slot)",
                    "num": 2,
                    "descriptionKey": "components.number_field.anatomy.messages",
                    "descriptionFallback": "Details zone below the field — renders hint, error messages, and counter."
                },
                {
                    "cls": ".origam-number-field__control",
                    "num": 3,
                    "slots": [
                        "increment",
                        "decrement",
                        "prependInner",
                        "appendInner"
                    ],
                    "descriptionKey": "components.number_field.anatomy.control",
                    "descriptionFallback": "Wrapper for the stacked or split increment/decrement buttons."
                },
                {
                    "cls": ".origam-number-field__compact-input",
                    "num": 4,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.number_field.anatomy.compact_input",
                    "descriptionFallback": "Compact-mode inner input shown between the stacked controls."
                },
                {
                    "cls": "increment button",
                    "num": 5,
                    "descriptionKey": "components.number_field.anatomy.increment",
                    "descriptionFallback": "Increment (+) button. aria-label=\"Increment\". Disabled when value >= max."
                },
                {
                    "cls": "decrement button",
                    "num": 6,
                    "descriptionKey": "components.number_field.anatomy.decrement",
                    "descriptionFallback": "Decrement (−) button. aria-label=\"Decrement\". Disabled when value <= min."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 7,
                    "descriptionKey": "components.number_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 8,
                    "descriptionKey": "components.number_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 9,
                    "descriptionKey": "components.number_field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 10,
                    "descriptionKey": "components.number_field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 11,
                    "descriptionKey": "components.number_field.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 12,
                    "descriptionKey": "components.number_field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 13,
                    "descriptionKey": "components.number_field.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 14,
                    "descriptionKey": "components.number_field.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 15,
                    "descriptionKey": "components.number_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 16,
                    "descriptionKey": "components.number_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 17,
                    "descriptionKey": "components.number_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "field"
                    ]
                }
            ]
        }
    ],
    [
        "password-field",
        "480855b453b25c4b37eb94addc5f25c9",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"293\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"277\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-password-field</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"92\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"95.10000000000001\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"133.15\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"133.15\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"184.7\" y=\"99\" width=\"54.9\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"212.14999999999998\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212.14999999999998\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"212.14999999999998\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"243.6\" y=\"99\" width=\"174\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"330.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">16</text>\n  <text x=\"330.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <text x=\"330.6\" y=\"150\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <rect x=\"421.6\" y=\"99\" width=\"54.9\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"449.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"449.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"449.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"480.5\" y=\"99\" width=\"48.2\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"504.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"504.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"504.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"532.7\" y=\"99\" width=\"88.4\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"576.9000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"576.9000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"544.9\" y=\"70\" width=\"70.2\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"556.9\" cy=\"81\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"556.9\" y=\"85\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">19</text>\n  <text x=\"569.9\" y=\"85\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#field</text>\n  <rect x=\"262.76666666666665\" y=\"167\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"180\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"184\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"353.34999999999997\" y=\"203\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>\n  <rect x=\"81.6\" y=\"226\" width=\"175.83333333333334\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"169.51666666666665\" cy=\"239\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"169.51666666666665\" y=\"243\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">17</text>\n  <text x=\"169.51666666666665\" y=\"262\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"265.43333333333334\" y=\"226\" width=\"175.83333333333334\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"353.35\" cy=\"239\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.35\" y=\"243\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">18</text>\n  <text x=\"353.35\" y=\"262\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>\n  <rect x=\"449.26666666666665\" y=\"226\" width=\"175.83333333333334\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"537.1833333333333\" cy=\"239\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"537.1833333333333\" y=\"243\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">20</text>\n  <text x=\"537.1833333333333\" y=\"262\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#counter</text>\n  <rect x=\"0\" y=\"297\" width=\"700\" height=\"192\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"30\" y=\"315\" width=\"640\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__surface---disabled, rgba(124,58,237,0.15))\"></rect>\n  <rect x=\"30\" y=\"315\" width=\"160\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__feedback--danger---bg, rgba(239,68,68,0.7))\"></rect>\n  <rect x=\"192\" y=\"315\" width=\"160\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__feedback--warning---bg, rgba(245,158,11,0.7))\"></rect>\n  <rect x=\"354\" y=\"315\" width=\"160\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__surface---disabled, rgba(124,58,237,0.15))\"></rect>\n  <rect x=\"516\" y=\"315\" width=\"154\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__surface---disabled, rgba(124,58,237,0.15))\"></rect>\n  <rect x=\"30\" y=\"335\" width=\"640\" height=\"120\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.2))\" stroke-width=\"1\"></rect>\n  <rect x=\"50\" y=\"347\" width=\"580\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\"></rect>\n  <text x=\"70\" y=\"363\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #7c3aed)\" font-family=\"'JetBrains Mono',monospace\">origam-password-field__item  — \"8+ characters\"  ✓</text>\n  <rect x=\"50\" y=\"377\" width=\"580\" height=\"24\" rx=\"3\" fill=\"transparent\"></rect>\n  <text x=\"70\" y=\"393\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">origam-password-field__item  — \"Uppercase letter\"  ○</text>\n  <rect x=\"50\" y=\"407\" width=\"580\" height=\"24\" rx=\"3\" fill=\"transparent\"></rect>\n  <text x=\"70\" y=\"423\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">origam-password-field__item  — \"Number\"  ○</text>\n  \n  \n  \n  \n  <circle cx=\"26\" cy=\"319\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"26\" y=\"323\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"26\" cy=\"339\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"26\" y=\"343\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"44\" cy=\"351\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"44\" y=\"355\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"44\" cy=\"381\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"44\" y=\"385\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"44\" cy=\"411\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"44\" y=\"415\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <rect x=\"30\" y=\"335\" width=\"640\" height=\"120\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"600\" cy=\"335\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"600\" y=\"339\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">21</text>\n  <text x=\"613\" y=\"348\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#info</text>",
            "svgViewBox": "0 0 700 489",
            "svgDesc": "Schematic of the PasswordField component with 21 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-password-field",
                    "num": 1,
                    "descriptionKey": "components.password_field.anatomy.root",
                    "descriptionFallback": "Root OrigamTextField wrapper with type=\"password\" wiring."
                },
                {
                    "cls": ".origam-password-field__toggle-icon",
                    "num": 2,
                    "slots": [
                        "appendInner"
                    ],
                    "descriptionKey": "components.password_field.anatomy.toggle_icon",
                    "descriptionFallback": "Show/hide toggle button in the appendInner slot. Icon swaps between onIcon and offIcon."
                },
                {
                    "cls": ".origam-password-field__strength",
                    "num": 3,
                    "descriptionKey": "components.password_field.anatomy.strength",
                    "descriptionFallback": "4-segment strength bar. Visible when strengthBar=true. Segments fill based on computed level."
                },
                {
                    "cls": ".origam-password-field__inline-footer",
                    "num": 4,
                    "slots": [
                        "details"
                    ],
                    "descriptionKey": "components.password_field.anatomy.inline_footer",
                    "descriptionFallback": "Container rendered in the details slot, hosting the strength bar and requirements list."
                },
                {
                    "cls": ".origam-password-field__requirements",
                    "num": 5,
                    "descriptionKey": "components.password_field.anatomy.requirements",
                    "descriptionFallback": "Requirements list container. Modifier --list or --tiles controls the layout."
                },
                {
                    "cls": ".origam-password-field__item",
                    "num": 6,
                    "descriptionKey": "components.password_field.anatomy.item",
                    "descriptionFallback": "Individual requirement row or tile. Gets --valid modifier when the predicate passes."
                },
                {
                    "cls": ".origam-password-field__requirement-icon",
                    "num": 7,
                    "descriptionKey": "components.password_field.anatomy.requirement_icon",
                    "descriptionFallback": "Check or cross icon for each requirement. Opacity: 0.2 (unmet) → 1 (met)."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 8,
                    "descriptionKey": "components.password_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 9,
                    "descriptionKey": "components.password_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 10,
                    "descriptionKey": "components.password_field.anatomy.prepend_inner_zone",
                    "descriptionFallback": "Start of the field, inside its border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 11,
                    "descriptionKey": "components.password_field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 12,
                    "descriptionKey": "components.password_field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 13,
                    "descriptionKey": "components.password_field.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 14,
                    "descriptionKey": "components.password_field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 15,
                    "descriptionKey": "components.password_field.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 16,
                    "descriptionKey": "components.password_field.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label",
                        "default"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 17,
                    "descriptionKey": "components.password_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 18,
                    "descriptionKey": "components.password_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 19,
                    "descriptionKey": "components.password_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "field"
                    ]
                },
                {
                    "cls": ".origam-counter",
                    "num": 20,
                    "descriptionKey": "components.password_field.anatomy.counter_zone",
                    "descriptionFallback": "Character or file counter in the details row.",
                    "slots": [
                        "counter"
                    ]
                },
                {
                    "cls": ".origam-password-field__info",
                    "num": 21,
                    "slots": [
                        "info"
                    ],
                    "descriptionKey": "components.password_field.anatomy.info_zone",
                    "descriptionFallback": "Content of the requirements tooltip."
                }
            ]
        }
    ],
    [
        "radio",
        "c6ddddcfe87e5731f3db50a97d6e6c69",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"295\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"279\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-radio</text>\n  <rect x=\"81.6\" y=\"44\" width=\"543.5\" height=\"159\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"52\" width=\"61.599999999999994\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"42.8\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"52\" width=\"54.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"660.5500000000001\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"52\" width=\"121.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"146.55\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"146.55\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"146.55\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">selection-control</text>\n  <circle cx=\"146.55\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"146.55\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"146.55\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#input</text>\n  <circle cx=\"146.55\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"146.55\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"146.55\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">dot</text>\n  <rect x=\"211.5\" y=\"52\" width=\"409.6\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"416.3\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"416.3\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"416.3\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <rect x=\"531.5\" y=\"33\" width=\"83.6\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"543.5\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"543.5\" y=\"48\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"556.5\" y=\"48\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <rect x=\"81.6\" y=\"213\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"191.6\" cy=\"226\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"191.6\" y=\"230\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"191.6\" y=\"249\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"191.6\" y=\"264\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"309.6\" y=\"213\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"419.6\" cy=\"226\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"419.6\" y=\"230\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"419.6\" y=\"249\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>",
            "svgViewBox": "0 0 700 299",
            "svgDesc": "Schematic of the Radio component with 10 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-radio",
                    "num": 1,
                    "descriptionKey": "components.radio.anatomy.root",
                    "descriptionFallback": "Root element. Wraps OrigamInput providing messages, error and label orchestration."
                },
                {
                    "cls": ".origam-selection-control",
                    "num": 2,
                    "descriptionKey": "components.radio.anatomy.selection_control",
                    "descriptionFallback": "Inner SelectionControl hosting the ripple zone, the native input and the label."
                },
                {
                    "cls": ".origam-selection-control__input",
                    "num": 3,
                    "descriptionKey": "components.radio.anatomy.input",
                    "descriptionFallback": "Circular input zone with the ripple directive. Contains the native <input type=\"radio\">.",
                    "slots": [
                        "input"
                    ]
                },
                {
                    "cls": ".origam-radio__dot (via MDI icon)",
                    "num": 4,
                    "descriptionKey": "components.radio.anatomy.dot",
                    "descriptionFallback": "Checked-state dot rendered by the trueIcon (mdi-radiobox-marked). Scales with size."
                },
                {
                    "cls": ".origam-selection-control__label",
                    "num": 5,
                    "descriptionKey": "components.radio.anatomy.label",
                    "descriptionFallback": "Label container. Renders OrigamLabel with color and for wiring.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 6,
                    "descriptionKey": "components.radio.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 7,
                    "descriptionKey": "components.radio.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 8,
                    "descriptionKey": "components.radio.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 9,
                    "descriptionKey": "components.radio.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 10,
                    "descriptionKey": "components.radio.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "radio-btn",
        "37d33d5b919dff50737ab142c37e6478",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #f8f9fa)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"30\" width=\"400\" height=\"120\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"76\" cy=\"90\" r=\"20\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <circle cx=\"76\" cy=\"90\" r=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <rect x=\"112\" y=\"80\" width=\"200\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"212\" y=\"94\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Label / #default slot</text>\n  <circle cx=\"36\" cy=\"38\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"42.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"60\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"60\" y=\"72.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"76\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"76\" y=\"72.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"212\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212\" y=\"72.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <line x1=\"46\" y1=\"38\" x2=\"80\" y2=\"22\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"84\" y=\"21\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-radio-btn → origam-selection-control</text>\n\n  <rect x=\"50\" y=\"62\" width=\"52\" height=\"56\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"54\" cy=\"124\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"54\" y=\"128\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"67\" y=\"137\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the RadioBtn component delegating to OrigamSelectionControl.",
            "legend": [
                {
                    "cls": ".origam-radio-btn",
                    "num": 1,
                    "descriptionKey": "components.radio_btn.anatomy.root",
                    "descriptionFallback": "Root class applied to the OrigamSelectionControl wrapper. Delegates all rendering to the selection-control via filterProps."
                },
                {
                    "cls": ".origam-selection-control__input (ring)",
                    "num": 2,
                    "descriptionKey": "components.radio_btn.anatomy.ring",
                    "descriptionFallback": "Circular ring. Border-color transitions from border.default → action.primary.bg when checked. 20 × 20 px, border-radius: full.",
                    "slots": [
                        "input"
                    ]
                },
                {
                    "cls": ".origam-selection-control__input (dot)",
                    "num": 3,
                    "descriptionKey": "components.radio_btn.anatomy.dot",
                    "descriptionFallback": "Inner dot (10 × 10 px). Animates from scale(0) → scale(1) on check. Background-color: action.primary.bg."
                },
                {
                    "cls": ".origam-selection-control__label",
                    "num": 4,
                    "descriptionKey": "components.radio_btn.anatomy.label",
                    "descriptionFallback": "Label text area. Color: text.primary. Renders the label prop or #default slot.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-selection-control__wrapper",
                    "num": 5,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.radio_btn.anatomy.wrapper_zone",
                    "descriptionFallback": "Wrapper of the input and the default slot."
                }
            ]
        }
    ],
    [
        "radio-group",
        "16be2c096be301b17c0bd23bc523ac2d",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"520\" height=\"180\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\" stroke-dasharray=\"6 3\"/>\n  <rect x=\"40\" y=\"36\" width=\"200\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"140\" y=\"50\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Label (group)</text>\n  <rect x=\"40\" y=\"68\" width=\"480\" height=\"36\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.05))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <circle cx=\"60\" cy=\"86\" r=\"12\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"2\"/>\n  <circle cx=\"60\" cy=\"86\" r=\"5\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"100\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">Radio item 1</text>\n  <rect x=\"40\" y=\"114\" width=\"480\" height=\"36\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <circle cx=\"60\" cy=\"132\" r=\"12\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.5))\" stroke-width=\"2\"/>\n  <text x=\"100\" y=\"136\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">Radio item 2</text>\n  <rect x=\"40\" y=\"160\" width=\"480\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.03))\"/>\n  <text x=\"280\" y=\"176\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">messages / error</text>\n  <circle cx=\"28\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"48\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"48\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"48\" cy=\"76\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"48\" y=\"80\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"60\" cy=\"86\" r=\"8\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.7\"/>\n  <text x=\"60\" y=\"90\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"48\" cy=\"168\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"48\" y=\"172\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n\n  <rect x=\"32\" y=\"28\" width=\"496\" height=\"128\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"420\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"420\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"433\" y=\"41\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 560 220",
            "svgDesc": "Schematic of the RadioGroup component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-radio-group",
                    "num": 1,
                    "descriptionKey": "components.radio_group.anatomy.root",
                    "descriptionFallback": "Root element. Delegates to OrigamInput to manage label, error and messages."
                },
                {
                    "cls": ".origam-radio-group__label",
                    "num": 2,
                    "descriptionKey": "components.radio_group.anatomy.label",
                    "descriptionFallback": "Group-level label rendered via OrigamLabel with the label prop. Hidden when label is absent.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-selection-control-group",
                    "num": 3,
                    "descriptionKey": "components.radio_group.anatomy.scg",
                    "descriptionFallback": "Inner SelectionControlGroup wrapped in DefaultsProvider that propagates color, density and size to all child Radios."
                },
                {
                    "cls": ".origam-radio (per item)",
                    "num": 4,
                    "descriptionKey": "components.radio_group.anatomy.radio_item",
                    "descriptionFallback": "Each individual OrigamRadio rendered from the items array or the #item slot.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-messages",
                    "num": 5,
                    "descriptionKey": "components.radio_group.anatomy.messages",
                    "descriptionFallback": "Validation messages and hints area. Rendered by OrigamInput below the controls."
                },
                {
                    "cls": ".origam-input__control",
                    "num": 6,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.radio_group.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it."
                }
            ]
        }
    ],
    [
        "rating-field",
        "33feefeaf76b86e8a90785e54578b7fb",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"295\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"279\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-rating-field</text>\n  <rect x=\"81.6\" y=\"44\" width=\"543.5\" height=\"159\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"52\" width=\"61.599999999999994\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"42.8\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"52\" width=\"54.9\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"660.5500000000001\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"52\" width=\"48.2\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"109.69999999999999\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"109.69999999999999\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"109.69999999999999\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <rect x=\"137.8\" y=\"52\" width=\"483.3\" height=\"143\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"379.45000000000005\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"379.45000000000005\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#itemLabel</text>\n  <circle cx=\"379.45000000000005\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"379.45000000000005\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">content</text>\n  <circle cx=\"379.45000000000005\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"379.45000000000005\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">clear</text>\n  <rect x=\"531.5\" y=\"33\" width=\"83.6\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"543.5\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"543.5\" y=\"48\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"556.5\" y=\"48\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <rect x=\"81.6\" y=\"213\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"191.6\" cy=\"226\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"191.6\" y=\"230\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"191.6\" y=\"249\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"191.6\" y=\"264\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"309.6\" y=\"213\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"419.6\" cy=\"226\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"419.6\" y=\"230\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"419.6\" y=\"249\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>",
            "svgViewBox": "0 0 700 299",
            "svgDesc": "Schematic of the RatingField component with 10 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-rating-field",
                    "num": 1,
                    "descriptionKey": "components.rating_field.anatomy.root",
                    "descriptionFallback": "Root element. Inline-flex container. Wraps OrigamInput for label/messages."
                },
                {
                    "cls": ".origam-rating-field__label",
                    "num": 2,
                    "slots": [
                        "label"
                    ],
                    "descriptionKey": "components.rating_field.anatomy.label",
                    "descriptionFallback": "Label zone rendered via OrigamLabel. Visible when label prop is set."
                },
                {
                    "cls": ".origam-rating-field__wrapper",
                    "num": 3,
                    "slots": [
                        "itemLabel"
                    ],
                    "descriptionKey": "components.rating_field.anatomy.wrapper",
                    "descriptionFallback": "Per-star-position wrapper. Hosts optional itemLabel above/below the star."
                },
                {
                    "cls": ".origam-rating-field__content",
                    "num": 4,
                    "descriptionKey": "components.rating_field.anatomy.content",
                    "descriptionFallback": "Inner row hosting one or two OrigamRatingFieldItem per position (two when halfIncrements=true)."
                },
                {
                    "cls": ".origam-rating-field__clear",
                    "num": 5,
                    "descriptionKey": "components.rating_field.anatomy.clear",
                    "descriptionFallback": "Clear button (OrigamBtn icon). Visible when clearable=true and modelValue > 0."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 6,
                    "descriptionKey": "components.rating_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 7,
                    "descriptionKey": "components.rating_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 8,
                    "descriptionKey": "components.rating_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 9,
                    "descriptionKey": "components.rating_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 10,
                    "descriptionKey": "components.rating_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "rating-field-item",
        "13025696e6ee04a599e595a5b2a0aa88",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"460\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"420\" height=\"140\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\" stroke-dasharray=\"6 3\"/>\n  <rect x=\"40\" y=\"40\" width=\"60\" height=\"32\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"70\" y=\"61\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">label</text>\n  <rect x=\"110\" y=\"40\" width=\"200\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"210\" y=\"88\" font-size=\"22\" fill=\"var(--origam-color__feedback--warning---bg, #f59e0b)\" text-anchor=\"middle\">★</text>\n  <rect x=\"120\" y=\"132\" width=\"180\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\"/>\n  <text x=\"210\" y=\"143\" font-size=\"8\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">hidden radio input</text>\n  <circle cx=\"28\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"48\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"118\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"118\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"210\" cy=\"136\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"210\" y=\"140\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n",
            "svgViewBox": "0 0 460 180",
            "svgDesc": "Schematic of the RatingFieldItem component with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-rating-field-item",
                    "num": 1,
                    "descriptionKey": "components.rating_field_item.anatomy.root",
                    "descriptionFallback": "Root element (div by default). Applies --half / --full modifier classes when halfIncrements is active."
                },
                {
                    "cls": ".origam-rating-field-item__hidden (label)",
                    "num": 2,
                    "descriptionKey": "components.rating_field_item.anatomy.hidden_label",
                    "descriptionFallback": "Visually-hidden <span> inside a <label> element. Provides the accessible text (\"Rate 3 of 5\") for screen readers. width/height: 0, opacity: 0."
                },
                {
                    "cls": ".origam-btn (variant=\"text\" icon)",
                    "num": 3,
                    "descriptionKey": "components.rating_field_item.anatomy.btn",
                    "descriptionFallback": "Inner OrigamBtn rendered in variant=\"text\" icon mode. Displays fullIcon or emptyIcon depending on filled/hovered state. The #item slot overrides this.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-rating-field-item__hidden (input)",
                    "num": 4,
                    "descriptionKey": "components.rating_field_item.anatomy.hidden_input",
                    "descriptionFallback": "Visually-hidden native <input type=\"radio\"> (tabindex=\"-1\"). Tracks checked state for form participation and screen reader state. Not focusable — keyboard navigation uses the Btn."
                }
            ]
        }
    ],
    [
        "select",
        "162e3df07cfd87ec315b3812137b8a60",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"387\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"371\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-select</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"186\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"95.10000000000001\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"133.15\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"133.15\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"184.7\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"212.14999999999998\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212.14999999999998\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"212.14999999999998\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"243.6\" y=\"99\" width=\"174\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"330.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"330.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">select</text>\n  <circle cx=\"330.6\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"330.6\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <circle cx=\"330.6\" cy=\"206\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"210\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"330.6\" y=\"229\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#chip</text>\n  <text x=\"330.6\" y=\"244\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#selection</text>\n  <rect x=\"421.6\" y=\"99\" width=\"54.9\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"449.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"449.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"449.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"480.5\" y=\"99\" width=\"48.2\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"504.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"504.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"504.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"532.7\" y=\"99\" width=\"88.4\" height=\"158\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"576.9000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"576.9000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"262.76666666666665\" y=\"261\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"274\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"278\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"353.34999999999997\" y=\"297\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>\n  <rect x=\"81.6\" y=\"320\" width=\"220\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"191.6\" cy=\"333\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"191.6\" y=\"337\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">16</text>\n  <text x=\"191.6\" y=\"356\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"309.6\" y=\"320\" width=\"220\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"419.6\" cy=\"333\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"419.6\" y=\"337\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">17</text>\n  <text x=\"419.6\" y=\"356\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>\n  <rect x=\"0\" y=\"391\" width=\"700\" height=\"120\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"20\" y=\"411\" width=\"520\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"></rect>\n  <text x=\"46\" y=\"433\" font-size=\"11\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"'JetBrains Mono',monospace\">Vue 3</text>\n  <text x=\"46\" y=\"457\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">React</text>\n  <text x=\"46\" y=\"477\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">Svelte</text>\n  \n  \n  \n  \n  \n  \n  \n  \n  <circle cx=\"28\" cy=\"419\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"423\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"136\" cy=\"433\" r=\"7\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"136\" y=\"437\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>",
            "svgViewBox": "0 0 700 511",
            "svgDesc": "Schematic of the Select component with 17 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-select",
                    "num": 1,
                    "descriptionKey": "components.select.anatomy.root",
                    "descriptionFallback": "Root element extending OrigamTextField. Carries BEM modifiers for single/multiple, chips, autocomplete and open states."
                },
                {
                    "cls": "origam-select (label via TextField)",
                    "num": 2,
                    "descriptionKey": "components.select.anatomy.label",
                    "descriptionFallback": "Floating label managed by the inner TextField field slot."
                },
                {
                    "cls": ".origam-select__selection",
                    "num": 3,
                    "descriptionKey": "components.select.anatomy.selection_text",
                    "descriptionFallback": "Selected value text displayed inside the field when not in chip mode.",
                    "slots": [
                        "chip",
                        "selection"
                    ]
                },
                {
                    "cls": ".origam-select__menu-icon",
                    "num": 4,
                    "slots": [
                        "appendInner"
                    ],
                    "descriptionKey": "components.select.anatomy.menu_icon",
                    "descriptionFallback": "Chevron icon toggling the dropdown. Rotates 180° when the menu is open."
                },
                {
                    "cls": ".origam-select__content (inside OrigamMenu)",
                    "num": 5,
                    "descriptionKey": "components.select.anatomy.content",
                    "descriptionFallback": "Dropdown container rendered by OrigamMenu. Contains the OrigamList of items.",
                    "slots": [
                        "items.prepend",
                        "noData",
                        "items.append",
                        "item"
                    ]
                },
                {
                    "cls": ".origam-select__text / .origam-select__mask",
                    "num": 6,
                    "descriptionKey": "components.select.anatomy.text",
                    "descriptionFallback": "Per-item text label. Includes .origam-select__mask and .origam-select__unmask for the search-highlight animation."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 7,
                    "descriptionKey": "components.select.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 8,
                    "descriptionKey": "components.select.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 9,
                    "descriptionKey": "components.select.anatomy.prepend_inner_zone",
                    "descriptionFallback": "Start of the field, inside its border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 10,
                    "descriptionKey": "components.select.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 11,
                    "descriptionKey": "components.select.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 12,
                    "descriptionKey": "components.select.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 13,
                    "descriptionKey": "components.select.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 14,
                    "descriptionKey": "components.select.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 15,
                    "descriptionKey": "components.select.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 16,
                    "descriptionKey": "components.select.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 17,
                    "descriptionKey": "components.select.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                }
            ]
        }
    ],
    [
        "slider-field",
        "d639e89c546db835d9e594385ab4fc88",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"342\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"326\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-slider-field</text>\n  <rect x=\"81.6\" y=\"44\" width=\"543.5\" height=\"206\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"52\" width=\"61.599999999999994\" height=\"190\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"42.8\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"52\" width=\"54.9\" height=\"190\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"660.5500000000001\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"52\" width=\"48.2\" height=\"190\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"109.69999999999999\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"109.69999999999999\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"109.69999999999999\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <rect x=\"137.8\" y=\"52\" width=\"483.3\" height=\"190\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"379.45000000000005\" cy=\"65\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"69\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"379.45000000000005\" y=\"88\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#item</text>\n  <circle cx=\"379.45000000000005\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"379.45000000000005\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">fill</text>\n  <circle cx=\"379.45000000000005\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"379.45000000000005\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">thumb</text>\n  <circle cx=\"379.45000000000005\" cy=\"206\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"379.45000000000005\" y=\"210\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"379.45000000000005\" y=\"229\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">tick</text>\n  <rect x=\"531.5\" y=\"33\" width=\"83.6\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"543.5\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"543.5\" y=\"48\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"556.5\" y=\"48\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <rect x=\"81.6\" y=\"260\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"191.6\" cy=\"273\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"191.6\" y=\"277\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"191.6\" y=\"296\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"191.6\" y=\"311\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"309.6\" y=\"260\" width=\"220\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"419.6\" cy=\"273\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"419.6\" y=\"277\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"419.6\" y=\"296\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>",
            "svgViewBox": "0 0 700 346",
            "svgDesc": "Schematic of the SliderField component with 11 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-slider-field",
                    "num": 1,
                    "descriptionKey": "components.slider_field.anatomy.root",
                    "descriptionFallback": "Root container. Wraps inside OrigamInput chrome when type=\"field\"."
                },
                {
                    "cls": ".origam-slider-field__label",
                    "num": 2,
                    "slots": [
                        "label"
                    ],
                    "descriptionKey": "components.slider_field.anatomy.label",
                    "descriptionFallback": "Label slot area. Rendered only with the field type."
                },
                {
                    "cls": ".origam-slider-field__fill",
                    "num": 3,
                    "descriptionKey": "components.slider_field.anatomy.fill",
                    "descriptionFallback": "Active fill bar. Width/height proportional to modelValue between min and max."
                },
                {
                    "cls": ".origam-slider-field__thumb",
                    "num": 4,
                    "descriptionKey": "components.slider_field.anatomy.thumb",
                    "descriptionFallback": "Draggable thumb. Scales on hover/active. Hides at rest when showThumbOnHoverOnly=true."
                },
                {
                    "cls": ".origam-slider-field__tick",
                    "num": 5,
                    "descriptionKey": "components.slider_field.anatomy.tick",
                    "descriptionFallback": "Tick mark dots shown when showTicks is set. One dot per step increment."
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 6,
                    "descriptionKey": "components.slider_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 7,
                    "descriptionKey": "components.slider_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-slider-field__track",
                    "num": 8,
                    "descriptionKey": "components.slider_field.anatomy.track_zone",
                    "descriptionFallback": "Track of the slider, with its fill and ticks.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 9,
                    "descriptionKey": "components.slider_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 10,
                    "descriptionKey": "components.slider_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 11,
                    "descriptionKey": "components.slider_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "slider-field-track",
        "52e74066a2788779993073ee5c74f885",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"40\" y=\"88\" width=\"620\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__surface---disabled, #d4c7e8)\"/>\n  <rect x=\"40\" y=\"88\" width=\"310\" height=\"8\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"80\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"175\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__action--primary---fg, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"270\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__action--primary---fg, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"350\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"450\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"550\" cy=\"92\" r=\"4\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"40\" cy=\"92\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"40\" y=\"96\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"70\" cy=\"75\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"70\" y=\"79\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"75\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"79\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"450\" cy=\"75\" r=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"450\" y=\"79\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"40\" y=\"120\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-style=\"italic\">track root</text>\n  <text x=\"70\" y=\"140\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-style=\"italic\">background</text>\n  <text x=\"200\" y=\"140\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-style=\"italic\">fill (start→stop)</text>\n  <text x=\"450\" y=\"140\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-style=\"italic\">tick marks</text>\n",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the slider track with background, fill and tick layers.",
            "legend": [
                {
                    "cls": ".origam-slider-field-track",
                    "num": 1,
                    "descriptionKey": "components.slider_field_track.anatomy.root",
                    "descriptionFallback": "Root element. Position: relative, border-radius: 9999px, pointer-events: none. Size set via --origam-slider-field-track---size."
                },
                {
                    "cls": ".origam-slider-field-track__background",
                    "num": 2,
                    "descriptionKey": "components.slider_field_track.anatomy.background",
                    "descriptionFallback": "Rail background bar. Spans 100% in the track axis. Opacity 0.38 when a fill color is active (--opacity modifier). Animated via slider-field__track---transition."
                },
                {
                    "cls": ".origam-slider-field-track__fill",
                    "num": 3,
                    "descriptionKey": "components.slider_field_track.anatomy.fill",
                    "descriptionFallback": "Fill bar. Positioned from start% to stop% along the track axis using logical CSS properties."
                },
                {
                    "cls": ".origam-slider-field-track__ticks",
                    "num": 4,
                    "descriptionKey": "components.slider_field_track.anatomy.ticks",
                    "descriptionFallback": "Tick container. Rendered only when showTicks is truthy and parsedTicks is non-empty. Children are .origam-slider-field-track__tick elements.",
                    "slots": [
                        "item"
                    ]
                }
            ]
        }
    ],
    [
        "textarea-field",
        "834f0bb34a69badd71ccc566649501c2",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"511\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\"/>\n  <rect x=\"8\" y=\"8\" width=\"684\" height=\"495\" rx=\"5\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"6 3\"/>\n  <circle cx=\"20\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"36\" y=\"24\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">.origam-textarea-field</text>\n  <rect x=\"81.6\" y=\"81\" width=\"543.5\" height=\"295\" rx=\"5\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"12\" y=\"99\" width=\"61.599999999999994\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"42.8\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42.8\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"42.8\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <rect x=\"633.1\" y=\"99\" width=\"54.9\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"660.5500000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"660.5500000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"660.5500000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"85.6\" y=\"99\" width=\"95.10000000000001\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"133.15\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"133.15\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"133.15\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prependInner</text>\n  <rect x=\"184.7\" y=\"99\" width=\"54.9\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"212.14999999999998\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"212.14999999999998\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">10</text>\n  <text x=\"212.14999999999998\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prefix</text>\n  <rect x=\"243.6\" y=\"99\" width=\"174\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"330.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"330.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">label</text>\n  <circle cx=\"330.6\" cy=\"159\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"163\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"330.6\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#toolbar</text>\n  <text x=\"330.6\" y=\"197\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#toolbar-item</text>\n  <circle cx=\"330.6\" cy=\"221\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"225\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">16</text>\n  <text x=\"330.6\" y=\"244\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#label</text>\n  <text x=\"330.6\" y=\"259\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"330.6\" cy=\"283\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"287\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"330.6\" y=\"306\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">surface</text>\n  <circle cx=\"330.6\" cy=\"330\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"330.6\" y=\"334\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"330.6\" y=\"353\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">grip</text>\n  <rect x=\"421.6\" y=\"99\" width=\"54.9\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"449.05\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"449.05\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">13</text>\n  <text x=\"449.05\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#suffix</text>\n  <rect x=\"480.5\" y=\"99\" width=\"48.2\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"504.6\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"504.6\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">14</text>\n  <text x=\"504.6\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#clear</text>\n  <rect x=\"532.7\" y=\"99\" width=\"88.4\" height=\"267\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"576.9000000000001\" cy=\"112\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"576.9000000000001\" y=\"116\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">15</text>\n  <text x=\"576.9000000000001\" y=\"135\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#appendInner</text>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <rect x=\"105.6\" y=\"40\" width=\"101.8\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"156.5\" cy=\"53\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"156.5\" y=\"57\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">11</text>\n  <text x=\"156.5\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#floatingLabel</text>\n  <rect x=\"544.9\" y=\"70\" width=\"70.2\" height=\"22\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"556.9\" cy=\"81\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"556.9\" y=\"85\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">19</text>\n  <text x=\"569.9\" y=\"85\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"'JetBrains Mono',monospace\">#field</text>\n  <rect x=\"262.76666666666665\" y=\"370\" width=\"181.16666666666666\" height=\"49\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"353.34999999999997\" cy=\"383\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.34999999999997\" y=\"387\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">12</text>\n  <text x=\"353.34999999999997\" y=\"406\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#loader</text>\n  <rect x=\"81.6\" y=\"429\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"169.51666666666665\" cy=\"442\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"169.51666666666665\" y=\"446\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">17</text>\n  <text x=\"169.51666666666665\" y=\"465\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#details</text>\n  <text x=\"169.51666666666665\" y=\"480\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#messages</text>\n  <rect x=\"265.43333333333334\" y=\"429\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"353.35\" cy=\"442\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"353.35\" y=\"446\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">18</text>\n  <text x=\"353.35\" y=\"465\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#message</text>\n  <rect x=\"449.26666666666665\" y=\"429\" width=\"175.83333333333334\" height=\"64\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" fill-opacity=\"0.07\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"537.1833333333333\" cy=\"442\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"537.1833333333333\" y=\"446\" font-size=\"11\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"537.1833333333333\" y=\"465\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#counter</text>",
            "svgViewBox": "0 0 700 515",
            "svgDesc": "Schematic of the TextareaField component with 19 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-textarea-field",
                    "num": 1,
                    "descriptionKey": "components.textarea_field.anatomy.root",
                    "descriptionFallback": "Root element. Wraps the OrigamField chrome (label, messages, prepend/append)."
                },
                {
                    "cls": ".origam-field__label",
                    "num": 2,
                    "descriptionKey": "components.textarea_field.anatomy.label",
                    "descriptionFallback": "OrigamLabel rendered above the input surface."
                },
                {
                    "cls": ".origam-rich-toolbar",
                    "num": 3,
                    "descriptionKey": "components.textarea_field.anatomy.toolbar",
                    "descriptionFallback": "Formatting toolbar (rich mode only). Position top/bottom driven by toolbarPosition prop.",
                    "slots": [
                        "toolbar",
                        "toolbar-item"
                    ]
                },
                {
                    "cls": ".origam-textarea-field__surface",
                    "num": 4,
                    "descriptionKey": "components.textarea_field.anatomy.surface",
                    "descriptionFallback": "The editing surface. In plain mode: a native <textarea>. In rich mode: a contenteditable div."
                },
                {
                    "cls": ".origam-textarea-field__grip",
                    "num": 5,
                    "descriptionKey": "components.textarea_field.anatomy.grip",
                    "descriptionFallback": "Manual resize grip shown when noResize=false and autoGrow=false."
                },
                {
                    "cls": ".origam-textarea-field__counter",
                    "num": 6,
                    "descriptionKey": "components.textarea_field.anatomy.counter",
                    "descriptionFallback": "Character counter shown when counter prop is set.",
                    "slots": [
                        "counter"
                    ]
                },
                {
                    "cls": ".origam-input__prepend",
                    "num": 7,
                    "descriptionKey": "components.textarea_field.anatomy.prepend_zone",
                    "descriptionFallback": "Area before the field, outside its border.",
                    "slots": [
                        "prepend"
                    ]
                },
                {
                    "cls": ".origam-input__append",
                    "num": 8,
                    "descriptionKey": "components.textarea_field.anatomy.append_zone",
                    "descriptionFallback": "Area after the field, outside its border.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": ".origam-field__prepend-inner",
                    "num": 9,
                    "descriptionKey": "components.textarea_field.anatomy.prepend_inner_zone",
                    "descriptionFallback": "Start of the field, inside its border.",
                    "slots": [
                        "prependInner"
                    ]
                },
                {
                    "cls": ".origam-field__prefix",
                    "num": 10,
                    "descriptionKey": "components.textarea_field.anatomy.prefix_zone",
                    "descriptionFallback": "Text shown just before the value.",
                    "slots": [
                        "prefix"
                    ]
                },
                {
                    "cls": ".origam-field__outline",
                    "num": 11,
                    "descriptionKey": "components.textarea_field.anatomy.outline_zone",
                    "descriptionFallback": "Outline of the field. The floating label sits on its top border.",
                    "slots": [
                        "floatingLabel"
                    ]
                },
                {
                    "cls": ".origam-field__loader",
                    "num": 12,
                    "descriptionKey": "components.textarea_field.anatomy.loader_zone",
                    "descriptionFallback": "Progress bar on the bottom border, shown while `loading`.",
                    "slots": [
                        "loader"
                    ]
                },
                {
                    "cls": ".origam-field__suffix",
                    "num": 13,
                    "descriptionKey": "components.textarea_field.anatomy.suffix_zone",
                    "descriptionFallback": "Text shown just after the value.",
                    "slots": [
                        "suffix"
                    ]
                },
                {
                    "cls": ".origam-field__clearable",
                    "num": 14,
                    "descriptionKey": "components.textarea_field.anatomy.clearable_zone",
                    "descriptionFallback": "Clear button, shown when `clearable` and the field has a value.",
                    "slots": [
                        "clear"
                    ]
                },
                {
                    "cls": ".origam-field__append-inner",
                    "num": 15,
                    "descriptionKey": "components.textarea_field.anatomy.append_inner_zone",
                    "descriptionFallback": "End of the field, inside its border.",
                    "slots": [
                        "appendInner"
                    ]
                },
                {
                    "cls": ".origam-field__field",
                    "num": 16,
                    "descriptionKey": "components.textarea_field.anatomy.field_zone",
                    "descriptionFallback": "Value area of the field: the control itself, with its label.",
                    "slots": [
                        "label",
                        "default"
                    ]
                },
                {
                    "cls": ".origam-input__details",
                    "num": 17,
                    "descriptionKey": "components.textarea_field.anatomy.details_zone",
                    "descriptionFallback": "Row under the field for messages and extra details.",
                    "slots": [
                        "details",
                        "messages"
                    ]
                },
                {
                    "cls": ".origam-messages__message",
                    "num": 18,
                    "descriptionKey": "components.textarea_field.anatomy.message_zone",
                    "descriptionFallback": "One message of the details row.",
                    "slots": [
                        "message"
                    ]
                },
                {
                    "cls": ".origam-input__control",
                    "num": 19,
                    "descriptionKey": "components.textarea_field.anatomy.control_zone",
                    "descriptionFallback": "The whole field, without prepend, append and details. The slot replaces it.",
                    "slots": [
                        "field"
                    ]
                }
            ]
        }
    ]
]
