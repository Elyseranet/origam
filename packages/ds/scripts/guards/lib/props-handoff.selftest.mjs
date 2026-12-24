/*
 * #752 — `props` handed to a function that is not a `use*` hook. Before this,
 * `provideSelection(props, …)`, `createSort(props)` or `useX(new Proxy(props, …))`
 * were invisible and every prop read there was reported as dead.
 */
import { scanComposableCalls } from '../../audit-unconsumed-props.mjs'

const CASES = [
	['provideSelection(props, {a})', 'provideSelection'],
	['createSort(props)', 'createSort'],
	['transformListItems(props, props.items)', 'transformListItems'],
	['useValidation(new Proxy(props, {}), \'x\')', 'useValidation'],
	['useItems(props as IItemProps)', 'useItems']
]

let failures = 0
for (const [src, fn] of CASES) {
	if (!scanComposableCalls(src).has(fn)) { failures++; console.log(`✗ call not followed : ${ src }`) }
}
if (scanComposableCalls('foo(otherProps)').size) { failures++; console.log('✗ foo(otherProps) must not count') }

console.log(failures ? `props-handoff : ${ failures } failure(s)` : `props-handoff : ${ CASES.length + 1 } cases OK`)
process.exit(failures ? 1 : 0)
