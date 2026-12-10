/**
 * #1239 — props relayed to an inner component must be in the SERVER html and
 * survive hydration unchanged. Relaying through a template ref (undefined on
 * the server and during hydration) made them arrive one tick after mount.
 * Same harness as TextField/field-ssr-relay.spec.ts, applied to every
 * component that used to relay through `xxxRef.value?.filterProps(`.
 */
import { renderToString } from '@vue/server-renderer'
import { createSSRApp, h, nextTick } from 'vue'
import { afterEach, describe, expect, it, vi } from 'vitest'
import * as components from '@origam/components'
import { createOrigam } from '@origam/origam'
import { origamTheme } from '@origam/themes'

const C = components as unknown as Record<string, object>
const styled = { rounded: 'full', density: 'compact', variant: 'outlined' }
const headers = [{ title: 'A', key: 'a' }]
const items = [{ a: 1 }, { a: 2 }]

const cases: Array<[string, () => ReturnType<typeof h>]> = [
	['Btn', () => h(C.OrigamBtn, { size: 'large', rounded: 'full' }, () => 'x')],
	['Carousel', () => h(C.OrigamCarousel, { id: 'c1', ...styled }, () => [h(C.OrigamCarouselItem, { src: 'a.png', rounded: 'full' })])],
	['ChipGroup', () => h(C.OrigamChipGroup, { id: 'cg', ...styled }, () => 'x')],
	['ColorPicker', () => h(C.OrigamColorPicker, { id: 'cp', ...styled })],
	['ColorPickerField', () => h(C.OrigamColorPickerField, { id: 'cpf', label: 'L', ...styled })],
	['ConfirmWrapper', () => h(C.OrigamConfirmWrapper, { id: 'cw', ...styled }, () => 'x')],
	['DataTable', () => h(C.OrigamDataTable, { id: 'dt', headers, items, ...styled })],
	['DatePicker', () => h(C.OrigamDatePicker, { id: 'dp', ...styled })],
	['DatePickerField', () => h(C.OrigamDatePickerField, { id: 'dpf', label: 'L', ...styled })],
	['Picker', () => h(C.OrigamPicker, { id: 'pk', ...styled })],
	['Radio', () => h(C.OrigamRadio, { id: 'r', label: 'L', value: 1, ...styled })],
	['RatingField', () => h(C.OrigamRatingField, { id: 'rf', label: 'L', ...styled })],
	['SliderField', () => h(C.OrigamSliderField, { id: 'sf', label: 'L', ...styled })],
	['Menu', () => h(C.OrigamMenu, { id: 'm', ...styled }, () => 'x')],
	['Tooltip', () => h(C.OrigamTooltip, { id: 't', ...styled }, () => 'x')],
	['Dialog', () => h(C.OrigamDialog, { id: 'd', ...styled }, () => 'x')],
	['DialogConfirmation', () => h(C.OrigamDialogConfirmation, { id: 'dc', ...styled })],
	['Snackbar', () => h(C.OrigamSnackbar, { id: 's', ...styled }, () => 'x')],
	['ContextualMenu', () => h(C.OrigamContextualMenu, { id: 'cm', ...styled }, () => 'x')],
	['Menu open', () => h(C.OrigamMenu, { id: 'm', modelValue: true, ...styled }, { default: () => 'x', activator: () => 'a' })],
	['Dialog open', () => h(C.OrigamDialog, { id: 'd', modelValue: true, ...styled }, () => 'x')]
]

// Footprint of what the parent relays (rounded / density / variant / border classes, id, density, variant),
// one line per element. Mount-time effects (canvas size, active slide, icon font, colour serialisation)
// are not relays and are deliberately left out.
const RELAYED_CLASS = /rounded|density|variant|border/
const outline = (root: ParentNode): string[] => [...root.querySelectorAll('*')].map((el) => {
	const classes = [...el.classList].filter(c => RELAYED_CLASS.test(c)).sort().join('.')
	const attrs = ['id', 'density', 'variant'].map(n => `${n}=${el.getAttribute(n)}`).join(' ')

	return `${el.tagName.toLowerCase()} .${classes} ${attrs}`
})

// Server render, then hydrate the same tree over it; returns both footprints.
async function serverThenClient (tree: () => ReturnType<typeof h>) {
	const serverApp = createSSRApp({ render: tree })

	serverApp.use(createOrigam({ themes: origamTheme, ssr: true }))
	const container = document.createElement('div')

	container.innerHTML = await renderToString(serverApp)
	document.body.appendChild(container)
	const server = outline(container)

	vi.spyOn(console, 'warn').mockImplementation(() => {})
	const clientApp = createSSRApp({ render: tree })

	clientApp.use(createOrigam({ themes: origamTheme, ssr: true }))
	clientApp.mount(container)
	await nextTick()
	await nextTick()

	return { server, client: outline(container) }
}

describe('ref relays — SSR vs hydrated DOM (#1239)', () => {
	afterEach(() => { document.body.innerHTML = '' })

	it.each(cases)('%s: same relayed props before and after hydration', async (_name, tree) => {
		const { server, client } = await serverThenClient(tree)

		// every server element must still be there, unchanged (the client may add elements that
		// only exist once mounted, such as the active carousel slide)
		expect(client).toEqual(expect.arrayContaining(server))
	})

	// #1880: Progress relayed its child's props through a template ref, empty on the server.
	it('Btn loading: progress is the same on server and client', async () => {
		const { server, client } = await serverThenClient(() => h(C.OrigamBtn, { loading: true, rounded: 'full' }, () => 'x'))

		expect(client).toEqual(expect.arrayContaining(server))
	})

	it.each([['indeterminate', { indeterminate: true }], ['size', { size: 'large' }]])('Btn loading (%s): progress is the same on server and client', async (_n, extra) => {
		const { server, client } = await serverThenClient(() => h(C.OrigamBtn, { loading: true, ...extra }, () => 'x'))

		expect(client).toEqual(expect.arrayContaining(server))
	})
})
