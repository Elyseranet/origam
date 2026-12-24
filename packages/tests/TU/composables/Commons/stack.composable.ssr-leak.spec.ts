// @vitest-environment node
import { createSSRApp, h } from 'vue'
import { renderToString } from '@vue/server-renderer'
import { describe, expect, it } from 'vitest'

import OrigamCommandPalette from '@origam/components/CommandPalette/OrigamCommandPalette.vue'
import { GLOBAL_STACK } from '@origam/consts'
import { createOrigam } from '@origam/origam'

describe('useStack on the server (#2051)', () => {
    it('a palette rendered open leaves nothing in GLOBAL_STACK', async () => {
        const app = createSSRApp({ render: () => h(OrigamCommandPalette, { modelValue: true }) })
        app.use(createOrigam())

        await renderToString(app)

        expect(GLOBAL_STACK).toHaveLength(0)
    })
})
