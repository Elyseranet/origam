<template>
	<Story
			group="components"
			title="Figure/OrigamFigure"
	>

		<Variant
				title="Design"
				:init-state="() => useStoryInitState<Partial<IFigureProps>>({ color: undefined, bgColor: undefined, rounded: undefined, border: undefined, elevation: undefined, padding: undefined, margin: undefined, width: 280 })"
		>
			<template #default="{ state }">
				<origam-figure
						caption="A figure caption"
						credit="Photo: someone"
						:color="state.color"
						:bg-color="state.bgColor"
						:rounded="state.rounded"
						:border="state.border"
						:elevation="state.elevation"
						:padding="state.padding"
						:margin="state.margin"
						:width="state.width"
						data-cy="figure-design"
				>
					<div class="figure-story__media"/>
				</origam-figure>
			</template>
			<template #controls="{ state }">
				<StoryGroup title="Color">
					<HstSelect v-model="state.color" title="Color" :options="COLOR_OPTIONS"/>
					<HstSelect v-model="state.bgColor" title="Bg Color" :options="COLOR_OPTIONS"/>
				</StoryGroup>
				<StoryGroup title="Shape">
					<HstSelect v-model="state.rounded" title="Rounded" :options="ROUNDED_OPTIONS"/>
				</StoryGroup>
				<StoryGroup title="Border">
					<HstSelect v-model="state.border" title="Border" :options="BORDER_OPTIONS"/>
				</StoryGroup>
				<StoryGroup title="Elevation">
					<HstSelect v-model="state.elevation" title="Elevation" :options="ELEVATION_OPTIONS"/>
				</StoryGroup>
				<StoryGroup title="Spacing">
					<HstText v-model="state.padding" title="Padding"/>
					<HstText v-model="state.margin" title="Margin"/>
				</StoryGroup>
				<StoryGroup title="Dimension">
					<HstNumber v-model="state.width" title="Width"/>
				</StoryGroup>
			</template>
		</Variant>

		<Variant
				title="Functional"
				:init-state="() => useStoryInitState<Partial<IFigureProps>>({ caption: 'A figure caption', credit: 'Photo: someone', captionPosition: 'bottom' })"
		>
			<template #default="{ state }">
				<origam-figure
						:caption="state.caption"
						:credit="state.credit"
						:caption-position="state.captionPosition"
						data-cy="figure-functional"
				>
					<div class="figure-story__media"/>
				</origam-figure>
			</template>
			<template #controls="{ state }">
				<StoryGroup title="Content">
					<HstText v-model="state.caption" title="Caption"/>
					<HstText v-model="state.credit" title="Credit"/>
				</StoryGroup>
				<StoryGroup title="Layout">
					<HstSelect v-model="state.captionPosition" title="Caption position" :options="CAPTION_POSITION_OPTIONS"/>
				</StoryGroup>
			</template>
		</Variant>

		<Variant title="Slots - Default">
			<origam-figure caption="Any media fits: here an Img" data-cy="figure-slot-default">
				<origam-img :src="IMG_SRC" alt="Grey rectangle" :width="320"/>
			</origam-figure>
		</Variant>

		<Variant title="Slots - Caption">
			<origam-figure data-cy="figure-slot-caption">
				<div class="figure-story__media"/>
				<template #caption>
					<strong data-cy="figure-slot-caption-content">Rich</strong> caption
				</template>
			</origam-figure>
		</Variant>

		<Variant title="Slots - Credit">
			<origam-figure caption="Caption" data-cy="figure-slot-credit">
				<div class="figure-story__media"/>
				<template #credit>
					<em data-cy="figure-slot-credit-content">Rich credit</em>
				</template>
			</origam-figure>
		</Variant>

		<Variant title="Prop — matrix">
			<div style="display: flex; flex-wrap: wrap; gap: 16px; align-items: flex-start;" data-cy="figure-matrix">
				<origam-figure caption="Bottom" data-cy="figure-bottom"><div class="figure-story__media"/></origam-figure>
				<origam-figure caption="Top" caption-position="top" data-cy="figure-top"><div class="figure-story__media"/></origam-figure>
				<origam-figure data-cy="figure-bare"><div class="figure-story__media"/></origam-figure>
				<origam-figure credit="Credit only" data-cy="figure-credit-only"><div class="figure-story__media"/></origam-figure>
				<origam-figure caption="Caption and credit" credit="Photo: someone" data-cy="figure-both"><div class="figure-story__media"/></origam-figure>
				<origam-figure caption="Props" rounded="lg" border="thick" elevation="md" padding="4" margin="4" width="200" bg-color="primary" data-cy="figure-props"><div class="figure-story__media"/></origam-figure>
				<origam-figure caption="Plain" data-cy="figure-plain" width="200"><div class="figure-story__media"/></origam-figure>
			</div>
		</Variant>

		<Variant
				title="Default"
				:init-state="() => useStoryInitState<IFigureProps>({ caption: 'A figure caption', credit: 'Photo: someone', captionPosition: 'bottom' })"
		>
			<template #default="{ state }">
				<origam-figure v-bind="state">
					<div class="figure-story__media"/>
				</origam-figure>
			</template>
			<template #controls="{ state }">
				<StoryGroup title="Content">
					<HstText v-model="state.caption" title="Caption"/>
					<HstText v-model="state.credit" title="Credit"/>
				</StoryGroup>
				<StoryGroup title="Design">
					<HstSelect v-model="state.captionPosition" title="Caption position" :options="CAPTION_POSITION_OPTIONS"/>
					<HstSelect v-model="state.color" title="Color" :options="COLOR_OPTIONS"/>
					<HstSelect v-model="state.bgColor" title="Bg Color" :options="COLOR_OPTIONS"/>
					<HstSelect v-model="state.rounded" title="Rounded" :options="ROUNDED_OPTIONS"/>
					<HstSelect v-model="state.border" title="Border" :options="BORDER_OPTIONS"/>
					<HstSelect v-model="state.elevation" title="Elevation" :options="ELEVATION_OPTIONS"/>
				</StoryGroup>
			</template>
		</Variant>
	</Story>
</template>

<script
		lang="ts"
		setup
>
	import { OrigamFigure, OrigamImg } from '@origam/components'
	import type { IFigureProps, IOptions } from '@origam/interfaces'
	import type { TBlock } from '@origam/types'

	import StoryGroup from '@stories/components/_shared/StoryGroup.vue'
	import { useStoryInitState } from '@stories/composables'
	import {
		BORDER_OPTIONS,
		COLOR_OPTIONS,
		ELEVATION_OPTIONS,
		ROUNDED_OPTIONS,
	} from '@stories/const'

	const CAPTION_POSITION_OPTIONS: Array<IOptions<TBlock>> = [
		{ label: 'Bottom', value: 'bottom' },
		{ label: 'Top', value: 'top' },
	]

	const IMG_SRC = 'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="320" height="180"><rect width="320" height="180" fill="%23cccccc"/></svg>'
</script>

<style>
	.figure-story__media {
		width: 100%;
		aspect-ratio: 16 / 9;
		background: var(--origam-color__surface---sunken);
	}
</style>

