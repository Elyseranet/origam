/*********************************************************
 * Chart scenes — one data-only scene per chart (#1727, L1)
 *
 * @description
 * What the Histoire sweeps (`chart-nested-interactive`, `chart-roving-tabindex`,
 * `chart-responsive-size`) got from the story catalogue — « every chart, with
 * its fixture » — as data: one entry per chart component, the props of its
 * story fixture and NO `height` / `width`, so the chart sizes itself on its
 * container exactly as in the story `Responsive width` Variant. Fixtures are
 * copied from the stories (`Chart/*.story.vue`).
 ********************************************************/
export interface IChartScene {
    /** The story-id suffix of the Histoire sweeps (`''` is the `OrigamChart` facade). */
    suffix: string
    /** Component name of the scene instance. */
    component: string
    /** Kebab tag of the component `data-cy` (`origam-chart-<tag>-svg`). */
    tag: string
    /** Data props of the story fixture, no `height` / `width`. */
    props: Record<string, unknown>
}

const FIXTURE_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const FIXTURE_SALES_SERIES = [
    { name: 'Sales 2025', data: [12, 18, 22, 19, 25, 32, 28, 33, 30, 36, 39, 42], color: 'primary' },
    { name: 'Sales 2026', data: [16, 22, 25, 23, 30, 38, 35, 41, 39, 45, 48, 52], color: 'success' }
]
const API_DATA = [
    { category: '/users', min: 12, q1: 18, median: 24, q3: 32, max: 58, outliers: [120, 180] },
    { category: '/products', min: 20, q1: 28, median: 38, q3: 52, max: 90, outliers: [150] },
    { category: '/orders', min: 45, q1: 58, median: 70, q3: 88, max: 132, outliers: [] },
    { category: '/payments', min: 80, q1: 95, median: 115, q3: 140, max: 200, outliers: [320, 450] },
    { category: '/auth', min: 8, q1: 12, median: 16, q3: 22, max: 40, outliers: [] }
]
const FIXTURE_API_SERIES = [
    { name: 'API response time (ms)', data: API_DATA }
]
const FIXTURE_SALES_CATEGORIES = ['Revenue', 'Profit Margin', 'Customer Satisfaction']
const FIXTURE_BULLET_SALES = [
    {
        name: 'Revenue',
        data: [{ value: 420, target: 500, ranges: [{ to: 200 }, { to: 350 }, { to: 600 }] }]
    },
    {
        name: 'Profit Margin',
        data: [{ value: 28, target: 35, ranges: [{ to: 15 }, { to: 25 }, { to: 40 }] }]
    },
    {
        name: 'Customer Satisfaction',
        data: [{ value: 4.3, target: 4.5, ranges: [{ to: 3 }, { to: 4 }, { to: 5 }] }]
    }
]
const FIXTURE_AAPL = [
    {
        name: 'AAPL',
        data: [
            { date: 'May 1',  open: 150.20, high: 153.80, low: 149.50, close: 152.90 },
            { date: 'May 2',  open: 152.90, high: 155.40, low: 151.20, close: 151.60 },
            { date: 'May 5',  open: 151.60, high: 154.20, low: 150.80, close: 153.70 },
            { date: 'May 6',  open: 153.70, high: 157.30, low: 153.10, close: 156.80 },
            { date: 'May 7',  open: 156.80, high: 158.90, low: 154.60, close: 155.20 },
            { date: 'May 8',  open: 155.20, high: 157.00, low: 153.40, close: 154.10 },
            { date: 'May 9',  open: 154.10, high: 156.50, low: 152.70, close: 155.90 },
            { date: 'May 12', open: 155.90, high: 159.80, low: 155.30, close: 158.40 },
            { date: 'May 13', open: 158.40, high: 161.20, low: 157.90, close: 160.10 },
            { date: 'May 14', open: 160.10, high: 162.50, low: 158.60, close: 159.30 },
            { date: 'May 15', open: 159.30, high: 162.00, low: 158.00, close: 161.70 },
            { date: 'May 16', open: 161.70, high: 164.30, low: 160.40, close: 163.50 },
            { date: 'May 19', open: 163.50, high: 166.20, low: 162.10, close: 162.80 },
            { date: 'May 20', open: 162.80, high: 165.40, low: 161.90, close: 164.90 }
        ]
    }
]
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const HOURS = Array.from({ length: 24 }, (_, i) => String(i).padStart(2, '0') + 'h')
const seedRandom = (seed: number): (() => number) => {
    let s = seed
    return () => {
        s = (s * 16807 + 0) % 2147483647
        return (s - 1) / 2147483646
    }
}
const buildActivityData = (): Array<{ x: number | string, y: number | string, value: number }> => {
    const rand = seedRandom(42)
    const data: Array<{ x: number | string, y: number | string, value: number }> = []
    for (const day of DAYS) {
        for (const hour of HOURS) {
            const base = rand() * 5
            const spike = rand() > 0.93 ? rand() * 45 : 0
            data.push({ x: hour, y: day, value: Math.round(base + spike) })
        }
    }
    return data
}
const FIXTURE_ACTIVITY = [
    { name: 'Commits', data: buildActivityData() }
]
const FIXTURE_HEATMAP = [
    {
        name: 'Heatmap',
        data: [
            { x: 0, y: 0, name: 'T1', value: 10 },
            { x: 1, y: 0, name: 'T2', value: 25 },
            { x: 2, y: 0, name: 'T3', value: 40 },
            { x: 3, y: 0, name: 'T4', value: 55 },
            { x: 0, y: 1, name: 'T5', value: 20 },
            { x: 1, y: 1, name: 'T6', value: 60 },
            { x: 2, y: 1, name: 'T7', value: 80 },
            { x: 3, y: 1, name: 'T8', value: 35 },
            { x: 0, y: 2, name: 'T9', value: 90 },
            { x: 1, y: 2, name: 'T10', value: 45 },
            { x: 2, y: 2, name: 'T11', value: 15 },
            { x: 3, y: 2, name: 'T12', value: 70 }
        ]
    }
]
const GDP_DATA = [
    { code: 'US', value: 27.4, name: 'United States' },
    { code: 'CN', value: 17.7, name: 'China' },
    { code: 'DE', value: 4.4, name: 'Germany' },
    { code: 'JP', value: 4.2, name: 'Japan' },
    { code: 'IN', value: 3.7, name: 'India' },
    { code: 'GB', value: 3.1, name: 'United Kingdom' },
    { code: 'FR', value: 2.9, name: 'France' },
    { code: 'IT', value: 2.1, name: 'Italy' },
    { code: 'CA', value: 2.1, name: 'Canada' },
    { code: 'BR', value: 2.1, name: 'Brazil' },
    { code: 'RU', value: 1.9, name: 'Russia' },
    { code: 'KR', value: 1.7, name: 'South Korea' },
    { code: 'AU', value: 1.7, name: 'Australia' },
    { code: 'ES', value: 1.6, name: 'Spain' },
    { code: 'MX', value: 1.4, name: 'Mexico' },
    { code: 'ID', value: 1.4, name: 'Indonesia' },
    { code: 'TR', value: 1.1, name: 'Turkey' },
    { code: 'NL', value: 1.1, name: 'Netherlands' },
    { code: 'AR', value: 0.6, name: 'Argentina' },
    { code: 'ZA', value: 0.4, name: 'South Africa' }
]
const FIXTURE_GDP = [
    { name: 'GDP (trillions USD)', data: GDP_DATA }
]
const DEFECT_DATA = [
    { category: 'Bad welding', value: 89 },
    { category: 'Wrong size', value: 66 },
    { category: 'Loose fastener', value: 52 },
    { category: 'Surface scratch', value: 41 },
    { category: 'Bent frame', value: 28 },
    { category: 'Misalignment', value: 19 },
    { category: 'Paint chip', value: 14 },
    { category: 'Cracking', value: 9 },
    { category: 'Discoloration', value: 6 },
    { category: 'Other', value: 4 }
]
const FIXTURE_DEFECTS = [
    { name: 'Defect causes', data: DEFECT_DATA }
]
const FIXTURE_SATISFACTION_CATEGORIES = ['Promoters', 'Passives', 'Detractors']
const FIXTURE_SATISFACTION = [
    { name: 'Satisfaction', data: [65, 25, 10] }
]
const FIXTURE_COUNTRIES = ['US', 'France', 'Germany', 'Japan', 'Brazil']
const FIXTURE_REVENUE_PIE = [
    { name: 'Revenue', data: [120, 80, 60, 45, 25] }
]
const FIXTURE_WEEKLY_CATEGORIES = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const FIXTURE_WEEKLY = [
    { name: 'Activity (hrs)', data: [8, 9, 7, 8, 10, 4, 3] }
]
const FIXTURE_FUNNEL_CATEGORIES = ['Visitors', 'Leads', 'Prospects', 'Demos', 'Customers']
const FIXTURE_FUNNEL = [
    { name: 'Pipeline', data: [1000, 600, 200, 80, 50] }
]
const FIXTURE_RADAR_AXES = ['Speed', 'Power', 'Agility', 'Stamina', 'Skill', 'Defence']
const FIXTURE_RADAR = [
    { name: 'Player A', data: [80, 65, 75, 90, 70, 60], color: 'primary' },
    { name: 'Player B', data: [55, 85, 60, 70, 90, 80], color: 'success' }
]
const FIXTURE_WEB_FUNNEL = [
    {
        name: 'Web funnel',
        data: [
            { from: 'Home',      to: 'Catalogue', value: 100 },
            { from: 'Catalogue', to: 'Cart',      value: 40 },
            { from: 'Catalogue', to: 'Exit',      value: 60 },
            { from: 'Cart',      to: 'Checkout',  value: 25 },
            { from: 'Cart',      to: 'Exit',      value: 15 },
            { from: 'Checkout',  to: 'Success',   value: 20 },
            { from: 'Checkout',  to: 'Failure',   value: 5 }
        ]
    }
]
const buildVolatile = (): Array<number> => {
    const result: Array<number> = []
    let price = 50000
    for (let i = 0; i < 24; i++) {
        price += (Math.random() - 0.48) * 2000
        result.push(Math.round(Math.max(40000, price)))
    }
    return result
}
const FIXTURE_VOLATILE = [
    { name: 'BTC/USD 24h', data: buildVolatile() }
]
const FIXTURE_TECH_CATEGORIES = ['Q1 24', 'Q2 24', 'Q3 24', 'Q4 24', 'Q1 25', 'Q2 25', 'Q3 25', 'Q4 25']
const FIXTURE_STREAM_TECH = [
    {
        name: 'Vue',
        data: [280, 310, 340, 370, 400, 420, 440, 460],
        color: 'success'
    },
    {
        name: 'React',
        data: [620, 600, 580, 560, 540, 520, 500, 490],
        color: 'info'
    },
    {
        name: 'Svelte',
        data: [60, 80, 110, 140, 170, 200, 230, 260],
        color: 'warning'
    },
    {
        name: 'Angular',
        data: [380, 360, 340, 310, 280, 260, 240, 220],
        color: 'danger'
    }
]
const BUDGET_DATA = [
    {
        name: 'Engineering',
        value: 50,
        children: [
            {
                name: 'Frontend',
                value: 20,
                children: [
                    { name: 'Vue',     value: 8 },
                    { name: 'React',   value: 7 },
                    { name: 'Tooling', value: 5 }
                ]
            },
            {
                name: 'Backend',
                value: 20,
                children: [
                    { name: 'Node',   value: 10 },
                    { name: 'Python', value: 6 },
                    { name: 'Go',     value: 4 }
                ]
            },
            { name: 'DevOps', value: 10 }
        ]
    },
    {
        name: 'Marketing',
        value: 30,
        children: [
            { name: 'Digital', value: 20 },
            { name: 'Print',   value: 10 }
        ]
    },
    { name: 'Sales', value: 20 }
]
const FIXTURE_BUDGET_SERIES = [
    { name: 'Budget', data: BUDGET_DATA }
]
const FIXTURE_BUDGET = [
    {
        name: 'Budget',
        data: [
            { name: 'Engineering', value: 42 },
            { name: 'Marketing', value: 22 },
            { name: 'Sales', value: 18 },
            { name: 'Support', value: 11 },
            { name: 'Ops', value: 7 }
        ]
    }
]
const GDP_POP_DATA = [
    { category: 'US', value: 23, width: 331 },
    { category: 'China', value: 18, width: 1411 },
    { category: 'Germany', value: 4.2, width: 83 },
    { category: 'Japan', value: 4.9, width: 125 },
    { category: 'India', value: 3.5, width: 1393 },
    { category: 'UK', value: 3.1, width: 67 }
]
const FIXTURE_GDP_POP = [
    { name: 'GDP × Population', data: GDP_POP_DATA }
]
const TECH_DATA = [
    { text: 'AI', value: 100 },
    { text: 'ML', value: 90 },
    { text: 'Cloud', value: 80 },
    { text: 'Data', value: 75 },
    { text: 'Kubernetes', value: 70 },
    { text: 'Vue', value: 65 },
    { text: 'React', value: 60 },
    { text: 'TypeScript', value: 60 },
    { text: 'Python', value: 55 },
    { text: 'Rust', value: 50 },
    { text: 'Go', value: 45 },
    { text: 'GraphQL', value: 40 },
    { text: 'REST', value: 35 },
    { text: 'Docker', value: 35 },
    { text: 'Serverless', value: 30 },
    { text: 'Edge', value: 25 },
    { text: 'WebAssembly', value: 20 },
    { text: 'Tailwind', value: 18 },
    { text: 'Vite', value: 15 },
    { text: 'Bun', value: 12 }
]
const FIXTURE_WORD_TECH = [
    { name: 'Tech Buzzwords', data: TECH_DATA }
]

export const CHART_SCENES: IChartScene[] = [
    { suffix: '', component: 'OrigamChart', tag: 'chart', props: { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS } },
    { suffix: 'boxplot', component: 'OrigamChartBoxPlot', tag: 'box-plot', props: { series: FIXTURE_API_SERIES } },
    { suffix: 'bullet', component: 'OrigamChartBullet', tag: 'bullet', props: { series: FIXTURE_BULLET_SALES, categories: FIXTURE_SALES_CATEGORIES } },
    { suffix: 'candlestick', component: 'OrigamChartCandlestick', tag: 'candlestick', props: { series: FIXTURE_AAPL } },
    { suffix: 'cartesian', component: 'OrigamChartCartesian', tag: 'cartesian', props: { type: 'line', series: FIXTURE_SALES_SERIES, categories: FIXTURE_MONTHS } },
    { suffix: 'gauge', component: 'OrigamChartGauge', tag: 'gauge', props: { series: [{ name: 'Value', data: [62], color: 'primary' }], gaugeUnit: '%' } },
    { suffix: 'heatmap', component: 'OrigamChartHeatmap', tag: 'heatmap', props: { series: FIXTURE_ACTIVITY, xCategories: HOURS, yCategories: DAYS } },
    { suffix: 'honeycomb', component: 'OrigamChartHoneycomb', tag: 'honeycomb', props: { series: FIXTURE_HEATMAP } },
    { suffix: 'map', component: 'OrigamChartMap', tag: 'map', props: { mode: 'choropleth', series: FIXTURE_GDP } },
    { suffix: 'pareto', component: 'OrigamChartPareto', tag: 'pareto', props: { series: FIXTURE_DEFECTS } },
    { suffix: 'pictorial', component: 'OrigamChartPictorial', tag: 'pictorial', props: { series: FIXTURE_SATISFACTION, categories: FIXTURE_SATISFACTION_CATEGORIES, iconsPerUnit: 5 } },
    { suffix: 'polar', component: 'OrigamChartPolar', tag: 'polar', props: { type: 'pie', series: FIXTURE_REVENUE_PIE, categories: FIXTURE_COUNTRIES } },
    { suffix: 'polarbar', component: 'OrigamChartPolarBar', tag: 'polar-bar', props: { series: FIXTURE_WEEKLY, categories: FIXTURE_WEEKLY_CATEGORIES } },
    { suffix: 'pyramid', component: 'OrigamChartPyramid', tag: 'pyramid', props: { type: 'funnel', series: FIXTURE_FUNNEL, categories: FIXTURE_FUNNEL_CATEGORIES } },
    { suffix: 'radar', component: 'OrigamChartRadar', tag: 'radar', props: { series: FIXTURE_RADAR, categories: FIXTURE_RADAR_AXES } },
    { suffix: 'sankey', component: 'OrigamChartSankey', tag: 'sankey', props: { series: FIXTURE_WEB_FUNNEL } },
    { suffix: 'sparkline', component: 'OrigamChartSparkline', tag: 'sparkline', props: { type: 'line', series: FIXTURE_VOLATILE, color: 'primary', showMarkers: true, width: '100%' } },
    { suffix: 'streamgraph', component: 'OrigamChartStreamgraph', tag: 'streamgraph', props: { series: FIXTURE_STREAM_TECH, categories: FIXTURE_TECH_CATEGORIES } },
    { suffix: 'sunburst', component: 'OrigamChartSunburst', tag: 'sunburst', props: { series: FIXTURE_BUDGET_SERIES } },
    { suffix: 'treemap', component: 'OrigamChartTreemap', tag: 'treemap', props: { series: FIXTURE_BUDGET } },
    { suffix: 'variwide', component: 'OrigamChartVariwide', tag: 'variwide', props: { series: FIXTURE_GDP_POP } },
    { suffix: 'wordcloud', component: 'OrigamChartWordCloud', tag: 'word-cloud', props: { series: FIXTURE_WORD_TECH } }
]
