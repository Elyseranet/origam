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

export const ANATOMY_ZONES_LOT2: ReadonlyArray<readonly [slug: string, oldSvgMd5: string, patch: object]> = [
    [
        "card",
        "08e4737e52b0019352295ebf84ce1bb4",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"320\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"5\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.3\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"5\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" opacity=\"0\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"68\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-card-header: prepend / title / subtitle / append</text>\n  <rect x=\"50\" y=\"105\" width=\"600\" height=\"80\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"150\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__asset (image / #asset slot)</text>\n  <rect x=\"50\" y=\"190\" width=\"600\" height=\"80\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <text x=\"350\" y=\"235\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__content: origam-card-text + #default slot</text>\n  <rect x=\"50\" y=\"275\" width=\"600\" height=\"25\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"293\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__footer (#footer slot)</text>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__overlay---scrim, rgba(0,0,0,0.04))\" stroke=\"none\" opacity=\"0\" class=\"origam-card__overlay\"/>\n  <circle cx=\"52\" cy=\"22\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"64\" cy=\"22\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"64\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"52\" cy=\"107\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"111\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"52\" cy=\"192\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"52\" y=\"196\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"52\" cy=\"277\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"281\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <circle cx=\"66\" cy=\"52\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"66\" y=\"56\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"620\" cy=\"214\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"620\" y=\"218\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"620\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"620\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>",
            "svgViewBox": "0 0 700 320",
            "svgDesc": "Schematic of the Card component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-card",
                    "num": 1,
                    "slots": [
                        "wrapper"
                    ],
                    "descriptionKey": "components.card.anatomy.root",
                    "descriptionFallback": "Root element. Defaults to <div>; becomes <a> when href/to is set. Carries color, shadow, rounded and density classes."
                },
                {
                    "cls": ".origam-card__overlay",
                    "num": 2,
                    "descriptionKey": "components.card.anatomy.overlay",
                    "descriptionFallback": "Absolute scrim. opacity: 0 → overlay-opacity-hover on hover when the card is clickable. Driven by --origam-card__overlay---opacity."
                },
                {
                    "cls": ".origam-card__header",
                    "num": 3,
                    "slots": [
                        "header",
                        "header.append",
                        "header.prepend",
                        "header.title",
                        "header.subtitle",
                        "header.content"
                    ],
                    "descriptionKey": "components.card.anatomy.header",
                    "descriptionFallback": "OrigamCardHeader. Rendered only when title, subtitle or prepend/append slots are populated."
                },
                {
                    "cls": ".origam-card__asset",
                    "num": 4,
                    "slots": [
                        "asset"
                    ],
                    "descriptionKey": "components.card.anatomy.asset",
                    "descriptionFallback": "Image container rendered when the image prop or #asset slot is present. Contains <origam-img cover> by default."
                },
                {
                    "cls": ".origam-card__content",
                    "num": 5,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.card.anatomy.content",
                    "descriptionFallback": "Main content wrapper. Contains OrigamCardText (if text prop is set) and the #default slot."
                },
                {
                    "cls": ".origam-card__text",
                    "num": 6,
                    "slots": [
                        "text"
                    ],
                    "descriptionKey": "components.card.anatomy.text",
                    "descriptionFallback": "OrigamCardText — density-aware padding wrapper around the text prop value."
                },
                {
                    "cls": ".origam-card__footer",
                    "num": 7,
                    "slots": [
                        "footer"
                    ],
                    "descriptionKey": "components.card.anatomy.footer",
                    "descriptionFallback": "<div> rendered only when the #footer slot is populated. Typically contains action buttons."
                },
                {
                    "cls": ".origam-card__loader",
                    "num": 8,
                    "slots": [
                        "loader"
                    ],
                    "descriptionKey": "components.card.anatomy.loader",
                    "descriptionFallback": "Loading overlay rendered when loading prop is set. Contains skeleton, progress-linear or progress-circular."
                }
            ]
        }
    ],
    [
        "card-header",
        "0bbda32778940a2ac5b81f9de016a1a3",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"140\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"100\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"100\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <rect x=\"30\" y=\"30\" width=\"60\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"60\" y=\"73\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"100\" y=\"30\" width=\"480\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"110\" y=\"38\" width=\"460\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.10))\"/>\n  <text x=\"340\" y=\"54\" font-size=\"12\" fill=\"var(--origam-color__text---primary, #1a0533)\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"600\">Title</text>\n  <rect x=\"110\" y=\"66\" width=\"460\" height=\"18\" rx=\"2\" fill=\"rgba(124,58,237,0.04)\"/>\n  <text x=\"340\" y=\"79\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"sans-serif\" opacity=\"0.7\">Subtitle</text>\n  <rect x=\"590\" y=\"30\" width=\"60\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"620\" y=\"73\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"38\" cy=\"32\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"38\" y=\"36.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"38\" cy=\"22\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"38\" y=\"26.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"108\" cy=\"32\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"36.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"118\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"118\" y=\"44.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"118\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"118\" y=\"72.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"618\" cy=\"34\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"618\" y=\"38\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"605\" y=\"38\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"end\" font-family=\"'JetBrains Mono',monospace\">#append</text>",
            "svgViewBox": "0 0 700 140",
            "svgDesc": "Schematic of the CardHeader component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-card-header",
                    "num": 1,
                    "descriptionKey": "components.card_header.anatomy.root",
                    "descriptionFallback": "Root element (renders as OrigamToolbar). 3-column grid: <code>max-content 1fr auto</code>. Overrides toolbar box-shadow and background to be transparent/none to match the card surface."
                },
                {
                    "cls": ".origam-card-header__underlay",
                    "num": 2,
                    "descriptionKey": "components.card_header.anatomy.underlay",
                    "descriptionFallback": "Absolute positioned underlay span. Reserved for interaction overlays (position: absolute, inset: 0)."
                },
                {
                    "cls": ".origam-card-header__prepend",
                    "num": 3,
                    "descriptionKey": "components.card_header.anatomy.prepend",
                    "descriptionFallback": "Prepend column host (grid-area: prepend). Display: flex, align-items: center. Renders prependAvatar, prependIcon or #prepend slot."
                },
                {
                    "cls": ".origam-card-header__content",
                    "num": 4,
                    "descriptionKey": "components.card_header.anatomy.content",
                    "descriptionFallback": "Content column host (grid-area: content). overflow: hidden. Contains title, subtitle and the #default slot."
                },
                {
                    "cls": ".origam-card-header__title",
                    "num": 5,
                    "descriptionKey": "components.card_header.anatomy.title",
                    "descriptionFallback": "Title text block. font-size: 1rem, font-weight: 400, white-space: nowrap, overflow: hidden, text-overflow: ellipsis."
                },
                {
                    "cls": ".origam-card-header__subtitle",
                    "num": 6,
                    "descriptionKey": "components.card_header.anatomy.subtitle",
                    "descriptionFallback": "Subtitle text block. opacity: 0.6, font-size: 0.875rem. Line-clamped via -webkit-box-orient: vertical."
                },
                {
                    "cls": ".origam-card-header__append",
                    "num": 7,
                    "descriptionKey": "components.card_header.anatomy.append_zone",
                    "descriptionFallback": "Area after the title block.",
                    "slots": [
                        "append"
                    ]
                }
            ]
        }
    ],
    [
        "carousel",
        "99ac3e530218dc3aaa4ea919346fb07a",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"160\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"108\" font-size=\"13\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Slide content (#default slot)</text>\n  <rect x=\"20\" y=\"160\" width=\"660\" height=\"20\" rx=\"0\" fill=\"rgba(0,0,0,0.38)\"/>\n  <circle cx=\"320\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"340\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"360\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <rect x=\"20\" y=\"20\" width=\"32\" height=\"160\" rx=\"4\" fill=\"rgba(0,0,0,0.18)\"/>\n  <text x=\"36\" y=\"105\" font-size=\"18\" fill=\"#fff\" text-anchor=\"middle\">‹</text>\n  <rect x=\"648\" y=\"20\" width=\"32\" height=\"160\" rx=\"4\" fill=\"rgba(0,0,0,0.18)\"/>\n  <text x=\"664\" y=\"105\" font-size=\"18\" fill=\"#fff\" text-anchor=\"middle\">›</text>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.7\"/>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"28\" cy=\"164\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"28\" y=\"168\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"340\" cy=\"164\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"340\" y=\"168\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"36\" cy=\"32\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"36\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"350\" cy=\"24\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"350\" y=\"28\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"350\" y=\"220\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑤ progress bar is absolutely positioned at top; ② controls strip sits at bottom</text>\n  <rect x=\"70\" y=\"40\" width=\"560\" height=\"110\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"84\" cy=\"54\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"84\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"97\" y=\"58\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"42\" cy=\"66\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42\" y=\"70\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"55\" y=\"70\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#prev</text>\n  <text x=\"55\" y=\"81\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#next</text>\n  <text x=\"55\" y=\"92\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#arrows</text>\n  <rect x=\"560\" y=\"146\" width=\"100\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"572\" cy=\"158\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"572\" y=\"162\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"585\" y=\"162\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#play-pause</text>",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Carousel component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-carousel",
                    "num": 1,
                    "slots": [
                        "additional"
                    ],
                    "descriptionKey": "components.carousel.anatomy.root",
                    "descriptionFallback": "Root element. Delegates slide rendering to an inner OrigamWindow."
                },
                {
                    "cls": ".origam-carousel__controls",
                    "num": 2,
                    "slots": [
                        "item"
                    ],
                    "descriptionKey": "components.carousel.anatomy.controls",
                    "descriptionFallback": "Absolute strip at the bottom. Contains the delimiter (dot) buttons. Hidden when hideDelimiters=true."
                },
                {
                    "cls": ".origam-carousel__controls-item",
                    "num": 3,
                    "descriptionKey": "components.carousel.anatomy.controls_item",
                    "descriptionFallback": "One pagination dot — an OrigamBtn rendered per slide. Gets --active modifier when its slide is selected."
                },
                {
                    "cls": ".origam-carousel__controls-item--active",
                    "num": 4,
                    "descriptionKey": "components.carousel.anatomy.controls_item_active",
                    "descriptionFallback": "BEM modifier applied to the active dot. Icon opacity rises from 0.5 to 1."
                },
                {
                    "cls": ".origam-carousel__progress",
                    "num": 5,
                    "slots": [
                        "progress"
                    ],
                    "descriptionKey": "components.carousel.anatomy.progress",
                    "descriptionFallback": "Absolute strip at the top. Wraps OrigamProgressLinear. Visible only when progress=true."
                },
                {
                    "cls": ".origam-window__container",
                    "num": 6,
                    "descriptionKey": "components.carousel.anatomy.container_zone",
                    "descriptionFallback": "Container of the slides.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": ".origam-window__controls",
                    "num": 7,
                    "descriptionKey": "components.carousel.anatomy.controls_zone",
                    "descriptionFallback": "Previous and next arrows.",
                    "slots": [
                        "prev",
                        "next",
                        "arrows"
                    ]
                },
                {
                    "cls": ".origam-carousel__play-pause",
                    "num": 8,
                    "descriptionKey": "components.carousel.anatomy.play_pause_zone",
                    "descriptionFallback": "Play / pause button.",
                    "slots": [
                        "play-pause"
                    ]
                }
            ]
        }
    ],
    [
        "carousel-item",
        "bf6cdac0781e313f1971f10c19e08b3b",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"140\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"140\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"50\" y=\"40\" width=\"600\" height=\"100\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"350\" y=\"96\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-img (src, cover, srcset, alt…)</text>\n  <rect x=\"50\" y=\"110\" width=\"300\" height=\"30\" rx=\"2\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.12))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"200\" y=\"128\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#content slot (overlay)</text>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"58\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"58\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"58\" cy=\"118\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"58\" y=\"122\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"350\" y=\"185\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">① root = origam-window-item; height: inherit flows from the parent Carousel</text>\n  <rect x=\"320\" y=\"40\" width=\"160\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"336\" cy=\"55\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"336\" y=\"59\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"349\" y=\"59\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#placeholder</text>\n  <rect x=\"500\" y=\"40\" width=\"160\" height=\"30\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"516\" cy=\"55\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"516\" y=\"59\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"529\" y=\"59\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#error</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the CarouselItem component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-carousel-item",
                    "num": 1,
                    "descriptionKey": "components.carousel_item.anatomy.root",
                    "descriptionFallback": "Root element. Delegates to OrigamWindowItem and inherits height from the parent Carousel."
                },
                {
                    "cls": "origam-img (embedded)",
                    "num": 2,
                    "descriptionKey": "components.carousel_item.anatomy.img",
                    "descriptionFallback": "OrigamImg instance filling the slide area. Props (src, cover, alt, srcset, eager…) are forwarded automatically. Skipped when the default slot is used.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": "#content slot",
                    "num": 3,
                    "descriptionKey": "components.carousel_item.anatomy.content_slot",
                    "descriptionFallback": "Projected into OrigamImg's default slot. Use for overlay captions, badges, or action buttons positioned over the image.",
                    "slots": [
                        "content"
                    ]
                },
                {
                    "cls": ".origam-img__placeholder",
                    "num": 4,
                    "descriptionKey": "components.carousel_item.anatomy.placeholder_zone",
                    "descriptionFallback": "Shown while the image loads.",
                    "slots": [
                        "placeholder"
                    ]
                },
                {
                    "cls": ".origam-img__error",
                    "num": 5,
                    "descriptionKey": "components.carousel_item.anatomy.error_zone",
                    "descriptionFallback": "Shown when the image fails.",
                    "slots": [
                        "error"
                    ]
                }
            ]
        }
    ],
    [
        "data-table",
        "fee29e60cbd27f7ebf17f576764efad4",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"36\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"20\" y=\"38\" width=\"660\" height=\"38\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #1e1e2e)\" stroke=\"none\"/>\n  <circle cx=\"36\" cy=\"57\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"61.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"80\" y=\"61\" font-size=\"10\" fill=\"#fff\" font-family=\"system-ui\" font-weight=\"600\">Name</text>\n  <text x=\"260\" y=\"61\" font-size=\"10\" fill=\"#fff\" font-family=\"system-ui\" font-weight=\"600\">Email</text>\n  <text x=\"500\" y=\"61\" font-size=\"10\" fill=\"#fff\" font-family=\"system-ui\" font-weight=\"600\">Role</text>\n  <rect x=\"20\" y=\"76\" width=\"660\" height=\"44\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #f0f0f0)\"/>\n  <circle cx=\"36\" cy=\"98\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"102.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"80\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Alice Martin</text>\n  <text x=\"260\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">alice@example.com</text>\n  <text x=\"500\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Admin</text>\n  <rect x=\"20\" y=\"120\" width=\"660\" height=\"44\" rx=\"0\" fill=\"none\"/>\n  <circle cx=\"36\" cy=\"142\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"146.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"80\" y=\"146\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Bob Smith</text>\n  <line x1=\"20\" y1=\"164\" x2=\"680\" y2=\"164\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"20\" y=\"248\" width=\"660\" height=\"32\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fafafa)\" stroke=\"none\"/>\n  <line x1=\"20\" y1=\"248\" x2=\"680\" y2=\"248\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <circle cx=\"36\" cy=\"264\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"268.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"580\" y=\"268\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">1-10 of 52  &lt; 1 2 3 &gt;</text>\n  <rect x=\"28\" y=\"70\" width=\"644\" height=\"8\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"520\" cy=\"74\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"520\" y=\"78\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"533\" y=\"78\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header.loader</text>\n  <rect x=\"28\" y=\"164\" width=\"644\" height=\"34\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"50\" cy=\"175\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"50\" y=\"179\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"63\" y=\"179\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#group-header</text>\n  <text x=\"63\" y=\"190\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#data-table-group</text>\n  <text x=\"63\" y=\"201\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#data-table-select</text>\n  <rect x=\"280\" y=\"204\" width=\"392\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"292\" cy=\"213\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"292\" y=\"217\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"305\" y=\"217\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#expanded-row</text>\n  <rect x=\"28\" y=\"228\" width=\"300\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"50\" cy=\"237\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"50\" y=\"241\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"63\" y=\"241\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>\n  <rect x=\"352\" y=\"228\" width=\"320\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"374\" cy=\"237\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"374\" y=\"241\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"387\" y=\"241\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#no-data</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the DataTable component with numbered internal regions.",
            "legend": [
                {
                    "cls": ".origam-data-table",
                    "num": 1,
                    "slots": [
                        "top",
                        "default",
                        "colgroup",
                        "thead",
                        "prepend",
                        "body",
                        "append",
                        "bottom"
                    ],
                    "descriptionKey": "components.data_table.anatomy.root",
                    "descriptionFallback": "Root wrapper. Provides background, border-collapse, width=100%. Contains OrigamTable as the semantic <table>."
                },
                {
                    "cls": ".origam-data-table-header-cell (<th>)",
                    "num": 2,
                    "descriptionKey": "components.data_table.anatomy.header_cell",
                    "descriptionFallback": "Column header cell (OrigamDataTableHeaderCell). Dark background from header.background-color token. Sortable headers show a sort icon (opacity-based reveal on hover/active).",
                    "slots": [
                        "header",
                        "header.mobile"
                    ]
                },
                {
                    "cls": ".origam-data-table-row (<tr>)",
                    "num": 3,
                    "descriptionKey": "components.data_table.anatomy.row",
                    "descriptionFallback": "Body row (OrigamDataTableRow). Alternating background for striped variant. Hover background from row.hover-background-color token. Selected rows use row.selected-background-color.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-data-table-footer",
                    "num": 4,
                    "descriptionKey": "components.data_table.anatomy.footer",
                    "descriptionFallback": "Footer bar (OrigamDataTableFooter). Hosts items-per-page select, \"x-y of z\" info and pagination control. Fixed or inline depending on fixedFooter prop."
                },
                {
                    "cls": ".origam-data-table-headers__progress-cell",
                    "num": 5,
                    "descriptionKey": "components.data_table.anatomy.progress_cell_zone",
                    "descriptionFallback": "Loading bar row under the headers.",
                    "slots": [
                        "header.loader"
                    ]
                },
                {
                    "cls": ".origam-data-table-group-header-row",
                    "num": 6,
                    "descriptionKey": "components.data_table.anatomy.origam_data_table_group_header_row_zone",
                    "descriptionFallback": "Group header row.",
                    "slots": [
                        "group-header",
                        "data-table-group",
                        "data-table-select"
                    ]
                },
                {
                    "cls": "tbody (expanded-row)",
                    "num": 7,
                    "descriptionKey": "components.data_table.anatomy.tbody_zone",
                    "descriptionFallback": "Extra row under an expanded item.",
                    "slots": [
                        "expanded-row"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--loading",
                    "num": 8,
                    "descriptionKey": "components.data_table.anatomy.loading_zone",
                    "descriptionFallback": "Row shown while loading.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--no-data",
                    "num": 9,
                    "descriptionKey": "components.data_table.anatomy.no_data_zone",
                    "descriptionFallback": "Row shown when there is no data.",
                    "slots": [
                        "no-data"
                    ]
                }
            ]
        }
    ],
    [
        "data-table-headers",
        "44615bfd84cd9044ef04a46af88791f7",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"140\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"20\" width=\"528\" height=\"44\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"64\" width=\"528\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.15))\" stroke=\"none\"/>\n  <rect x=\"16\" y=\"64\" width=\"200\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.5))\"/>\n  <rect x=\"30\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"90\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <rect x=\"158\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"218\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <rect x=\"286\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"346\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <circle cx=\"24\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"32\" cy=\"32\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"32\" y=\"36\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"100\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"100\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <line x1=\"33\" y1=\"28\" x2=\"300\" y2=\"10\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"304\" y=\"13\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-headers</text>\n",
            "svgViewBox": "0 0 560 140",
            "svgDesc": "Schematic of DataTableHeaders with 3 internal parts.",
            "legend": [
                {
                    "cls": ".origam-data-table-headers",
                    "num": 1,
                    "slots": [
                        "mobile",
                        "default"
                    ],
                    "descriptionKey": "components.data_table_headers.anatomy.root",
                    "descriptionFallback": "Root element rendered by either <code>OrigamDataTableHeadersCell</code> (desktop) or <code>OrigamDataTableHeadersCellMobile</code> (mobile). Has <code>--sticky</code> BEM modifier."
                },
                {
                    "cls": "DataTableHeadersCell / DataTableHeadersCellMobile",
                    "num": 2,
                    "descriptionKey": "components.data_table_headers.anatomy.cells",
                    "descriptionFallback": "Desktop renders multi-row <code>&lt;tr&gt;</code> elements with <code>DataTableHeaderCell</code> per column. Mobile renders a single merged row with sort/filter UI."
                },
                {
                    "cls": ".origam-data-table-headers--progress",
                    "num": 3,
                    "descriptionKey": "components.data_table_headers.anatomy.progress",
                    "descriptionFallback": "Additional <code>&lt;tr&gt;</code> row rendered conditionally when <code>loading</code> is active and loader kind is not \"skeleton\". Contains a full-width <code>&lt;th&gt;</code> with <code>OrigamProgress</code>.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "data-table-rows",
        "8a6466170c68211118ba343522648d36",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"528\" height=\"36\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"40\" y=\"38\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-row (data item)</text>\n  <rect x=\"16\" y=\"56\" width=\"528\" height=\"36\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"40\" y=\"78\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-group-header-row (group)</text>\n  <rect x=\"16\" y=\"96\" width=\"528\" height=\"28\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n  <text x=\"280\" y=\"114\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-rows--no-data</text>\n  <rect x=\"16\" y=\"128\" width=\"528\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"5 3\"/>\n  <rect x=\"16\" y=\"128\" width=\"300\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.18))\"/>\n  <circle cx=\"24\" cy=\"24\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"28\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"24\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"24\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"24\" cy=\"108\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"24\" cy=\"136\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"140\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"554\" height=\"154\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>",
            "svgViewBox": "0 0 560 160",
            "svgDesc": "Schematic of DataTableRows with 4 internal state variants.",
            "legend": [
                {
                    "cls": "OrigamDataTableRow",
                    "num": 1,
                    "descriptionKey": "components.data_table_rows.anatomy.data_row",
                    "descriptionFallback": "Standard <code>OrigamDataTableRow</code> rendered for each flat data item. Receives computed <code>itemSlotProps.props</code> including key, onClick, mobileBreakpoint and aria-rowindex.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": "OrigamDataTableGroupHeaderRow",
                    "num": 2,
                    "descriptionKey": "components.data_table_rows.anatomy.group_row",
                    "descriptionFallback": "<code>OrigamDataTableGroupHeaderRow</code> rendered for group items (type === \"group\"). Receives toggleGroup, isGroupOpen and selection/expand context.",
                    "slots": [
                        "group-header",
                        "data-table-group",
                        "data-table-select"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--no-data",
                    "num": 3,
                    "descriptionKey": "components.data_table_rows.anatomy.no_data",
                    "descriptionFallback": "Single full-width row rendered when items is empty and hideNoData=false. Text aligned center via --origam-data-table-empty---text-align.",
                    "slots": [
                        "no-data"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--skeleton / --loading",
                    "num": 4,
                    "descriptionKey": "components.data_table_rows.anatomy.skeleton",
                    "descriptionFallback": "Loading state rows. Skeleton mode: 5 <code>&lt;tr aria-busy=\"true\"&gt;</code> rows with one <code>OrigamSkeleton</code> per cell. Text mode: single row with localised loading text.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows",
                    "num": 5,
                    "slots": [
                        "expanded-row"
                    ],
                    "descriptionKey": "components.data-table-rows.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                }
            ]
        }
    ],
    [
        "date-picker",
        "e130cce3ff77a1ef2bf680912f9c038d",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"360\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"200\" y=\"20\" width=\"300\" height=\"320\" rx=\"10\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"216\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"216\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"200\" y=\"20\" width=\"300\" height=\"64\" rx=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <rect x=\"200\" y=\"64\" width=\"300\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"216\" cy=\"52\" r=\"10\" fill=\"rgba(0,0,0,0.2)\"/>\n  <text x=\"216\" y=\"56.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"350\" y=\"54\" font-size=\"14\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"600\" font-family=\"system-ui\">15 juin 2026</text>\n  <rect x=\"200\" y=\"80\" width=\"300\" height=\"40\" rx=\"0\" fill=\"none\"/>\n  <circle cx=\"216\" cy=\"100\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"216\" y=\"104.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"244\" y=\"104\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">&lt;</text>\n  <text x=\"350\" y=\"104\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\" font-weight=\"600\">Juin 2026</text>\n  <text x=\"454\" y=\"104\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">&gt;</text>\n  <rect x=\"206\" y=\"124\" width=\"288\" height=\"168\" rx=\"4\" fill=\"none\" stroke=\"none\"/>\n  <circle cx=\"216\" cy=\"132\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"216\" y=\"136.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"219\" y=\"148\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #888)\" font-family=\"system-ui\">Lu  Ma  Me  Je  Ve  Sa  Di</text>\n  <text x=\"219\" y=\"170\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\"> 1   2   3   4   5   6   7</text>\n  <text x=\"219\" y=\"192\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\"> 8   9  10  11  12  13  14</text>\n  <circle cx=\"282\" cy=\"212\" r=\"14\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"283\" y=\"216\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">15</text>\n  <text x=\"222\" y=\"215\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">16  17  18  19  20  21</text>\n  <text x=\"219\" y=\"236\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">22  23  24  25  26  27  28</text>\n  <text x=\"219\" y=\"258\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">29  30</text>\n  <rect x=\"200\" y=\"300\" width=\"300\" height=\"40\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, #f9f9f9)\" stroke=\"none\"/>\n  <line x1=\"200\" y1=\"300\" x2=\"500\" y2=\"300\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <circle cx=\"216\" cy=\"320\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"216\" y=\"324.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"420\" y=\"324\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"system-ui\">Cancel</text>\n  <text x=\"468\" y=\"324\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"system-ui\" font-weight=\"700\">OK</text>\n  <rect x=\"420\" y=\"24\" width=\"74\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"432\" cy=\"35\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"432\" y=\"39\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"445\" y=\"39\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <rect x=\"204\" y=\"86\" width=\"292\" height=\"214\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"430\" cy=\"96\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"430\" y=\"100\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"443\" y=\"100\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 700 360",
            "svgDesc": "Schematic of the DatePicker component with numbered internal regions.",
            "legend": [
                {
                    "cls": ".origam-date-picker",
                    "num": 1,
                    "descriptionKey": "components.date_picker.anatomy.root",
                    "descriptionFallback": "Root element. Fixed width 328px (368px with showWeek). Built on OrigamPicker with overflow:hidden. Modifier --year / --months applied while switching view."
                },
                {
                    "cls": "OrigamDatePickerHeader",
                    "num": 2,
                    "descriptionKey": "components.date_picker.anatomy.header",
                    "descriptionFallback": "Coloured header strip (background from header.background-color token = color.action.primary.bg). Shows the selected date. Hidden via hideHeader prop. Replaced by the #header slot.",
                    "slots": [
                        "header"
                    ]
                },
                {
                    "cls": "OrigamDatePickerControls",
                    "num": 3,
                    "descriptionKey": "components.date_picker.anatomy.controls",
                    "descriptionFallback": "Navigation bar with prev/next arrow buttons and a text button that toggles between month, months and year views."
                },
                {
                    "cls": "OrigamDatePickerMonth",
                    "num": 4,
                    "descriptionKey": "components.date_picker.anatomy.month",
                    "descriptionFallback": "Day-grid view. Weekday labels row + 6 rows of day buttons. Day cells use day.size (40px) and day.border-radius (full). Animated via OrigamFade when switching views."
                },
                {
                    "cls": ".origam-picker__actions",
                    "num": 5,
                    "descriptionKey": "components.date_picker.anatomy.actions",
                    "descriptionFallback": "Optional action buttons row. Use for Cancel / OK confirmation pattern. Only rendered when the #actions slot is provided.",
                    "slots": [
                        "actions"
                    ]
                },
                {
                    "cls": ".origam-picker__title",
                    "num": 6,
                    "descriptionKey": "components.date_picker.anatomy.title_zone",
                    "descriptionFallback": "Title line of the picker.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-picker__body",
                    "num": 7,
                    "descriptionKey": "components.date_picker.anatomy.body_zone",
                    "descriptionFallback": "Body holding the controls and the month.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "date-picker-month",
        "bfc89408f5d49982c2f1dabc5413f4f8",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <!-- root -->\n  <rect x=\"40\" y=\"20\" width=\"620\" height=\"240\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <!-- week numbers column -->\n  <rect x=\"40\" y=\"20\" width=\"52\" height=\"240\" rx=\"6\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.05))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"66\" y=\"50\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Wk</text>\n  <text x=\"66\" y=\"80\"  font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">22</text>\n  <text x=\"66\" y=\"110\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">23</text>\n  <text x=\"66\" y=\"140\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">24</text>\n  <text x=\"66\" y=\"170\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">25</text>\n  <text x=\"66\" y=\"200\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">26</text>\n  <!-- days grid -->\n  <rect x=\"96\" y=\"20\" width=\"564\" height=\"240\" rx=\"0\" fill=\"none\"/>\n  <!-- weekday header row -->\n  <rect x=\"96\" y=\"20\" width=\"564\" height=\"36\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"378\" y=\"42\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Lu  Ma  Me  Je  Ve  Sa  Di</text>\n  <!-- day cells sample -->\n  <text x=\"378\" y=\"76\"  font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\"> 1   2   3   4   5   6   7</text>\n  <text x=\"378\" y=\"106\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\"> 8   9  10  11  12  13  14</text>\n  <!-- selected day -->\n  <circle cx=\"312\" cy=\"135\" r=\"14\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"312\" y=\"139\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">15</text>\n  <text x=\"386\" y=\"140\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\">16  17  18  19  20  21</text>\n  <text x=\"378\" y=\"170\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\">22  23  24  25  26  27  28</text>\n  <text x=\"346\" y=\"200\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\">29  30</text>\n  <!-- adjacent days faded -->\n  <text x=\"430\" y=\"200\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #aaa)\" text-anchor=\"middle\" font-family=\"system-ui\" opacity=\"0.5\"> 1   2   3   4</text>\n  <!-- markers -->\n  <circle cx=\"48\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"48\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"104\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"104\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"104\" cy=\"56\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"104\" y=\"60.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"312\" cy=\"118\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"312\" y=\"122.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"104\" y=\"184\" width=\"540\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"560\" cy=\"197\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"560\" y=\"201\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"573\" y=\"201\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#days</text>",
            "svgViewBox": "0 0 700 280",
            "svgDesc": "Schematic of the DatePickerMonth component showing weekday labels, day cells and week numbers column.",
            "legend": [
                {
                    "cls": ".origam-date-picker-month",
                    "num": 1,
                    "descriptionKey": "components.date_picker_month.anatomy.root",
                    "descriptionFallback": "Root flex container. Display: flex, padding: 0 12px 8px. Hosts the weeks column and the days grid side by side."
                },
                {
                    "cls": ".origam-date-picker-month__weeks",
                    "num": 2,
                    "descriptionKey": "components.date_picker_month.anatomy.weeks",
                    "descriptionFallback": "Optional week-numbers column. Visible when showWeek=true. Uses grid-template-rows: repeat(7, 1fr)."
                },
                {
                    "cls": ".origam-date-picker-month__weekday",
                    "num": 3,
                    "descriptionKey": "components.date_picker_month.anatomy.weekday",
                    "descriptionFallback": "Weekday label cell (Mon, Tue…). Font-size 0.85rem. Hidden when hideWeekdays=true."
                },
                {
                    "cls": ".origam-date-picker-month__day",
                    "num": 4,
                    "descriptionKey": "components.date_picker_month.anatomy.day",
                    "descriptionFallback": "Day cell. 40×40px. Contains the day button. Modifiers: --selected, --today, --adjacent, --hide-adjacent, --week-start, --week-end."
                },
                {
                    "cls": ".origam-date-picker-month__row",
                    "num": 5,
                    "descriptionKey": "components.date_picker_month.anatomy.row_zone",
                    "descriptionFallback": "One week row of day buttons.",
                    "slots": [
                        "days"
                    ]
                }
            ]
        }
    ],
    [
        "dialog",
        "30d1a647870ccc8b9e3f84a75fb4e0ac",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <!-- overlay scrim -->\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"280\" rx=\"4\" fill=\"rgba(0,0,0,0.08)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"6 3\"/>\n  <text x=\"350\" y=\"25\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-style=\"italic\">origam-overlay (scrim)</text>\n  <!-- card surface -->\n  <rect x=\"100\" y=\"40\" width=\"500\" height=\"220\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <!-- header zone -->\n  <rect x=\"100\" y=\"40\" width=\"500\" height=\"56\" rx=\"8\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"72\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">header — prepend | title | subtitle | append (close btn)</text>\n  <!-- content zone -->\n  <rect x=\"100\" y=\"96\" width=\"500\" height=\"108\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"155\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#content slot + isRead sentinel</text>\n  <!-- footer zone -->\n  <rect x=\"100\" y=\"204\" width=\"500\" height=\"56\" rx=\"8\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"236\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">footer — action buttons</text>\n  <!-- numbering -->\n  <circle cx=\"18\" cy=\"18\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"18\" y=\"22.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"108\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"52.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"108\" cy=\"104\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"108.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"108\" cy=\"212\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"216.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"294\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"130\" y=\"100\" width=\"200\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"144\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"144\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"157\" y=\"118\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#asset</text>\n  <rect x=\"370\" y=\"100\" width=\"200\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"384\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"384\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"397\" y=\"118\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the Dialog component showing overlay wrapper, card body, header, content, and footer zones.",
            "legend": [
                {
                    "cls": ".origam-overlay (scrim)",
                    "num": 1,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.dialog.anatomy.overlay",
                    "descriptionFallback": "Full-viewport overlay managed by OrigamOverlay. Blocks interaction with the page and handles click-outside / Escape key."
                },
                {
                    "cls": ".origam-card (header)",
                    "num": 2,
                    "slots": [
                        "header",
                        "header-append",
                        "header-prepend",
                        "header-title",
                        "header-subtitle",
                        "header-content"
                    ],
                    "descriptionKey": "components.dialog.anatomy.header",
                    "descriptionFallback": "Card header zone with prepend (status icon), title (aria-labelledby target), subtitle, and append (close button)."
                },
                {
                    "cls": ".origam-card__content",
                    "num": 3,
                    "slots": [
                        "text",
                        "content"
                    ],
                    "descriptionKey": "components.dialog.anatomy.content",
                    "descriptionFallback": "Scrollable content body. Contains the #content slot plus an invisible IntersectionObserver sentinel that fires isRead when scrolled into view."
                },
                {
                    "cls": ".origam-card__footer",
                    "num": 4,
                    "slots": [
                        "footer"
                    ],
                    "descriptionKey": "components.dialog.anatomy.footer",
                    "descriptionFallback": "Footer area for action buttons. Typically Cancel and Confirm. Fixed at the bottom in scrollable mode."
                },
                {
                    "cls": ".origam-dialog",
                    "num": 5,
                    "slots": [
                        "activator"
                    ],
                    "descriptionKey": "components.dialog.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-card__asset",
                    "num": 6,
                    "descriptionKey": "components.dialog.anatomy.asset_zone",
                    "descriptionFallback": "Media area of the inner card.",
                    "slots": [
                        "asset"
                    ]
                },
                {
                    "cls": ".origam-card__skeleton",
                    "num": 7,
                    "descriptionKey": "components.dialog.anatomy.skeleton_zone",
                    "descriptionFallback": "Loading state of the inner card.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "expansion-panel",
        "bc973d844db7165fe25dc4e96e3a1779",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.6\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.18))\"/>\n  <rect x=\"48\" y=\"32\" width=\"604\" height=\"52\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"61\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel-header (button)</text>\n  <rect x=\"48\" y=\"96\" width=\"604\" height=\"76\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"138\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel-content (role=region)</text>\n  <circle cx=\"36\" cy=\"24\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"28.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"36\" cy=\"20\" r=\"7\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"23\" font-size=\"7\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"56\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"56\" cy=\"104\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"108\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"36\" y=\"86\" width=\"624\" height=\"8\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"580\" cy=\"90\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"580\" y=\"94\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"593\" y=\"94\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the ExpansionPanel component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-expansion-panel",
                    "num": 1,
                    "slots": [
                        "wrapper"
                    ],
                    "descriptionKey": "components.expansion_panel.anatomy.root",
                    "descriptionFallback": "Root element. Flex container for shadow, header and content."
                },
                {
                    "cls": ".origam-expansion-panel__shadow",
                    "num": 2,
                    "descriptionKey": "components.expansion_panel.anatomy.shadow",
                    "descriptionFallback": "Absolutely positioned shadow layer. Uses box-shadow token. z-index: -1 prevents clipping content."
                },
                {
                    "cls": ".origam-expansion-panel__header / origam-expansion-panel-header",
                    "num": 3,
                    "descriptionKey": "components.expansion_panel.anatomy.header",
                    "descriptionFallback": "Rendered as a <button> with aria-expanded and aria-controls. Carries the overlay, wrapper, prepend, title, append and expand icon.",
                    "slots": [
                        "header",
                        "append"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__content / origam-expansion-panel-content",
                    "num": 4,
                    "descriptionKey": "components.expansion_panel.anatomy.content",
                    "descriptionFallback": "Content region with role=\"region\" and aria-labelledby. Animated via OrigamExpandY transition. Hosts the default slot."
                },
                {
                    "cls": ".origam-expansion-panel__loader",
                    "num": 5,
                    "descriptionKey": "components.expansion_panel.anatomy.loader_zone",
                    "descriptionFallback": "Loading bar of the panel.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "expansion-panels",
        "7cae95a723671b7528cad198597cd040",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"668\" height=\"188\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">.origam-expansion-panels</text>\n  <rect x=\"32\" y=\"56\" width=\"636\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"90\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel ① (slot item 0)</text>\n  <rect x=\"32\" y=\"128\" width=\"636\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"162\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel ② (slot item 1)</text>\n  <circle cx=\"24\" cy=\"24\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"28\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"40\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"40\" y=\"68\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"420\" y=\"60\" width=\"240\" height=\"52\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"436\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"436\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"449\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header</text>\n  <text x=\"449\" y=\"85\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <text x=\"449\" y=\"96\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <text x=\"449\" y=\"107\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"420\" y=\"134\" width=\"240\" height=\"46\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"436\" cy=\"156\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"436\" y=\"160\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"449\" y=\"160\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#content</text>",
            "svgViewBox": "0 0 700 220",
            "svgDesc": "Schematic of the ExpansionPanels container with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-expansion-panels",
                    "num": 1,
                    "slots": [
                        "default",
                        "item"
                    ],
                    "descriptionKey": "components.expansion_panels.anatomy.root",
                    "descriptionFallback": "Root flex container. Wraps all panels. Mode modifier classes (--accordion, --flat, --popout, --inset) control layout and border-radius of children."
                },
                {
                    "cls": ".origam-expansion-panel (child)",
                    "num": 2,
                    "descriptionKey": "components.expansion_panels.anatomy.panel_child",
                    "descriptionFallback": "Each OrigamExpansionPanel child. Border-radius is managed by the parent's CSS selectors (:first-child, :last-child) for mode-specific shapes.",
                    "slots": [
                        "wrapper"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__header",
                    "num": 3,
                    "descriptionKey": "components.expansion_panels.anatomy.header_zone",
                    "descriptionFallback": "Header of each child panel.",
                    "slots": [
                        "header",
                        "prepend",
                        "title",
                        "append"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__content",
                    "num": 4,
                    "descriptionKey": "components.expansion_panels.anatomy.content_zone",
                    "descriptionFallback": "Content of each child panel.",
                    "slots": [
                        "content"
                    ]
                }
            ]
        }
    ]
]

export const ANATOMY_ZONES_LOT3: ReadonlyArray<readonly [slug: string, oldSvgMd5: string, patch: object]> = [
    [
        "app",
        "2193c14fa53fd4aeb7734b412f29fda9",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"24\" width=\"644\" height=\"132\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"48\" y=\"44\" width=\"604\" height=\"32\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"64\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">OrigamLayout (forwarded)</text>\n  <rect x=\"48\" y=\"84\" width=\"604\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"118\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default slot</text>\n  <circle cx=\"36\" cy=\"32\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"36.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"52\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"56\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"50\" y=\"86\" width=\"600\" height=\"56\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"70\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"70\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"83\" y=\"118\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the App component with 3 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-app",
                    "num": 1,
                    "descriptionKey": "components.app.anatomy.root",
                    "descriptionFallback": "Root element. Applies RTL utility classes and forwards all props to the inner OrigamLayout."
                },
                {
                    "cls": "origam-layout (inner)",
                    "num": 2,
                    "descriptionKey": "components.app.anatomy.layout",
                    "descriptionFallback": "Internal OrigamLayout receiving color, bgColor, fullHeight and overlaps. Hosts the default slot."
                },
                {
                    "cls": ".origam-layout__wrapper",
                    "num": 3,
                    "descriptionKey": "components.app.anatomy.wrapper_zone",
                    "descriptionFallback": "Wrapper of the layout holding the page content.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "app-bar",
        "53c7956ab1bb85fc8ae5a908eec8b3b4",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"20\" width=\"668\" height=\"64\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"20\" width=\"60\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"76\" y=\"20\" width=\"480\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.18))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"556\" y=\"20\" width=\"128\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"24\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"46\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <circle cx=\"84\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"84\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"316\" y=\"57\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default (title / nav)</text>\n  <circle cx=\"564\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"564\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"620\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"16\" y=\"84\" width=\"668\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"24\" cy=\"88\" r=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"91.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"200\" y=\"112\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\">#content slot (progress bar, custom content)</text>\n  <line x1=\"16\" y1=\"28\" x2=\"4\" y2=\"16\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"60\" y=\"14\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-app-bar (header)</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"154\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"90\" y=\"50\" width=\"110\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"102\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"102\" y=\"66\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"115\" y=\"66\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>",
            "svgViewBox": "0 0 700 160",
            "svgDesc": "Schematic of the AppBar component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-bar__img / .origam-toolbar__prepend",
                    "num": 1,
                    "descriptionKey": "components.app_bar.anatomy.prepend",
                    "descriptionFallback": "Prepend area. Hosts navigation icon, logo, or optional background image via #img slot.",
                    "slots": [
                        "prepend",
                        "img"
                    ]
                },
                {
                    "cls": "#default",
                    "num": 2,
                    "descriptionKey": "components.app_bar.anatomy.default",
                    "descriptionFallback": "Main content area forwarded to OrigamToolbar. Typically holds title text and spacers.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": "#append",
                    "num": 3,
                    "descriptionKey": "components.app_bar.anatomy.append",
                    "descriptionFallback": "Trailing zone. Action icons, account avatar, search trigger.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": "#content",
                    "num": 4,
                    "descriptionKey": "components.app_bar.anatomy.content",
                    "descriptionFallback": "Optional full-width content slot rendered below the bar row (e.g. a progress indicator).",
                    "slots": [
                        "content"
                    ]
                },
                {
                    "cls": ".origam-app-bar",
                    "num": 5,
                    "descriptionKey": "components.app-bar.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-toolbar__title",
                    "num": 6,
                    "descriptionKey": "components.app_bar.anatomy.title_zone",
                    "descriptionFallback": "Title area of the bar.",
                    "slots": [
                        "title"
                    ]
                }
            ]
        }
    ],
    [
        "audio",
        "61a80252764cd594f28e74631839f6cd",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"240\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"28\" y=\"28\" width=\"108\" height=\"108\" rx=\"8\" fill=\"var(--origam-color__surface---overlay, #f5f3ff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"82\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">cover</text>\n  <rect x=\"152\" y=\"28\" width=\"440\" height=\"50\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f5f3ff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"372\" y=\"58\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">title / artist / album metadata</text>\n  <rect x=\"152\" y=\"88\" width=\"440\" height=\"40\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"372\" y=\"113\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">waveform scrubber</text>\n  <rect x=\"28\" y=\"150\" width=\"644\" height=\"50\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f5f3ff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"180\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">OrigamMediaController (transport)</text>\n  <rect x=\"28\" y=\"215\" width=\"644\" height=\"30\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, #f5f3ff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"235\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">playlist list (optional)</text>\n  <circle cx=\"30\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"30\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"152\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"152\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"152\" cy=\"88\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"152\" y=\"92\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"30\" cy=\"150\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"30\" y=\"154\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"30\" cy=\"215\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"30\" y=\"219\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"274\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <rect x=\"600\" y=\"28\" width=\"74\" height=\"48\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"612\" cy=\"52\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"612\" y=\"56\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"625\" y=\"56\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>\n  <rect x=\"600\" y=\"86\" width=\"74\" height=\"48\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"612\" cy=\"110\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"612\" y=\"114\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"625\" y=\"114\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#error</text>",
            "svgViewBox": "0 0 700 280",
            "svgDesc": "Schematic of the Audio component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-audio__cover",
                    "num": 1,
                    "slots": [
                        "cover"
                    ],
                    "descriptionKey": "components.audio.anatomy.cover",
                    "descriptionFallback": "Album cover image rendered as <figure>. 96 px in expanded, 48 px in compact."
                },
                {
                    "cls": ".origam-audio__header",
                    "num": 2,
                    "slots": [
                        "header",
                        "metadata",
                        "title"
                    ],
                    "descriptionKey": "components.audio.anatomy.header",
                    "descriptionFallback": "Metadata strip: title, artist and album. Hidden when all three are absent."
                },
                {
                    "cls": ".origam-audio__waveform",
                    "num": 3,
                    "descriptionKey": "components.audio.anatomy.waveform",
                    "descriptionFallback": "Waveform visualiser — decoded peaks painted via SVG bars. Visible only when waveform prop is truthy."
                },
                {
                    "cls": ".origam-audio__controller",
                    "num": 4,
                    "slots": [
                        "waveform",
                        "controls"
                    ],
                    "descriptionKey": "components.audio.anatomy.controller",
                    "descriptionFallback": "<OrigamMediaController> shell housing the transport row (play/pause, scrubber, volume, playback-rate menu)."
                },
                {
                    "cls": ".origam-audio__playlist",
                    "num": 5,
                    "slots": [
                        "playlist"
                    ],
                    "descriptionKey": "components.audio.anatomy.playlist",
                    "descriptionFallback": "Ordered list of tracks shown below the transport when playlist prop is set."
                },
                {
                    "cls": ".origam-audio",
                    "num": 6,
                    "descriptionKey": "components.audio.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-audio__loading",
                    "num": 7,
                    "descriptionKey": "components.audio.anatomy.loading_zone",
                    "descriptionFallback": "Shown while the audio loads.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-audio__error",
                    "num": 8,
                    "descriptionKey": "components.audio.anatomy.error_zone",
                    "descriptionFallback": "Shown when playback fails.",
                    "slots": [
                        "error"
                    ]
                }
            ]
        }
    ],
    [
        "bracket",
        "a5b845fdf47cf0113a430dc7324df837",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"220\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"110\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Round 1</text>\n  <rect x=\"30\" y=\"50\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <rect x=\"30\" y=\"125\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <rect x=\"250\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"340\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Semi-finals</text>\n  <rect x=\"260\" y=\"87\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <line x1=\"190\" y1=\"80\" x2=\"260\" y2=\"117\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <line x1=\"190\" y1=\"155\" x2=\"260\" y2=\"117\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"480\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"570\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Final</text>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"22\" cy=\"22\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"22\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"32\" cy=\"52\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"56\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"195\" cy=\"117\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"195\" y=\"121\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"262\" cy=\"89\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"262\" y=\"93\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"482\" y=\"20\" width=\"176\" height=\"198\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"496\" cy=\"54\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"496\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"509\" y=\"58\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#round-title</text>\n  <text x=\"509\" y=\"69\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#match</text>\n  <text x=\"509\" y=\"80\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#competitor</text>",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Bracket component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-bracket",
                    "num": 1,
                    "descriptionKey": "components.bracket.anatomy.root",
                    "descriptionFallback": "Root element. role=\"region\" with aria-label. Scrollable overflow:auto for wide brackets."
                },
                {
                    "cls": ".origam-bracket__rounds",
                    "num": 2,
                    "descriptionKey": "components.bracket.anatomy.rounds",
                    "descriptionFallback": "Flex row (horizontal) or column (vertical) containing all round columns."
                },
                {
                    "cls": ".origam-bracket__match",
                    "num": 3,
                    "descriptionKey": "components.bracket.anatomy.match",
                    "descriptionFallback": "Individual match card rendered by OrigamBracketMatch. Has hover state and focus ring when interactive=true."
                },
                {
                    "cls": ".origam-bracket__connectors",
                    "num": 4,
                    "slots": [
                        "connector"
                    ],
                    "descriptionKey": "components.bracket.anatomy.connectors",
                    "descriptionFallback": "SVG overlay drawing connector paths between match cards. aria-hidden, positioned absolutely."
                },
                {
                    "cls": ".origam-bracket__competitor",
                    "num": 5,
                    "descriptionKey": "components.bracket.anatomy.competitor",
                    "descriptionFallback": "Competitor row rendered by OrigamBracketCompetitor. Carries winner/loser/pending state classes."
                },
                {
                    "cls": ".origam-bracket__round",
                    "num": 6,
                    "descriptionKey": "components.bracket.anatomy.round_zone",
                    "descriptionFallback": "One round column with its title and matches.",
                    "slots": [
                        "round-title",
                        "match",
                        "competitor"
                    ]
                }
            ]
        }
    ],
    [
        "bracket-match",
        "e4f27d034a139734796b0677bfca0ee6",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #f9f5ff)\" rx=\"4\"/>\n  <rect x=\"30\" y=\"20\" width=\"500\" height=\"200\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"30\" y=\"20\" width=\"500\" height=\"36\" rx=\"6\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"40\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-family=\"monospace\">LIVE</text>\n  <text x=\"80\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-family=\"monospace\">14:00 UTC</text>\n  <text x=\"420\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__feedback--danger---bg, #d32f2f)\" font-family=\"monospace\" font-weight=\"600\">Watch live ↗</text>\n  <line x1=\"30\" y1=\"56\" x2=\"530\" y2=\"56\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"30\" y=\"56\" width=\"500\" height=\"82\" fill=\"none\"/>\n  <rect x=\"40\" y=\"68\" width=\"480\" height=\"32\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"60\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"monospace\">Team Alpha</text>\n  <text x=\"490\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"end\" font-family=\"monospace\" font-weight=\"600\">3</text>\n  <line x1=\"30\" y1=\"138\" x2=\"530\" y2=\"138\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"40\" y=\"146\" width=\"480\" height=\"32\" rx=\"2\" fill=\"none\"/>\n  <text x=\"60\" y=\"166\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"monospace\" opacity=\"0.7\">Team Beta</text>\n  <text x=\"490\" y=\"166\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"end\" font-family=\"monospace\" font-weight=\"600\">1</text>\n  <circle cx=\"38\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"38\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"38\" cy=\"60\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"38\" y=\"64.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"280\" cy=\"84\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"280\" y=\"88.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"280\" cy=\"162\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"280\" y=\"166.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"280\" cy=\"138\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"280\" y=\"142.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"34\" y=\"60\" width=\"492\" height=\"156\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"510\" cy=\"198\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"510\" y=\"202\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"497\" y=\"202\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"end\" font-family=\"'JetBrains Mono',monospace\">#competitor</text>",
            "svgViewBox": "0 0 560 240",
            "svgDesc": "Schematic of the BracketMatch card with 6 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-bracket-match",
                    "num": 1,
                    "descriptionKey": "components.bracket_match.anatomy.root",
                    "descriptionFallback": "Root card element. Flex column with border, rounded corners and optional box-shadow. role=\"group\"."
                },
                {
                    "cls": ".origam-bracket-match__meta",
                    "num": 2,
                    "descriptionKey": "components.bracket_match.anatomy.meta",
                    "descriptionFallback": "Meta header bar. Visible only when match.scheduledAt or a resolved status is present. Contains status badge, watch link and schedule time."
                },
                {
                    "cls": ".origam-bracket-match__row (side A)",
                    "num": 3,
                    "descriptionKey": "components.bracket_match.anatomy.row_a",
                    "descriptionFallback": "Competitor A row — an OrigamBracketCompetitor with isWinner/isLoser derived from match.winnerId."
                },
                {
                    "cls": ".origam-bracket-match__row (side B)",
                    "num": 4,
                    "descriptionKey": "components.bracket_match.anatomy.row_b",
                    "descriptionFallback": "Competitor B row — same as A but for the second participant."
                },
                {
                    "cls": ".origam-bracket-match__divider",
                    "num": 5,
                    "descriptionKey": "components.bracket_match.anatomy.divider",
                    "descriptionFallback": "OrigamDivider separator between the two competitor rows."
                },
                {
                    "cls": ".origam-bracket-match__body",
                    "num": 6,
                    "descriptionKey": "components.bracket_match.anatomy.body_zone",
                    "descriptionFallback": "Body holding both competitor rows.",
                    "slots": [
                        "competitor"
                    ]
                }
            ]
        }
    ],
    [
        "calendar",
        "0ddbd9207b91ca65d2461886c3df1bf1",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"50\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"40\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Toolbar: prev / today / next · title · view switcher</text>\n  <rect x=\"10\" y=\"65\" width=\"680\" height=\"25\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"82\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Mon · Tue · Wed · Thu · Fri · Sat · Sun</text>\n  <rect x=\"10\" y=\"90\" width=\"680\" height=\"160\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <line x1=\"107\" y1=\"90\" x2=\"107\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"204\" y1=\"90\" x2=\"204\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"301\" y1=\"90\" x2=\"301\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"398\" y1=\"90\" x2=\"398\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"495\" y1=\"90\" x2=\"495\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"592\" y1=\"90\" x2=\"592\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <rect x=\"204\" y=\"140\" width=\"96\" height=\"16\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"252\" y=\"152\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Team Meeting</text>\n  <rect x=\"398\" y=\"170\" width=\"96\" height=\"16\" rx=\"3\" fill=\"var(--origam-color__feedback--success---bg, #16a34a)\"/>\n  <text x=\"446\" y=\"182\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Lunch</text>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"12\" cy=\"67\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"12\" y=\"71\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"12\" cy=\"92\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"96\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"206\" cy=\"142\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"206\" y=\"146\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"294\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"590\" y=\"68\" width=\"94\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"600\" cy=\"78\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"600\" y=\"82\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"613\" y=\"82\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#dayHeader</text>\n  <rect x=\"20\" y=\"256\" width=\"200\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"34\" cy=\"269\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"34\" y=\"273\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"47\" y=\"273\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#empty</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the Calendar component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-calendar__toolbar",
                    "num": 1,
                    "slots": [
                        "header"
                    ],
                    "descriptionKey": "components.calendar.anatomy.toolbar",
                    "descriptionFallback": "Navigation and view-switcher toolbar. role=\"toolbar\" with aria-label. Contains prev/today/next BtnGroup and view BtnGroup."
                },
                {
                    "cls": ".origam-calendar__weekdays",
                    "num": 2,
                    "descriptionKey": "components.calendar.anatomy.weekdays",
                    "descriptionFallback": "Weekday header row. role=\"row\" with columnheader children. Rendered only in month view."
                },
                {
                    "cls": ".origam-calendar__month-grid",
                    "num": 3,
                    "descriptionKey": "components.calendar.anatomy.month_grid",
                    "descriptionFallback": "Month grid with role=\"grid\". Contains __month-row (role=\"row\") > __day-cell (role=\"gridcell\")."
                },
                {
                    "cls": ".origam-calendar__event",
                    "num": 4,
                    "slots": [
                        "event",
                        "day"
                    ],
                    "descriptionKey": "components.calendar.anatomy.event",
                    "descriptionFallback": "Event chip (<button>) with role=\"button\" and aria-label. Carries inline background-color from categoryColors / event.color."
                },
                {
                    "cls": ".origam-calendar",
                    "num": 5,
                    "descriptionKey": "components.calendar.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-calendar__day-header",
                    "num": 6,
                    "descriptionKey": "components.calendar.anatomy.day_header_zone",
                    "descriptionFallback": "Header of a day column.",
                    "slots": [
                        "dayHeader"
                    ]
                },
                {
                    "cls": ".origam-calendar__agenda-empty",
                    "num": 7,
                    "descriptionKey": "components.calendar.anatomy.agenda_empty_zone",
                    "descriptionFallback": "Shown when the agenda has no events.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "chip",
        "2524900c14ae1c67977bbc70e92124aa",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"60\" y=\"60\" width=\"580\" height=\"80\" rx=\"40\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"60\" y=\"60\" width=\"580\" height=\"80\" rx=\"40\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"108\" cy=\"100\" r=\"28\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.1))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"108\" y=\"104\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">icon</text>\n  <rect x=\"148\" y=\"80\" width=\"280\" height=\"40\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"288\" y=\"105\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Label / #default slot</text>\n  <circle cx=\"572\" cy=\"100\" r=\"24\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.1))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"572\" y=\"104\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">close</text>\n  <circle cx=\"68\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"68\" y=\"72.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"108\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"148\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"148\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"430\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"430\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"548\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"548\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"68\" cy=\"132\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"68\" y=\"136\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"108\" cy=\"132\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"136\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"350\" y=\"200\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑥ overlay + ⑦ underlay = absolute layers, opacity:0 at rest</text>\n  <rect x=\"450\" y=\"72\" width=\"80\" height=\"40\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"462\" cy=\"92\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"462\" y=\"96\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"475\" y=\"96\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#append</text>",
            "svgViewBox": "0 0 700 220",
            "svgDesc": "Schematic of the Chip component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chip",
                    "num": 1,
                    "descriptionKey": "components.chip.anatomy.root",
                    "descriptionFallback": "Root element. Renders as <code>&lt;span&gt;</code> by default; switches to <code>&lt;a&gt;</code> when a link prop is set. Pill shape by default (<code>border-radius: 9999px</code>)."
                },
                {
                    "cls": ".origam-chip__prepend",
                    "num": 2,
                    "descriptionKey": "components.chip.anatomy.prepend",
                    "descriptionFallback": "Leading area. Renders <code>prependIcon</code> or <code>prependAvatar</code>, or the <code>#prepend</code> slot. Present only when <code>hasPrepend</code>."
                },
                {
                    "cls": ".origam-chip__content",
                    "num": 3,
                    "descriptionKey": "components.chip.anatomy.content",
                    "descriptionFallback": "Label zone. Contains the <code>#default</code> slot text or the <code>text</code> prop. Has <code>data-no-activator</code> attribute."
                },
                {
                    "cls": ".origam-chip__filter",
                    "num": 4,
                    "descriptionKey": "components.chip.anatomy.filter",
                    "descriptionFallback": "Filter check icon area. Visible only when <code>filter=true</code> and the chip is selected inside a ChipGroup. Uses <code>OrigamExpandX</code> transition."
                },
                {
                    "cls": ".origam-chip__close",
                    "num": 5,
                    "descriptionKey": "components.chip.anatomy.close",
                    "descriptionFallback": "Close button (<code>OrigamBtn variant=\"text\"</code>). Present when <code>closable=true</code> or the <code>#close</code> slot is used."
                },
                {
                    "cls": ".origam-chip__overlay",
                    "num": 6,
                    "descriptionKey": "components.chip.anatomy.overlay",
                    "descriptionFallback": "Interaction overlay. <code>opacity: 0</code> at rest → 0.24 on hover → 0.12 on focus. Present only when the chip is clickable."
                },
                {
                    "cls": ".origam-chip__underlay",
                    "num": 7,
                    "descriptionKey": "components.chip.anatomy.underlay",
                    "descriptionFallback": "Reserved absolute underlay. <code>position: absolute</code>. Currently unpainted (no background)."
                },
                {
                    "cls": ".origam-chip__append",
                    "num": 8,
                    "descriptionKey": "components.chip.anatomy.append_zone",
                    "descriptionFallback": "Area after the chip content.",
                    "slots": [
                        "append"
                    ]
                }
            ]
        }
    ],
    [
        "chip-group",
        "5ee1c5b28269a66f23293829bf82b3ff",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"24\" width=\"668\" height=\"100\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"16\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"700\">origam-chip-group</text>\n  <rect x=\"32\" y=\"36\" width=\"636\" height=\"76\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"100\" y=\"56\" font-size=\"8.5\" fill=\"var(--origam-color__text---secondary, #6b7280)\" font-family=\"'JetBrains Mono',monospace\">origam-slide-group</text>\n  <rect x=\"48\" y=\"64\" width=\"80\" height=\"32\" rx=\"16\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"88\" y=\"83\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"sans-serif\">Vue ✓</text>\n  <rect x=\"140\" y=\"64\" width=\"100\" height=\"32\" rx=\"16\" fill=\"var(--origam-color__surface---overlay, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\"/>\n  <text x=\"190\" y=\"83\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #111827)\" text-anchor=\"middle\" font-family=\"sans-serif\">TypeScript</text>\n  <rect x=\"252\" y=\"64\" width=\"72\" height=\"32\" rx=\"16\" fill=\"var(--origam-color__surface---overlay, #f3f4f6)\" stroke=\"var(--origam-color__border---default, #e5e7eb)\" stroke-width=\"1\"/>\n  <text x=\"288\" y=\"83\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #111827)\" text-anchor=\"middle\" font-family=\"sans-serif\">CSS</text>\n  <text x=\"48\" y=\"110\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" font-family=\"'JetBrains Mono',monospace\">origam-chip (slot default)</text>\n  <text x=\"350\" y=\"148\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #9ca3af)\" text-anchor=\"middle\" font-family=\"sans-serif\">OrigamDefaultsProvider propagates color/bgColor to chip children</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"174\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"344\" y=\"58\" width=\"200\" height=\"44\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"356\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"356\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"369\" y=\"84\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"66\" cy=\"50\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"66\" y=\"54\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"40\" cy=\"107\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"40\" y=\"111\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"190\" cy=\"141\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"190\" y=\"145\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the ChipGroup component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chip-group",
                    "num": 1,
                    "descriptionKey": "components.chip_group.anatomy.root",
                    "descriptionFallback": "Root element."
                },
                {
                    "cls": "origam-slide-group",
                    "num": 2,
                    "descriptionKey": "components.chip_group.anatomy.slide_group",
                    "descriptionFallback": "Horizontal scrollable container with prev/next navigation buttons. Receives filtered SlideGroup props."
                },
                {
                    "cls": "origam-chip (slot children)",
                    "num": 3,
                    "descriptionKey": "components.chip_group.anatomy.chip",
                    "descriptionFallback": "Child chip elements provided via the default slot. Receive selection state from the group context (ORIGAM_CHIP_GROUP_KEY)."
                },
                {
                    "cls": "origam-defaults-provider",
                    "num": 4,
                    "descriptionKey": "components.chip_group.anatomy.defaults_provider",
                    "descriptionFallback": "Injects default color, bgColor and other visual props into all descendant origam-chip elements."
                },
                {
                    "cls": ".origam-slide-group__content",
                    "num": 5,
                    "descriptionKey": "components.chip_group.anatomy.content_zone",
                    "descriptionFallback": "Scrolling content holding the chips.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "clipboard",
        "e35a03a6f63571b6444c860d825abb92",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"100\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"40\" y=\"60\" width=\"100\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__action--primary---bg, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"90\" y=\"95\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">default-trigger</text>\n  <rect x=\"160\" y=\"60\" width=\"180\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__feedback--success---bgSubtle, rgba(22,163,74,0.06))\" stroke=\"var(--origam-color__feedback--success---border, rgba(22,163,74,0.35))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"250\" y=\"89\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">default-label</text>\n  <text x=\"250\" y=\"104\" font-size=\"9\" fill=\"var(--origam-color__feedback--success---fgSubtle, #16a34a)\" text-anchor=\"middle\" font-family=\"sans-serif\">(visible when copied = true)</text>\n  <circle cx=\"28\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"90\" cy=\"54\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"90\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"250\" cy=\"54\" r=\"10\" fill=\"var(--origam-color__feedback--success---fgSubtle, #16a34a)\"/>\n  <text x=\"250\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"350\" y=\"165\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">② and ③ are the built-in trigger — replaced when #default slot is provided</text>\n  <circle cx=\"56\" cy=\"92\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"96\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the Clipboard component with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-clipboard",
                    "num": 1,
                    "slots": [
                        "feedback",
                        "default"
                    ],
                    "descriptionKey": "components.clipboard.anatomy.root",
                    "descriptionFallback": "Root element (default tag: span). Carries BEM modifiers --copied and --disabled."
                },
                {
                    "cls": ".origam-clipboard__default-trigger",
                    "num": 2,
                    "descriptionKey": "components.clipboard.anatomy.trigger",
                    "descriptionFallback": "Built-in trigger button (all: unset). Rendered only when no #default slot is provided."
                },
                {
                    "cls": ".origam-clipboard__default-label",
                    "num": 3,
                    "descriptionKey": "components.clipboard.anatomy.label",
                    "descriptionFallback": "Feedback text label (aria-live=\"polite\"). Visible only when copied=true."
                },
                {
                    "cls": ".origam-clipboard__default-icon",
                    "num": 4,
                    "descriptionKey": "components.clipboard.anatomy.icon",
                    "descriptionFallback": "OrigamIcon inside the default trigger. Switches between mdi-content-copy and mdi-check on copy."
                }
            ]
        }
    ],
    [
        "color-picker",
        "cc67c650068d227374c20c8d67055e1a",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"175\" y=\"20\" width=\"350\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"183\" y=\"28\" width=\"334\" height=\"120\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.7\"/>\n  <circle cx=\"310\" cy=\"88\" r=\"8\" fill=\"white\" stroke=\"white\" stroke-width=\"2\" opacity=\"0.9\"/>\n  <rect x=\"183\" y=\"156\" width=\"334\" height=\"24\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.06))\"/>\n  <rect x=\"195\" y=\"162\" width=\"28\" height=\"12\" rx=\"6\" fill=\"#7c3aed\"/>\n  <rect x=\"233\" y=\"162\" width=\"270\" height=\"12\" rx=\"6\" fill=\"linear-gradient(to right, red, blue)\"/>\n  <rect x=\"183\" y=\"186\" width=\"334\" height=\"24\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\"/>\n  <text x=\"350\" y=\"202\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">HEX / RGB / HSL inputs</text>\n  <rect x=\"183\" y=\"218\" width=\"334\" height=\"52\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\"/>\n  <text x=\"350\" y=\"248\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"sans-serif\">Swatches (optional)</text>\n  <circle cx=\"183\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"183\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"310\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"310\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"195\" cy=\"156\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"195\" y=\"160\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"350\" cy=\"180\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"350\" y=\"184\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"350\" cy=\"212\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"216\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"350\" cy=\"265\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"350\" y=\"269\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"350\" y=\"290\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">Each sub-component emits update:colorHsv — changes bubble up to OrigamColorPicker</text>\n  <rect x=\"186\" y=\"30\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"198\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"198\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"211\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <rect x=\"186\" y=\"56\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"198\" cy=\"66\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"198\" y=\"70\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"211\" y=\"70\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header</text>\n  <rect x=\"400\" y=\"30\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"412\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"412\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"425\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#actions</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the ColorPicker with 9 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-color-picker",
                    "num": 1,
                    "descriptionKey": "components.color_picker.anatomy.root",
                    "descriptionFallback": "Root element wrapping OrigamPicker. Inherits picker chrome (title, header, actions slots)."
                },
                {
                    "cls": ".origam-color-picker-canvas",
                    "num": 2,
                    "descriptionKey": "components.color_picker.anatomy.canvas",
                    "descriptionFallback": "Gradient canvas (OrigamColorPickerCanvas). Drag to change saturation + value. Hidden when hideCanvas=true."
                },
                {
                    "cls": ".origam-color-picker-preview",
                    "num": 3,
                    "descriptionKey": "components.color_picker.anatomy.preview",
                    "descriptionFallback": "Hue and alpha sliders + preview swatch (OrigamColorPickerPreview). Hidden when hideSliders=true."
                },
                {
                    "cls": ".origam-color-picker__controls",
                    "num": 4,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.color_picker.anatomy.controls",
                    "descriptionFallback": "Row grouping the preview strip and edit inputs."
                },
                {
                    "cls": ".origam-color-picker-edit",
                    "num": 5,
                    "descriptionKey": "components.color_picker.anatomy.edit",
                    "descriptionFallback": "Input fields + mode switcher (OrigamColorPickerEdit). Hidden when hideInputs=true."
                },
                {
                    "cls": ".origam-color-picker-swatches",
                    "num": 6,
                    "descriptionKey": "components.color_picker.anatomy.swatches",
                    "descriptionFallback": "Predefined swatch grid (OrigamColorPickerSwatches). Visible only when showSwatches=true."
                },
                {
                    "cls": ".origam-picker__title",
                    "num": 7,
                    "descriptionKey": "components.color_picker.anatomy.title_zone",
                    "descriptionFallback": "Title line of the picker.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-picker__header",
                    "num": 8,
                    "descriptionKey": "components.color_picker.anatomy.header_zone",
                    "descriptionFallback": "Header of the picker.",
                    "slots": [
                        "header"
                    ]
                },
                {
                    "cls": ".origam-picker__actions",
                    "num": 9,
                    "descriptionKey": "components.color_picker.anatomy.actions_zone",
                    "descriptionFallback": "Actions row of the picker.",
                    "slots": [
                        "actions"
                    ]
                }
            ]
        }
    ],
    [
        "command-palette",
        "8bd0a193cfdfca7232e28ae565757b2d",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"320\" fill=\"var(--origam-color__surface---sunken, #f5f5f5)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"280\" rx=\"4\" fill=\"rgba(0,0,0,0.4)\" stroke=\"none\"/>\n  <rect x=\"100\" y=\"60\" width=\"500\" height=\"220\" rx=\"12\" fill=\"var(--origam-color__surface---elevated, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.12))\" stroke-width=\"1.5\"/>\n  <rect x=\"100\" y=\"60\" width=\"500\" height=\"54\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"126\" cy=\"87\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"126\" y=\"91.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"148\" y=\"70\" width=\"330\" height=\"34\" rx=\"6\" fill=\"var(--origam-color__surface---sunken, #f5f5f5)\" stroke=\"none\"/>\n  <text x=\"162\" y=\"92\" font-size=\"11\" fill=\"var(--origam-color__text---disabled, #aaa)\" font-family=\"'JetBrains Mono',monospace\">Type a command…</text>\n  <circle cx=\"490\" cy=\"87\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"490\" y=\"91.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"100\" y=\"114\" width=\"500\" height=\"120\" fill=\"var(--origam-color__surface---elevated, #fff)\" stroke=\"none\"/>\n  <circle cx=\"116\" cy=\"130\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"116\" y=\"134.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"130\" y=\"128\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"'JetBrains Mono',monospace\">NAVIGATION</text>\n  <rect x=\"108\" y=\"140\" width=\"484\" height=\"36\" rx=\"6\" fill=\"var(--origam-color__action--secondary---bg, rgba(124,58,237,0.08))\"/>\n  <circle cx=\"124\" cy=\"158\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"124\" y=\"162.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"148\" y=\"161\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui,sans-serif\">Go to Settings</text>\n  <rect x=\"500\" y=\"148\" width=\"80\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(0,0,0,0.2))\" stroke-width=\"1\"/>\n  <text x=\"540\" y=\"161\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #666)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">⌘K</text>\n  <circle cx=\"116\" cy=\"206\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"116\" y=\"210.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"100\" y=\"234\" width=\"500\" height=\"46\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, #f9f9f9)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <circle cx=\"116\" cy=\"257\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"116\" y=\"261.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"300\" y=\"280\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b0b0b0)\" text-anchor=\"middle\" font-style=\"italic\">① = backdrop (fixed / inset 0). ② = dialog (role=\"dialog\"). ③ = group-title. ④ = item (role=\"option\"). ⑤ = empty slot. ⑥ = footer.</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"314\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <rect x=\"330\" y=\"192\" width=\"240\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"344\" cy=\"205\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"344\" y=\"209\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"357\" y=\"209\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>",
            "svgViewBox": "0 0 700 320",
            "svgDesc": "Schematic of the CommandPalette component with numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-command-palette__search",
                    "num": 1,
                    "slots": [
                        "search-icon"
                    ],
                    "descriptionKey": "components.command_palette.anatomy.search",
                    "descriptionFallback": "Search bar row. Contains a magnify icon and a <code>&lt;input role=\"combobox\"&gt;</code>."
                },
                {
                    "cls": ".origam-command-palette__dialog",
                    "num": 2,
                    "descriptionKey": "components.command_palette.anatomy.dialog",
                    "descriptionFallback": "Dialog panel (<code>role=\"dialog\" aria-modal=\"true\"</code>). Width controlled by <code>--origam-command-palette---width</code>."
                },
                {
                    "cls": ".origam-command-palette__group-title",
                    "num": 3,
                    "descriptionKey": "components.command_palette.anatomy.group_title",
                    "descriptionFallback": "Group subheader. Rendered for each distinct <code>group</code> value on commands."
                },
                {
                    "cls": ".origam-command-palette__item",
                    "num": 4,
                    "descriptionKey": "components.command_palette.anatomy.item",
                    "descriptionFallback": "Command row (<code>role=\"option\"</code>). Active row receives the active background token. Hosts icon, label, description and kbd hint.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-command-palette__empty",
                    "num": 5,
                    "descriptionKey": "components.command_palette.anatomy.empty",
                    "descriptionFallback": "Empty-state container. Rendered when no commands match. Replaced by the <code>#empty</code> slot."
                },
                {
                    "cls": ".origam-command-palette__footer",
                    "num": 6,
                    "descriptionKey": "components.command_palette.anatomy.footer",
                    "descriptionFallback": "Footer bar with keyboard shortcut hints (<code>↑↓</code> navigate, <code>↵</code> select, <code>Esc</code> close). Replaced by the <code>#footer</code> slot."
                },
                {
                    "cls": ".origam-command-palette",
                    "num": 7,
                    "descriptionKey": "components.command-palette.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-command-palette__loading",
                    "num": 8,
                    "descriptionKey": "components.command_palette.anatomy.loading_zone",
                    "descriptionFallback": "Shown while results load.",
                    "slots": [
                        "loading"
                    ]
                }
            ]
        }
    ],
    [
        "data-list",
        "9c830b5cd87e19a8b981b4da612fe157",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <text x=\"175\" y=\"22\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" text-anchor=\"middle\" font-weight=\"700\">mode=\"avatar\"</text>\n  <text x=\"525\" y=\"22\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" text-anchor=\"middle\" font-weight=\"700\">mode=\"kv\"</text>\n  <rect x=\"20\" y=\"30\" width=\"310\" height=\"250\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"36\" cy=\"38\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"42.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"28\" y=\"50\" width=\"294\" height=\"80\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"52\" cy=\"75\" r=\"18\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.1))\"/>\n  <text x=\"52\" y=\"79\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #666)\" text-anchor=\"middle\">av.</text>\n  <circle cx=\"44\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"44\" y=\"66.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"96\" y=\"68\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\" font-weight=\"600\">Alice Martin</text>\n  <circle cx=\"80\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"80\" y=\"66.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"96\" y=\"86\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"system-ui\">alice@example.com</text>\n  <circle cx=\"80\" cy=\"82\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"80\" y=\"86.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"380\" y=\"30\" width=\"300\" height=\"250\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"396\" cy=\"38\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"396\" y=\"42.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <line x1=\"388\" y1=\"96\" x2=\"672\" y2=\"96\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <text x=\"400\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #888)\" font-family=\"system-ui\">Status</text>\n  <text x=\"540\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Active</text>\n  <circle cx=\"520\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"520\" y=\"74.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"396\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"396\" y=\"74.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the DataList component in avatar mode and kv mode.",
            "legend": [
                {
                    "cls": ".origam-data-list",
                    "num": 1,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.data_list.anatomy.root",
                    "descriptionFallback": "Root element. Renders as <code>&lt;dl&gt;</code> in avatar mode, <code>&lt;div&gt;</code> in kv mode. Background, padding and border-radius from tokens."
                },
                {
                    "cls": ".origam-data-list__title",
                    "num": 2,
                    "slots": [
                        "item",
                        "item.title",
                        "item.title.append",
                        "item.title.prepend"
                    ],
                    "descriptionKey": "components.data_list.anatomy.title",
                    "descriptionFallback": "<code>&lt;dt&gt;</code> element. Hosts the <code>OrigamDataTitle</code> with its prepend avatar/icon and text. Only in avatar mode."
                },
                {
                    "cls": ".origam-data-list__text (first)",
                    "num": 3,
                    "descriptionKey": "components.data_list.anatomy.text",
                    "descriptionFallback": "<code>&lt;dd&gt;</code> elements. Each text row rendered by <code>OrigamDataText</code>. Stacked below the title in avatar mode.",
                    "slots": [
                        "item.text",
                        "item.text.append",
                        "item.text.prepend"
                    ]
                },
                {
                    "cls": ".origam-data-list__text (nth)",
                    "num": 4,
                    "descriptionKey": "components.data_list.anatomy.text_nth",
                    "descriptionFallback": "Additional text rows. Multiple rows are stacked vertically within the item."
                },
                {
                    "cls": ".origam-data-list__kv-value",
                    "num": 5,
                    "slots": [
                        "value"
                    ],
                    "descriptionKey": "components.data_list.anatomy.kv_value",
                    "descriptionFallback": "<code>&lt;dd&gt;</code> element for the value in kv mode. Right-aligned. Accepts inline components (Chip, Avatar…)."
                },
                {
                    "cls": ".origam-data-list__kv-key",
                    "num": 6,
                    "slots": [
                        "key"
                    ],
                    "descriptionKey": "components.data_list.anatomy.kv_key",
                    "descriptionFallback": "<code>&lt;dt&gt;</code> element for the key in kv mode. Width fixed by <code>--origam-data-list__kv---key-width</code>. Muted colour."
                }
            ]
        }
    ]
]

export const ANATOMY_ZONES_LOT4: ReadonlyArray<readonly [slug: string, oldSvgMd5: string, patch: object]> = [
    [
        "alert",
        "3a4a5b8984818a252464bf0b8d107c50",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"160\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"160\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <rect x=\"20\" y=\"40\" width=\"4\" height=\"160\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.6\"/>\n  <rect x=\"32\" y=\"56\" width=\"60\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"62\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"104\" y=\"56\" width=\"400\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <rect x=\"116\" y=\"66\" width=\"376\" height=\"34\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"304\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"600\">Header (icon + title)</text>\n  <rect x=\"116\" y=\"106\" width=\"376\" height=\"64\" rx=\"2\" fill=\"none\"/>\n  <text x=\"304\" y=\"140\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Body / #default slot</text>\n  <rect x=\"512\" y=\"56\" width=\"50\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"537\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"570\" y=\"56\" width=\"52\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"596\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">close</text>\n  <rect x=\"22\" y=\"196\" width=\"656\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.15))\"/>\n  <circle cx=\"28\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"62\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"62\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"108\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"304\" cy=\"74\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"304\" y=\"78\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"304\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"304\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"574\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"574\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"516\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"516\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <circle cx=\"350\" cy=\"200\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"350\" y=\"204\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"350\" y=\"230\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑦ underlay = absolute layer, decorative</text>\n",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Alert component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-alert",
                    "num": 1,
                    "descriptionKey": "components.alert.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid with 4 columns: prepend / content / append / close. <code>role=\"alert\"</code> (assertive) for warning/error, <code>role=\"status\"</code> (polite) for info/success.",
                    "slots": [
                        "wrapper"
                    ]
                },
                {
                    "cls": ".origam-alert__prepend",
                    "num": 2,
                    "descriptionKey": "components.alert.anatomy.prepend",
                    "descriptionFallback": "Leading area (grid-area: prepend). Renders <code>prependIcon</code> or <code>prependAvatar</code>, or the <code>#prepend</code> slot."
                },
                {
                    "cls": ".origam-alert__content",
                    "num": 3,
                    "descriptionKey": "components.alert.anatomy.content",
                    "descriptionFallback": "Content container (grid-area: content). Holds the header (<code>__header</code>) and body (<code>__body</code>)."
                },
                {
                    "cls": ".origam-alert__header",
                    "num": 4,
                    "descriptionKey": "components.alert.anatomy.header",
                    "descriptionFallback": "Header area inside content. Contains the icon and/or title. Rendered only when <code>hasHeader</code> is true."
                },
                {
                    "cls": ".origam-alert__body",
                    "num": 5,
                    "descriptionKey": "components.alert.anatomy.body",
                    "descriptionFallback": "Body area. Contains the <code>#text</code> slot or <code>text</code> prop, plus the <code>#default</code> slot."
                },
                {
                    "cls": ".origam-alert__close",
                    "num": 6,
                    "descriptionKey": "components.alert.anatomy.close",
                    "descriptionFallback": "Close button area (grid-area: close). Rendered only when <code>closable=true</code> or the <code>#close</code> slot is used."
                },
                {
                    "cls": ".origam-alert__underlay",
                    "num": 7,
                    "descriptionKey": "components.alert.anatomy.underlay",
                    "descriptionFallback": "Absolute decorative layer. <code>grid-area: none; position: absolute</code>. Used for the colored border-radius adaptation in the inset border modifier."
                },
                {
                    "cls": ".origam-alert__append",
                    "num": 8,
                    "descriptionKey": "components.alert.anatomy.append",
                    "descriptionFallback": "Trailing area (grid-area: append), between the content and the close button. Renders <code>appendIcon</code> or <code>appendAvatar</code>, or the <code>#append</code> slot."
                }
            ]
        }
    ],
    [
        "chart-legend",
        "5bdb0c2f5765058189034e634cec4da6",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"60\" width=\"660\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"40\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"58\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Revenue</text>\n  <rect x=\"140\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <text x=\"158\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Costs</text>\n  <rect x=\"230\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--success---bg, rgba(34,197,94,0.8))\"/>\n  <text x=\"248\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Profit</text>\n  <rect x=\"320\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.8))\" opacity=\"0.4\"/>\n  <text x=\"338\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\" text-decoration=\"line-through\" opacity=\"0.4\">Margin</text>\n  <circle cx=\"28\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"47\" cy=\"86\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"47\" y=\"90\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"66\" cy=\"86\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"66\" y=\"90\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"330\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"330\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"350\" y=\"155\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">④ --hidden modifier: opacity 0.4 + text-decoration: line-through</text>\n  <rect x=\"136\" y=\"74\" width=\"66\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"170\" cy=\"108\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"170\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"183\" y=\"112\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#legend-item</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the ChartLegend component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart__legend",
                    "num": 1,
                    "descriptionKey": "components.chart_legend.anatomy.root",
                    "descriptionFallback": "Root <ul> element. role=\"list\". Flex layout: row when position=top|bottom, column when left|right."
                },
                {
                    "cls": ".origam-chart__legend-swatch",
                    "num": 2,
                    "descriptionKey": "components.chart_legend.anatomy.swatch",
                    "descriptionFallback": "<span> with background-color from the resolved series colour. aria-hidden=\"true\"."
                },
                {
                    "cls": ".origam-chart__legend-label",
                    "num": 3,
                    "descriptionKey": "components.chart_legend.anatomy.label",
                    "descriptionFallback": "<span> with the series name text."
                },
                {
                    "cls": ".origam-chart__legend-item--hidden",
                    "num": 4,
                    "descriptionKey": "components.chart_legend.anatomy.item_hidden",
                    "descriptionFallback": "BEM modifier when the series is hidden. opacity: 0.4 + text-decoration: line-through."
                },
                {
                    "cls": ".origam-chart__legend-item",
                    "num": 5,
                    "descriptionKey": "components.chart_legend.anatomy.legend_item_zone",
                    "descriptionFallback": "One legend entry: swatch and label.",
                    "slots": [
                        "legend-item"
                    ]
                }
            ]
        }
    ],
    [
        "drawer",
        "9328d5059d2baeb7516598173caa0c23",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <!-- drawer panel -->\n  <rect x=\"30\" y=\"20\" width=\"200\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <!-- prepend zone -->\n  <rect x=\"30\" y=\"20\" width=\"200\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.07))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"130\" y=\"54\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <!-- content zone -->\n  <rect x=\"30\" y=\"80\" width=\"200\" height=\"140\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"130\" y=\"155\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default (scrollable)</text>\n  <!-- append zone -->\n  <rect x=\"30\" y=\"220\" width=\"200\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"130\" y=\"254\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <!-- layout reservation hint -->\n  <rect x=\"240\" y=\"20\" width=\"440\" height=\"260\" rx=\"4\" fill=\"rgba(0,0,0,0.02)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"6 4\"/>\n  <text x=\"460\" y=\"155\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-style=\"italic\">layout main content (offset by drawer width)</text>\n  <!-- numbering -->\n  <circle cx=\"38\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"38\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"38\" cy=\"88\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"38\" y=\"92.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"38\" cy=\"228\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"38\" y=\"232.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"38\" cy=\"148\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"38\" y=\"152.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <!-- scrim overlay hint -->\n  <rect x=\"240\" y=\"20\" width=\"440\" height=\"260\" rx=\"4\" fill=\"rgba(0,0,0,0.06)\" stroke=\"rgba(0,0,0,0.1)\" stroke-width=\"1\" stroke-dasharray=\"3 3\" opacity=\"0.5\"/>\n  <text x=\"460\" y=\"40\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\">scrim (temporary mode only)</text>\n  <rect x=\"26\" y=\"16\" width=\"208\" height=\"268\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"244\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"244\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"257\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#wrapper</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the Drawer component showing the three-zone layout: prepend, content, append.",
            "legend": [
                {
                    "cls": ".origam-drawer",
                    "num": 1,
                    "descriptionKey": "components.drawer.anatomy.root",
                    "descriptionFallback": "Root nav element. Teleported into <code>#layout-id .origam-layout__wrapper</code> so it participates in the layout grid. Renders inline when no OrigamLayout ancestor exists."
                },
                {
                    "cls": ".origam-drawer__prepend",
                    "num": 2,
                    "descriptionKey": "components.drawer.anatomy.prepend",
                    "descriptionFallback": "Fixed zone above the scrollable content. Rendered only when the #prepend slot is filled. <code>flex: none</code> so it does not participate in content scrolling."
                },
                {
                    "cls": ".origam-drawer__append",
                    "num": 3,
                    "descriptionKey": "components.drawer.anatomy.append",
                    "descriptionFallback": "Fixed zone below the scrollable content. Rendered only when the #append slot is filled. <code>flex: none</code>."
                },
                {
                    "cls": ".origam-drawer__content",
                    "num": 4,
                    "descriptionKey": "components.drawer.anatomy.content",
                    "descriptionFallback": "Scrollable content area hosting the #default slot. <code>overflow-y: auto</code>; fills remaining height between prepend and append."
                },
                {
                    "cls": ".origam-drawer__wrapper",
                    "num": 5,
                    "descriptionKey": "components.drawer.anatomy.wrapper_zone",
                    "descriptionFallback": "Wrapper of the drawer content.",
                    "slots": [
                        "wrapper"
                    ]
                }
            ]
        }
    ],
    [
        "form",
        "edf71bc858ff7fa8a9cca9928d3d086d",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"48\" y=\"32\" width=\"604\" height=\"80\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"76\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__content (#default slot — form fields)</text>\n  <rect x=\"48\" y=\"124\" width=\"604\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__feedback--danger---bgSubtle, rgba(220,38,38,0.05))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"140\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__details (OrigamMessages — error / hint)</text>\n  <rect x=\"48\" y=\"156\" width=\"200\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"148\" y=\"169\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">__actions (#actions slot)</text>\n  <circle cx=\"36\" cy=\"24\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"28.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"56\" cy=\"132\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"136\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"60\" cy=\"166\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"60\" y=\"170\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the Form component with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-form",
                    "num": 1,
                    "descriptionKey": "components.form.anatomy.root",
                    "descriptionFallback": "Root <form> element with novalidate (prevents browser default validation). Handles @submit and @reset natively."
                },
                {
                    "cls": ".origam-form__content",
                    "num": 2,
                    "descriptionKey": "components.form.anatomy.content",
                    "descriptionFallback": "Wrapper div hosting the #default slot. Contains all field components that register with the form."
                },
                {
                    "cls": ".origam-form__details",
                    "num": 3,
                    "slots": [
                        "message"
                    ],
                    "descriptionKey": "components.form.anatomy.details",
                    "descriptionFallback": "Form-level messages zone. Renders OrigamMessages when there are form-level errors or hints. Hidden when no messages are active."
                },
                {
                    "cls": ".origam-form__actions",
                    "num": 4,
                    "descriptionKey": "components.form.anatomy.actions",
                    "descriptionFallback": "Actions row. Rendered only when the #actions slot is provided. Flex container with gap and top margin.",
                    "slots": [
                        "actions"
                    ]
                }
            ]
        }
    ],
    [
        "img",
        "44f74cb059d6eb58df18ffd6eecf57d9",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"48\" y=\"36\" width=\"604\" height=\"108\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"80\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__picture (absolute, object-fit: contain/cover)</text>\n  <rect x=\"200\" y=\"52\" width=\"300\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"76\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">__placeholder (lazy load blur)</text>\n  <rect x=\"48\" y=\"156\" width=\"604\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"170\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">#default slot (overlay content)</text>\n  <circle cx=\"36\" cy=\"24\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"28.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"48\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"56\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"60\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <rect x=\"520\" y=\"52\" width=\"140\" height=\"40\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"534\" cy=\"72\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"534\" y=\"76\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"640\" cy=\"166\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"640\" y=\"170\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the Img component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-img",
                    "num": 1,
                    "descriptionKey": "components.img.anatomy.root",
                    "descriptionFallback": "Root element wrapping OrigamResponsive. Carries role=\"img\" when alt is present. Has --booting modifier until aspectRatio resolves."
                },
                {
                    "cls": ".origam-img__picture",
                    "num": 2,
                    "descriptionKey": "components.img.anatomy.picture",
                    "descriptionFallback": "Native <img> element. Absolutely positioned, 100% width/height. Has --cover (object-fit: cover) or --contain (object-fit: contain) modifier. Has --preload modifier with blur filter when showing lazySrc."
                },
                {
                    "cls": ".origam-img__placeholder",
                    "num": 3,
                    "descriptionKey": "components.img.anatomy.placeholder",
                    "descriptionFallback": "Shown during loading (or lazySrc phase) when the #placeholder slot is provided. Absolutely positioned layer behind the main image."
                },
                {
                    "cls": ".origam-img__error",
                    "num": 4,
                    "descriptionKey": "components.img.anatomy.error",
                    "descriptionFallback": "Shown when the image fails to load and the #error slot is provided.",
                    "slots": [
                        "error"
                    ]
                },
                {
                    "cls": ".origam-img__gradient",
                    "num": 5,
                    "descriptionKey": "components.img.anatomy.gradient",
                    "descriptionFallback": "Absolutely positioned <div> rendered when gradient prop is set. Applies background-image: linear-gradient(...)."
                }
            ]
        }
    ],
    [
        "list",
        "cac4a6e7d726057962535f8c447e8c9d",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"24\" y=\"24\" width=\"652\" height=\"232\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"24\" width=\"652\" height=\"32\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"56\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">SECTION HEADER</text>\n  <rect x=\"24\" y=\"56\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <rect x=\"40\" y=\"68\" width=\"24\" height=\"24\" rx=\"12\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\"/>\n  <text x=\"52\" y=\"84\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"sans-serif\">i</text>\n  <text x=\"80\" y=\"79\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1e0036)\" font-family=\"sans-serif\">List item title</text>\n  <text x=\"80\" y=\"94\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"sans-serif\">Subtitle text</text>\n  <rect x=\"24\" y=\"104\" width=\"652\" height=\"48\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"80\" y=\"125\" font-size=\"11\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"sans-serif\">Active item</text>\n  <rect x=\"24\" y=\"152\" width=\"652\" height=\"1\" fill=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\"/>\n  <rect x=\"24\" y=\"153\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\"/>\n  <text x=\"80\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1e0036)\" font-family=\"sans-serif\">Group header (collapsed)</text>\n  <text x=\"660\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\" font-family=\"sans-serif\">▶</text>\n  <rect x=\"24\" y=\"201\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"104\" y=\"230\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"sans-serif\">Nested child item</text>\n  <circle cx=\"32\" cy=\"32\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"36.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"32\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"32\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"32\" cy=\"128\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"132\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"32\" cy=\"177\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"32\" y=\"181\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"32\" cy=\"225\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"32\" y=\"229\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"340\" y=\"26\" width=\"300\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"354\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"354\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"367\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#divider</text>\n  <text x=\"367\" y=\"55\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#subheader</text>",
            "svgViewBox": "0 0 700 280",
            "svgDesc": "Schematic of the List component with subheader, items and group.",
            "legend": [
                {
                    "cls": ".origam-list",
                    "num": 1,
                    "slots": [
                        "default",
                        "show-all"
                    ],
                    "descriptionKey": "components.list.anatomy.root",
                    "descriptionFallback": "Root element. <code>role=\"listbox\"</code>. Manages keyboard navigation (arrow keys, Home, End) and focus tracking."
                },
                {
                    "cls": ".origam-list-item",
                    "num": 2,
                    "slots": [
                        "item"
                    ],
                    "descriptionKey": "components.list.anatomy.item",
                    "descriptionFallback": "Individual row. 3-column grid: prepend | content (title + subtitle) | append. Clickable when link or value is set."
                },
                {
                    "cls": ".origam-list-item--active",
                    "num": 3,
                    "descriptionKey": "components.list.anatomy.item_active",
                    "descriptionFallback": "Active state modifier. Applied when the item value matches the list selection or when active=true."
                },
                {
                    "cls": ".origam-list-group",
                    "num": 4,
                    "slots": [
                        "group",
                        "groupActivator"
                    ],
                    "descriptionKey": "components.list.anatomy.group",
                    "descriptionFallback": "Collapsible group wrapper. The activator header toggles the open state; nested children indent via CSS var."
                },
                {
                    "cls": ".origam-list-item (nested)",
                    "num": 5,
                    "slots": [
                        "childrenItem"
                    ],
                    "descriptionKey": "components.list.anatomy.nested_item",
                    "descriptionFallback": "Child item inside a ListGroup. Inherits indent via <code>--origam-list---indent-padding</code> CSS variable."
                },
                {
                    "cls": ".origam-list-children__item",
                    "num": 6,
                    "descriptionKey": "components.list.anatomy.item_zone",
                    "descriptionFallback": "Child row rendered as a divider or a subheader.",
                    "slots": [
                        "divider",
                        "subheader"
                    ]
                }
            ]
        }
    ],
    [
        "list-group",
        "ded5bde5e4b75e90d52e9bcc2980ff54",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"40\" width=\"644\" height=\"220\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <!-- activator wrapper -->\n  <rect x=\"48\" y=\"60\" width=\"604\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"94\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-list-group-activator (.origam-list-group__activator)</text>\n  <text x=\"350\" y=\"112\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#activator slot → default: origam-list-item (.origam-list-group__header)</text>\n  <!-- items zone -->\n  <rect x=\"48\" y=\"130\" width=\"604\" height=\"110\" rx=\"3\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"160\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">div.origam-list-group__items (v-if isOpen, role=group)</text>\n  <text x=\"350\" y=\"178\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">--origam-list---indent-padding applied to children</text>\n  <text x=\"350\" y=\"220\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">#items slot</text>\n  <!-- numbers -->\n  <circle cx=\"36\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"52.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"72.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"56\" cy=\"138\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"142.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <line x1=\"46\" y1=\"44\" x2=\"88\" y2=\"28\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"92\" y=\"28\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-list-group</text>\n",
            "svgViewBox": "0 0 700 280",
            "svgDesc": "Schematic of the ListGroup component with 3 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-list-group",
                    "num": 1,
                    "descriptionKey": "components.list_group.anatomy.root",
                    "descriptionFallback": "Root element. Carries modifier classes: <code>--prepend</code>, <code>--append</code>, <code>--fluid</code>, <code>--open</code>. Uses <code>v-contrast</code> directive for automatic contrast correction.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": ".origam-list-group__activator",
                    "num": 2,
                    "slots": [
                        "activator"
                    ],
                    "descriptionKey": "components.list_group.anatomy.activator",
                    "descriptionFallback": "OrigamListGroupActivator wrapper around the header slot. Registers the activator context for nested group detection (<code>useNestedGroupActivator</code>)."
                },
                {
                    "cls": ".origam-list-group__items",
                    "num": 3,
                    "slots": [
                        "items"
                    ],
                    "descriptionKey": "components.list_group.anatomy.items",
                    "descriptionFallback": "Collapsible container. Rendered only when <code>isOpen</code> is true (<code>v-if</code>). Wrapped in <code>OrigamExpandY</code> for enter/leave animation. Sets <code>role=\"group\"</code> and <code>aria-labelledby</code> pointing to the activator id."
                }
            ]
        }
    ],
    [
        "list-item",
        "f7f1be3fa0413bcca2c9cdaa2a919481",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"30\" width=\"660\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"30\" width=\"660\" height=\"80\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.6\"/>\n  <rect x=\"32\" y=\"42\" width=\"56\" height=\"56\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <text x=\"60\" y=\"74\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"100\" y=\"42\" width=\"416\" height=\"56\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"108\" y=\"50\" width=\"248\" height=\"16\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.10))\"/>\n  <text x=\"232\" y=\"62\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">title</text>\n  <rect x=\"108\" y=\"74\" width=\"180\" height=\"12\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\"/>\n  <text x=\"198\" y=\"84\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">subtitle</text>\n  <rect x=\"528\" y=\"42\" width=\"140\" height=\"56\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <text x=\"598\" y=\"74\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"20\" y=\"30\" width=\"660\" height=\"80\" rx=\"4\" fill=\"none\"/>\n  <rect x=\"20\" y=\"110\" width=\"660\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\"/>\n  <circle cx=\"28\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"42\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"60\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"60\" y=\"42\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"308\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"308\" y=\"42\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"232\" cy=\"46\" r=\"8\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"232\" y=\"50\" font-size=\"8\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"198\" cy=\"70\" r=\"8\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"198\" y=\"74\" font-size=\"8\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"598\" cy=\"38\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"598\" y=\"42\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"28\" cy=\"108\" r=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"28\" y=\"112\" font-size=\"8\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <line x1=\"38\" y1=\"36\" x2=\"90\" y2=\"18\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"94\" y=\"20\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-list-item</text>\n  <text x=\"350\" y=\"200\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑦ = overlay — absolute, opacity: 0 at rest, visible on hover/active</text>\n",
            "svgViewBox": "0 0 700 220",
            "svgDesc": "Schematic of the ListItem component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-list-item",
                    "num": 1,
                    "descriptionKey": "components.list_item.anatomy.root",
                    "descriptionFallback": "Root element. Renders as <code>&lt;div&gt;</code> by default, <code>&lt;a&gt;</code> when href/to is set. Grid container: 3 columns (prepend / content / append).",
                    "slots": [
                        "wrapper"
                    ]
                },
                {
                    "cls": ".origam-list-item__prepend",
                    "num": 2,
                    "slots": [
                        "prepend"
                    ],
                    "descriptionKey": "components.list_item.anatomy.prepend",
                    "descriptionFallback": "Leading icon/avatar zone. <code>grid-area: prepend</code>. Renders <code>prependIcon</code>, <code>prependAvatar</code>, or the <code>#prepend</code> slot. <code>v-if=\"hasPrepend\"</code>."
                },
                {
                    "cls": ".origam-list-item__content",
                    "num": 3,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.list_item.anatomy.content",
                    "descriptionFallback": "<code>grid-area: content</code>. Contains title, subtitle and the <code>#default</code> slot."
                },
                {
                    "cls": ".origam-list-item__title",
                    "num": 4,
                    "slots": [
                        "title"
                    ],
                    "descriptionKey": "components.list_item.anatomy.title",
                    "descriptionFallback": "Primary text. Truncates with ellipsis (white-space: nowrap). <code>v-if=\"hasTitle\"</code>."
                },
                {
                    "cls": ".origam-list-item__subtitle",
                    "num": 5,
                    "slots": [
                        "subtitle"
                    ],
                    "descriptionKey": "components.list_item.anatomy.subtitle",
                    "descriptionFallback": "Secondary text. Uses <code>-webkit-box</code> clamp via the <code>lines</code> prop. <code>v-if=\"hasSubtitle\"</code>."
                },
                {
                    "cls": ".origam-list-item__append",
                    "num": 6,
                    "slots": [
                        "append"
                    ],
                    "descriptionKey": "components.list_item.anatomy.append",
                    "descriptionFallback": "Trailing icon/avatar zone. <code>grid-area: append</code>. Renders <code>appendIcon</code>, <code>appendAvatar</code>, or the <code>#append</code> slot. <code>v-if=\"hasAppend\"</code>."
                },
                {
                    "cls": ".origam-list-item__overlay",
                    "num": 7,
                    "descriptionKey": "components.list_item.anatomy.overlay",
                    "descriptionFallback": "Absolute interaction scrim. <code>opacity: 0</code> at rest → 0.08 on hover/focus → 0.12 when active. Only rendered when the item is clickable or active."
                }
            ]
        }
    ],
    [
        "timeline",
        "aa1680ecafb311affc77a44e3d1bb69f",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"20\" width=\"544\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"70\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <line x1=\"120\" y1=\"80\" x2=\"120\" y2=\"150\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.3))\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"160\" r=\"10\" fill=\"var(--origam-color__feedback--success---bg, #10b981)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <line x1=\"120\" y1=\"170\" x2=\"120\" y2=\"240\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.3))\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"250\" r=\"10\" fill=\"var(--origam-color__feedback--info---bg, #06b6d4)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <rect x=\"148\" y=\"50\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">Account created</text>\n  <rect x=\"148\" y=\"140\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"166\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">Profile completed</text>\n  <rect x=\"148\" y=\"230\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"256\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">First payment</text>\n  <circle cx=\"36\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"32.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"110\" cy=\"58\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"110\" y=\"62.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"132\" cy=\"82\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"132\" y=\"86.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"148\" cy=\"58\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"148\" y=\"62.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <line x1=\"46\" y1=\"20\" x2=\"80\" y2=\"6\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"84\" y=\"6\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-timeline</text>\n  <rect x=\"40\" y=\"36\" width=\"110\" height=\"236\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"54\" cy=\"56\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"54\" y=\"60\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"67\" y=\"60\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 600 300",
            "svgDesc": "Schematic of the Timeline component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-timeline",
                    "num": 1,
                    "descriptionKey": "components.timeline.anatomy.root",
                    "descriptionFallback": "Root element with role=\"list\". Contains a track-wrapper div in horizontal mode."
                },
                {
                    "cls": ".origam-timeline-item__dot",
                    "num": 2,
                    "descriptionKey": "components.timeline.anatomy.dot",
                    "descriptionFallback": "Circular dot. Background color driven by the item intent via --origam-timeline-item---dot-bg. Hosts the #dot slot (icon by default when icon prop is set)."
                },
                {
                    "cls": ".origam-timeline-item__connector",
                    "num": 3,
                    "descriptionKey": "components.timeline.anatomy.connector",
                    "descriptionFallback": "Vertical (or horizontal) line connecting consecutive dots. Hidden on the last item when truncateLine=true."
                },
                {
                    "cls": ".origam-timeline-item__content",
                    "num": 4,
                    "descriptionKey": "components.timeline.anatomy.content",
                    "descriptionFallback": "Content area next to the dot. Contains the header (title + subtitle) and an optional body. Hosts the #default and #body slots."
                },
                {
                    "cls": ".origam-timeline__track-wrapper",
                    "num": 5,
                    "descriptionKey": "components.timeline.anatomy.track_wrapper_zone",
                    "descriptionFallback": "Wrapper of the track holding the items.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "toolbar",
        "064d032bd9ca86a9ff4b2e6ab493bb5f",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"56\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"96\" width=\"660\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.08))\"/>\n  <rect x=\"28\" y=\"48\" width=\"52\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"54\" y=\"72\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"88\" y=\"56\" width=\"120\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"148\" y=\"72\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">title</text>\n  <rect x=\"216\" y=\"48\" width=\"288\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.20))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"360\" y=\"72\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">content</text>\n  <rect x=\"612\" y=\"48\" width=\"60\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"642\" y=\"72\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <circle cx=\"28\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"54\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"54\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"148\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"148\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"360\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"360\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"642\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"642\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <line x1=\"28\" y1=\"39\" x2=\"28\" y2=\"20\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"50\" y=\"22\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-toolbar</text>\n  <rect x=\"24\" y=\"44\" width=\"652\" height=\"48\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"540\" cy=\"68\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"540\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"553\" y=\"72\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the Toolbar component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-toolbar",
                    "num": 1,
                    "descriptionKey": "components.toolbar.anatomy.root",
                    "descriptionFallback": "Root element. Renders as <code>&lt;header&gt;</code> by default. Hosts the box-shadow and z-index."
                },
                {
                    "cls": ".origam-toolbar__prepend",
                    "num": 2,
                    "descriptionKey": "components.toolbar.anatomy.prepend",
                    "descriptionFallback": "Leading zone. Rendered only when the #prepend slot has content. Margin-end: auto pushes the title to the right."
                },
                {
                    "cls": ".origam-toolbar__title",
                    "num": 3,
                    "descriptionKey": "components.toolbar.anatomy.title",
                    "descriptionFallback": "Title zone. Contains an <code>OrigamTitle</code> by default, or the #title slot."
                },
                {
                    "cls": ".origam-toolbar__content",
                    "num": 4,
                    "descriptionKey": "components.toolbar.anatomy.content",
                    "descriptionFallback": "Flexible center area. flex-grow: 1 so it absorbs all remaining space."
                },
                {
                    "cls": ".origam-toolbar__append",
                    "num": 5,
                    "descriptionKey": "components.toolbar.anatomy.append",
                    "descriptionFallback": "Trailing zone. Rendered only when the #append slot has content. Margin-start: auto pushes it to the far right."
                },
                {
                    "cls": ".origam-toolbar__wrapper",
                    "num": 6,
                    "descriptionKey": "components.toolbar.anatomy.wrapper_zone",
                    "descriptionFallback": "Wrapper of the whole toolbar row.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "video",
        "bcbeda7bf6a1f5cddba21d3005625b9e",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"260\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"200\" rx=\"8\" fill=\"#0a0a0a\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"180\" width=\"660\" height=\"40\" rx=\"0\" fill=\"rgba(10,10,10,0.85)\" rx=\"0\"/>\n  <rect x=\"20\" y=\"218\" width=\"660\" height=\"2\" rx=\"0\" fill=\"rgba(255,255,255,0.08)\"/>\n  <rect x=\"280\" y=\"70\" width=\"140\" height=\"80\" rx=\"50\" fill=\"rgba(255,255,255,0.08)\"/>\n  <text x=\"350\" y=\"116\" font-size=\"28\" fill=\"rgba(255,255,255,0.9)\" text-anchor=\"middle\">▶</text>\n  <rect x=\"30\" y=\"184\" width=\"260\" height=\"28\" rx=\"2\" fill=\"rgba(255,255,255,0.05)\"/>\n  <text x=\"140\" y=\"202\" font-size=\"9\" fill=\"rgba(255,255,255,0.7)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">scrubber + time</text>\n  <rect x=\"580\" y=\"184\" width=\"90\" height=\"28\" rx=\"2\" fill=\"rgba(255,255,255,0.05)\"/>\n  <text x=\"625\" y=\"202\" font-size=\"9\" fill=\"rgba(255,255,255,0.7)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">vol · pip · fs</text>\n  <circle cx=\"28\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"350\" cy=\"78\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"82\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"28\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"28\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"140\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"140\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"625\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"625\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"50\" y=\"60\" width=\"150\" height=\"30\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"64\" cy=\"75\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"64\" y=\"79\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"77\" y=\"79\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>\n  <rect x=\"50\" y=\"110\" width=\"150\" height=\"30\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"64\" cy=\"125\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"64\" y=\"129\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"77\" y=\"129\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#error</text>",
            "svgViewBox": "0 0 700 260",
            "svgDesc": "Schematic of the Video player with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-video",
                    "num": 1,
                    "descriptionKey": "components.video.anatomy.root",
                    "descriptionFallback": "Root wrapper. position: relative, aspect-ratio enforced, border-radius from rounded prop."
                },
                {
                    "cls": ".origam-video__poster",
                    "num": 2,
                    "descriptionKey": "components.video.anatomy.poster",
                    "descriptionFallback": "Poster overlay rendered before playback starts. Hides on play. The #poster slot replaces it.",
                    "slots": [
                        "poster"
                    ]
                },
                {
                    "cls": ".origam-video__controls",
                    "num": 3,
                    "descriptionKey": "components.video.anatomy.controls",
                    "descriptionFallback": "Control bar. Overlaid (inset=true, default) or always-visible (inset=false). The #controls slot replaces the entire bar.",
                    "slots": [
                        "controls"
                    ]
                },
                {
                    "cls": ".origam-video__scrubber",
                    "num": 4,
                    "descriptionKey": "components.video.anatomy.scrubber",
                    "descriptionFallback": "Timeline scrubber — range input styled with CSS. Shows buffered region and playhead position."
                },
                {
                    "cls": ".origam-video__actions",
                    "num": 5,
                    "descriptionKey": "components.video.anatomy.actions",
                    "descriptionFallback": "Trailing action buttons: volume, PIP, fullscreen, captions, cast, settings."
                },
                {
                    "cls": ".origam-video__loading",
                    "num": 6,
                    "descriptionKey": "components.video.anatomy.loading_zone",
                    "descriptionFallback": "Shown while the video loads.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-video__error",
                    "num": 7,
                    "descriptionKey": "components.video.anatomy.error_zone",
                    "descriptionFallback": "Shown when playback fails.",
                    "slots": [
                        "error"
                    ]
                }
            ]
        }
    ],
    [
        "virtual-scroll",
        "3cdc26439a6e9159200b312150726109",
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"100\" y=\"20\" width=\"500\" height=\"200\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\" style=\"overflow:hidden\"/>\n  <rect x=\"100\" y=\"20\" width=\"500\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"350\" y=\"36\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">spacer-top (padding-top)</text>\n  <rect x=\"100\" y=\"56\" width=\"500\" height=\"40\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #f8f5fe)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"79\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #3b1c6e)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">virtual-scroll-item #47</text>\n  <rect x=\"100\" y=\"104\" width=\"500\" height=\"40\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #f8f5fe)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"127\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #3b1c6e)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">virtual-scroll-item #48</text>\n  <rect x=\"100\" y=\"152\" width=\"500\" height=\"40\" rx=\"2\" fill=\"var(--origam-color__surface---raised, #f8f5fe)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"175\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #3b1c6e)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">virtual-scroll-item #49</text>\n  <rect x=\"100\" y=\"196\" width=\"500\" height=\"24\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"350\" y=\"212\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">spacer-bottom (padding-bottom)</text>\n  <circle cx=\"108\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"108\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"108\" cy=\"204\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"108\" y=\"208\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <rect x=\"104\" y=\"64\" width=\"492\" height=\"40\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"476\" cy=\"78\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"476\" y=\"82\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"489\" y=\"82\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#item</text>\n  <text x=\"489\" y=\"93\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#item.renderless</text>",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic showing the virtual scroll container with spacers and visible items.",
            "legend": [
                {
                    "cls": ".origam-virtual-scroll",
                    "num": 1,
                    "descriptionKey": "components.virtual_scroll.anatomy.root",
                    "descriptionFallback": "Scroll container. overflow-y: auto, height fixed or max-height constrained."
                },
                {
                    "cls": ".origam-virtual-scroll__spacer",
                    "num": 2,
                    "descriptionKey": "components.virtual_scroll.anatomy.spacer",
                    "descriptionFallback": "Top spacer div. padding-top dynamically set to fill the height of all items above the visible window."
                },
                {
                    "cls": ".origam-virtual-scroll__spacer (bottom)",
                    "num": 3,
                    "descriptionKey": "components.virtual_scroll.anatomy.spacer_bottom",
                    "descriptionFallback": "Bottom spacer div. padding-bottom fills the height of all items below the visible window."
                },
                {
                    "cls": ".origam-virtual-scroll__item",
                    "num": 4,
                    "descriptionKey": "components.virtual_scroll.anatomy.item_zone",
                    "descriptionFallback": "One rendered row of the list.",
                    "slots": [
                        "item",
                        "item.renderless"
                    ]
                }
            ]
        }
    ]
]

export const ANATOMY_OVERLAP_FIXES: ReadonlyArray<readonly [slug: string, oldSvgMd5s: readonly string[], patch: object]> = [
    [
        "alert",
        [
            "3a4a5b8984818a252464bf0b8d107c50",
            "3a4a5b8984818a252464bf0b8d107c50"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"160\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"160\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <rect x=\"20\" y=\"40\" width=\"4\" height=\"160\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.6\"/>\n  <rect x=\"32\" y=\"56\" width=\"60\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"62\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"104\" y=\"56\" width=\"400\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <rect x=\"116\" y=\"66\" width=\"376\" height=\"34\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"304\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-weight=\"600\">Header (icon + title)</text>\n  <rect x=\"116\" y=\"106\" width=\"376\" height=\"64\" rx=\"2\" fill=\"none\"/>\n  <text x=\"304\" y=\"140\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Body / #default slot</text>\n  <rect x=\"512\" y=\"56\" width=\"50\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"537\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"570\" y=\"56\" width=\"52\" height=\"128\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1\"/>\n  <text x=\"596\" y=\"125\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">close</text>\n  <rect x=\"22\" y=\"196\" width=\"656\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.15))\"/>\n  <circle cx=\"28\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"62\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"62\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"108\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"232\" cy=\"84\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"232\" y=\"88\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"304\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"304\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"574\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"574\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"516\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"516\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <circle cx=\"350\" cy=\"200\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"350\" y=\"204\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"350\" y=\"230\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑦ underlay = absolute layer, decorative</text>\n",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Alert component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-alert",
                    "num": 1,
                    "descriptionKey": "components.alert.anatomy.root",
                    "descriptionFallback": "Root element. CSS grid with 4 columns: prepend / content / append / close. <code>role=\"alert\"</code> (assertive) for warning/error, <code>role=\"status\"</code> (polite) for info/success.",
                    "slots": [
                        "wrapper"
                    ]
                },
                {
                    "cls": ".origam-alert__prepend",
                    "num": 2,
                    "descriptionKey": "components.alert.anatomy.prepend",
                    "descriptionFallback": "Leading area (grid-area: prepend). Renders <code>prependIcon</code> or <code>prependAvatar</code>, or the <code>#prepend</code> slot."
                },
                {
                    "cls": ".origam-alert__content",
                    "num": 3,
                    "descriptionKey": "components.alert.anatomy.content",
                    "descriptionFallback": "Content container (grid-area: content). Holds the header (<code>__header</code>) and body (<code>__body</code>)."
                },
                {
                    "cls": ".origam-alert__header",
                    "num": 4,
                    "descriptionKey": "components.alert.anatomy.header",
                    "descriptionFallback": "Header area inside content. Contains the icon and/or title. Rendered only when <code>hasHeader</code> is true."
                },
                {
                    "cls": ".origam-alert__body",
                    "num": 5,
                    "descriptionKey": "components.alert.anatomy.body",
                    "descriptionFallback": "Body area. Contains the <code>#text</code> slot or <code>text</code> prop, plus the <code>#default</code> slot."
                },
                {
                    "cls": ".origam-alert__close",
                    "num": 6,
                    "descriptionKey": "components.alert.anatomy.close",
                    "descriptionFallback": "Close button area (grid-area: close). Rendered only when <code>closable=true</code> or the <code>#close</code> slot is used."
                },
                {
                    "cls": ".origam-alert__underlay",
                    "num": 7,
                    "descriptionKey": "components.alert.anatomy.underlay",
                    "descriptionFallback": "Absolute decorative layer. <code>grid-area: none; position: absolute</code>. Used for the colored border-radius adaptation in the inset border modifier."
                },
                {
                    "cls": ".origam-alert__append",
                    "num": 8,
                    "descriptionKey": "components.alert.anatomy.append",
                    "descriptionFallback": "Trailing area (grid-area: append), between the content and the close button. Renders <code>appendIcon</code> or <code>appendAvatar</code>, or the <code>#append</code> slot."
                }
            ]
        }
    ],
    [
        "app-bar",
        [
            "8a8faddde33cb7bb9772c701bbf50d96",
            "53c7956ab1bb85fc8ae5a908eec8b3b4"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"20\" width=\"668\" height=\"64\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"20\" width=\"60\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"76\" y=\"20\" width=\"480\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.18))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"556\" y=\"20\" width=\"128\" height=\"64\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"28\" cy=\"34\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"38.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <text x=\"46\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <circle cx=\"84\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"84\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"316\" y=\"57\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#default (title / nav)</text>\n  <circle cx=\"564\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"564\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"620\" y=\"57\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <rect x=\"16\" y=\"84\" width=\"668\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\" stroke=\"var(--origam-color__border---default, rgba(124,58,237,0.2))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"24\" cy=\"88\" r=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"91.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"200\" y=\"112\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\">#content slot (progress bar, custom content)</text>\n  <line x1=\"16\" y1=\"28\" x2=\"4\" y2=\"16\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"60\" y=\"14\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-app-bar (header)</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"154\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"90\" y=\"50\" width=\"110\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"102\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"102\" y=\"66\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"115\" y=\"66\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>",
            "svgViewBox": "0 0 700 160",
            "svgDesc": "Schematic of the AppBar component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-bar__img / .origam-toolbar__prepend",
                    "num": 1,
                    "descriptionKey": "components.app_bar.anatomy.prepend",
                    "descriptionFallback": "Prepend area. Hosts navigation icon, logo, or optional background image via #img slot.",
                    "slots": [
                        "prepend",
                        "img"
                    ]
                },
                {
                    "cls": "#default",
                    "num": 2,
                    "descriptionKey": "components.app_bar.anatomy.default",
                    "descriptionFallback": "Main content area forwarded to OrigamToolbar. Typically holds title text and spacers.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": "#append",
                    "num": 3,
                    "descriptionKey": "components.app_bar.anatomy.append",
                    "descriptionFallback": "Trailing zone. Action icons, account avatar, search trigger.",
                    "slots": [
                        "append"
                    ]
                },
                {
                    "cls": "#content",
                    "num": 4,
                    "descriptionKey": "components.app_bar.anatomy.content",
                    "descriptionFallback": "Optional full-width content slot rendered below the bar row (e.g. a progress indicator).",
                    "slots": [
                        "content"
                    ]
                },
                {
                    "cls": ".origam-app-bar",
                    "num": 5,
                    "descriptionKey": "components.app-bar.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-toolbar__title",
                    "num": 6,
                    "descriptionKey": "components.app_bar.anatomy.title_zone",
                    "descriptionFallback": "Title area of the bar.",
                    "slots": [
                        "title"
                    ]
                }
            ]
        }
    ],
    [
        "bracket",
        [
            "9b7e45d4c1a90f861a3e11916986f504",
            "a5b845fdf47cf0113a430dc7324df837"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"220\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"110\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Round 1</text>\n  <rect x=\"30\" y=\"50\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <rect x=\"30\" y=\"125\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.4))\" stroke-width=\"1.5\"/>\n  <rect x=\"250\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"340\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Semi-finals</text>\n  <rect x=\"260\" y=\"87\" width=\"160\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <line x1=\"190\" y1=\"80\" x2=\"260\" y2=\"117\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <line x1=\"190\" y1=\"155\" x2=\"260\" y2=\"117\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <rect x=\"480\" y=\"20\" width=\"180\" height=\"200\" rx=\"4\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"570\" y=\"40\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Final</text>\n  <circle cx=\"12\" cy=\"12\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"36\" cy=\"22\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"46\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"46\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"195\" cy=\"117\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"195\" y=\"121\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"278\" cy=\"117\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"278\" y=\"121\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"482\" y=\"20\" width=\"176\" height=\"198\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"496\" cy=\"54\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"496\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"509\" y=\"58\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#round-title</text>\n  <rect x=\"268\" y=\"106\" width=\"144\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <text x=\"59\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#match</text>\n  <text x=\"289\" y=\"121\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#competitor</text>",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Bracket component with 6 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-bracket",
                    "num": 1,
                    "descriptionKey": "components.bracket.anatomy.root",
                    "descriptionFallback": "Root element. role=\"region\" with aria-label. Scrollable overflow:auto for wide brackets."
                },
                {
                    "cls": ".origam-bracket__rounds",
                    "num": 2,
                    "descriptionKey": "components.bracket.anatomy.rounds",
                    "descriptionFallback": "Flex row (horizontal) or column (vertical) containing all round columns."
                },
                {
                    "cls": ".origam-bracket__match",
                    "num": 3,
                    "descriptionKey": "components.bracket.anatomy.match",
                    "descriptionFallback": "Individual match card rendered by OrigamBracketMatch. Has hover state and focus ring when interactive=true.",
                    "slots": [
                        "match"
                    ]
                },
                {
                    "cls": ".origam-bracket__connectors",
                    "num": 4,
                    "slots": [
                        "connector"
                    ],
                    "descriptionKey": "components.bracket.anatomy.connectors",
                    "descriptionFallback": "SVG overlay drawing connector paths between match cards. aria-hidden, positioned absolutely."
                },
                {
                    "cls": ".origam-bracket__competitor",
                    "num": 5,
                    "descriptionKey": "components.bracket.anatomy.competitor",
                    "descriptionFallback": "Competitor row rendered by OrigamBracketCompetitor. Carries winner/loser/pending state classes.",
                    "slots": [
                        "competitor"
                    ]
                },
                {
                    "cls": ".origam-bracket__round",
                    "num": 6,
                    "descriptionKey": "components.bracket.anatomy.round_zone",
                    "descriptionFallback": "One round column with its title and matches.",
                    "slots": [
                        "round-title"
                    ]
                }
            ]
        }
    ],
    [
        "bracket-match",
        [
            "e8087eb0f63fc42a05e114cc69d8847e",
            "e4f27d034a139734796b0677bfca0ee6"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #f9f5ff)\" rx=\"4\"/>\n  <rect x=\"30\" y=\"20\" width=\"500\" height=\"200\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"30\" y=\"20\" width=\"500\" height=\"36\" rx=\"6\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"40\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-family=\"monospace\">LIVE</text>\n  <text x=\"80\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" font-family=\"monospace\">14:00 UTC</text>\n  <text x=\"420\" y=\"43\" font-size=\"9\" fill=\"var(--origam-color__feedback--danger---bg, #d32f2f)\" font-family=\"monospace\" font-weight=\"600\">Watch live ↗</text>\n  <line x1=\"30\" y1=\"56\" x2=\"530\" y2=\"56\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"30\" y=\"56\" width=\"500\" height=\"82\" fill=\"none\"/>\n  <rect x=\"40\" y=\"68\" width=\"480\" height=\"32\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\"/>\n  <text x=\"60\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"monospace\">Team Alpha</text>\n  <text x=\"490\" y=\"88\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"end\" font-family=\"monospace\" font-weight=\"600\">3</text>\n  <line x1=\"30\" y1=\"138\" x2=\"530\" y2=\"138\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"40\" y=\"146\" width=\"480\" height=\"32\" rx=\"2\" fill=\"none\"/>\n  <text x=\"60\" y=\"166\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"monospace\" opacity=\"0.7\">Team Beta</text>\n  <text x=\"490\" y=\"166\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"end\" font-family=\"monospace\" font-weight=\"600\">1</text>\n  <circle cx=\"30\" cy=\"20\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"30\" y=\"24.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"38\" cy=\"60\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"38\" y=\"64.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"280\" cy=\"84\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"280\" y=\"88.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"280\" cy=\"162\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"280\" y=\"166.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"280\" cy=\"138\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"280\" y=\"142.5\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"34\" y=\"60\" width=\"492\" height=\"156\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"510\" cy=\"198\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"510\" y=\"202\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"497\" y=\"202\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"end\" font-family=\"'JetBrains Mono',monospace\">#competitor</text>",
            "svgViewBox": "0 0 560 240",
            "svgDesc": "Schematic of the BracketMatch card with 6 numbered parts.",
            "legend": [
                {
                    "cls": ".origam-bracket-match",
                    "num": 1,
                    "descriptionKey": "components.bracket_match.anatomy.root",
                    "descriptionFallback": "Root card element. Flex column with border, rounded corners and optional box-shadow. role=\"group\"."
                },
                {
                    "cls": ".origam-bracket-match__meta",
                    "num": 2,
                    "descriptionKey": "components.bracket_match.anatomy.meta",
                    "descriptionFallback": "Meta header bar. Visible only when match.scheduledAt or a resolved status is present. Contains status badge, watch link and schedule time."
                },
                {
                    "cls": ".origam-bracket-match__row (side A)",
                    "num": 3,
                    "descriptionKey": "components.bracket_match.anatomy.row_a",
                    "descriptionFallback": "Competitor A row — an OrigamBracketCompetitor with isWinner/isLoser derived from match.winnerId."
                },
                {
                    "cls": ".origam-bracket-match__row (side B)",
                    "num": 4,
                    "descriptionKey": "components.bracket_match.anatomy.row_b",
                    "descriptionFallback": "Competitor B row — same as A but for the second participant."
                },
                {
                    "cls": ".origam-bracket-match__divider",
                    "num": 5,
                    "descriptionKey": "components.bracket_match.anatomy.divider",
                    "descriptionFallback": "OrigamDivider separator between the two competitor rows."
                },
                {
                    "cls": ".origam-bracket-match__body",
                    "num": 6,
                    "descriptionKey": "components.bracket_match.anatomy.body_zone",
                    "descriptionFallback": "Body holding both competitor rows.",
                    "slots": [
                        "competitor"
                    ]
                }
            ]
        }
    ],
    [
        "calendar",
        [
            "18f55c8e97d4635f9172c4b9d138907f",
            "0ddbd9207b91ca65d2461886c3df1bf1"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"50\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"40\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Toolbar: prev / today / next · title · view switcher</text>\n  <rect x=\"10\" y=\"65\" width=\"680\" height=\"25\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"82\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Mon · Tue · Wed · Thu · Fri · Sat · Sun</text>\n  <rect x=\"10\" y=\"90\" width=\"680\" height=\"160\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <line x1=\"107\" y1=\"90\" x2=\"107\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"204\" y1=\"90\" x2=\"204\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"301\" y1=\"90\" x2=\"301\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"398\" y1=\"90\" x2=\"398\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"495\" y1=\"90\" x2=\"495\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <line x1=\"592\" y1=\"90\" x2=\"592\" y2=\"250\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <rect x=\"204\" y=\"140\" width=\"96\" height=\"16\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"252\" y=\"152\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Team Meeting</text>\n  <rect x=\"398\" y=\"170\" width=\"96\" height=\"16\" rx=\"3\" fill=\"var(--origam-color__feedback--success---bg, #16a34a)\"/>\n  <text x=\"446\" y=\"182\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Lunch</text>\n  <circle cx=\"30\" cy=\"22\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"30\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"12\" cy=\"67\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"12\" y=\"71\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"12\" cy=\"92\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"96\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"206\" cy=\"142\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"206\" y=\"146\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"294\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"590\" y=\"68\" width=\"94\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"600\" cy=\"78\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"600\" y=\"82\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"613\" y=\"82\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#dayHeader</text>\n  <rect x=\"20\" y=\"256\" width=\"200\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"34\" cy=\"269\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"34\" y=\"273\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"47\" y=\"273\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#empty</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the Calendar component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-calendar__toolbar",
                    "num": 1,
                    "slots": [
                        "header"
                    ],
                    "descriptionKey": "components.calendar.anatomy.toolbar",
                    "descriptionFallback": "Navigation and view-switcher toolbar. role=\"toolbar\" with aria-label. Contains prev/today/next BtnGroup and view BtnGroup."
                },
                {
                    "cls": ".origam-calendar__weekdays",
                    "num": 2,
                    "descriptionKey": "components.calendar.anatomy.weekdays",
                    "descriptionFallback": "Weekday header row. role=\"row\" with columnheader children. Rendered only in month view."
                },
                {
                    "cls": ".origam-calendar__month-grid",
                    "num": 3,
                    "descriptionKey": "components.calendar.anatomy.month_grid",
                    "descriptionFallback": "Month grid with role=\"grid\". Contains __month-row (role=\"row\") > __day-cell (role=\"gridcell\")."
                },
                {
                    "cls": ".origam-calendar__event",
                    "num": 4,
                    "slots": [
                        "event",
                        "day"
                    ],
                    "descriptionKey": "components.calendar.anatomy.event",
                    "descriptionFallback": "Event chip (<button>) with role=\"button\" and aria-label. Carries inline background-color from categoryColors / event.color."
                },
                {
                    "cls": ".origam-calendar",
                    "num": 5,
                    "descriptionKey": "components.calendar.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-calendar__day-header",
                    "num": 6,
                    "descriptionKey": "components.calendar.anatomy.day_header_zone",
                    "descriptionFallback": "Header of a day column.",
                    "slots": [
                        "dayHeader"
                    ]
                },
                {
                    "cls": ".origam-calendar__agenda-empty",
                    "num": 7,
                    "descriptionKey": "components.calendar.anatomy.agenda_empty_zone",
                    "descriptionFallback": "Shown when the agenda has no events.",
                    "slots": [
                        "empty"
                    ]
                }
            ]
        }
    ],
    [
        "card",
        [
            "0e2bcd6e14b97cc02fd0fdc233a74b6c",
            "08e4737e52b0019352295ebf84ce1bb4"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"320\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"5\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.3\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"5\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" opacity=\"0\"/>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"68\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-card-header: prepend / title / subtitle / append</text>\n  <rect x=\"50\" y=\"105\" width=\"600\" height=\"80\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"150\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__asset (image / #asset slot)</text>\n  <rect x=\"50\" y=\"190\" width=\"600\" height=\"80\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\"/>\n  <text x=\"350\" y=\"235\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #525252)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__content: origam-card-text + #default slot</text>\n  <rect x=\"50\" y=\"275\" width=\"600\" height=\"25\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, rgba(124,58,237,0.03))\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"293\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__footer (#footer slot)</text>\n  <rect x=\"50\" y=\"20\" width=\"600\" height=\"280\" rx=\"8\" fill=\"var(--origam-color__overlay---scrim, rgba(0,0,0,0.04))\" stroke=\"none\" opacity=\"0\" class=\"origam-card__overlay\"/>\n  <circle cx=\"52\" cy=\"22\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"76\" cy=\"22\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"76\" y=\"26\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"52\" cy=\"107\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"111\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"52\" cy=\"192\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"52\" y=\"196\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"52\" cy=\"277\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"52\" y=\"281\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <circle cx=\"66\" cy=\"52\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"66\" y=\"56\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"620\" cy=\"214\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"620\" y=\"218\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"620\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"620\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>",
            "svgViewBox": "0 0 700 320",
            "svgDesc": "Schematic of the Card component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-card",
                    "num": 1,
                    "slots": [
                        "wrapper"
                    ],
                    "descriptionKey": "components.card.anatomy.root",
                    "descriptionFallback": "Root element. Defaults to <div>; becomes <a> when href/to is set. Carries color, shadow, rounded and density classes."
                },
                {
                    "cls": ".origam-card__overlay",
                    "num": 2,
                    "descriptionKey": "components.card.anatomy.overlay",
                    "descriptionFallback": "Absolute scrim. opacity: 0 → overlay-opacity-hover on hover when the card is clickable. Driven by --origam-card__overlay---opacity."
                },
                {
                    "cls": ".origam-card__header",
                    "num": 3,
                    "slots": [
                        "header",
                        "header.append",
                        "header.prepend",
                        "header.title",
                        "header.subtitle",
                        "header.content"
                    ],
                    "descriptionKey": "components.card.anatomy.header",
                    "descriptionFallback": "OrigamCardHeader. Rendered only when title, subtitle or prepend/append slots are populated."
                },
                {
                    "cls": ".origam-card__asset",
                    "num": 4,
                    "slots": [
                        "asset"
                    ],
                    "descriptionKey": "components.card.anatomy.asset",
                    "descriptionFallback": "Image container rendered when the image prop or #asset slot is present. Contains <origam-img cover> by default."
                },
                {
                    "cls": ".origam-card__content",
                    "num": 5,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.card.anatomy.content",
                    "descriptionFallback": "Main content wrapper. Contains OrigamCardText (if text prop is set) and the #default slot."
                },
                {
                    "cls": ".origam-card__text",
                    "num": 6,
                    "slots": [
                        "text"
                    ],
                    "descriptionKey": "components.card.anatomy.text",
                    "descriptionFallback": "OrigamCardText — density-aware padding wrapper around the text prop value."
                },
                {
                    "cls": ".origam-card__footer",
                    "num": 7,
                    "slots": [
                        "footer"
                    ],
                    "descriptionKey": "components.card.anatomy.footer",
                    "descriptionFallback": "<div> rendered only when the #footer slot is populated. Typically contains action buttons."
                },
                {
                    "cls": ".origam-card__loader",
                    "num": 8,
                    "slots": [
                        "loader"
                    ],
                    "descriptionKey": "components.card.anatomy.loader",
                    "descriptionFallback": "Loading overlay rendered when loading prop is set. Contains skeleton, progress-linear or progress-circular."
                }
            ]
        }
    ],
    [
        "card-header",
        [
            "6e77e7fac66e805b1a02d8a1c42e3496",
            "0bbda32778940a2ac5b81f9de016a1a3"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"140\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"100\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"100\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <rect x=\"30\" y=\"30\" width=\"60\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"60\" y=\"73\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">prepend</text>\n  <rect x=\"100\" y=\"30\" width=\"480\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"110\" y=\"38\" width=\"460\" height=\"24\" rx=\"2\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.10))\"/>\n  <text x=\"340\" y=\"54\" font-size=\"12\" fill=\"var(--origam-color__text---primary, #1a0533)\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"600\">Title</text>\n  <rect x=\"110\" y=\"66\" width=\"460\" height=\"18\" rx=\"2\" fill=\"rgba(124,58,237,0.04)\"/>\n  <text x=\"340\" y=\"79\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"sans-serif\" opacity=\"0.7\">Subtitle</text>\n  <rect x=\"590\" y=\"30\" width=\"60\" height=\"80\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"620\" y=\"73\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">append</text>\n  <circle cx=\"20\" cy=\"20\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"20\" y=\"24.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"38\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"38\" y=\"48.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"44\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"44\" y=\"24.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"100\" cy=\"30\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"100\" y=\"34.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"124\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"124\" y=\"52.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"124\" cy=\"76\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"124\" y=\"80.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <circle cx=\"620\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"620\" y=\"48\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"620\" y=\"65\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#append</text>",
            "svgViewBox": "0 0 700 140",
            "svgDesc": "Schematic of the CardHeader component with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-card-header",
                    "num": 1,
                    "descriptionKey": "components.card_header.anatomy.root",
                    "descriptionFallback": "Root element (renders as OrigamToolbar). 3-column grid: <code>max-content 1fr auto</code>. Overrides toolbar box-shadow and background to be transparent/none to match the card surface."
                },
                {
                    "cls": ".origam-card-header__underlay",
                    "num": 2,
                    "descriptionKey": "components.card_header.anatomy.underlay",
                    "descriptionFallback": "Absolute positioned underlay span. Reserved for interaction overlays (position: absolute, inset: 0)."
                },
                {
                    "cls": ".origam-card-header__prepend",
                    "num": 3,
                    "descriptionKey": "components.card_header.anatomy.prepend",
                    "descriptionFallback": "Prepend column host (grid-area: prepend). Display: flex, align-items: center. Renders prependAvatar, prependIcon or #prepend slot."
                },
                {
                    "cls": ".origam-card-header__content",
                    "num": 4,
                    "descriptionKey": "components.card_header.anatomy.content",
                    "descriptionFallback": "Content column host (grid-area: content). overflow: hidden. Contains title, subtitle and the #default slot."
                },
                {
                    "cls": ".origam-card-header__title",
                    "num": 5,
                    "descriptionKey": "components.card_header.anatomy.title",
                    "descriptionFallback": "Title text block. font-size: 1rem, font-weight: 400, white-space: nowrap, overflow: hidden, text-overflow: ellipsis."
                },
                {
                    "cls": ".origam-card-header__subtitle",
                    "num": 6,
                    "descriptionKey": "components.card_header.anatomy.subtitle",
                    "descriptionFallback": "Subtitle text block. opacity: 0.6, font-size: 0.875rem. Line-clamped via -webkit-box-orient: vertical."
                },
                {
                    "cls": ".origam-card-header__append",
                    "num": 7,
                    "descriptionKey": "components.card_header.anatomy.append_zone",
                    "descriptionFallback": "Area after the title block.",
                    "slots": [
                        "append"
                    ]
                }
            ]
        }
    ],
    [
        "carousel",
        [
            "bfe0c249499cb57795c93e1536a25e5b",
            "99ac3e530218dc3aaa4ea919346fb07a"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"240\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"160\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"108\" font-size=\"13\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">Slide content (#default slot)</text>\n  <rect x=\"20\" y=\"160\" width=\"660\" height=\"20\" rx=\"0\" fill=\"rgba(0,0,0,0.38)\"/>\n  <circle cx=\"320\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <circle cx=\"340\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"360\" cy=\"170\" r=\"5\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\"/>\n  <rect x=\"20\" y=\"20\" width=\"32\" height=\"160\" rx=\"4\" fill=\"rgba(0,0,0,0.18)\"/>\n  <text x=\"36\" y=\"105\" font-size=\"18\" fill=\"#fff\" text-anchor=\"middle\">‹</text>\n  <rect x=\"648\" y=\"20\" width=\"32\" height=\"160\" rx=\"4\" fill=\"rgba(0,0,0,0.18)\"/>\n  <text x=\"664\" y=\"105\" font-size=\"18\" fill=\"#fff\" text-anchor=\"middle\">›</text>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.7\"/>\n  <circle cx=\"28\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"28\" cy=\"164\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"28\" y=\"168\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"340\" cy=\"164\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"340\" y=\"168\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"36\" cy=\"48\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"52\" font-size=\"8\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"350\" cy=\"24\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"350\" y=\"28\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"350\" y=\"220\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">⑤ progress bar is absolutely positioned at top; ② controls strip sits at bottom</text>\n  <rect x=\"150\" y=\"40\" width=\"480\" height=\"110\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"164\" cy=\"54\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"164\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"177\" y=\"58\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <circle cx=\"42\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"42\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"55\" y=\"84\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#prev</text>\n  <text x=\"55\" y=\"95\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#next</text>\n  <text x=\"55\" y=\"106\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#arrows</text>\n  <rect x=\"560\" y=\"146\" width=\"100\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"572\" cy=\"158\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"572\" y=\"162\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"585\" y=\"162\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#play-pause</text>",
            "svgViewBox": "0 0 700 240",
            "svgDesc": "Schematic of the Carousel component with 8 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-carousel",
                    "num": 1,
                    "slots": [
                        "additional"
                    ],
                    "descriptionKey": "components.carousel.anatomy.root",
                    "descriptionFallback": "Root element. Delegates slide rendering to an inner OrigamWindow."
                },
                {
                    "cls": ".origam-carousel__controls",
                    "num": 2,
                    "slots": [
                        "item"
                    ],
                    "descriptionKey": "components.carousel.anatomy.controls",
                    "descriptionFallback": "Absolute strip at the bottom. Contains the delimiter (dot) buttons. Hidden when hideDelimiters=true."
                },
                {
                    "cls": ".origam-carousel__controls-item",
                    "num": 3,
                    "descriptionKey": "components.carousel.anatomy.controls_item",
                    "descriptionFallback": "One pagination dot — an OrigamBtn rendered per slide. Gets --active modifier when its slide is selected."
                },
                {
                    "cls": ".origam-carousel__controls-item--active",
                    "num": 4,
                    "descriptionKey": "components.carousel.anatomy.controls_item_active",
                    "descriptionFallback": "BEM modifier applied to the active dot. Icon opacity rises from 0.5 to 1."
                },
                {
                    "cls": ".origam-carousel__progress",
                    "num": 5,
                    "slots": [
                        "progress"
                    ],
                    "descriptionKey": "components.carousel.anatomy.progress",
                    "descriptionFallback": "Absolute strip at the top. Wraps OrigamProgressLinear. Visible only when progress=true."
                },
                {
                    "cls": ".origam-window__container",
                    "num": 6,
                    "descriptionKey": "components.carousel.anatomy.container_zone",
                    "descriptionFallback": "Container of the slides.",
                    "slots": [
                        "default"
                    ]
                },
                {
                    "cls": ".origam-window__controls",
                    "num": 7,
                    "descriptionKey": "components.carousel.anatomy.controls_zone",
                    "descriptionFallback": "Previous and next arrows.",
                    "slots": [
                        "prev",
                        "next",
                        "arrows"
                    ]
                },
                {
                    "cls": ".origam-carousel__play-pause",
                    "num": 8,
                    "descriptionKey": "components.carousel.anatomy.play_pause_zone",
                    "descriptionFallback": "Play / pause button.",
                    "slots": [
                        "play-pause"
                    ]
                }
            ]
        }
    ],
    [
        "chart-legend",
        [
            "3d6cef8fe0e1e95519aace58be4bb801",
            "5bdb0c2f5765058189034e634cec4da6"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"60\" width=\"660\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"40\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"58\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Revenue</text>\n  <rect x=\"140\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--danger---bg, #ef4444)\"/>\n  <text x=\"158\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Costs</text>\n  <rect x=\"230\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--success---bg, rgba(34,197,94,0.8))\"/>\n  <text x=\"248\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\">Profit</text>\n  <rect x=\"320\" y=\"80\" width=\"12\" height=\"12\" rx=\"3\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.8))\" opacity=\"0.4\"/>\n  <text x=\"338\" y=\"90\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f2937)\" font-family=\"sans-serif\" text-decoration=\"line-through\" opacity=\"0.4\">Margin</text>\n  <circle cx=\"28\" cy=\"68\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"72\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"47\" cy=\"86\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"47\" y=\"90\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"70\" cy=\"108\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"70\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"330\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"330\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"350\" y=\"155\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">④ --hidden modifier: opacity 0.4 + text-decoration: line-through</text>\n  <rect x=\"136\" y=\"74\" width=\"66\" height=\"24\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"170\" cy=\"108\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"170\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"183\" y=\"112\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#legend-item</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the ChartLegend component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-chart__legend",
                    "num": 1,
                    "descriptionKey": "components.chart_legend.anatomy.root",
                    "descriptionFallback": "Root <ul> element. role=\"list\". Flex layout: row when position=top|bottom, column when left|right."
                },
                {
                    "cls": ".origam-chart__legend-swatch",
                    "num": 2,
                    "descriptionKey": "components.chart_legend.anatomy.swatch",
                    "descriptionFallback": "<span> with background-color from the resolved series colour. aria-hidden=\"true\"."
                },
                {
                    "cls": ".origam-chart__legend-label",
                    "num": 3,
                    "descriptionKey": "components.chart_legend.anatomy.label",
                    "descriptionFallback": "<span> with the series name text."
                },
                {
                    "cls": ".origam-chart__legend-item--hidden",
                    "num": 4,
                    "descriptionKey": "components.chart_legend.anatomy.item_hidden",
                    "descriptionFallback": "BEM modifier when the series is hidden. opacity: 0.4 + text-decoration: line-through."
                },
                {
                    "cls": ".origam-chart__legend-item",
                    "num": 5,
                    "descriptionKey": "components.chart_legend.anatomy.legend_item_zone",
                    "descriptionFallback": "One legend entry: swatch and label.",
                    "slots": [
                        "legend-item"
                    ]
                }
            ]
        }
    ],
    [
        "clipboard",
        [
            "07a30ee3444af021cf74c3906b99762b",
            "e35a03a6f63571b6444c860d825abb92"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"180\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"40\" width=\"660\" height=\"100\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"40\" y=\"60\" width=\"100\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__action--primary---bg, rgba(124,58,237,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"90\" y=\"95\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">default-trigger</text>\n  <rect x=\"160\" y=\"60\" width=\"180\" height=\"60\" rx=\"4\" fill=\"var(--origam-color__feedback--success---bgSubtle, rgba(22,163,74,0.06))\" stroke=\"var(--origam-color__feedback--success---border, rgba(22,163,74,0.35))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"250\" y=\"89\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">default-label</text>\n  <text x=\"250\" y=\"104\" font-size=\"9\" fill=\"var(--origam-color__feedback--success---fgSubtle, #16a34a)\" text-anchor=\"middle\" font-family=\"sans-serif\">(visible when copied = true)</text>\n  <circle cx=\"28\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"52\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"90\" cy=\"54\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"90\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"250\" cy=\"54\" r=\"10\" fill=\"var(--origam-color__feedback--success---fgSubtle, #16a34a)\"/>\n  <text x=\"250\" y=\"58\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"350\" y=\"165\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">② and ③ are the built-in trigger — replaced when #default slot is provided</text>\n  <circle cx=\"56\" cy=\"72\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"76\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>",
            "svgViewBox": "0 0 700 180",
            "svgDesc": "Schematic of the Clipboard component with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-clipboard",
                    "num": 1,
                    "slots": [
                        "feedback",
                        "default"
                    ],
                    "descriptionKey": "components.clipboard.anatomy.root",
                    "descriptionFallback": "Root element (default tag: span). Carries BEM modifiers --copied and --disabled."
                },
                {
                    "cls": ".origam-clipboard__default-trigger",
                    "num": 2,
                    "descriptionKey": "components.clipboard.anatomy.trigger",
                    "descriptionFallback": "Built-in trigger button (all: unset). Rendered only when no #default slot is provided."
                },
                {
                    "cls": ".origam-clipboard__default-label",
                    "num": 3,
                    "descriptionKey": "components.clipboard.anatomy.label",
                    "descriptionFallback": "Feedback text label (aria-live=\"polite\"). Visible only when copied=true."
                },
                {
                    "cls": ".origam-clipboard__default-icon",
                    "num": 4,
                    "descriptionKey": "components.clipboard.anatomy.icon",
                    "descriptionFallback": "OrigamIcon inside the default trigger. Switches between mdi-content-copy and mdi-check on copy."
                }
            ]
        }
    ],
    [
        "color-picker",
        [
            "b475e228538770d924958932fd075d80",
            "cc67c650068d227374c20c8d67055e1a"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"380\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"175\" y=\"20\" width=\"350\" height=\"340\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"183\" y=\"76\" width=\"334\" height=\"120\" rx=\"4\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" opacity=\"0.7\"/>\n  <circle cx=\"310\" cy=\"136\" r=\"8\" fill=\"white\" stroke=\"white\" stroke-width=\"2\" opacity=\"0.9\"/>\n  <rect x=\"183\" y=\"204\" width=\"334\" height=\"24\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.06))\"/>\n  <rect x=\"195\" y=\"210\" width=\"28\" height=\"12\" rx=\"6\" fill=\"#7c3aed\"/>\n  <rect x=\"233\" y=\"210\" width=\"270\" height=\"12\" rx=\"6\" fill=\"linear-gradient(to right, red, blue)\"/>\n  <rect x=\"183\" y=\"234\" width=\"334\" height=\"24\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\"/>\n  <text x=\"350\" y=\"250\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">HEX / RGB / HSL inputs</text>\n  <rect x=\"183\" y=\"266\" width=\"334\" height=\"52\" rx=\"4\" fill=\"var(--origam-color__surface---overlay, rgba(124,58,237,0.04))\"/>\n  <text x=\"350\" y=\"296\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"sans-serif\">Swatches (optional)</text>\n  <circle cx=\"175\" cy=\"20\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"175\" y=\"24\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"310\" cy=\"128\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"310\" y=\"132\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"195\" cy=\"204\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"195\" y=\"208\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"350\" cy=\"228\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"350\" y=\"232\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"350\" cy=\"260\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"264\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"350\" cy=\"313\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"350\" y=\"317\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"350\" y=\"375\" font-size=\"9\" fill=\"var(--origam-color__text---disabled, #b5a0d8)\" text-anchor=\"middle\" font-style=\"italic\">Each sub-component emits update:colorHsv — changes bubble up to OrigamColorPicker</text>\n  <rect x=\"186\" y=\"30\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"198\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"198\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"211\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <rect x=\"186\" y=\"56\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"198\" cy=\"66\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"198\" y=\"70\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"211\" y=\"70\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header</text>\n  <rect x=\"400\" y=\"328\" width=\"110\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"412\" cy=\"338\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"412\" y=\"342\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"425\" y=\"342\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#actions</text>",
            "svgViewBox": "0 0 700 380",
            "svgDesc": "Schematic of the ColorPicker with 9 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-color-picker",
                    "num": 1,
                    "descriptionKey": "components.color_picker.anatomy.root",
                    "descriptionFallback": "Root element wrapping OrigamPicker. Inherits picker chrome (title, header, actions slots)."
                },
                {
                    "cls": ".origam-color-picker-canvas",
                    "num": 2,
                    "descriptionKey": "components.color_picker.anatomy.canvas",
                    "descriptionFallback": "Gradient canvas (OrigamColorPickerCanvas). Drag to change saturation + value. Hidden when hideCanvas=true."
                },
                {
                    "cls": ".origam-color-picker-preview",
                    "num": 3,
                    "descriptionKey": "components.color_picker.anatomy.preview",
                    "descriptionFallback": "Hue and alpha sliders + preview swatch (OrigamColorPickerPreview). Hidden when hideSliders=true."
                },
                {
                    "cls": ".origam-color-picker__controls",
                    "num": 4,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.color_picker.anatomy.controls",
                    "descriptionFallback": "Row grouping the preview strip and edit inputs."
                },
                {
                    "cls": ".origam-color-picker-edit",
                    "num": 5,
                    "descriptionKey": "components.color_picker.anatomy.edit",
                    "descriptionFallback": "Input fields + mode switcher (OrigamColorPickerEdit). Hidden when hideInputs=true."
                },
                {
                    "cls": ".origam-color-picker-swatches",
                    "num": 6,
                    "descriptionKey": "components.color_picker.anatomy.swatches",
                    "descriptionFallback": "Predefined swatch grid (OrigamColorPickerSwatches). Visible only when showSwatches=true."
                },
                {
                    "cls": ".origam-picker__title",
                    "num": 7,
                    "descriptionKey": "components.color_picker.anatomy.title_zone",
                    "descriptionFallback": "Title line of the picker.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-picker__header",
                    "num": 8,
                    "descriptionKey": "components.color_picker.anatomy.header_zone",
                    "descriptionFallback": "Header of the picker.",
                    "slots": [
                        "header"
                    ]
                },
                {
                    "cls": ".origam-picker__actions",
                    "num": 9,
                    "descriptionKey": "components.color_picker.anatomy.actions_zone",
                    "descriptionFallback": "Actions row of the picker.",
                    "slots": [
                        "actions"
                    ]
                }
            ]
        }
    ],
    [
        "command-palette",
        [
            "53efb904a0cca63f625704e5e3aef257",
            "8bd0a193cfdfca7232e28ae565757b2d"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"320\" fill=\"var(--origam-color__surface---sunken, #f5f5f5)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"280\" rx=\"4\" fill=\"rgba(0,0,0,0.4)\" stroke=\"none\"/>\n  <rect x=\"100\" y=\"60\" width=\"500\" height=\"220\" rx=\"12\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.12))\" stroke-width=\"1.5\"/>\n  <rect x=\"100\" y=\"60\" width=\"500\" height=\"54\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"126\" cy=\"87\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"126\" y=\"91.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"148\" y=\"70\" width=\"330\" height=\"34\" rx=\"6\" fill=\"var(--origam-color__surface---sunken, #f5f5f5)\" stroke=\"none\"/>\n  <text x=\"162\" y=\"92\" font-size=\"11\" fill=\"var(--origam-color__text---disabled, #aaa)\" font-family=\"'JetBrains Mono',monospace\">Type a command…</text>\n  <circle cx=\"490\" cy=\"87\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"490\" y=\"91.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"100\" y=\"114\" width=\"500\" height=\"120\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"none\"/>\n  <circle cx=\"116\" cy=\"130\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"116\" y=\"134.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"130\" y=\"128\" font-size=\"8\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"'JetBrains Mono',monospace\">NAVIGATION</text>\n  <rect x=\"108\" y=\"140\" width=\"484\" height=\"36\" rx=\"6\" fill=\"var(--origam-color__action--secondary---bg, rgba(124,58,237,0.08))\"/>\n  <circle cx=\"124\" cy=\"158\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"124\" y=\"162.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"148\" y=\"161\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui,sans-serif\">Go to Settings</text>\n  <rect x=\"500\" y=\"148\" width=\"80\" height=\"20\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(0,0,0,0.2))\" stroke-width=\"1\"/>\n  <text x=\"540\" y=\"161\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #666)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">⌘K</text>\n  <circle cx=\"116\" cy=\"206\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"116\" y=\"210.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"100\" y=\"234\" width=\"500\" height=\"46\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, #f9f9f9)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <circle cx=\"116\" cy=\"257\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"116\" y=\"261.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"314\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <rect x=\"330\" y=\"192\" width=\"240\" height=\"26\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"344\" cy=\"205\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"344\" y=\"209\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"357\" y=\"209\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>",
            "svgViewBox": "0 0 700 320",
            "svgDesc": "Schematic of the CommandPalette component with numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-command-palette__search",
                    "num": 1,
                    "slots": [
                        "search-icon"
                    ],
                    "descriptionKey": "components.command_palette.anatomy.search",
                    "descriptionFallback": "Search bar row. Contains a magnify icon and a <code>&lt;input role=\"combobox\"&gt;</code>."
                },
                {
                    "cls": ".origam-command-palette__dialog",
                    "num": 2,
                    "descriptionKey": "components.command_palette.anatomy.dialog",
                    "descriptionFallback": "Dialog panel (<code>role=\"dialog\" aria-modal=\"true\"</code>). Width controlled by <code>--origam-command-palette---width</code>."
                },
                {
                    "cls": ".origam-command-palette__group-title",
                    "num": 3,
                    "descriptionKey": "components.command_palette.anatomy.group_title",
                    "descriptionFallback": "Group subheader. Rendered for each distinct <code>group</code> value on commands."
                },
                {
                    "cls": ".origam-command-palette__item",
                    "num": 4,
                    "descriptionKey": "components.command_palette.anatomy.item",
                    "descriptionFallback": "Command row (<code>role=\"option\"</code>). Active row receives the active background token. Hosts icon, label, description and kbd hint.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-command-palette__empty",
                    "num": 5,
                    "descriptionKey": "components.command_palette.anatomy.empty",
                    "descriptionFallback": "Empty-state container. Rendered when no commands match. Replaced by the <code>#empty</code> slot."
                },
                {
                    "cls": ".origam-command-palette__footer",
                    "num": 6,
                    "descriptionKey": "components.command_palette.anatomy.footer",
                    "descriptionFallback": "Footer bar with keyboard shortcut hints (<code>↑↓</code> navigate, <code>↵</code> select, <code>Esc</code> close). Replaced by the <code>#footer</code> slot."
                },
                {
                    "cls": ".origam-command-palette",
                    "num": 7,
                    "descriptionKey": "components.command-palette.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-command-palette__loading",
                    "num": 8,
                    "descriptionKey": "components.command_palette.anatomy.loading_zone",
                    "descriptionFallback": "Shown while results load.",
                    "slots": [
                        "loading"
                    ]
                }
            ]
        }
    ],
    [
        "data-list",
        [
            "9c830b5cd87e19a8b981b4da612fe157",
            "9c830b5cd87e19a8b981b4da612fe157"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <text x=\"175\" y=\"22\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" text-anchor=\"middle\" font-weight=\"700\">mode=\"avatar\"</text>\n  <text x=\"525\" y=\"22\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" text-anchor=\"middle\" font-weight=\"700\">mode=\"kv\"</text>\n  <rect x=\"20\" y=\"30\" width=\"310\" height=\"250\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"36\" cy=\"38\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"42.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"28\" y=\"50\" width=\"294\" height=\"80\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"52\" cy=\"75\" r=\"18\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.1))\"/>\n  <text x=\"52\" y=\"79\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #666)\" text-anchor=\"middle\">av.</text>\n  <circle cx=\"44\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"44\" y=\"66.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"96\" y=\"68\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\" font-weight=\"600\">Alice Martin</text>\n  <circle cx=\"80\" cy=\"62\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"80\" y=\"66.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"96\" y=\"86\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"system-ui\">alice@example.com</text>\n  <circle cx=\"80\" cy=\"82\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"80\" y=\"86.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"380\" y=\"30\" width=\"300\" height=\"250\" rx=\"6\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"396\" cy=\"38\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"396\" y=\"42.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <line x1=\"388\" y1=\"96\" x2=\"672\" y2=\"96\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <text x=\"400\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #888)\" font-family=\"system-ui\">Status</text>\n  <text x=\"540\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Active</text>\n  <circle cx=\"520\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"520\" y=\"74.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <circle cx=\"424\" cy=\"54\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"424\" y=\"58.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the DataList component in avatar mode and kv mode.",
            "legend": [
                {
                    "cls": ".origam-data-list",
                    "num": 1,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.data_list.anatomy.root",
                    "descriptionFallback": "Root element. Renders as <code>&lt;dl&gt;</code> in avatar mode, <code>&lt;div&gt;</code> in kv mode. Background, padding and border-radius from tokens."
                },
                {
                    "cls": ".origam-data-list__title",
                    "num": 2,
                    "slots": [
                        "item",
                        "item.title",
                        "item.title.append",
                        "item.title.prepend"
                    ],
                    "descriptionKey": "components.data_list.anatomy.title",
                    "descriptionFallback": "<code>&lt;dt&gt;</code> element. Hosts the <code>OrigamDataTitle</code> with its prepend avatar/icon and text. Only in avatar mode."
                },
                {
                    "cls": ".origam-data-list__text (first)",
                    "num": 3,
                    "descriptionKey": "components.data_list.anatomy.text",
                    "descriptionFallback": "<code>&lt;dd&gt;</code> elements. Each text row rendered by <code>OrigamDataText</code>. Stacked below the title in avatar mode.",
                    "slots": [
                        "item.text",
                        "item.text.append",
                        "item.text.prepend"
                    ]
                },
                {
                    "cls": ".origam-data-list__text (nth)",
                    "num": 4,
                    "descriptionKey": "components.data_list.anatomy.text_nth",
                    "descriptionFallback": "Additional text rows. Multiple rows are stacked vertically within the item."
                },
                {
                    "cls": ".origam-data-list__kv-value",
                    "num": 5,
                    "slots": [
                        "value"
                    ],
                    "descriptionKey": "components.data_list.anatomy.kv_value",
                    "descriptionFallback": "<code>&lt;dd&gt;</code> element for the value in kv mode. Right-aligned. Accepts inline components (Chip, Avatar…)."
                },
                {
                    "cls": ".origam-data-list__kv-key",
                    "num": 6,
                    "slots": [
                        "key"
                    ],
                    "descriptionKey": "components.data_list.anatomy.kv_key",
                    "descriptionFallback": "<code>&lt;dt&gt;</code> element for the key in kv mode. Width fixed by <code>--origam-data-list__kv---key-width</code>. Muted colour."
                }
            ]
        }
    ],
    [
        "data-table",
        [
            "200f9134a1dfe0f9f3e8ece823673e0f",
            "fee29e60cbd27f7ebf17f576764efad4"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"36\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"20\" y=\"38\" width=\"660\" height=\"38\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #1e1e2e)\" stroke=\"none\"/>\n  <circle cx=\"36\" cy=\"57\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"61.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"80\" y=\"61\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"system-ui\" font-weight=\"600\">Name</text>\n  <text x=\"260\" y=\"61\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"system-ui\" font-weight=\"600\">Email</text>\n  <text x=\"500\" y=\"61\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" font-family=\"system-ui\" font-weight=\"600\">Role</text>\n  <rect x=\"20\" y=\"76\" width=\"660\" height=\"44\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #f0f0f0)\"/>\n  <circle cx=\"36\" cy=\"98\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"102.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"80\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Alice Martin</text>\n  <text x=\"260\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">alice@example.com</text>\n  <text x=\"500\" y=\"102\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Admin</text>\n  <rect x=\"20\" y=\"120\" width=\"660\" height=\"44\" rx=\"0\" fill=\"none\"/>\n  <circle cx=\"36\" cy=\"142\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"146.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"80\" y=\"146\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">Bob Smith</text>\n  <line x1=\"20\" y1=\"164\" x2=\"680\" y2=\"164\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.08))\" stroke-width=\"1\"/>\n  <rect x=\"20\" y=\"248\" width=\"660\" height=\"32\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fafafa)\" stroke=\"none\"/>\n  <line x1=\"20\" y1=\"248\" x2=\"680\" y2=\"248\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <circle cx=\"36\" cy=\"264\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"36\" y=\"268.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"580\" y=\"268\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">1-10 of 52  &lt; 1 2 3 &gt;</text>\n  <rect x=\"28\" y=\"67\" width=\"644\" height=\"14\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"520\" cy=\"74\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"520\" y=\"78\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"533\" y=\"78\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header.loader</text>\n  <rect x=\"28\" y=\"164\" width=\"644\" height=\"38\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"50\" cy=\"175\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"50\" y=\"179\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"63\" y=\"177\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#group-header</text>\n  <text x=\"63\" y=\"187\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#data-table-group</text>\n  <text x=\"63\" y=\"197\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#data-table-select</text>\n  <rect x=\"280\" y=\"204\" width=\"392\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"292\" cy=\"213\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"292\" y=\"217\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"305\" y=\"217\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#expanded-row</text>\n  <rect x=\"28\" y=\"228\" width=\"300\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"50\" cy=\"237\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"50\" y=\"241\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">8</text>\n  <text x=\"63\" y=\"241\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>\n  <rect x=\"352\" y=\"228\" width=\"320\" height=\"18\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"374\" cy=\"237\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"374\" y=\"241\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">9</text>\n  <text x=\"387\" y=\"241\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#no-data</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the DataTable component with numbered internal regions.",
            "legend": [
                {
                    "cls": ".origam-data-table",
                    "num": 1,
                    "slots": [
                        "top",
                        "default",
                        "colgroup",
                        "thead",
                        "prepend",
                        "body",
                        "append",
                        "bottom"
                    ],
                    "descriptionKey": "components.data_table.anatomy.root",
                    "descriptionFallback": "Root wrapper. Provides background, border-collapse, width=100%. Contains OrigamTable as the semantic <table>."
                },
                {
                    "cls": ".origam-data-table-header-cell (<th>)",
                    "num": 2,
                    "descriptionKey": "components.data_table.anatomy.header_cell",
                    "descriptionFallback": "Column header cell (OrigamDataTableHeaderCell). Dark background from header.background-color token. Sortable headers show a sort icon (opacity-based reveal on hover/active).",
                    "slots": [
                        "header",
                        "header.mobile"
                    ]
                },
                {
                    "cls": ".origam-data-table-row (<tr>)",
                    "num": 3,
                    "descriptionKey": "components.data_table.anatomy.row",
                    "descriptionFallback": "Body row (OrigamDataTableRow). Alternating background for striped variant. Hover background from row.hover-background-color token. Selected rows use row.selected-background-color.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": ".origam-data-table-footer",
                    "num": 4,
                    "descriptionKey": "components.data_table.anatomy.footer",
                    "descriptionFallback": "Footer bar (OrigamDataTableFooter). Hosts items-per-page select, \"x-y of z\" info and pagination control. Fixed or inline depending on fixedFooter prop."
                },
                {
                    "cls": ".origam-data-table-headers__progress-cell",
                    "num": 5,
                    "descriptionKey": "components.data_table.anatomy.progress_cell_zone",
                    "descriptionFallback": "Loading bar row under the headers.",
                    "slots": [
                        "header.loader"
                    ]
                },
                {
                    "cls": ".origam-data-table-group-header-row",
                    "num": 6,
                    "descriptionKey": "components.data_table.anatomy.origam_data_table_group_header_row_zone",
                    "descriptionFallback": "Group header row.",
                    "slots": [
                        "group-header",
                        "data-table-group",
                        "data-table-select"
                    ]
                },
                {
                    "cls": "tbody (expanded-row)",
                    "num": 7,
                    "descriptionKey": "components.data_table.anatomy.tbody_zone",
                    "descriptionFallback": "Extra row under an expanded item.",
                    "slots": [
                        "expanded-row"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--loading",
                    "num": 8,
                    "descriptionKey": "components.data_table.anatomy.loading_zone",
                    "descriptionFallback": "Row shown while loading.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--no-data",
                    "num": 9,
                    "descriptionKey": "components.data_table.anatomy.no_data_zone",
                    "descriptionFallback": "Row shown when there is no data.",
                    "slots": [
                        "no-data"
                    ]
                }
            ]
        }
    ],
    [
        "data-table-headers",
        [
            "44615bfd84cd9044ef04a46af88791f7",
            "44615bfd84cd9044ef04a46af88791f7"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"140\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"20\" width=\"528\" height=\"44\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"16\" y=\"64\" width=\"528\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.15))\" stroke=\"none\"/>\n  <rect x=\"16\" y=\"64\" width=\"200\" height=\"8\" rx=\"0\" fill=\"var(--origam-color__feedback--info---bg, rgba(8,145,178,0.5))\"/>\n  <rect x=\"30\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"90\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <rect x=\"158\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"218\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <rect x=\"286\" y=\"28\" width=\"120\" height=\"28\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"346\" y=\"46\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">th cell</text>\n  <circle cx=\"16\" cy=\"20\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"16\" y=\"24\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"30\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"30\" y=\"48\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"100\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"100\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <line x1=\"24\" y1=\"18\" x2=\"300\" y2=\"10\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"304\" y=\"13\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-headers</text>\n",
            "svgViewBox": "0 0 560 140",
            "svgDesc": "Schematic of DataTableHeaders with 3 internal parts.",
            "legend": [
                {
                    "cls": ".origam-data-table-headers",
                    "num": 1,
                    "slots": [
                        "mobile",
                        "default"
                    ],
                    "descriptionKey": "components.data_table_headers.anatomy.root",
                    "descriptionFallback": "Root element rendered by either <code>OrigamDataTableHeadersCell</code> (desktop) or <code>OrigamDataTableHeadersCellMobile</code> (mobile). Has <code>--sticky</code> BEM modifier."
                },
                {
                    "cls": "DataTableHeadersCell / DataTableHeadersCellMobile",
                    "num": 2,
                    "descriptionKey": "components.data_table_headers.anatomy.cells",
                    "descriptionFallback": "Desktop renders multi-row <code>&lt;tr&gt;</code> elements with <code>DataTableHeaderCell</code> per column. Mobile renders a single merged row with sort/filter UI."
                },
                {
                    "cls": ".origam-data-table-headers--progress",
                    "num": 3,
                    "descriptionKey": "components.data_table_headers.anatomy.progress",
                    "descriptionFallback": "Additional <code>&lt;tr&gt;</code> row rendered conditionally when <code>loading</code> is active and loader kind is not \"skeleton\". Contains a full-width <code>&lt;th&gt;</code> with <code>OrigamProgress</code>.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "data-table-rows",
        [
            "8a6466170c68211118ba343522648d36",
            "8a6466170c68211118ba343522648d36"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"560\" height=\"160\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"528\" height=\"36\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"40\" y=\"38\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-row (data item)</text>\n  <rect x=\"16\" y=\"56\" width=\"528\" height=\"36\" rx=\"0\" fill=\"var(--origam-color__surface---default, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"40\" y=\"78\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-group-header-row (group)</text>\n  <rect x=\"16\" y=\"96\" width=\"528\" height=\"28\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.35))\" stroke-width=\"1.5\" stroke-dasharray=\"5 3\"/>\n  <text x=\"280\" y=\"114\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-style=\"italic\" font-family=\"'JetBrains Mono',monospace\">origam-data-table-rows--no-data</text>\n  <rect x=\"16\" y=\"128\" width=\"528\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"5 3\"/>\n  <rect x=\"16\" y=\"128\" width=\"300\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.18))\"/>\n  <circle cx=\"32\" cy=\"34\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"38\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"24\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"24\" y=\"68\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"24\" cy=\"108\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"112\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"24\" cy=\"136\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"24\" y=\"140\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"554\" height=\"154\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>",
            "svgViewBox": "0 0 560 160",
            "svgDesc": "Schematic of DataTableRows with 4 internal state variants.",
            "legend": [
                {
                    "cls": "OrigamDataTableRow",
                    "num": 1,
                    "descriptionKey": "components.data_table_rows.anatomy.data_row",
                    "descriptionFallback": "Standard <code>OrigamDataTableRow</code> rendered for each flat data item. Receives computed <code>itemSlotProps.props</code> including key, onClick, mobileBreakpoint and aria-rowindex.",
                    "slots": [
                        "item"
                    ]
                },
                {
                    "cls": "OrigamDataTableGroupHeaderRow",
                    "num": 2,
                    "descriptionKey": "components.data_table_rows.anatomy.group_row",
                    "descriptionFallback": "<code>OrigamDataTableGroupHeaderRow</code> rendered for group items (type === \"group\"). Receives toggleGroup, isGroupOpen and selection/expand context.",
                    "slots": [
                        "group-header",
                        "data-table-group",
                        "data-table-select"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--no-data",
                    "num": 3,
                    "descriptionKey": "components.data_table_rows.anatomy.no_data",
                    "descriptionFallback": "Single full-width row rendered when items is empty and hideNoData=false. Text aligned center via --origam-data-table-empty---text-align.",
                    "slots": [
                        "no-data"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows--skeleton / --loading",
                    "num": 4,
                    "descriptionKey": "components.data_table_rows.anatomy.skeleton",
                    "descriptionFallback": "Loading state rows. Skeleton mode: 5 <code>&lt;tr aria-busy=\"true\"&gt;</code> rows with one <code>OrigamSkeleton</code> per cell. Text mode: single row with localised loading text.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-data-table-rows",
                    "num": 5,
                    "slots": [
                        "expanded-row"
                    ],
                    "descriptionKey": "components.data-table-rows.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                }
            ]
        }
    ],
    [
        "date-picker",
        [
            "89a050abef7add7bfb032926b31938f6",
            "e130cce3ff77a1ef2bf680912f9c038d"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"360\" fill=\"var(--origam-color__surface---sunken, #f9fafb)\" rx=\"4\"/>\n  <rect x=\"200\" y=\"20\" width=\"300\" height=\"320\" rx=\"10\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1.5\"/>\n  <circle cx=\"182\" cy=\"28\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"182\" y=\"32.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <rect x=\"200\" y=\"20\" width=\"300\" height=\"64\" rx=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <rect x=\"200\" y=\"64\" width=\"300\" height=\"16\" rx=\"0\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <circle cx=\"216\" cy=\"52\" r=\"10\" fill=\"rgba(0,0,0,0.2)\"/>\n  <text x=\"216\" y=\"56.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <text x=\"350\" y=\"54\" font-size=\"14\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"600\" font-family=\"system-ui\">15 juin 2026</text>\n  <rect x=\"200\" y=\"80\" width=\"300\" height=\"40\" rx=\"0\" fill=\"none\"/>\n  <circle cx=\"216\" cy=\"100\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"216\" y=\"104.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"244\" y=\"104\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">&lt;</text>\n  <text x=\"350\" y=\"104\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #222)\" text-anchor=\"middle\" font-family=\"system-ui\" font-weight=\"600\">Juin 2026</text>\n  <text x=\"454\" y=\"104\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #555)\" font-family=\"system-ui\">&gt;</text>\n  <rect x=\"206\" y=\"124\" width=\"288\" height=\"168\" rx=\"4\" fill=\"none\" stroke=\"none\"/>\n  <circle cx=\"216\" cy=\"128\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"216\" y=\"132.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"219\" y=\"148\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #888)\" font-family=\"system-ui\">Lu  Ma  Me  Je  Ve  Sa  Di</text>\n  <text x=\"219\" y=\"170\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\"> 1   2   3   4   5   6   7</text>\n  <text x=\"219\" y=\"192\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\"> 8   9  10  11  12  13  14</text>\n  <circle cx=\"224\" cy=\"212\" r=\"14\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"225\" y=\"216\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\">15</text>\n  <text x=\"242\" y=\"215\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">16  17  18  19  20  21</text>\n  <text x=\"219\" y=\"236\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">22  23  24  25  26  27  28</text>\n  <text x=\"219\" y=\"258\" font-size=\"9\" fill=\"var(--origam-color__text---primary, #222)\" font-family=\"system-ui\">29  30</text>\n  <rect x=\"200\" y=\"300\" width=\"300\" height=\"40\" rx=\"0\" fill=\"var(--origam-color__surface---sunken, #f9f9f9)\" stroke=\"none\"/>\n  <line x1=\"200\" y1=\"300\" x2=\"500\" y2=\"300\" stroke=\"var(--origam-color__border---subtle, rgba(0,0,0,0.1))\" stroke-width=\"1\"/>\n  <circle cx=\"216\" cy=\"320\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"216\" y=\"324.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"420\" y=\"324\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #666)\" font-family=\"system-ui\">Cancel</text>\n  <text x=\"468\" y=\"324\" font-size=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"system-ui\" font-weight=\"700\">OK</text>\n  <rect x=\"420\" y=\"24\" width=\"74\" height=\"22\" rx=\"4\" fill=\"none\" stroke=\"#fff\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"520\" cy=\"35\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"520\" y=\"39\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"533\" y=\"39\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <rect x=\"204\" y=\"86\" width=\"292\" height=\"214\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"520\" cy=\"100\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"520\" y=\"104\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"533\" y=\"104\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>\n  <line x1=\"494\" y1=\"35\" x2=\"511\" y2=\"35\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <line x1=\"496\" y1=\"100\" x2=\"511\" y2=\"100\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>",
            "svgViewBox": "0 0 700 360",
            "svgDesc": "Schematic of the DatePicker component with numbered internal regions.",
            "legend": [
                {
                    "cls": ".origam-date-picker",
                    "num": 1,
                    "descriptionKey": "components.date_picker.anatomy.root",
                    "descriptionFallback": "Root element. Fixed width 328px (368px with showWeek). Built on OrigamPicker with overflow:hidden. Modifier --year / --months applied while switching view."
                },
                {
                    "cls": "OrigamDatePickerHeader",
                    "num": 2,
                    "descriptionKey": "components.date_picker.anatomy.header",
                    "descriptionFallback": "Coloured header strip (background from header.background-color token = color.action.primary.bg). Shows the selected date. Hidden via hideHeader prop. Replaced by the #header slot.",
                    "slots": [
                        "header"
                    ]
                },
                {
                    "cls": "OrigamDatePickerControls",
                    "num": 3,
                    "descriptionKey": "components.date_picker.anatomy.controls",
                    "descriptionFallback": "Navigation bar with prev/next arrow buttons and a text button that toggles between month, months and year views."
                },
                {
                    "cls": "OrigamDatePickerMonth",
                    "num": 4,
                    "descriptionKey": "components.date_picker.anatomy.month",
                    "descriptionFallback": "Day-grid view. Weekday labels row + 6 rows of day buttons. Day cells use day.size (40px) and day.border-radius (full). Animated via OrigamFade when switching views."
                },
                {
                    "cls": ".origam-picker__actions",
                    "num": 5,
                    "descriptionKey": "components.date_picker.anatomy.actions",
                    "descriptionFallback": "Optional action buttons row. Use for Cancel / OK confirmation pattern. Only rendered when the #actions slot is provided.",
                    "slots": [
                        "actions"
                    ]
                },
                {
                    "cls": ".origam-picker__title",
                    "num": 6,
                    "descriptionKey": "components.date_picker.anatomy.title_zone",
                    "descriptionFallback": "Title line of the picker.",
                    "slots": [
                        "title"
                    ]
                },
                {
                    "cls": ".origam-picker__body",
                    "num": 7,
                    "descriptionKey": "components.date_picker.anatomy.body_zone",
                    "descriptionFallback": "Body holding the controls and the month.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "dialog",
        [
            "08ab6b692397fac76e0a48879dcddb37",
            "30d1a647870ccc8b9e3f84a75fb4e0ac"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <!-- overlay scrim -->\n  <rect x=\"10\" y=\"10\" width=\"680\" height=\"280\" rx=\"4\" fill=\"rgba(0,0,0,0.08)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"6 3\"/>\n  <text x=\"350\" y=\"25\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\" font-style=\"italic\">origam-overlay (scrim)</text>\n  <!-- card surface -->\n  <rect x=\"100\" y=\"40\" width=\"500\" height=\"220\" rx=\"8\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <!-- header zone -->\n  <rect x=\"100\" y=\"40\" width=\"500\" height=\"56\" rx=\"8\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"72\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">header — prepend | title | subtitle | append (close btn)</text>\n  <!-- content zone -->\n  <rect x=\"100\" y=\"96\" width=\"500\" height=\"108\" rx=\"0\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"155\" font-size=\"10\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">#content slot + isRead sentinel</text>\n  <!-- footer zone -->\n  <rect x=\"100\" y=\"204\" width=\"500\" height=\"56\" rx=\"8\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"350\" y=\"236\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">footer — action buttons</text>\n  <!-- numbering -->\n  <circle cx=\"30\" cy=\"30\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"30\" y=\"34.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"108\" cy=\"48\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"108\" y=\"52.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"108\" cy=\"104\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"108.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"108\" cy=\"212\" r=\"10\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"108\" y=\"216.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n\n  <rect x=\"3\" y=\"3\" width=\"694\" height=\"294\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.5\"/>\n  <circle cx=\"12\" cy=\"12\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"12\" y=\"16\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"130\" y=\"100\" width=\"200\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"144\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"144\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"157\" y=\"118\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#asset</text>\n  <rect x=\"370\" y=\"100\" width=\"200\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"384\" cy=\"114\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"384\" y=\"118\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"397\" y=\"118\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 300",
            "svgDesc": "Schematic of the Dialog component showing overlay wrapper, card body, header, content, and footer zones.",
            "legend": [
                {
                    "cls": ".origam-overlay (scrim)",
                    "num": 1,
                    "slots": [
                        "default"
                    ],
                    "descriptionKey": "components.dialog.anatomy.overlay",
                    "descriptionFallback": "Full-viewport overlay managed by OrigamOverlay. Blocks interaction with the page and handles click-outside / Escape key."
                },
                {
                    "cls": ".origam-card (header)",
                    "num": 2,
                    "slots": [
                        "header",
                        "header-append",
                        "header-prepend",
                        "header-title",
                        "header-subtitle",
                        "header-content"
                    ],
                    "descriptionKey": "components.dialog.anatomy.header",
                    "descriptionFallback": "Card header zone with prepend (status icon), title (aria-labelledby target), subtitle, and append (close button)."
                },
                {
                    "cls": ".origam-card__content",
                    "num": 3,
                    "slots": [
                        "text",
                        "content"
                    ],
                    "descriptionKey": "components.dialog.anatomy.content",
                    "descriptionFallback": "Scrollable content body. Contains the #content slot plus an invisible IntersectionObserver sentinel that fires isRead when scrolled into view."
                },
                {
                    "cls": ".origam-card__footer",
                    "num": 4,
                    "slots": [
                        "footer"
                    ],
                    "descriptionKey": "components.dialog.anatomy.footer",
                    "descriptionFallback": "Footer area for action buttons. Typically Cancel and Confirm. Fixed at the bottom in scrollable mode."
                },
                {
                    "cls": ".origam-dialog",
                    "num": 5,
                    "slots": [
                        "activator"
                    ],
                    "descriptionKey": "components.dialog.anatomy.root",
                    "descriptionFallback": "Root element: it encloses every other part of the component."
                },
                {
                    "cls": ".origam-card__asset",
                    "num": 6,
                    "descriptionKey": "components.dialog.anatomy.asset_zone",
                    "descriptionFallback": "Media area of the inner card.",
                    "slots": [
                        "asset"
                    ]
                },
                {
                    "cls": ".origam-card__skeleton",
                    "num": 7,
                    "descriptionKey": "components.dialog.anatomy.skeleton_zone",
                    "descriptionFallback": "Loading state of the inner card.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "expansion-panel",
        [
            "7a21172116203fd979ac2af71c95b71f",
            "bc973d844db7165fe25dc4e96e3a1779"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #a855f7)\" stroke-width=\"1\" stroke-dasharray=\"6 3\" opacity=\"0.6\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"4\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.18))\"/>\n  <rect x=\"48\" y=\"32\" width=\"604\" height=\"52\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.08))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"61\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel-header (button)</text>\n  <rect x=\"48\" y=\"96\" width=\"604\" height=\"76\" rx=\"3\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"350\" y=\"138\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel-content (role=region)</text>\n  <circle cx=\"36\" cy=\"24\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"28.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"20\" r=\"7\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"56\" y=\"23\" font-size=\"7\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"56\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"56\" cy=\"104\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"108\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <rect x=\"36\" y=\"83\" width=\"624\" height=\"13\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"580\" cy=\"90\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"580\" y=\"94\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"593\" y=\"94\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loader</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the ExpansionPanel component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-expansion-panel",
                    "num": 1,
                    "slots": [
                        "wrapper"
                    ],
                    "descriptionKey": "components.expansion_panel.anatomy.root",
                    "descriptionFallback": "Root element. Flex container for shadow, header and content."
                },
                {
                    "cls": ".origam-expansion-panel__shadow",
                    "num": 2,
                    "descriptionKey": "components.expansion_panel.anatomy.shadow",
                    "descriptionFallback": "Absolutely positioned shadow layer. Uses box-shadow token. z-index: -1 prevents clipping content."
                },
                {
                    "cls": ".origam-expansion-panel__header / origam-expansion-panel-header",
                    "num": 3,
                    "descriptionKey": "components.expansion_panel.anatomy.header",
                    "descriptionFallback": "Rendered as a <button> with aria-expanded and aria-controls. Carries the overlay, wrapper, prepend, title, append and expand icon.",
                    "slots": [
                        "header",
                        "append"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__content / origam-expansion-panel-content",
                    "num": 4,
                    "descriptionKey": "components.expansion_panel.anatomy.content",
                    "descriptionFallback": "Content region with role=\"region\" and aria-labelledby. Animated via OrigamExpandY transition. Hosts the default slot."
                },
                {
                    "cls": ".origam-expansion-panel__loader",
                    "num": 5,
                    "descriptionKey": "components.expansion_panel.anatomy.loader_zone",
                    "descriptionFallback": "Loading bar of the panel.",
                    "slots": [
                        "loader"
                    ]
                }
            ]
        }
    ],
    [
        "expansion-panels",
        [
            "7cecc73cef3afebaa9cecf63e341b701",
            "7cae95a723671b7528cad198597cd040"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"220\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"16\" y=\"16\" width=\"668\" height=\"188\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <text x=\"350\" y=\"44\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">.origam-expansion-panels</text>\n  <rect x=\"32\" y=\"56\" width=\"636\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"220\" y=\"90\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel ① (slot item 0)</text>\n  <rect x=\"32\" y=\"128\" width=\"636\" height=\"60\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.3))\" stroke-width=\"1\" stroke-dasharray=\"4 2\"/>\n  <text x=\"220\" y=\"162\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">origam-expansion-panel ② (slot item 1)</text>\n  <circle cx=\"24\" cy=\"24\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"24\" y=\"28\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"40\" cy=\"64\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"40\" y=\"68\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <rect x=\"420\" y=\"60\" width=\"240\" height=\"52\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"436\" cy=\"70\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"436\" y=\"74\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <text x=\"449\" y=\"74\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#header</text>\n  <text x=\"449\" y=\"85\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#prepend</text>\n  <text x=\"449\" y=\"96\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#title</text>\n  <text x=\"449\" y=\"107\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#append</text>\n  <rect x=\"420\" y=\"134\" width=\"240\" height=\"46\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"436\" cy=\"156\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"436\" y=\"160\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <text x=\"449\" y=\"160\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#content</text>",
            "svgViewBox": "0 0 700 220",
            "svgDesc": "Schematic of the ExpansionPanels container with 4 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-expansion-panels",
                    "num": 1,
                    "slots": [
                        "default",
                        "item"
                    ],
                    "descriptionKey": "components.expansion_panels.anatomy.root",
                    "descriptionFallback": "Root flex container. Wraps all panels. Mode modifier classes (--accordion, --flat, --popout, --inset) control layout and border-radius of children."
                },
                {
                    "cls": ".origam-expansion-panel (child)",
                    "num": 2,
                    "descriptionKey": "components.expansion_panels.anatomy.panel_child",
                    "descriptionFallback": "Each OrigamExpansionPanel child. Border-radius is managed by the parent's CSS selectors (:first-child, :last-child) for mode-specific shapes.",
                    "slots": [
                        "wrapper"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__header",
                    "num": 3,
                    "descriptionKey": "components.expansion_panels.anatomy.header_zone",
                    "descriptionFallback": "Header of each child panel.",
                    "slots": [
                        "header",
                        "prepend",
                        "title",
                        "append"
                    ]
                },
                {
                    "cls": ".origam-expansion-panel__content",
                    "num": 4,
                    "descriptionKey": "components.expansion_panels.anatomy.content_zone",
                    "descriptionFallback": "Content of each child panel.",
                    "slots": [
                        "content"
                    ]
                }
            ]
        }
    ],
    [
        "img",
        [
            "112c815be07ef2fe90ad5ccfed2afba3",
            "44f74cb059d6eb58df18ffd6eecf57d9"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"200\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"16\" width=\"644\" height=\"168\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"48\" y=\"36\" width=\"604\" height=\"108\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"124\" font-size=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">__picture (absolute, object-fit: contain/cover)</text>\n  <rect x=\"200\" y=\"52\" width=\"300\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"76\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">__placeholder (lazy load blur)</text>\n  <rect x=\"48\" y=\"156\" width=\"604\" height=\"20\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"350\" y=\"170\" font-size=\"8\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"middle\">#default slot (overlay content)</text>\n  <circle cx=\"36\" cy=\"24\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"28.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"56\" cy=\"44\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"56\" y=\"48\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"200\" cy=\"56\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"200\" y=\"60\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <rect x=\"520\" y=\"52\" width=\"140\" height=\"40\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"534\" cy=\"72\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"534\" y=\"76\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"640\" cy=\"166\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"640\" y=\"170\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>",
            "svgViewBox": "0 0 700 200",
            "svgDesc": "Schematic of the Img component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-img",
                    "num": 1,
                    "descriptionKey": "components.img.anatomy.root",
                    "descriptionFallback": "Root element wrapping OrigamResponsive. Carries role=\"img\" when alt is present. Has --booting modifier until aspectRatio resolves."
                },
                {
                    "cls": ".origam-img__picture",
                    "num": 2,
                    "descriptionKey": "components.img.anatomy.picture",
                    "descriptionFallback": "Native <img> element. Absolutely positioned, 100% width/height. Has --cover (object-fit: cover) or --contain (object-fit: contain) modifier. Has --preload modifier with blur filter when showing lazySrc."
                },
                {
                    "cls": ".origam-img__placeholder",
                    "num": 3,
                    "descriptionKey": "components.img.anatomy.placeholder",
                    "descriptionFallback": "Shown during loading (or lazySrc phase) when the #placeholder slot is provided. Absolutely positioned layer behind the main image."
                },
                {
                    "cls": ".origam-img__error",
                    "num": 4,
                    "descriptionKey": "components.img.anatomy.error",
                    "descriptionFallback": "Shown when the image fails to load and the #error slot is provided.",
                    "slots": [
                        "error"
                    ]
                },
                {
                    "cls": ".origam-img__gradient",
                    "num": 5,
                    "descriptionKey": "components.img.anatomy.gradient",
                    "descriptionFallback": "Absolutely positioned <div> rendered when gradient prop is set. Applies background-image: linear-gradient(...)."
                }
            ]
        }
    ],
    [
        "list",
        [
            "47c69240ac2aaa6729a5f88f84339885",
            "cac4a6e7d726057962535f8c447e8c9d"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"280\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"24\" y=\"24\" width=\"652\" height=\"232\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <rect x=\"24\" y=\"24\" width=\"652\" height=\"32\" rx=\"4\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"56\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"'JetBrains Mono',monospace\">SECTION HEADER</text>\n  <rect x=\"24\" y=\"56\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.25))\" stroke-width=\"1\"/>\n  <rect x=\"40\" y=\"68\" width=\"24\" height=\"24\" rx=\"12\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.12))\"/>\n  <text x=\"52\" y=\"84\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" text-anchor=\"middle\" font-family=\"sans-serif\">i</text>\n  <text x=\"80\" y=\"79\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1e0036)\" font-family=\"sans-serif\">List item title</text>\n  <text x=\"80\" y=\"94\" font-size=\"9\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"sans-serif\">Subtitle text</text>\n  <rect x=\"24\" y=\"104\" width=\"652\" height=\"48\" rx=\"0\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.06))\" stroke=\"none\"/>\n  <text x=\"80\" y=\"125\" font-size=\"11\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-family=\"sans-serif\">Active item</text>\n  <rect x=\"24\" y=\"152\" width=\"652\" height=\"1\" fill=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\"/>\n  <rect x=\"24\" y=\"153\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\"/>\n  <text x=\"80\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1e0036)\" font-family=\"sans-serif\">Group header (collapsed)</text>\n  <text x=\"660\" y=\"182\" font-size=\"11\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\" text-anchor=\"end\" font-family=\"sans-serif\">▶</text>\n  <rect x=\"24\" y=\"201\" width=\"652\" height=\"48\" rx=\"0\" fill=\"none\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.15))\" stroke-width=\"1\"/>\n  <text x=\"104\" y=\"230\" font-size=\"11\" fill=\"var(--origam-color__text---secondary, #5b3e8c)\" font-family=\"sans-serif\">Nested child item</text>\n  <circle cx=\"32\" cy=\"32\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"36.5\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"32\" cy=\"80\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"32\" y=\"84\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"32\" cy=\"128\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"32\" y=\"132\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"32\" cy=\"177\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"32\" y=\"181\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"32\" cy=\"225\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"32\" y=\"229\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"340\" y=\"26\" width=\"300\" height=\"28\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"354\" cy=\"40\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"354\" y=\"44\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"367\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#divider</text>\n  <text x=\"440\" y=\"44\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#subheader</text>",
            "svgViewBox": "0 0 700 280",
            "svgDesc": "Schematic of the List component with subheader, items and group.",
            "legend": [
                {
                    "cls": ".origam-list",
                    "num": 1,
                    "slots": [
                        "default",
                        "show-all"
                    ],
                    "descriptionKey": "components.list.anatomy.root",
                    "descriptionFallback": "Root element. <code>role=\"listbox\"</code>. Manages keyboard navigation (arrow keys, Home, End) and focus tracking."
                },
                {
                    "cls": ".origam-list-item",
                    "num": 2,
                    "slots": [
                        "item"
                    ],
                    "descriptionKey": "components.list.anatomy.item",
                    "descriptionFallback": "Individual row. 3-column grid: prepend | content (title + subtitle) | append. Clickable when link or value is set."
                },
                {
                    "cls": ".origam-list-item--active",
                    "num": 3,
                    "descriptionKey": "components.list.anatomy.item_active",
                    "descriptionFallback": "Active state modifier. Applied when the item value matches the list selection or when active=true."
                },
                {
                    "cls": ".origam-list-group",
                    "num": 4,
                    "slots": [
                        "group",
                        "groupActivator"
                    ],
                    "descriptionKey": "components.list.anatomy.group",
                    "descriptionFallback": "Collapsible group wrapper. The activator header toggles the open state; nested children indent via CSS var."
                },
                {
                    "cls": ".origam-list-item (nested)",
                    "num": 5,
                    "slots": [
                        "childrenItem"
                    ],
                    "descriptionKey": "components.list.anatomy.nested_item",
                    "descriptionFallback": "Child item inside a ListGroup. Inherits indent via <code>--origam-list---indent-padding</code> CSS variable."
                },
                {
                    "cls": ".origam-list-children__item",
                    "num": 6,
                    "descriptionKey": "components.list.anatomy.item_zone",
                    "descriptionFallback": "Child row rendered as a divider or a subheader.",
                    "slots": [
                        "divider",
                        "subheader"
                    ]
                }
            ]
        }
    ],
    [
        "timeline",
        [
            "e7366243b4f7479a0ec2fcd393410541",
            "aa1680ecafb311affc77a44e3d1bb69f"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"600\" height=\"300\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"28\" y=\"20\" width=\"544\" height=\"260\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"70\" r=\"10\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <line x1=\"120\" y1=\"80\" x2=\"120\" y2=\"150\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.3))\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"160\" r=\"10\" fill=\"var(--origam-color__feedback--success---bg, #10b981)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <line x1=\"120\" y1=\"170\" x2=\"120\" y2=\"240\" stroke=\"var(--origam-color__border---subtle, rgba(168,85,247,0.3))\" stroke-width=\"1.5\"/>\n  <circle cx=\"120\" cy=\"250\" r=\"10\" fill=\"var(--origam-color__feedback--info---bg, #06b6d4)\" stroke=\"var(--origam-color__surface---default, #fff)\" stroke-width=\"2\"/>\n  <rect x=\"148\" y=\"50\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"76\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">Account created</text>\n  <rect x=\"148\" y=\"140\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"166\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">Profile completed</text>\n  <rect x=\"148\" y=\"230\" width=\"380\" height=\"40\" rx=\"3\" fill=\"var(--origam-color__action--primary---bgSubtle, rgba(124,58,237,0.04))\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.2))\" stroke-width=\"1\"/>\n  <text x=\"160\" y=\"256\" font-size=\"11\" fill=\"var(--origam-color__text---primary, #1a1a2e)\" font-family=\"'JetBrains Mono',monospace\">First payment</text>\n  <circle cx=\"36\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"36\" y=\"32.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"110\" cy=\"58\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"110\" y=\"62.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"132\" cy=\"82\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"132\" y=\"86.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"148\" cy=\"58\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"148\" y=\"62.5\" font-size=\"9\" fill=\"var(--origam-color__action--primary---fg, #fff)\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <line x1=\"46\" y1=\"20\" x2=\"80\" y2=\"9\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-width=\"1\" stroke-dasharray=\"3 2\"/>\n  <text x=\"84\" y=\"12\" font-size=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\" font-weight=\"700\" font-family=\"'JetBrains Mono',monospace\">origam-timeline</text>\n  <rect x=\"40\" y=\"36\" width=\"110\" height=\"236\" rx=\"4\" fill=\"none\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"54\" cy=\"262\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"54\" y=\"266\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <text x=\"67\" y=\"266\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#default</text>",
            "svgViewBox": "0 0 600 300",
            "svgDesc": "Schematic of the Timeline component with 5 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-timeline",
                    "num": 1,
                    "descriptionKey": "components.timeline.anatomy.root",
                    "descriptionFallback": "Root element with role=\"list\". Contains a track-wrapper div in horizontal mode."
                },
                {
                    "cls": ".origam-timeline-item__dot",
                    "num": 2,
                    "descriptionKey": "components.timeline.anatomy.dot",
                    "descriptionFallback": "Circular dot. Background color driven by the item intent via --origam-timeline-item---dot-bg. Hosts the #dot slot (icon by default when icon prop is set)."
                },
                {
                    "cls": ".origam-timeline-item__connector",
                    "num": 3,
                    "descriptionKey": "components.timeline.anatomy.connector",
                    "descriptionFallback": "Vertical (or horizontal) line connecting consecutive dots. Hidden on the last item when truncateLine=true."
                },
                {
                    "cls": ".origam-timeline-item__content",
                    "num": 4,
                    "descriptionKey": "components.timeline.anatomy.content",
                    "descriptionFallback": "Content area next to the dot. Contains the header (title + subtitle) and an optional body. Hosts the #default and #body slots."
                },
                {
                    "cls": ".origam-timeline__track-wrapper",
                    "num": 5,
                    "descriptionKey": "components.timeline.anatomy.track_wrapper_zone",
                    "descriptionFallback": "Wrapper of the track holding the items.",
                    "slots": [
                        "default"
                    ]
                }
            ]
        }
    ],
    [
        "video",
        [
            "5b0a2d7be60468ec6465037b078aa7eb",
            "bcbeda7bf6a1f5cddba21d3005625b9e"
        ],
        {
            "svg": "\n  <rect x=\"0\" y=\"0\" width=\"700\" height=\"260\" fill=\"var(--origam-color__surface---sunken, #fbf5ff)\" rx=\"4\"/>\n  <rect x=\"20\" y=\"20\" width=\"660\" height=\"200\" rx=\"8\" fill=\"#0a0a0a\" stroke=\"var(--origam-color__border---default, rgba(168,85,247,0.30))\" stroke-width=\"1.5\"/>\n  <rect x=\"20\" y=\"180\" width=\"660\" height=\"40\" rx=\"0\" fill=\"rgba(10,10,10,0.85)\" rx=\"0\"/>\n  <rect x=\"20\" y=\"218\" width=\"660\" height=\"2\" rx=\"0\" fill=\"rgba(255,255,255,0.08)\"/>\n  <rect x=\"280\" y=\"70\" width=\"140\" height=\"80\" rx=\"50\" fill=\"rgba(255,255,255,0.08)\"/>\n  <text x=\"350\" y=\"116\" font-size=\"28\" fill=\"rgba(255,255,255,0.9)\" text-anchor=\"middle\">▶</text>\n  <rect x=\"30\" y=\"184\" width=\"260\" height=\"28\" rx=\"2\" fill=\"rgba(255,255,255,0.05)\"/>\n  <text x=\"140\" y=\"210\" font-size=\"9\" fill=\"rgba(255,255,255,0.7)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">scrubber + time</text>\n  <rect x=\"580\" y=\"184\" width=\"90\" height=\"28\" rx=\"2\" fill=\"rgba(255,255,255,0.05)\"/>\n  <text x=\"625\" y=\"210\" font-size=\"9\" fill=\"rgba(255,255,255,0.7)\" text-anchor=\"middle\" font-family=\"'JetBrains Mono',monospace\">vol · pip · fs</text>\n  <circle cx=\"28\" cy=\"28\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"28\" y=\"32\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">1</text>\n  <circle cx=\"350\" cy=\"78\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"350\" y=\"82\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">2</text>\n  <circle cx=\"28\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__action--primary---bgHover, #a855f7)\"/>\n  <text x=\"28\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">3</text>\n  <circle cx=\"140\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"140\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">4</text>\n  <circle cx=\"625\" cy=\"188\" r=\"9\" fill=\"var(--origam-color__text---tertiary, #7e5fb0)\"/>\n  <text x=\"625\" y=\"192\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">5</text>\n  <rect x=\"50\" y=\"60\" width=\"150\" height=\"30\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"64\" cy=\"75\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"64\" y=\"79\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">6</text>\n  <text x=\"77\" y=\"79\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#loading</text>\n  <rect x=\"50\" y=\"110\" width=\"150\" height=\"30\" rx=\"4\" fill=\"var(--origam-color__surface---raised, #fff)\" stroke=\"var(--origam-color__action--primary---bg, #7c3aed)\" stroke-dasharray=\"4 2\"/>\n  <circle cx=\"64\" cy=\"125\" r=\"9\" fill=\"var(--origam-color__action--primary---bg, #7c3aed)\"/>\n  <text x=\"64\" y=\"129\" font-size=\"9\" fill=\"#fff\" text-anchor=\"middle\" font-weight=\"700\">7</text>\n  <text x=\"77\" y=\"129\" font-size=\"10\" fill=\"var(--origam-color__text---primary, #1f1235)\" text-anchor=\"start\" font-family=\"'JetBrains Mono',monospace\">#error</text>",
            "svgViewBox": "0 0 700 260",
            "svgDesc": "Schematic of the Video player with 7 numbered internal parts.",
            "legend": [
                {
                    "cls": ".origam-video",
                    "num": 1,
                    "descriptionKey": "components.video.anatomy.root",
                    "descriptionFallback": "Root wrapper. position: relative, aspect-ratio enforced, border-radius from rounded prop."
                },
                {
                    "cls": ".origam-video__poster",
                    "num": 2,
                    "descriptionKey": "components.video.anatomy.poster",
                    "descriptionFallback": "Poster overlay rendered before playback starts. Hides on play. The #poster slot replaces it.",
                    "slots": [
                        "poster"
                    ]
                },
                {
                    "cls": ".origam-video__controls",
                    "num": 3,
                    "descriptionKey": "components.video.anatomy.controls",
                    "descriptionFallback": "Control bar. Overlaid (inset=true, default) or always-visible (inset=false). The #controls slot replaces the entire bar.",
                    "slots": [
                        "controls"
                    ]
                },
                {
                    "cls": ".origam-video__scrubber",
                    "num": 4,
                    "descriptionKey": "components.video.anatomy.scrubber",
                    "descriptionFallback": "Timeline scrubber — range input styled with CSS. Shows buffered region and playhead position."
                },
                {
                    "cls": ".origam-video__actions",
                    "num": 5,
                    "descriptionKey": "components.video.anatomy.actions",
                    "descriptionFallback": "Trailing action buttons: volume, PIP, fullscreen, captions, cast, settings."
                },
                {
                    "cls": ".origam-video__loading",
                    "num": 6,
                    "descriptionKey": "components.video.anatomy.loading_zone",
                    "descriptionFallback": "Shown while the video loads.",
                    "slots": [
                        "loading"
                    ]
                },
                {
                    "cls": ".origam-video__error",
                    "num": 7,
                    "descriptionKey": "components.video.anatomy.error_zone",
                    "descriptionFallback": "Shown when playback fails.",
                    "slots": [
                        "error"
                    ]
                }
            ]
        }
    ]
]
