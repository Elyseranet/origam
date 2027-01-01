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
