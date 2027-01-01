<template>
	<origam-infinite-scroll
			ref="scroller"
			height="300px"
			mode="manual"
			@load="handleLoad"
	>
		<template #default>
			<div>row</div>
		</template>

		<template #error>
			<span data-cy="load-error">failed</span>
		</template>
	</origam-infinite-scroll>
	<button
			data-cy="reset"
			type="button"
			@click="handleReset"
	>reset</button>
</template>

<script
		setup
		lang="ts"
>
	import { ref } from 'vue'

	/*********************************************************
	 * #2104 — `done` cannot travel in a JSON scene: the loads
	 * answer `error`, `ok`, then `empty`.
	 ********************************************************/
	defineSlots<Record<string, never>>()

	const ANSWERS = ['error', 'ok', 'empty']
	const scroller = ref<{ reset: () => void }>()
	let loads = 0

	const handleLoad = ({done}: { done: (status: string) => void }) => {
		setTimeout(() => done(ANSWERS[loads++] ?? 'ok'), 50)
	}
	const handleReset = () => {
		loads = 1
		scroller.value?.reset()
	}

	/*********************************************************
	 * Expose
	 ********************************************************/
	defineExpose({})
</script>
