// #1996 — the raw code is in the server HTML; the copy button (needs JS) is not.
// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { createSSRApp, h } from 'vue'
import { renderToString } from 'vue/server-renderer'

import OrigamCode from '@origam/components/Code/OrigamCode.vue'
import { createOrigam } from '@origam/origam'

const KEY = 'MLP1-abc<x>&y'

async function ssr (props: Record<string, unknown>) {
    const app = createSSRApp({ render: () => h(OrigamCode, props) })
    app.use(createOrigam())
    return renderToString(app)
}

describe('OrigamCode — SSR (#1996)', () => {
    it('renders the escaped code inside pre > code, and no copy button', async () => {
        const html = await ssr({ code: KEY, lang: 'plaintext', copyable: true })
        expect(html).toMatch(/<pre[^>]*><code[^>]*>.*MLP1-abc&lt;x&gt;&amp;y.*<\/code><\/pre>/s)
        expect(html).not.toContain('origam-code-copy')
    })
    it('renders the code for a non-plaintext lang too', async () => {
        const html = await ssr({ code: 'const a = 1', lang: 'ts' })
        expect(html).toContain('const a = 1')
    })
})
